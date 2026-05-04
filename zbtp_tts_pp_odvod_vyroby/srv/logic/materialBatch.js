const cds = require("@sap/cds");

const { XMLParser } = require("fast-xml-parser"); // Parsovanie XML chýb
//const Dicer = require("dicer"); // Parsovanie multipart/mixed
const {
  getCsrfTokenAndCookies,
  getKeyByValue,
  callOData,
  sleep,
  chunkArray,
  callOData2_0,
} = require("../helper/commonFunction");
const { executeHttpRequest } = require("@sap-cloud-sdk/http-client");
const { getService } = require("../helper/serviceManager");

const mainLogic = {
  //=====================================================================================================
  // Material - info
  //=====================================================================================================
  getProduct: async function (product) {
    const API_PROD = await getService("API_PRODUCT_SRV_0001");
    const { A_Product } = API_PROD.entities;

    const response = await API_PROD.run(
      SELECT.from(A_Product).where({ Product: product }),
    );
    return response;
  },
  //=====================================================================================================
  //Získanie materialu so zakl. mer. jednotkami
  getProductUnitsOfMeasure: async function (product) {
    const API_PROD = await getService("API_PRODUCT_SRV_0001");
    const { A_ProductUnitsOfMeasure } = API_PROD.entities;

    const response = await API_PROD.run(
      SELECT.from(A_ProductUnitsOfMeasure).where({ Product: product }),
    );
    return response;
  },
  //=====================================================================================================
  //Získanie materialu s alternativnými jednotkami
  getProductInfoWithUnits: async function (aProducts) {
    const API_PROD = await getService("API_PRODUCT_SRV_0001");
    const { A_Product } = API_PROD.entities;

    const response = await API_PROD.run(
      SELECT.from(A_Product, (pr) => {
        pr("Product");
        (pr("ProductType"),
          pr.to_ProductUnitsOfMeasure((units) => {
            (units("AlternativeUnit"),
              units("QuantityNumerator"),
              units("QuantityDenominator"));
          }),
          pr.to_Description((desc) => {
            (desc("Language"), desc("ProductDescription"));
          }));
      }).where({ Product: { in: aProducts } }),
    );
    return response;
  },
  //=====================================================================================================
  // Material - zásoby na šaržiach
  //=====================================================================================================
  getMaterialStock: async function (material) {
    const API_MAST = await getService("API_MATERIAL_STOCK_SRV");
    const { A_MatlStkInAcctMod } = API_MAST.entities;
    /* 
    const aMatStock = await API_MAST.run(
      SELECT.from(A_MatlStkInAcctMod).where({
        Material: material,
        MatlWrhsStkQtyInMatlBaseUnit: { ">": "0" },
      }),
    ); */

    const aMatStock = await API_MAST.run(
      SELECT.from(A_MatlStkInAcctMod).where(
        `Material = '${material}' and MatlWrhsStkQtyInMatlBaseUnit > 0`,
      ),
    );

    /*     const api_whbs = await getService("CE_WHSEPHYSICALSTOCKPRODUCTS_0001");
    const { WarehousePhysicalStockProducts } = api_whbs.entities;

    const resultWHP = await api_whbs.run(
      SELECT.from(WarehousePhysicalStockProducts).where({
        Product: material,
      }) 
    );*/

    const sUnit = aMatStock[0]?.MaterialBaseUnit || "KG";

    const API_WHRES = await getService("WAREHOUSEAVAILABLESTOCK_0001");
    const { WarehouseAvailableStock } = API_WHRES.entities;

    const aMatWHStock = await API_WHRES.run(
      SELECT.from(WarehouseAvailableStock).where({
        Product: material,
        AvailableEWMStockQty: { ">": "0" },
        EWMStockQuantityBaseUnit: sUnit,
      }),
    );
    if (aMatStock.length === 0 && aMatWHStock.length === 0) return [];

    let finalResult = aMatWHStock.map((ewm) => {
      const ewmQty = Number(ewm.AvailableEWMStockQty ?? 0);

      const im =
        aMatStock.find(
          (stock) =>
            stock.Batch === ewm.Batch &&
            Number(stock.MatlWrhsStkQtyInMatlBaseUnit ?? 0) === ewmQty,
        ) || {};

      return {
        ...im,
        ...ewm,
        StorageLocation: ewm?.StorageLocation || im?.StorageLocation,
        Material:
          ewm.Material || ewm.Product || im?.Material || im?.Product || null, // zjednotený názov
        EWMQuantity: ewm.AvailableEWMStockQty,
      };
    });

    return finalResult;
  },
  getMaterialBatchesStock: async function (material, aBatches) {
    const API_MAST = await getService("API_MATERIAL_STOCK_SRV");
    const { A_MatlStkInAcctMod } = API_MAST.entities;

    const aMatStock = await API_MAST.run(
      SELECT.from(A_MatlStkInAcctMod)
        /*    mat.to_MaterialSerialNumber((sth) => {
            sth("*"); */
        .where({
          Material: material,
          Batch: { in: aBatches },
          MatlWrhsStkQtyInMatlBaseUnit: { ">": "0" },
        }),
    );

    /*     const api_whbs = await getService("CE_WHSEPHYSICALSTOCKPRODUCTS_0001");
    const { WarehousePhysicalStockProducts } = api_whbs.entities;

    const resultWHP = await api_whbs.run(
      SELECT.from(WarehousePhysicalStockProducts).where({
        Product: material,
      })
    ); */

    const API_WHRES = await getService("WAREHOUSEAVAILABLESTOCK_0001");
    const { WarehouseAvailableStock } = API_WHRES.entities;
    const chunks = chunkArray(aBatches, 15);

    const aResults = await Promise.all(
      chunks.map((chunk) =>
        API_WHRES.run(
          SELECT.from(WarehouseAvailableStock).where({
            Batch: { in: chunk },
            Product: material,
          }),
        ),
      ),
    );

    const aMatWHStock = aResults.flat();

    let finalResult = aMatWHStock.map((ewm) => {
      const ewmQty = Number(ewm.AvailableEWMStockQty ?? 0);

      const im = aMatStock.find(
        (stock) =>
          stock.Batch === ewm.Batch &&
          Number(stock.MatlWrhsStkQtyInMatlBaseUnit ?? 0) === ewmQty,
      );

      return {
        ...im,
        ...ewm,
        StorageLocation: ewm?.StorageLocation || im?.StorageLocation || "2200",
        Material:
          ewm.Material || ewm.Product || im?.Material || im?.Product || null, // zjednotený názov
        EWMQuantity: ewm.AvailableEWMStockQty,
      };
    });

    return finalResult;
  },
  getMaterialStockMatQuantity: async function (sMaterial) {
    //doplniť na akú zákazku
    const API_MAST = await getService("API_MATERIAL_STOCK_SRV");
    const { A_MatlStkInAcctMod } = API_MAST.entities;

    const aMatStock = await API_MAST.run(
      SELECT("MatlWrhsStkQtyInMatlBaseUnit")
        .from(A_MatlStkInAcctMod)
        .where({
          Material: sMaterial,
          MatlWrhsStkQtyInMatlBaseUnit: { ">": "0" },
        }),
    );
    return aMatStock;
  },

  getTubeShellAvailStockBatch: async function (oEntryData) {
    // Miesta s dutinkami
    const aLocations = [
      "1400-H-ULICKA",
      "1400-H01-01",
      "1400-H01-02",
      "1400-H01-03",
      "1400-H01-04",
      "1400-H01-05",
      "1400-H01-06",
      "1400-H02-01",
      "1400-H02-02",
      "1400-H02-04",
      "1400-H02-05",
      "1400-H02-06",
      "1400-H02-07",
      "1400-H02-08",
      "1400-H02-09",
      //"1400_VD-01",
      "VYR_DUT1-OUT",
      "VYR_DUT2-OUT",
    ];

    if (oEntryData?.EWMStorageBinIN) {
      aLocations.unshift(oEntryData.EWMStorageBinIN);
    }

    const API_WHRES = await getService("WAREHOUSEAVAILABLESTOCK_0001");
    const { WarehouseAvailableStock } = API_WHRES.entities;

    const aMatWHStock = await API_WHRES.run(
      SELECT.from(WarehouseAvailableStock).where({
        Product: oEntryData.Product,
        AvailableEWMStockQty: { ">": "0" },
        EWMStockQuantityBaseUnit: oEntryData.Unit,
        EWMStorageBin: { in: aLocations },
        EWMStockType: "F2",
      }),
    );

    if (!aMatWHStock.length)
      return {
        Error: true,
        Result: `Pre dutinku ${oEntryData.Product} sa nenašla žiadna zásoba`,
      };

    let oldestBatch;

    if (oEntryData?.Batch) {
      // Najdi povôdny so zásobou , najdi na mieste stroja alebo v ULICKE
      const aFilterEntryStock = aMatWHStock.filter(
        (stock) =>
          stock.Batch === oEntryData.Batch &&
          (stock.EWMStorageBin === oEntryData.EWMStorageBinIN ||
            stock.EWMStorageBin === aLocations[1]),
      );

      const withOutMove = aFilterEntryStock.find(
        (stock) => stock.EWMStorageBin === oEntryData.EWMStorageBinIN,
      );

      // Ak má zasobu na stroji
      if (withOutMove?.Batch) {
        // A dostatočnú vrátim
        if (withOutMove.AvailableEWMStockQty /* >= oEntryData.ItemCount */) {
          return { Error: false, Result: withOutMove };
        } else {
          //ponížim iba
          oEntryData.ItemCount -= withOutMove.AvailableEWMStockQty;
        }
      }

      // Ak nájdeme v uličke povodnu šaržu, beriemu tu
      oldestBatch = aFilterEntryStock.find(
        (stock) =>
          stock.EWMStorageBin === aLocations[1] &&
          stock.AvailableEWMStockQty >= oEntryData.ItemCount,
      );
    }

    // ak nie hľadame ďalej najstaršiu šaržu od prvého miesta po posledne
    if (!oldestBatch?.Batch) {
      const itemCount = oEntryData.ItemCount || 0;

      for (const sLoc of aLocations) {
        const aFilterStock = aMatWHStock
          .filter(
            (stock) =>
              stock.EWMStorageBin === sLoc &&
              stock.AvailableEWMStockQty /* >= itemCount */,
          )
          .sort((a, b) => {
            /*    new Date(a.GoodsReceiptUTCDateTime) -
              new Date(b.GoodsReceiptUTCDateTime); */
            // 1. čas vytvorenia
            const dateDiff =
              new Date(a.GoodsReceiptUTCDateTime) -
              new Date(b.GoodsReceiptUTCDateTime);

            if (dateDiff !== 0) {
              return dateDiff;
            }

            // 2. Ak je bez HU, nejak sa rozbalila
            const aEmpty = !a.HandlingUnitExternalID ? 0 : 1;
            const bEmpty = !b.HandlingUnitExternalID ? 0 : 1;

            return aEmpty - bEmpty;
          });

        oldestBatch = aFilterStock[0];

        if (oldestBatch) break;
      }
    }

    const hasBatch = oldestBatch && Object.keys(oldestBatch).length > 0;

    return {
      Error: !hasBatch,
      Result: hasBatch
        ? oldestBatch
        : `Pre dutinku ${oEntryData.Product} sa nenašla žiadna zásoba`,
    };
  },

  //=====================================================================================================
  // Vytvorenie šarží - vstup pole materialov, v prípade potreby použitia pridať závod
  //=====================================================================================================
  createBatches: async function (materials, req) {
    const filledHeaders = await getCsrfTokenAndCookies(
      "API_BATCH_SRV",
      "Batch",
    );
    const boundaryBatch = "batch_boundary";
    const boundaryChangeset = "changeset_boundary_1";

    let body = "";
    materials.forEach((entry) => {
      body +=
        `--${boundaryChangeset}\r\n` +
        `Content-Type: application/http\r\n` +
        `Content-Transfer-Encoding: binary\r\n\r\n` +
        `POST Batch HTTP/1.1\r\n` +
        `Content-Type: application/json\r\n\r\n` +
        `${JSON.stringify({ Material: entry })}\r\n\r\n`;
    });

    const batchBody =
      `--${boundaryBatch}\r\n` +
      `Content-Type: multipart/mixed; boundary=${boundaryChangeset}\r\n\r\n` +
      body +
      `--${boundaryChangeset}--\r\n` +
      `--${boundaryBatch}--`;
    try {
      const result = await executeHttpRequest(
        {
          destinationName: cds.requires.API_BATCH_SRV.credentials.destination,
        },
        {
          method: "POST",
          url: cds.requires.API_BATCH_SRV.credentials.path + "/$batch",
          headers: {
            ...filledHeaders,
            "Content-Type": `multipart/mixed; boundary=${boundaryBatch}`,
          },
          data: batchBody,
        },
      );
      //potrebne nahradiŤ
      //const messages = await extractMessages(result.data);

      return messages.data;
    } catch (error) {
      const errorMsg = error.response?.data?.error?.message?.value;
      req.reject(400, errorMsg);
    }
  },

  getBatch: async function (sMat, sBatch) {
    const API_BATCH = await getService("API_BATCH_SRV");
    const { Batch } = API_BATCH.entities;

    const result = await API_BATCH.run(
      SELECT.one
        .from(Batch)
        .columns((item) => {
          item("*");
          item.to_BatchCharc((sth) => {
            sth("*");
            sth.to_BatchCharcValue((value) => {
              value("*");
            });
          });
          item.to_BatchClass((cls) => {
            cls("*");
          });
        })
        .where({ Material: sMat, Batch: sBatch }),
    );
    return result;
  },
  //=====================================================================================================
  // Vytvorenie jednej šarže - vstup jeden material a závod
  createBatch: async function (material, plant) {
    const filledHeaders = await getCsrfTokenAndCookies(
      "API_BATCH_SRV",
      "Batch",
    );
    const data = {
      Material: material,
      to_BatchPlant: [
        {
          Plant: plant,
        },
      ],
    };
    try {
      const result = await executeHttpRequest(
        {
          destinationName: cds.requires.API_BATCH_SRV.credentials.destination,
        },
        {
          method: "POST",
          url: cds.requires.API_BATCH_SRV.credentials.path + `/Batch`,
          headers: filledHeaders,
          data: data,
        },
      );
      return { Error: false, Result: result.data.d.Batch };
    } catch (error) {
      const errorMsg = error.response?.data?.error?.message?.value;
      return { Error: true, Result: errorMsg };
    }
  },

  /*  createCharValueForBatch: async function (param) {
    const filledHeaders = await getCsrfTokenAndCookies(
      "API_BATCH_SRV",
      "Batch"
    );

    let data = {
      CharcValueDependency: param.CharcValueDependency,
      CharcValue: param.CharcValue,
      CharcFromDate: param.CharcFromDate,
      CharcFromDecimalValue: String(param.CharcFromDecimalValue),
      CharcFromNumericValue: String(param.CharcFromNumericValue),
    };

    Object.keys(data).forEach((key) => {
      if (!data[key] || data[key] === "undefined") {
        delete data[key];
      }
    });

    const localParam = `(Material='${param.Material}',BatchIdentifyingPlant='',Batch='${param.Batch}',CharcInternalID='${param.CharcInternalID}')/to_BatchCharcValue`;

    try {
      const result = await executeHttpRequest(
        {
          destinationName: cds.requires.API_BATCH_SRV.credentials.destination,
        },
        {
          method: "POST",
          url:
            cds.requires.API_BATCH_SRV.credentials.path +
            `/BatchCharc` +
            localParam,
          headers: filledHeaders,
          data: data,
        }
      );
      return { Error: false, Result: result?.data?.d };
    } catch (error) {
      const errorMsg = error.response?.data?.error?.message?.value;
      return { Error: true, Result: errorMsg };
    }
  }, */

  /* createCharValueForBatchAll: async function (dataSet) {

    const filledHeaders = await getCsrfTokenAndCookies(
      "API_BATCH_SRV",
      "Batch",
    );

    const boundaryBatch = "batch_boundary";
    const boundaryChangeset = "changeset_boundary_1";

    let body = "";
    dataSet.forEach((entry) => {
      body +=
        `--${boundaryChangeset}\r\n` +
        `Content-Type: application/http\r\n` +
        `Content-Transfer-Encoding: binary\r\n\r\n` +
        `POST BatchCharcValue HTTP/1.1\r\n` +
        `Content-Type: application/json\r\n\r\n` +
        `${JSON.stringify(entry)}\r\n\r\n`;
    });

    const batchBody =
      `--${boundaryBatch}\r\n` +
      `Content-Type: multipart/mixed; boundary=${boundaryChangeset}\r\n\r\n` +
      body +
      `--${boundaryChangeset}--\r\n` +
      `--${boundaryBatch}--`;

    try {
      const result = await executeHttpRequest(
        {
          destinationName: cds.requires.API_BATCH_SRV.credentials.destination,
        },
        {
          method: "POST",
          url: cds.requires.API_BATCH_SRV.credentials.path + "/$batch",
          headers: {
            ...filledHeaders,
            "Content-Type": `multipart/mixed; boundary=${boundaryBatch}`,
          },
          data: batchBody,
        },
      );

      const parser = new XMLParser({ ignoreAttributes: false });
      const obj = parser.parse(result.data);
      return obj;
      //return { Error: false, Result: result?.data?.d };
    } catch (error) {
      const errorMsg = error.response?.data?.error?.message?.value;
      return { Error: true, Result: errorMsg };
    }
  }, */
  createCharValueForBatchAll: async function (dataSet) {
    const filledHeaders = await getCsrfTokenAndCookies(
      "API_BATCH_SRV",
      "Batch",
    );

    const boundaryBatch = "batch_boundary";
    const boundaryChangeset = "changeset_boundary_1";
    const maxRetries = 15;
    const delayMs = 3000;

    // batch telo sa tvorí len raz
    let body = "";
    dataSet.forEach((entry) => {
      body +=
        `--${boundaryChangeset}\r\n` +
        `Content-Type: application/http\r\n` +
        `Content-Transfer-Encoding: binary\r\n\r\n` +
        `POST BatchCharcValue HTTP/1.1\r\n` +
        `Content-Type: application/json\r\n\r\n` +
        `${JSON.stringify(entry)}\r\n\r\n`;
    });

    const batchBody =
      `--${boundaryBatch}\r\n` +
      `Content-Type: multipart/mixed; boundary=${boundaryChangeset}\r\n\r\n` +
      body +
      `--${boundaryChangeset}--\r\n` +
      `--${boundaryBatch}--`;

    let tries = 0;

    while (tries < maxRetries) {
      try {
        const result = await executeHttpRequest(
          {
            destinationName: cds.requires.API_BATCH_SRV.credentials.destination,
          },
          {
            method: "POST",
            url: cds.requires.API_BATCH_SRV.credentials.path + "/$batch",
            headers: {
              ...filledHeaders,
              "Content-Type": `multipart/mixed; boundary=${boundaryBatch}`,
            },
            data: batchBody,
          },
        );

        // parsovanie XML odpovede
        const parser = new XMLParser({ ignoreAttributes: false });
        const obj = parser.parse(result.data);

        // vyhodnotenie chýb
        const errorDetails =
          obj?.error?.innererror?.errordetails?.errordetail || [];
        const errorMsgs = errorDetails
          .filter((e) => e.severity === "error")
          .map((e) => e.message);

        // retry iba ak je "lock" alebo "already being processed"
        const isLockError = errorMsgs.some(
          (msg) =>
            msg.toLowerCase().includes("already being processed by") ||
            msg.toLowerCase().includes("lock"),
        );

        if (isLockError) {
          tries++;
          console.log(
            `Retry ${tries}/${maxRetries} – lock detected, čakám ${delayMs} ms: ${errorMsgs.join(
              "; ",
            )}`,
          );
          await sleep(delayMs);
          continue;
        }

        // iné chyby – hneď vrátime
        if (errorMsgs.length > 0) {
          return errorMsgs;
        }

        // všetko OK
        return [];
      } catch (error) {
        const errorMsg =
          error.response?.data?.error?.message?.value ||
          error.message ||
          "Neznáma chyba";

        // retry iba pri lock
        if (
          typeof errorMsg === "string" &&
          errorMsg.toLowerCase().includes("locked")
        ) {
          tries++;
          console.log(
            `Retry ${tries}/${maxRetries} – lock detected, čakám ${delayMs} ms: ${errorMsg}`,
          );
          await sleep(delayMs);
          continue;
        }

        // iné chyby – hneď vrátime
        return [errorMsg];
      }
    }

    // ak po maxRetries stále lock, vrátime poslednú chybu
    return [`Lock chyby po ${tries} pokusoch`];
  },
  createCharValueForBatch: async function (param) {
    const filledHeaders = await getCsrfTokenAndCookies(
      "API_BATCH_SRV",
      "Batch",
    );

    //filledHeaders["If-Match"] = "*";
    filledHeaders["Content-Type"] = "application/json";

    let data = {
      CharcValueDependency: "1",
      CharcValue: param.CharcValue,
      CharcFromDate: param.CharcFromDate,
      CharcFromNumericValue: String(param.CharcFromNumericValue),
      CharcFromDecimalValue: String(param.CharcFromDecimalValue),
    };

    Object.keys(data).forEach((key) => {
      if (!data[key] || data[key] === "undefined") {
        delete data[key];
      }
    });

    const localParam = `(Material='${param.Material}',BatchIdentifyingPlant='',Batch='${param.Batch}',CharcInternalID='${param.CharcInternalID}')/to_BatchCharcValue`;

    try {
      const result = await executeHttpRequest(
        {
          destinationName: cds.requires.API_BATCH_SRV.credentials.destination,
        },
        {
          method: "POST",
          url:
            cds.requires.API_BATCH_SRV.credentials.path +
            `/BatchCharc` +
            localParam,
          headers: filledHeaders,
          data: data,
        },
      );
      return { Error: false, Result: result?.data };
    } catch (error) {
      const errorMsg = error.response?.data?.error?.message?.value;
      return { Error: true, Result: errorMsg };
    }
  },

  changeCharValueForBatch: async function (param) {
    const filledHeaders = await getCsrfTokenAndCookies(
      "API_BATCH_SRV",
      "Batch",
    );

    filledHeaders["If-Match"] = "*";
    filledHeaders["Content-Type"] = "application/json";

    let data = {
      CharcValue: param.CharcValue,
      CharcFromDate: param.CharcFromDate,
      CharcFromNumericValue: String(param.CharcFromNumericValue),
      CharcFromDecimalValue: String(param.CharcFromDecimalValue),
    };

    Object.keys(data).forEach((key) => {
      if (!data[key] || data[key] === "undefined") {
        delete data[key];
      }
    });

    const localParam = `(Material='${param.Material}',BatchIdentifyingPlant='',Batch='${param.Batch}',CharcInternalID='${param.CharcInternalID}',CharcValuePositionNumber='${param.CharcValuePositionNumber}')`;

    try {
      const result = await executeHttpRequest(
        {
          destinationName: cds.requires.API_BATCH_SRV.credentials.destination,
        },
        {
          method: "PATCH",
          url:
            cds.requires.API_BATCH_SRV.credentials.path +
            `/BatchCharcValue` +
            localParam,
          headers: filledHeaders,
          data: data,
        },
      );
      return { Error: false, Result: result?.data };
    } catch (error) {
      const errorMsg = error.response?.data?.error?.message?.value;
      return { Error: true, Result: errorMsg };
    }
  },

  //=====================================================================================================
  // Kontrolné dávky - vytvorenie
  //=====================================================================================================
  createControlBatch: async function (entryItem) {
    const filledHeaders = await getCsrfTokenAndCookies(
      "API_INSPECTIONLOT_SRV_0001",
      "A_InspectionLot",
    );

    filledHeaders["sap-language"] = "SK";

    const data = {
      Material: entryItem.FinalMaterial,
      Plant: entryItem.Plant,
      Batch: entryItem.FinalBatch,
      InspectionLotType: "89",
      InspectionLotQuantity: "1",
    };

    try {
      const resultCreate = await executeHttpRequest(
        {
          destinationName:
            cds.requires.API_INSPECTIONLOT_SRV_0001.credentials.destination,
        },
        {
          method: "POST",
          url:
            cds.requires.API_INSPECTIONLOT_SRV_0001.credentials.path +
            "/A_InspectionLot",
          headers: filledHeaders,
          data: data,
        },
      );
      return {
        Error: false,
        Result: resultCreate.data.d.InspectionLot,
      };
    } catch (error) {
      const errorMsg = error.response?.data?.error?.message?.value;
      return {
        Error: true,
        Result: errorMsg,
      };
    }
  },

  getInsFromR3: async function (oMigrStock) {
    const destinationName =
      cds.requires["TEP_peter_gavornik"].credentials.destination;
    const basePath = cds.requires["TEP_peter_gavornik"].credentials.path;

    const query = `?$filter=MATNR eq '${oMigrStock.MATNR}' and CHARG eq '${oMigrStock.CHARG}'`;
    const url = basePath + "getBatchInspLotSet" + query;
    const method = "GET";

    let result;
    try {
      const fetchResponse = await executeHttpRequest(
        {
          destinationName,
        },
        {
          method: "GET",
          url: basePath,
          headers: { "x-csrf-token": "fetch" },
          destinationOptions: {
            useConnectivityService: true,
          },
        },
      );

      const headers = {
        "x-csrf-token": fetchResponse.headers["x-csrf-token"],
        Cookie: fetchResponse.headers["set-cookie"],
        "Content-Type": "application/json",
        Accept: "application/json",
      };

      result = await executeHttpRequest(
        {
          destinationName,
        },
        {
          method,
          url,
          headers,
          destinationOptions: {
            useConnectivityService: true,
          },
        },
      );

      return result.data.d.results;
    } catch (error) {
      const sMsg = error.message || error.Message;

      return {
        Error: true,
        Message: "Chyba pri volaní API:" + sMsg,
      };
    }
  },

  fillMeasuredValues: async function (
    aInspectionLots,
    aCheckExist,
    aInsPlan,
    oStockMigr,
  ) {
    const path = cds.requires.API_INSPECTIONLOT_SRV_0001.credentials.path;
    const oInsp = aInspectionLots.find((b) => b.Batch === oStockMigr.Batch);

    if (!oInsp) {
      return { Error: true, Result: "Nenašla sa kontrolná dávka" };
    }

    const aAttr = aCheckExist.filter(
      (b) => b.InspectionLot === oInsp.InspectionLot,
    );

    // Ak nájdem KD
    if (!aAttr.length) {
      return { Error: true, Result: "Nenašli sa atributy kontrolnej dávky" };
    }

    const aMeasuredValues = oStockMigr.MeassuredValues;

    if (!aMeasuredValues.length) {
      return { Error: true, Result: `Nenašiel sa namerané hodnoty KD` };
    }

    for (const oMeas of aMeasuredValues) {
      const oInsPlan = aInsPlan.find(
        (o) =>
          o.InspectionLot === oInsp.InspectionLot &&
          o.InspectionOperation === oMeas.Operation,
      );

      if (!aInsPlan) return { Error: true, Result: `Nenašiel sa operácia KD` };

      oMeas.InspPlanOperationInternalID = oInsPlan.InspPlanOperationInternalID;
    }

    //-> zoskupenie atribútov podľa názvu a ich namerané hodnoty
    for (const oAttr of aAttr) {
      //for pre atributy
      // Nájdem teraz hodnoty z excelu ->
      const aMeasuredValuesAttr = aMeasuredValues.filter(
        (e) =>
          e.Name === oAttr.InspectionSpecificationText &&
          e.InspPlanOperationInternalID === oAttr.InspPlanOperationInternalID,
      );

      // Ak najdem hodnoty ku nejakému atribútu
      if (!aMeasuredValuesAttr.length) {
        continue;
      }

      let lastID = oAttr.to_InspResultValue.length
        ? oAttr.to_InspResultValue.length + 1
        : 1;

      // For pre namerané hodnoty
      // zápis nameraných hodnôt
      for (let i = lastID; i <= aMeasuredValuesAttr.length; i++) {
        const oMeasurdeValue = aMeasuredValuesAttr[lastID - 1];

        const postUrl = `${path}/A_InspectionCharacteristic(InspectionLot='${oAttr.InspectionLot}',InspPlanOperationInternalID='${oAttr.InspPlanOperationInternalID}',InspectionCharacteristic='${oAttr.InspectionCharacteristic}')/to_InspResultValue`;

        const fixValue = Number(
          oMeasurdeValue.Value.replace(/\./g, "") // remove thousand separators
            .replace(",", "."),
        ).toFixed(oAttr.InspSpecDecimalPlaces); // decimal comma -> dot

        const data = {
          InspResultValueInternalID: String(lastID).padStart(6, "0"),
          InspPlanOperationInternalID: oAttr.InspPlanOperationInternalID,
          InspectionCharacteristic: oAttr.InspectionCharacteristic,
          InspectionLot: oAttr.InspectionLot,

          // validáciu bude treba podľa kontrolnej dávky
          InspectionResultOriginalValue: fixValue,
        };

        try {
          const result = await executeHttpRequest(
            {
              destinationName:
                cds.requires.API_INSPECTIONLOT_SRV_0001.credentials.destination,
            },
            {
              method: "POST",
              url: postUrl,
              headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
              },
              data,
            },
          );
          lastID++;
        } catch (error) {
          const errorMsg =
            error.response?.data?.error?.message ||
            error.response?.data?.error?.message?.value;
          return { Error: true, Result: errorMsg };
        }
      }
    }
    return { Error: false, Result: oInsp.InspectionLot };
  },

  createUsageDecision: async function (sInspectionLot) {
    const now = new Date();
    const offsetMin = -now.getTimezoneOffset();
    const sign = offsetMin >= 0 ? "+" : "-";
    const pad = (n) => String(Math.abs(n)).padStart(2, "0");
    const offset = `${sign}${pad(offsetMin / 60)}${pad(offsetMin % 60)}`;

    const sapDate = `\/Date(${now.getTime()}${offset})\/`;

    const oData = {
      InspectionLot: sInspectionLot,
      InspLotUsageDecisionLevel: "L",
      InspectionLotQualityScore: "100",
      InspLotUsageDecisionCatalog: "3",
      SelectedCodeSetPlant: "1000",
      InspLotUsgeDcsnSelectedSet: "UD89",
      InspLotUsageDecisionCodeGroup: "UD89",
      InspectionLotUsageDecisionCode: "A",
      ChangedDateTime: sapDate,
    };

    return await callOData2_0({
      serviceName: "API_INSPECTIONLOT_SRV_0001",
      entityName: "A_InspLotUsageDecision",
      data: oData,
      method: "POST",
      language: "SK",
    });
  },

  convert: function (aR3Inspec) {
    const aMeassuredValues = [];

    const aLines = aR3Inspec.map((i) => i.InsValues);

    for (const line of aLines) {
      const parts = line.split(";").map((p) => p.trim());

      if (parts.length < 5) continue;

      const [material, batch, operation, name, value] = parts;

      const fixValue = value
        .replace(/\./g, "") // remove thousand separators
        .replace(",", "."); // decimal comma -> dot

      if (!Number(fixValue) > 0) continue;

      aMeassuredValues.push({
        Name: name,
        Value: fixValue || "",
        Operation: operation,
        InspPlanOperationInternalID: "",
      });
    }

    return aMeassuredValues;
  },

  createInspAndFillMeasuredValues: async function (aMigrStock) {
    const INSPECT_API = await await getService("API_INSPECTIONLOT_SRV_0001");
    const {
      A_InspectionLot,
      A_InspectionCharacteristic,
      A_InspectionOperation,
    } = INSPECT_API.entities;

    // create 89
    for (const oMigrStoc of aMigrStock) {
      const { Error, Result } = await module.exports.createControlBatch({
        FinalMaterial: oMigrStoc.MATNR,
        Plant: "1000",
        FinalBatch: oMigrStoc.Batch,
      });

      if (Error) {
        oMigrStoc.Error = true;
        const sMsg = `Chyba pri vytváraní KD pre šaržu ${oMigrStoc.Batch}`;
        console.log(sMsg);
        oMigrStoc.Message = sMsg;
        continue;
      }
    }

    // load all inspect for stock from R3
    for (const oMigrStoc of aMigrStock) {
      if (oMigrStoc.Error) continue;
      const aR3Inspec = await module.exports.getInsFromR3(oMigrStoc);

      if (!aR3Inspec.length) {
        oMigrStoc.Error = true;
        oMigrStoc.Message = `Nenašli sa žiadne dáta pre šaržu ${oMigrStoc.Batch}`;
      }

      // conver
      const aMeassuredValues = module.exports.convert(aR3Inspec);
      oMigrStoc.MeassuredValues = aMeassuredValues;
    }

    const aBatch = aMigrStock.filter((m) => !m.Error).map((m) => m.Batch);

    if (!aBatch.length) {
      return;
    }

    let aInspectionLots = await INSPECT_API.run(
      SELECT.from(A_InspectionLot, (i) => {
        i("*");
        i.to_InspectionLotWithStatus((s) => {
          s("*");
        });
      }).where({ Batch: { in: aBatch } }),
    );

    aInspectionLots = aInspectionLots.filter(
      (i) => i.to_InspectionLotWithStatus.InspLotStatusCanceled !== "X",
    );

    const aInspectionLotMap = [
      ...new Set(aInspectionLots.map((e) => e.InspectionLot)),
    ];

    // Načítam všetky kontrolne dávky
    const aCheckExist = await INSPECT_API.run(
      SELECT.from(A_InspectionCharacteristic, (i) => {
        i("*");
        i.to_InspResultValue((v) => {
          v("*");
        });
      }).where({
        InspectionLot: { in: aInspectionLotMap },
      }),
    );

    const aInsPlan = await INSPECT_API.run(
      SELECT.from(A_InspectionOperation).where({
        InspectionLot: { in: aInspectionLotMap },
      }),
    );

    const chunkSize = 5;

    for (let i = 0; i < aMigrStock.length; i += chunkSize) {
      const chunk = aMigrStock.slice(i, i + chunkSize);

      await Promise.all(
        chunk.map(async (oMigrStoc) => {
          if (oMigrStoc.Error) return;

          const resultFill = await module.exports.fillMeasuredValues(
            aInspectionLots,
            aCheckExist,
            aInsPlan,
            oMigrStoc,
          );

          if (resultFill.Error) {
            oMigrStoc.Error = true;
            oMigrStoc.Message = resultFill.Result;
            return;
          }

          const oCreateUsageDecision = await module.exports.createUsageDecision(
            resultFill.Result,
          );

          if (
            oCreateUsageDecision.Error &&
            !oCreateUsageDecision.Result.includes("existuje")
          ) {
            oMigrStoc.Error = true;
            oMigrStoc.Message = oCreateUsageDecision.Result;
          }
        }),
      );
    }

    // fill measured values
    /*     for (const oMigrStoc of aMigrStock) {
      if (oMigrStoc.Error) continue;

      const resultFill = await module.exports.fillMeasuredValues(
        aInspectionLots,
        aCheckExist,
        aInsPlan,
        oMigrStoc,
      );

      if (resultFill.Error) {
        oMigrStoc.Error = true;
        oMigrStoc.Message = resultFill.Result;
        continue;
      }

      const oCreateUsageDecision = await module.exports.createUsageDecision(
        resultFill.Result,
      );

      if (
        oCreateUsageDecision.Error &&
        !oCreateUsageDecision.Result.includes("existuje")
      ) {
        oMigrStoc.Error = true;
        oMigrStoc.Message = oCreateUsageDecision.Result;
      }
    } */
  },

  getControllBatchAttributes: async function (sEntryReelBatch) {
    const api = await getService("API_INSPECTIONLOT_SRV_0001");
    const {
      A_InspectionCharacteristic,
      A_InspectionResultValue,
      A_InspectionLot,
    } = api.entities;

    const resultInps = await api.run(
      SELECT.one("InspectionLot")
        .from(A_InspectionLot)
        .where({ Batch: sEntryReelBatch }),
    );

    if (!resultInps?.InspectionLot) return [];

    final_result = [];
    const resultInpsChar = await api.run(
      SELECT.from(A_InspectionCharacteristic, (item) => {
        item("*");
        item.to_InspResultValue((value) => {
          (value("InspectionValuationResult"),
            value("InspPlanOperationInternalID"),
            value("InspectionCharacteristic"),
            value("InspResultFrmtdMeasuredValue"));
        });
        item.to_InspSmplResult((value) => {
          value("*");
        });
      }).where({
        InspectionLot: resultInps.InspectionLot,
      }),
    );

    if (!resultInpsChar || !resultInpsChar.length)
      return { Error: true, Result: "Atribúty nenájdené" };

    return resultInpsChar || [];
  },

  getControllBatchForEntriesRoll: async function (sMaterial, aBatches) {
    const api = await getService("API_INSPECTIONLOT_SRV_0001");
    const {
      A_InspectionCharacteristic,
      A_InspectionResultValue,
      A_InspLotUsageDecision,
      A_InspectionLot,
    } = api.entities;

    const resultInps = await api.run(
      SELECT.from(A_InspectionLot, (head) => {
        head("*");
        head.to_InspectionLotWithStatus((status) => {
          status("*");
        });
      }).where({
        Material: sMaterial,
        Batch: { in: aBatches },
      }),
    );

    const aMapInspectionLot = [
      ...new Set(
        resultInps.filter((i) => i.InspectionLot).map((i) => i.InspectionLot),
      ),
    ];

    const resultUD = await api.run(
      SELECT.from(A_InspLotUsageDecision).where({
        InspectionLot: { in: aMapInspectionLot },
      }),
    );

    resultInps.forEach((resIns) => {
      const oRes = resultUD.find(
        (res) => res.InspectionLot === resIns.InspectionLot,
      );
      resIns.IsControllBatchCompl = oRes ? true : false;
    });

    return resultInps;

    if (!resultInps?.length) return [];

    const aInspectionLot = resultInps.map((ins) => ins.InspectionLot);

    const resultInpsChar = await api.run(
      SELECT.from(A_InspectionCharacteristic, (item) => {
        item("*");
      }).where({
        InspectionLot: { in: aInspectionLot },
      }),
    );

    if (!resultInpsChar || !resultInpsChar.length)
      return { Error: true, Result: "Atribúty nenájdené" };

    return resultInpsChar || [];
  },
};

module.exports = mainLogic;
