const cds = require("@sap/cds");

const {
  getCsrfTokenAndCookies,
  getKeyByValue,
  callOData,
  sleep,
} = require("../helper/commonFunction");
const { executeHttpRequest } = require("@sap-cloud-sdk/http-client");
const { getService } = require("../helper/serviceManager");

//const API_HAUN = await getService("HANDLINGUNIT_0001");
//const API_WHSE = await getService("CE_WHSEPHYSICALSTOCKPRODUCTS_0001");
//const API_PALET = await getService("YY1_REZ_PALETY_CDS_0001");
//const API_KORE = await getService("YY1_REZ_KOTUCE_REZANIA_CDS_0001");
//const API_KODC = await getService("YY1_REZ_KOD_CHYBY_TEXT_0001");
//const API_BATCH = await getService("API_BATCH_SRV");
//const API_CLASS = await getService("API_CLFN_CLASS_SRV_0001");
//const API_RESB = await getService("APIRESERVATIONDOCUMENT_0001");
//const API_CLPROD = await getService("API_CLFN_PRODUCT_SRV_0001");
//const API_WAR = await getService("WAREHOUSEAVAILABLESTOCK_0001");

const mainLogic = {
  //=====================================================================================================
  // Výrobné zakázky
  //=====================================================================================================
  getProductionOrder: async function (manufacturingOrder) {
    const API_PROR = await getService("API_PRODUCTION_ORDER_2_SRV");
    const { A_ProductionOrder_2 } = API_PROR.entities;

    return await API_PROR.run(
      SELECT.from(A_ProductionOrder_2, (po) => {
        po("ManufacturingOrder"),
          po("Material"),
          po("StorageLocation"),
          po("SalesOrder"),
          po("SalesOrderItem"),
          po("ProductionUnit"),
          po("TotalQuantity"),
          po("MfgOrderConfirmedYieldQty"),
          po("MRPController"),
          po("ManufacturingOrderType"),
          po("Plant");
        po.to_ProductionOrderComponent((component) => {
          component("Material"),
            component("Plant"),
            component("RequiredQuantity"),
            component("WithdrawnQuantity"),
            component("BaseUnit"),
            component("SalesOrder"),
            component("SalesOrderItem");
        });
        /*     po.to_ProductionOrderItem((item) => {
          item("ManufacturingOrderOperation");
        }); */
        po.to_ProductionOrderOperation((operation) => {
          operation("ManufacturingOrderOperation");
        });
        po.to_ProductionOrderStatus((status) => {
          status("StatusCode"), status("StatusName");
        });
      }).where({ ManufacturingOrder: manufacturingOrder })
    );
  },
  //=====================================================================================================
  //  Počiatočná kontrola výrobnej zakázky
  checkProductionOrder: function (req, oOrder, sManufacturingOrder) {
    //Existencia zakazky
    if (oOrder.length === 0) {
      return req.reject(400, "err_order_no_exist", { sManufacturingOrder });
    }
    const oProductionOrder = oOrder[0];

    //Kontrola typ zakazky
    const sOrderType = oProductionOrder.ManufacturingOrderType;
    if (sOrderType === "BOPP" || sOrderType === "ELFL")
      return req.reject(400, "err_order_type", {
        sOrderType,
        sManufacturingOrder,
      });

    //Kontrola disponent
    const sMRPController = oProductionOrder.MRPController; //doplniť
    const allowedControllers = ["FBO", "FEL", "PBO", "PEF", "001"];
    if (!allowedControllers.includes(sMRPController))
      return req.reject(400, "err_order_dispo", {
        sMRPController,
        sManufacturingOrder,
      });

    //Kontrola zak. stavy
    const aProductionOrderStatus = oProductionOrder.to_ProductionOrderStatus;
    const valuesToFind = new Set([
      "I0001",
      "I0045",
      "I0076",
      "I0046",
      "I0073",
      "I0077",
      "I0046",
      "I0012",
    ]);
    const result = aProductionOrderStatus.filter((item) =>
      valuesToFind.has(item.StatusCode)
    );

    //if (result.length > 0)
    //return req.reject(400, "err_order_stat", { sManufacturingOrder });
  },
  //=====================================================================================================
  // Material - info
  //=====================================================================================================
  getProduct: async function (product) {
    const API_PROD = await getService("API_PRODUCT_SRV_0001");
    const { A_Product } = API_PROD.entities;

    const response = await API_PROD.run(
      SELECT.from(A_Product).where({ Product: product })
    );
    return response;
  },
  //=====================================================================================================
  //Získanie materialu so zakl. mer. jednotkami
  getProductUnitsOfMeasure: async function (product) {
    const API_PROD = await getService("API_PRODUCT_SRV_0001");
    const { A_ProductUnitsOfMeasure } = API_PROD.entities;

    const response = await API_PROD.run(
      SELECT.from(A_ProductUnitsOfMeasure).where({ Product: product })
    );
    return response;
  },
  //=====================================================================================================
  //Získanie materialu s alternativnými jednotkami
  getProductInfoWithUnits: async function (product) {
    const API_PROD = await getService("API_PRODUCT_SRV_0001");
    const { A_Product } = API_PROD.entities;

    const response = await API_PROD.run(
      SELECT.from(A_Product, (pr) => {
        pr("Product");
        pr("ProductType"),
          pr.to_ProductUnitsOfMeasure((units) => {
            units("AlternativeUnit"),
              units("QuantityNumerator"),
              units("QuantityDenominator");
          }),
          pr.to_Description((desc) => {
            desc("Language"), desc("ProductDescription");
          });
      }).where({ Product: product })
    );
    return response;
  },
  //=====================================================================================================
  // Material - zásoby na šaržiach
  //=====================================================================================================
  getMaterialStock: async function (material) {
    const API_MAST = await getService("API_MATERIAL_STOCK_SRV");
    const { A_MatlStkInAcctMod } = API_MAST.entities;

    const aMatStock = await API_MAST.run(
      SELECT.from(A_MatlStkInAcctMod, (mat) => {
        mat("Material"),
          mat("Batch"),
          mat("Plant"),
          mat("StorageLocation"),
          mat("MaterialBaseUnit"),
          mat("MatlWrhsStkQtyInMatlBaseUnit"),
          mat("SDDocument"),
          mat("SDDocumentItem"),
          mat("*");
        /*    mat.to_MaterialSerialNumber((sth) => {
            sth("*"); */
      }).where({
        Material: material,
        MatlWrhsStkQtyInMatlBaseUnit: { ">": "0" },
      })
    );

    const api_whbs = await getService("CE_WHSEPHYSICALSTOCKPRODUCTS_0001");
    const { WarehousePhysicalStockProducts } = api_whbs.entities;

    const resultWHP = await api_whbs.run(
      SELECT.from(WarehousePhysicalStockProducts).where({
        Product: material,
      })
    );

    const API_WHRES = await getService("WAREHOUSEAVAILABLESTOCK_0001");
    const { WarehouseAvailableStock } = API_WHRES.entities;

    const aMatWHStock = await API_WHRES.run(
      SELECT.from(WarehouseAvailableStock).where({
        Product: material /* , AvailableEWMStockQty: { ">": "0" }  */,
      })
    );

    let finalResult = aMatWHStock.map((ewm) => {
      const ewmQty = Number(ewm.AvailableEWMStockQty ?? 0);

      const im = aMatStock.find(
        (stock) =>
          stock.Batch === ewm.Batch &&
          Number(stock.MatlWrhsStkQtyInMatlBaseUnit ?? 0) === ewmQty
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
        })
    );
    return aMatStock;
  },

  getStorageBin: async function () {
    const API_SKMAP = await getService("YY1_SKLADYMAPOVANIEAPI_CDS_0001");
    const { YY1_SkladyMapovanieAPI } = API_SKMAP.entities;

    //Storage location
    const resultMapovanie = await API_SKMAP.run(
      SELECT.from(YY1_SkladyMapovanieAPI).where({
        StorageLocation: { in: ["2600"] },
      })
    );
    const api_whbs = await getService("CE_WHSEPHYSICALSTOCKPRODUCTS_0001");
    const { WarehousePhysicalStockProducts } = api_whbs.entities;

    const resultMapovanie2 = await api_whbs.run(
      SELECT.from(WarehousePhysicalStockProducts).where({
        Product: "600000011",
      })
    );

    return resultMapovanie2;
  },
  //=====================================================================================================
  // Správa Handling Unit - palety, packID a pod.
  //=====================================================================================================
  getHandlingUnit: async function (ahandlingUnitExternalIDs) {
    const API_HAUN = await getService("HANDLINGUNIT_0001");
    const { HandlingUnit } = API_HAUN.entities;

    return await API_HAUN.run(
      SELECT.from(HandlingUnit, (po) => {
        po("*");
        po._HandlingUnitItem((item) => {
          item("*");
        });
      }).where({
        HandlingUnitExternalID: { in: ahandlingUnitExternalIDs },
      })
    );
  },
  //========================================================================================================
  // Vytvorenie HU - palety/packID
  createHandlingUnit: async function (entryData, req) {
    const data = {
      Warehouse: entryData.Warehouse,
      PackagingMaterial: entryData.PackagingMaterial,
      StorageBin: entryData.StorageBin,
    };

    const { Error, Result } = await callOData({
      serviceName: "HANDLINGUNIT_0001",
      entityName: "HandlingUnit",
      method: "POST",
      data,
    });

    if (Error) {
      req.reject(400, Result);
    }

    return Result.HandlingUnitExternalID;

    /* const filledHeaders = await getCsrfTokenAndCookies(
      "HANDLINGUNIT_0001",
      "HandlingUnit"
    );
         const data = {
      Warehouse: "2750",
      //HandlingUnitExternalID: "",
      PackagingMaterial: "PMPALLET",
      StorageBin: "GR-AREA",
    }; 

    const data = {
      Warehouse: entryData.Warehouse,
      PackagingMaterial: entryData.PackagingMaterial,
      StorageBin: entryData.StorageBin,
    };

    try {
      const result = await executeHttpRequest(
        {
          destinationName:
            cds.requires.HANDLINGUNIT_0001.credentials.destination,
        },
        {
          method: "POST",
          url:
            cds.requires.HANDLINGUNIT_0001.credentials.path + `/HandlingUnit`,
          headers: filledHeaders,
          data: data,
        }
      );
      return result.data.HandlingUnitExternalID;
    } catch (error) {
      const errorMsg = error.response?.data?.error?.message?.value;
      // cds.localize("messages", "err_unknown");
      req.reject(400, errorMsg);
    } */
  },
  //========================================================================================================
  // Získanie StockItemUUID - vstup material a šarža
  getWhsePhyStByProdForMat: async function (param) {
    try {
      const API_WHSE = await getService("CE_WHSEPHYSICALSTOCKPRODUCTS_0001");
      const { WarehousePhysicalStockProducts } = API_WHSE.entities;

      const result = await API_WHSE.run(
        SELECT.one("*")
          .from(WarehousePhysicalStockProducts)
          .where({ Product: param.FinalMaterial, Batch: param.FinalBatch })
      );

      if (result?.StockItemUUID) {
        return { Error: false, Result: result };
      }

      return { Error: true, Result: "Zásoba neexistuje" };
    } catch (error) {
      const errorMsg = error.response?.data?.error?.message?.value;
      return { Error: true, Result: errorMsg };
    }
  },

  getWhsePhyStByProd: async function (param) {
    try {
      const API_WHSE = await getService("CE_WHSEPHYSICALSTOCKPRODUCTS_0001");
      const { WarehousePhysicalStockProducts } = API_WHSE.entities;

      const result = await API_WHSE.run(
        SELECT.one("*")
          .from(WarehousePhysicalStockProducts)
          .where({ Product: param.FinalMaterial, Batch: param.FinalBatch })
      );

      if (result?.StockItemUUID) {
        return { Error: false, Result: result.StockItemUUID };
      }

      return { Error: true, Result: "StockItemUUID neexistuje" };
    } catch (error) {
      const errorMsg = error.response?.data?.error?.message?.value;
      return { Error: true, Result: errorMsg };
    }
  },
  //========================================================================================================
  // Zabalenie materialu do HU
  createHandlingUnitItem: async function (param, EWMWarehouse) {
    const filledHeaders = await getCsrfTokenAndCookies(
      "HANDLINGUNIT_0001",
      "HandlingUnitItem"
    );
    const data = {
      Warehouse: EWMWarehouse, //param.Warehouse,
      HandlingUnitExternalID: param.PackID ? param.PackID : param.HandlingUnit,
      StockItemUUID: param.StockItemUUID,
      HandlingUnitQuantity: 1,
      HandlingUnitQuantityUnit: "KG",
      HandlingUnitAltUnitOfMeasure: "KG",
      //HandlingUnitRefDocumentItem: "000010"
      //StorageBin: "GR-AREA",
      //EWMResource: "RES1"
    };

    try {
      const result = await executeHttpRequest(
        {
          destinationName:
            cds.requires.HANDLINGUNIT_0001.credentials.destination,
        },
        {
          method: "POST",
          url:
            cds.requires.HANDLINGUNIT_0001.credentials.path +
            `/HandlingUnitItem`,
          headers: filledHeaders,
          data: data,
        }
      );
      return { Error: false, Result: result.data };
    } catch (error) {
      const errorMsg = error.response?.data?.error?.message;
      return { Error: true, Result: errorMsg };
    }
  },
  //========================================================================================================
  //Zabalenie materialu do HU - zmena materialu a šarže na StockUUID a následne balenie
  createHandlingUnitItemWithWhse: async function (data, EWMWarehouse) {
    //načítaj StockUUID
    const responseWhse = await mainLogic.getWhsePhyStByProd(data);
    if (responseWhse.Error) return responseWhse;
    if (!responseWhse.Result)
      return { Error: true, Result: "Prázdne StockUUID" };
    data.StockItemUUID = responseWhse.Result;

    //zabaľ
    return await mainLogic.createHandlingUnitItem(data, EWMWarehouse);
  },
  packingHandlingUnitsInHandlingUnit: async function (
    sParentHandlingUnit,
    sHandlingUnits,
    sWarehouse
  ) {
    //X-CSRF-Token: kF1uaxWzKBzvw8_6BXafug==
    //POST <host>/sap/opu/odata4/sap/api_handlingunit/srvd_a2x/sap/handlingunit/0001/HandlingUnit(HandlingUnitExternalID='800437300',Warehouse='1050')/SAP__self.RepackHandlingUnitHeader
    const filledHeaders = await getCsrfTokenAndCookies(
      "HANDLINGUNIT_0001",
      "HandlingUnit"
    );

    const data = {
      ParentHandlingUnitNumber: sParentHandlingUnit,
    };
    filledHeaders["If-Match"] = "*";

    try {
      const result = await executeHttpRequest(
        {
          destinationName:
            cds.requires.HANDLINGUNIT_0001.credentials.destination,
        },
        {
          method: "POST",
          url:
            cds.requires.HANDLINGUNIT_0001.credentials.path +
            `/HandlingUnit(HandlingUnitExternalID='${sHandlingUnits}',Warehouse='${sWarehouse}')/SAP__self.RepackHandlingUnitHeader`,
          headers: filledHeaders,
          data: data,
        }
      );
      return { Error: false, Result: result.status };
    } catch (error) {
      const errorMsg = error.response?.data?.error?.message?.value;
      return { Error: true, Result: errorMsg };
    }
  },
  deleteHandlingUnit: async function (param, req) {
    const filledHeaders = await getCsrfTokenAndCookies(
      "HANDLINGUNIT_0001",
      "HandlingUnit"
    );
    filledHeaders["If-Match"] = "*";
    try {
      const result = await executeHttpRequest(
        {
          destinationName:
            cds.requires.HANDLINGUNIT_0001.credentials.destination,
        },
        {
          method: "DELETE",
          url:
            cds.requires.HANDLINGUNIT_0001.credentials.path +
            `/HandlingUnit(HandlingUnitExternalID='${param.HandlingUnitExternalID}',Warehouse='${param.Warehouse}')`,
          headers: filledHeaders,
        }
      );
      return result.status;
    } catch (error) {
      const errorMsg = error.response?.data?.error?.message?.value;
      req.reject(400, errorMsg);
    }
  },
  //=====================================================================================================
  // Vytvorenie šarží - vstup pole materialov, v prípade potreby použitia pridať závod
  //=====================================================================================================
  createBatches: async function (materials, req) {
    const filledHeaders = await getCsrfTokenAndCookies(
      "API_BATCH_SRV",
      "Batch"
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
        }
      );
      //POTREBNĚ NAHRADIT
      //const messages = await extractMessages(result.data);

      return messages.data;
    } catch (error) {
      const errorMsg = error.response?.data?.error?.message?.value;
      req.reject(400, errorMsg);
    }
  },
  //=====================================================================================================
  // Vytvorenie jednej šarže - vstup jeden material a závod
  createBatch: async function (material, plant) {
    const filledHeaders = await getCsrfTokenAndCookies(
      "API_BATCH_SRV",
      "Batch"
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
        }
      );
      return { Error: false, Result: result.data.d.Batch };
    } catch (error) {
      const errorMsg = error.response?.data?.error?.message?.value;
      return { Error: true, Result: errorMsg };
    }
  },

  //=====================================================================================================
  // Evidencia - value help
  getOperators: async function () {
    const API_OPER = await getService("YY1_REZ_OPERATOR_CDS_0001");
    const { YY1_REZ_OPERATOR } = API_OPER.entities;

    return await API_OPER.run(SELECT.from(YY1_REZ_OPERATOR));
  },

  getMachines: async function () {
    const API_MACH = await getService("YY1_REZ_STROJ_CDS_0001");
    const { YY1_REZ_STROJ } = API_MACH.entities;
    const API_SKMAP = await getService("YY1_SKLADYMAPOVANIEAPI_CDS_0001");
    const { YY1_SkladyMapovanieAPI } = API_SKMAP.entities;

    //Volanie BO stroje
    const resultStroje = await API_MACH.run(
      SELECT("ENGID", "RZTYP", "SAP_Description").from(YY1_REZ_STROJ)
    );
    //id
    const binsFromStroje = [...new Set(resultStroje.map((item) => item.ENGID))];

    //Storage location
    const resultMapovanie = await API_SKMAP.run(
      SELECT.from(YY1_SkladyMapovanieAPI).where({
        EWMStorageBin: { in: binsFromStroje },
      })
    );

    const aBinWithOutIn = [];
    for (const bin of binsFromStroje) {
      aBinWithOutIn.push(bin);
      aBinWithOutIn.push(`${bin}-IN`);
      aBinWithOutIn.push(`${bin}-OUT`);
    }

    const API_WHSE = await getService("WAREHOUSESTORAGEBIN_0001");
    const { WarehouseStorageBin } = API_WHSE.entities;
    const aBinInfo = await API_WHSE.run(
      SELECT("EWMStorageType", "EWMStorageBin", "EWMWarehouse")
        .from(WarehouseStorageBin)
        .where({
          EWMStorageBin: { in: aBinWithOutIn },
        })
    );

    //filtrovanie EWMStorageType === EWMAvailabilityGroup
    /*  const filterStorageLoc = Object.values(
      resultMapovanie
        .filter((item) => {
          // EWMStorageType musí začínať na Z
          if (!item.EWMStorageType?.startsWith("Z")) return false;

          // odstráň Z a porovnaj s AvailabilityGroup
          const stripped = item.EWMStorageType.slice(1); // napr. "003"
          return stripped === item.EWMAvailabilityGroup;
        })
        .reduce((acc, item) => {
          // zober len prvý výskyt StorageBinu
          if (!acc[item.EWMStorageBin]) {
            acc[item.EWMStorageBin] = item;
          }
          return acc;
        }, {})
    ); */

    //priradenie storage location
    resultStroje.forEach((res) => {
      const binIn = aBinInfo.find(
        (bin) => bin.EWMStorageBin === `${res.ENGID}-IN`
      );
      const binOut = aBinInfo.find(
        (bin) => bin.EWMStorageBin === `${res.ENGID}-OUT`
      );

      res.IN = {
        Bin: binIn?.EWMStorageBin || null,
        Type: binIn?.EWMStorageType || null,
        Warehouse: binIn?.EWMWarehouse || null,
        AvailabilityGroup: binIn?.EWMAvailabilityGroup || null,
      };

      res.OUT = {
        Bin: binOut?.EWMStorageBin || null,
        Type: binOut?.EWMStorageType || null,
        Warehouse: binOut?.EWMWarehouse || null,
        AvailabilityGroup: binOut?.EWMAvailabilityGroup || null,
      };

      // napr. StorageLocation nastavíš podľa BINU (napr. IN)
      res.StorageLocation = binIn?.EWMWarehouse || null;
    });

    return resultStroje;
  },

  //=====================================================================================================
  // Číselník pre kód chyby v položkách
  getErrorCode: async function () {
    const API_KODC = await getService("YY1_REZ_KOD_CHYBY_TEXT_0001");
    return await API_KODC.run(SELECT.from(YY1_REZ_KOD_CHYBY));
  },

  //=====================================================================================================
  //Spätné hlásenie - backUP
  /*   createDocumentConfirm: async function (entryItem) {
    const filledHeaders = await getCsrfTokenAndCookies(
      "API_PROD_ORDER_CONFIRMATION_2_SRV",
      "ProdnOrdConf2"
    );

    const resultConfProposal = await executeHttpRequest(
      {
        destinationName:
          cds.requires.API_PROD_ORDER_CONFIRMATION_2_SRV.credentials
            .destination,
      },
      {
        method: "POST",
        url:
          cds.requires.API_PROD_ORDER_CONFIRMATION_2_SRV.credentials.path +
          `/GetConfProposal?OrderID='${entryItem.ManufacturingOrder}'&OrderOperation='${entryItem.ManufacturingOrderOperation}'&Sequence='0'&ActivityIsToBeProposed=true&DateAndTimeIsToBeProposed=true&ConfirmationYieldQuantity=${entryItem.ConfirmationYieldQuantity}`,
        headers: filledHeaders,
      }
    );

    const resultGdsMvt = await executeHttpRequest(
      {
        destinationName:
          cds.requires.API_PROD_ORDER_CONFIRMATION_2_SRV.credentials
            .destination,
      },
      {
        method: "POST",
        url:
          cds.requires.API_PROD_ORDER_CONFIRMATION_2_SRV.credentials.path +
          `/GetGdsMvtProposal?OrderID='${entryItem.ManufacturingOrder}'&OrderOperation='${entryItem.ManufacturingOrderOperation}'&Sequence='0'&ActivityIsToBeProposed=true&DateAndTimeIsToBeProposed=true&ConfirmationYieldQuantity=${entryItem.ConfirmationYieldQuantity}`,
        headers: filledHeaders,
      }
    );
    const GetConfProposal = resultConfProposal.data.d.GetConfProposal;
    const GdsMvtProposal = resultGdsMvt.data.d.results;

    const now = new Date();
    const futureDate = new Date(now);
    futureDate.setFullYear(now.getFullYear() + 1);

    const executionDate = futureDate.toISOString().split("T")[0] + "T00:00:00";

    const to_ProdnOrdConfMatlDocItm = GdsMvtProposal.map((item) => ({
      ConfirmationGroup: GetConfProposal.ConfirmationGroup,
      ConfirmationCount: GetConfProposal.ConfirmationCount,
      MaterialDocument: item?.MaterialDocument ?? "",
      MaterialDocumentItem: item?.MaterialDocumentItem ?? "",
      MaterialDocumentYear: item?.MaterialDocumentYear ?? "",
      OrderType: item?.OrderType ?? "",
      OrderID: item?.OrderID ?? "",
      OrderItem: item?.OrderItem ?? "",
      ManufacturingOrderCategory: item?.ManufacturingOrderCategory ?? "",
      Material: item?.Material ?? "",
      Plant: item?.Plant ?? "",
      Reservation: item?.Reservation ?? "",
      ReservationItem: item?.ReservationItem ?? "",
      StorageLocation:
        item?.GoodsMovementType === "101"
          ? item?.StorageLocation
          : entryItem.StorageLocation,
      ProductionSupplyArea: item?.ProductionSupplyArea ?? "",
      Batch:
        item?.GoodsMovementType === "101"
          ? entryItem.FinalBatch
          : entryItem.EntryBatch,
      InventoryValuationType: item?.InventoryValuationType ?? "",
      GoodsMovementType: item?.GoodsMovementType ?? "",
      GoodsMovementReasonCode: item?.GoodsMovementReasonCode ?? "",
      GoodsMovementRefDocType: item?.GoodsMovementRefDocType ?? "",
      InventoryUsabilityCode: item?.InventoryUsabilityCode ?? "",
      InventorySpecialStockType: item?.InventorySpecialStockType ?? "",
      SalesOrder: item?.SalesOrder ?? "",
      SalesOrderItem: item?.SalesOrderItem ?? "",
      WBSElementExternalID: item?.WBSElementExternalID ?? "",
      Supplier: item?.Supplier ?? "",
      Customer: item?.Customer ?? "",
      ReservationIsFinallyIssued: item?.ReservationIsFinallyIssued ?? "",
      IsCompletelyDelivered: item?.IsCompletelyDelivered ?? "",
      ShelfLifeExpirationDate:
        item?.GoodsMovementType === "101" ? executionDate : null,
      ManufactureDate: null,
      StorageType: item?.StorageType ?? "",
      StorageBin: item?.StorageBin ?? "",
      MaterialDocumentItemText: item?.MaterialDocumentItemText ?? "",
      EntryUnit: item?.EntryUnit ?? "",
      EntryUnitISOCode: item?.EntryUnitISOCode ?? "",
      EntryUnitSAPCode: item?.EntryUnitSAPCode ?? "",
      QuantityInEntryUnit: item?.QuantityInEntryUnit ?? "",
    }));

    const final = {
      ConfirmationGroup: GetConfProposal.ConfirmationGroup,
      ConfirmationCount: GetConfProposal.ConfirmationCount,
      OrderID: GetConfProposal.OrderID,
      Sequence: GetConfProposal.Sequence,
      OrderOperation: GetConfProposal.OrderOperation,
      OrderSuboperation: GetConfProposal.OrderSuboperation,
      OrderType: GetConfProposal.OrderType,
      OrderOperationInternalID: GetConfProposal.OrderOperationInternalID,
      ConfirmationText: GetConfProposal.ConfirmationText || "",
      Language: GetConfProposal.Language,
      Material: GetConfProposal.Material,
      OrderPlannedTotalQty: GetConfProposal.OrderPlannedTotalQty,
      ProductionUnit: GetConfProposal.ProductionUnit,
      FinalConfirmationType: GetConfProposal.FinalConfirmationType,
      IsFinalConfirmation: GetConfProposal.IsFinalConfirmation,
      OpenReservationsIsCleared: GetConfProposal.OpenReservationsIsCleared,
      IsReversed: GetConfProposal.IsReversed,
      IsReversal: GetConfProposal.IsReversal,
      APIConfHasNoGoodsMovements: GetConfProposal.APIConfHasNoGoodsMovements,
      OrderConfirmationRecordType: GetConfProposal.OrderConfirmationRecordType,
      ConfirmationEntryDate: null,
      ConfirmationEntryTime: GetConfProposal.ConfirmationEntryTime,
      EnteredByUser: GetConfProposal.EnteredByUser,
      LastChangeDate: null,
      LastChangedByUser: GetConfProposal.LastChangedByUser,
      ConfirmationExternalEntryDate: null,
      ConfirmationExternalEntryTime:
        GetConfProposal.ConfirmationExternalEntryTime,
      ExternalSystemConfirmation:
        GetConfProposal.ExternalSystemConfirmation ||
        "00000000-0000-0000-0000-000000000000",
      EnteredByExternalUser: GetConfProposal.EnteredByExternalUser,
      Plant: GetConfProposal.Plant,
      WorkCenterTypeCode: GetConfProposal.WorkCenterTypeCode,
      WorkCenter: GetConfProposal.WorkCenter,
      CapacityCategoryCode: GetConfProposal.CapacityCategoryCode || "",
      CapacityRequirementSplit: parseInt(
        GetConfProposal.CapacityRequirementSplit
      ),
      Personnel: GetConfProposal.Personnel || 0,
      TimeRecording: GetConfProposal.TimeRecording,
      EmployeeWageType: GetConfProposal.EmployeeWageType || "",
      EmployeeWageGroup: GetConfProposal.EmployeeWageGroup || "",
      BreakDurationUnit: GetConfProposal.BreakDurationUnit || "",
      BreakDurationUnitISOCode: GetConfProposal.BreakDurationUnitISOCode || "",
      BreakDurationUnitSAPCode: GetConfProposal.BreakDurationUnitSAPCode || "",
      ConfirmedBreakDuration: GetConfProposal.ConfirmedBreakDuration || 0.0,
      EmployeeSuitability: GetConfProposal.EmployeeSuitability || "",
      NumberOfEmployees: GetConfProposal.NumberOfEmployees || 0.0,
      PostingDate: GetConfProposal.PostingDate || "",
      ConfirmedExecutionStartDate:
        GetConfProposal.ConfirmedExecutionStartDate || "",
      ConfirmedExecutionStartTime:
        GetConfProposal.ConfirmedExecutionStartTime || "PT00H00M00S",
      ConfirmedSetupEndDate: null,
      ConfirmedSetupEndTime: "PT00H00M00S",
      ConfirmedProcessingStartDate: null,
      ConfirmedProcessingStartTime: "PT00H00M00S",
      ConfirmedProcessingEndDate: null,
      ConfirmedProcessingEndTime: "PT00H00M00S",
      ConfirmedTeardownStartDate: null,
      ConfirmedTeardownStartTime: "PT00H00M00S",
      ConfirmedExecutionEndDate:
        GetConfProposal.ConfirmedExecutionEndDate || null,
      ConfirmedExecutionEndTime:
        GetConfProposal.ConfirmedExecutionEndTime || "PT00H00M00S",
      ConfirmationUnit: GetConfProposal.ConfirmationUnit,
      ConfirmationUnitISOCode: GetConfProposal.ConfirmationUnitISOCode,
      ConfirmationUnitSAPCode: GetConfProposal.ConfirmationUnitSAPCode,
      ConfirmationYieldQuantity: GetConfProposal.ConfirmationYieldQuantity,
      ConfirmationScrapQuantity: GetConfProposal.ConfirmationScrapQuantity,
      ConfirmationReworkQuantity: GetConfProposal.ConfirmationReworkQuantity,
      VarianceReasonCode: GetConfProposal.VarianceReasonCode || "",
      OpWorkQuantityUnit1: GetConfProposal.OpWorkQuantityUnit1 || "",
      WorkQuantityUnit1ISOCode: GetConfProposal.WorkQuantityUnit1ISOCode || "",
      WorkQuantityUnit1SAPCode: GetConfProposal.WorkQuantityUnit1SAPCode || "",
      OpConfirmedWorkQuantity1: GetConfProposal.OpConfirmedWorkQuantity1 || 0.0,
      NoFurtherOpWorkQuantity1IsExpd:
        GetConfProposal.NoFurtherOpWorkQuantity1IsExpd || false,
      OpWorkQuantityUnit2: GetConfProposal.OpWorkQuantityUnit2 || "",
      WorkQuantityUnit2ISOCode: GetConfProposal.WorkQuantityUnit2ISOCode || "",
      WorkQuantityUnit2SAPCode: GetConfProposal.WorkQuantityUnit2SAPCode || "",
      OpConfirmedWorkQuantity2: GetConfProposal.OpConfirmedWorkQuantity2 || 0.0,
      NoFurtherOpWorkQuantity2IsExpd:
        GetConfProposal.NoFurtherOpWorkQuantity2IsExpd || null,
      OpWorkQuantityUnit3: GetConfProposal.OpWorkQuantityUnit3 || "",
      WorkQuantityUnit3ISOCode: GetConfProposal.WorkQuantityUnit3ISOCode || "",
      WorkQuantityUnit3SAPCode: GetConfProposal.WorkQuantityUnit3SAPCode || "",
      OpConfirmedWorkQuantity3: GetConfProposal.OpConfirmedWorkQuantity3 || 0.0,
      NoFurtherOpWorkQuantity3IsExpd:
        GetConfProposal.NoFurtherOpWorkQuantity3IsExpd || false,
      OpWorkQuantityUnit4: GetConfProposal.OpWorkQuantityUnit4 || "",
      WorkQuantityUnit4ISOCode: GetConfProposal.WorkQuantityUnit4ISOCode || "",
      WorkQuantityUnit4SAPCode: GetConfProposal.WorkQuantityUnit4SAPCode || "",
      OpConfirmedWorkQuantity4: GetConfProposal.OpConfirmedWorkQuantity4 || 0.0,
      NoFurtherOpWorkQuantity4IsExpd:
        GetConfProposal.NoFurtherOpWorkQuantity4IsExpd || false,
      OpWorkQuantityUnit5: GetConfProposal.OpWorkQuantityUnit5 || "",
      WorkQuantityUnit5ISOCode: GetConfProposal.WorkQuantityUnit5ISOCode || "",
      WorkQuantityUnit5SAPCode: GetConfProposal.WorkQuantityUnit5SAPCode || "",
      OpConfirmedWorkQuantity5: GetConfProposal.OpConfirmedWorkQuantity5 || 0.0,
      NoFurtherOpWorkQuantity5IsExpd:
        GetConfProposal.NoFurtherOpWorkQuantity5IsExpd || false,
      OpWorkQuantityUnit6: GetConfProposal.OpWorkQuantityUnit6 || "",
      WorkQuantityUnit6ISOCode: GetConfProposal.WorkQuantityUnit6ISOCode || "",
      WorkQuantityUnit6SAPCode: GetConfProposal.WorkQuantityUnit6SAPCode || "",
      OpConfirmedWorkQuantity6: GetConfProposal.OpConfirmedWorkQuantity6 || 0.0,
      NoFurtherOpWorkQuantity6IsExpd:
        GetConfProposal.NoFurtherOpWorkQuantity6IsExpd || false,
      BusinessProcessEntryUnit: GetConfProposal.BusinessProcessEntryUnit || "",
      BusProcessEntrUnitISOCode:
        GetConfProposal.BusProcessEntrUnitISOCode || "",
      BusProcessEntryUnitSAPCode:
        GetConfProposal.BusProcessEntryUnitSAPCode || "",
      BusinessProcessConfirmedQty:
        GetConfProposal.BusinessProcessConfirmedQty || 0.0,
      NoFurtherBusinessProcQtyIsExpd:
        GetConfProposal.NoFurtherBusinessProcQtyIsExpd || false,
      to_ProdnOrdConfMatlDocItm: to_ProdnOrdConfMatlDocItm,
    };

    try {
      const resultCreate = await executeHttpRequest(
        {
          destinationName:
            cds.requires.API_PROD_ORDER_CONFIRMATION_2_SRV.credentials
              .destination,
        },
        {
          method: "POST",
          url:
            cds.requires.API_PROD_ORDER_CONFIRMATION_2_SRV.credentials.path +
            "/ProdnOrdConf2",
          headers: filledHeaders,
          data: final,
        }
      );
      return {
        Error: false,
        Result: resultCreate.data.d,
      };
    } catch (error) {
      const errorMsg = error.response?.data?.error?.message?.value;
      return {
        Error: true,
        Result: errorMsg,
      };
    }
  }, */
  createDocumentConfirm: async function (aItems) {
    const filledHeaders = await getCsrfTokenAndCookies(
      "API_PROD_ORDER_CONFIRMATION_2_SRV",
      "ProdnOrdConf2"
    );

    let to_ProdnOrdConfMatlDocItm = [];
    let sumQuantity = aItems.reduce((sum, item) => {
      return sum + Number(item.Quantity || 0);
    }, 0);

    let paramProposal;
    if (aItems[0].OperationCode === "2") {
      paramProposal = `/GetConfProposal?OrderID='${aItems[0].ManufacturingOrder}'&OrderOperation='${aItems[0].ManufacturingOrderOperation}'&Sequence='0'&ActivityIsToBeProposed=true&DateAndTimeIsToBeProposed=true&ConfirmationScrapQuantity=${sumQuantity}`;
    } else {
      paramProposal = `/GetConfProposal?OrderID='${aItems[0].ManufacturingOrder}'&OrderOperation='${aItems[0].ManufacturingOrderOperation}'&Sequence='0'&ActivityIsToBeProposed=true&DateAndTimeIsToBeProposed=true&Quantity=${sumQuantity}`;
    }

    let resultConfProposal;
    try {
      resultConfProposal = await executeHttpRequest(
        {
          destinationName:
            cds.requires.API_PROD_ORDER_CONFIRMATION_2_SRV.credentials
              .destination,
        },
        {
          method: "POST",
          url:
            cds.requires.API_PROD_ORDER_CONFIRMATION_2_SRV.credentials.path +
            paramProposal,
          headers: filledHeaders,
        }
      );
    } catch (error) {
      const errorMsg = error.response?.data?.error?.message?.value;
      return {
        Error: true,
        Result: errorMsg,
      };
    }

    const GetConfProposal = resultConfProposal.data.d.GetConfProposal;

    for (const item of aItems) {
      let paramGdsMvtProp;
      if (item.Operation === "2") {
        paramGdsMvtProp = `/GetGdsMvtProposal?OrderID='${item.ManufacturingOrder}'&OrderOperation='${item.ManufacturingOrderOperation}'&Sequence='0'&ActivityIsToBeProposed=true&DateAndTimeIsToBeProposed=true&ConfirmationScrapQuantity=${item.Quantity}`;
      } else {
        paramGdsMvtProp = `/GetGdsMvtProposal?OrderID='${item.ManufacturingOrder}'&OrderOperation='${item.ManufacturingOrderOperation}'&Sequence='0'&ActivityIsToBeProposed=true&DateAndTimeIsToBeProposed=true&Quantity=${item.Quantity}`;
      }

      const resultGdsMvt = await executeHttpRequest(
        {
          destinationName:
            cds.requires.API_PROD_ORDER_CONFIRMATION_2_SRV.credentials
              .destination,
        },
        {
          method: "POST",
          url:
            cds.requires.API_PROD_ORDER_CONFIRMATION_2_SRV.credentials.path +
            paramGdsMvtProp,
          headers: filledHeaders,
        }
      );
      const aGdsMvtProposal = resultGdsMvt.data.d.results;
      const sCharIDForTriedPoj = await mainLogic.getCharIDForTriedPoj();
      let sMatDut, sMatOdpadSprac, sMatOdpadPredaj;

      await mainLogic.getCharcValueTriedPoj(
        aGdsMvtProposal,
        sCharIDForTriedPoj
      );

      for (const oGdsMvt of aGdsMvtProposal) {
        switch (oGdsMvt.TRIEDIACI_POJEM) {
          case "DUTINKA":
          case "DUTI":
            sMatDut = oGdsMvt.Material;
            break;
          case "ODP_SPRAC": //odpad sprac
            sMatOdpadSprac = oGdsMvt.Material;
            break;
          case "ODP_PREDAJ": //odpad pred
            sMatOdpadPredaj = oGdsMvt.Material;
            break;
        }
      }
      const bMetaliza = false;
      let selectedMaterials = new Set();

      switch (item.OperationCode) {
        case "1": // final
        case "4": // polotovar
          selectedMaterials = new Set([
            item.FinalMaterial,
            item.EntryMaterial,
            sMatDut,
          ]);
          break;

        case "2": // odpad
          selectedMaterials = new Set([
            sMatOdpadPredaj ? sMatOdpadPredaj : sMatOdpadSprac,
            item.EntryMaterial,
            sMatDut,
          ]);
          break;
      }

      // Finálny výber pohybov
      const aFinalGdsMvtProposal = aGdsMvtProposal.filter((gdsMvt) =>
        selectedMaterials.has(gdsMvt.Material)
      );

      const now = new Date();
      const futureDate = new Date(now);
      futureDate.setFullYear(now.getFullYear() + 1);

      const executionDate =
        futureDate.toISOString().split("T")[0] + "T00:00:00";

      const docs = aFinalGdsMvtProposal.map((docItem) => ({
        ConfirmationGroup: GetConfProposal.ConfirmationGroup,
        ConfirmationCount: GetConfProposal.ConfirmationCount,
        MaterialDocument: docItem?.MaterialDocument ?? "",
        MaterialDocumentItem: docItem?.MaterialDocumentItem ?? "",
        MaterialDocumentYear: docItem?.MaterialDocumentYear ?? "",
        OrderType: docItem?.OrderType ?? "",
        OrderID: docItem?.OrderID ?? "",
        OrderItem: docItem?.OrderItem ?? "",
        ManufacturingOrderCategory: docItem?.ManufacturingOrderCategory ?? "",
        Material: docItem?.Material ?? "",
        Plant: docItem?.Plant ?? "",
        Reservation: docItem?.Reservation ?? "",
        ReservationItem: docItem?.ReservationItem ?? "",
        StorageLocation:
          docItem?.GoodsMovementType === "101"
            ? docItem?.StorageLocation
            : item.StorageLocation,
        ProductionSupplyArea: docItem?.ProductionSupplyArea ?? "",
        Batch:
          docItem.Material === sMatDut
            ? docItem.TubeShellBatch
            : docItem?.GoodsMovementType === "101"
            ? item.FinalBatch
            : item.EntryBatch,
        InventoryValuationType: docItem?.InventoryValuationType ?? "",
        GoodsMovementType: docItem?.GoodsMovementType ?? "",
        GoodsMovementReasonCode: docItem?.GoodsMovementReasonCode ?? "",
        GoodsMovementRefDocType: docItem?.GoodsMovementRefDocType ?? "",
        InventoryUsabilityCode: docItem?.InventoryUsabilityCode ?? "",
        InventorySpecialStockType: docItem?.InventorySpecialStockType ?? "",
        SalesOrder: docItem?.SalesOrder ?? "",
        SalesOrderItem: docItem?.SalesOrderItem ?? "",
        WBSElementExternalID: docItem?.WBSElementExternalID ?? "",
        Supplier: docItem?.Supplier ?? "",
        Customer: docItem?.Customer ?? "",
        ReservationIsFinallyIssued: docItem?.ReservationIsFinallyIssued ?? "",
        IsCompletelyDelivered: docItem?.IsCompletelyDelivered ?? "",
        ShelfLifeExpirationDate:
          docItem?.GoodsMovementType === "101" ? executionDate : null,
        ManufactureDate: null,
        StorageType: docItem?.StorageType ?? "",
        StorageBin: docItem?.StorageBin ?? "",
        EWMStorageBin:
          docItem?.GoodsMovementType === "261" ? item.EWMStorageBinIN : "",
        EWMWarehouse:
          docItem?.GoodsMovementType === "261" ? item.EWMWarehouse : "",
        MaterialDocumentItemText: docItem?.MaterialDocumentItemText ?? "",
        EntryUnit: docItem?.EntryUnit ?? "",
        EntryUnitISOCode: docItem?.EntryUnitISOCode ?? "",
        EntryUnitSAPCode: docItem?.EntryUnitSAPCode ?? "",
        QuantityInEntryUnit:
          docItem.Material === sMatDut
            ? "1"
            : docItem?.QuantityInEntryUnit ?? "",
      }));

      to_ProdnOrdConfMatlDocItm.push(...docs);
    }
    const final = {
      ConfirmationGroup: GetConfProposal.ConfirmationGroup,
      ConfirmationCount: GetConfProposal.ConfirmationCount,
      OrderID: GetConfProposal.OrderID,
      Sequence: GetConfProposal.Sequence,
      OrderOperation: GetConfProposal.OrderOperation,
      OrderSuboperation: GetConfProposal.OrderSuboperation,
      OrderType: GetConfProposal.OrderType,
      OrderOperationInternalID: GetConfProposal.OrderOperationInternalID,
      ConfirmationText: GetConfProposal.ConfirmationText || "",
      Language: GetConfProposal.Language,
      Material: GetConfProposal.Material,
      OrderPlannedTotalQty: GetConfProposal.OrderPlannedTotalQty,
      ProductionUnit: GetConfProposal.ProductionUnit,
      FinalConfirmationType: GetConfProposal.FinalConfirmationType,
      IsFinalConfirmation: GetConfProposal.IsFinalConfirmation,
      OpenReservationsIsCleared: GetConfProposal.OpenReservationsIsCleared,
      IsReversed: GetConfProposal.IsReversed,
      IsReversal: GetConfProposal.IsReversal,
      APIConfHasNoGoodsMovements: GetConfProposal.APIConfHasNoGoodsMovements,
      OrderConfirmationRecordType: GetConfProposal.OrderConfirmationRecordType,
      ConfirmationEntryDate: null,
      ConfirmationEntryTime: GetConfProposal.ConfirmationEntryTime,
      EnteredByUser: GetConfProposal.EnteredByUser,
      LastChangeDate: null,
      LastChangedByUser: GetConfProposal.LastChangedByUser,
      ConfirmationExternalEntryDate: null,
      ConfirmationExternalEntryTime:
        GetConfProposal.ConfirmationExternalEntryTime,
      ExternalSystemConfirmation:
        GetConfProposal.ExternalSystemConfirmation ||
        "00000000-0000-0000-0000-000000000000",
      EnteredByExternalUser: GetConfProposal.EnteredByExternalUser,
      Plant: GetConfProposal.Plant,
      WorkCenterTypeCode: GetConfProposal.WorkCenterTypeCode,
      WorkCenter: GetConfProposal.WorkCenter,
      CapacityCategoryCode: GetConfProposal.CapacityCategoryCode || "",
      CapacityRequirementSplit: parseInt(
        GetConfProposal.CapacityRequirementSplit
      ),
      Personnel: GetConfProposal.Personnel || 0,
      TimeRecording: GetConfProposal.TimeRecording,
      EmployeeWageType: GetConfProposal.EmployeeWageType || "",
      EmployeeWageGroup: GetConfProposal.EmployeeWageGroup || "",
      BreakDurationUnit: GetConfProposal.BreakDurationUnit || "",
      BreakDurationUnitISOCode: GetConfProposal.BreakDurationUnitISOCode || "",
      BreakDurationUnitSAPCode: GetConfProposal.BreakDurationUnitSAPCode || "",
      ConfirmedBreakDuration: GetConfProposal.ConfirmedBreakDuration || 0.0,
      EmployeeSuitability: GetConfProposal.EmployeeSuitability || "",
      NumberOfEmployees: GetConfProposal.NumberOfEmployees || 0.0,
      PostingDate: GetConfProposal.PostingDate || "",
      ConfirmedExecutionStartDate:
        GetConfProposal.ConfirmedExecutionStartDate || "",
      ConfirmedExecutionStartTime:
        GetConfProposal.ConfirmedExecutionStartTime || "PT00H00M00S",
      ConfirmedSetupEndDate: null,
      ConfirmedSetupEndTime: "PT00H00M00S",
      ConfirmedProcessingStartDate: null,
      ConfirmedProcessingStartTime: "PT00H00M00S",
      ConfirmedProcessingEndDate: null,
      ConfirmedProcessingEndTime: "PT00H00M00S",
      ConfirmedTeardownStartDate: null,
      ConfirmedTeardownStartTime: "PT00H00M00S",
      ConfirmedExecutionEndDate:
        GetConfProposal.ConfirmedExecutionEndDate || null,
      ConfirmedExecutionEndTime:
        GetConfProposal.ConfirmedExecutionEndTime || "PT00H00M00S",
      ConfirmationUnit: GetConfProposal.ConfirmationUnit,
      ConfirmationUnitISOCode: GetConfProposal.ConfirmationUnitISOCode,
      ConfirmationUnitSAPCode: GetConfProposal.ConfirmationUnitSAPCode,
      ConfirmationYieldQuantity: GetConfProposal.Quantity,
      ConfirmationScrapQuantity: GetConfProposal.ConfirmationScrapQuantity,
      ConfirmationReworkQuantity: GetConfProposal.ConfirmationReworkQuantity,
      VarianceReasonCode: GetConfProposal.VarianceReasonCode || "",
      OpWorkQuantityUnit1: GetConfProposal.OpWorkQuantityUnit1 || "",
      WorkQuantityUnit1ISOCode: GetConfProposal.WorkQuantityUnit1ISOCode || "",
      WorkQuantityUnit1SAPCode: GetConfProposal.WorkQuantityUnit1SAPCode || "",
      OpConfirmedWorkQuantity1: GetConfProposal.OpConfirmedWorkQuantity1 || 0.0,
      NoFurtherOpWorkQuantity1IsExpd:
        GetConfProposal.NoFurtherOpWorkQuantity1IsExpd || false,
      OpWorkQuantityUnit2: GetConfProposal.OpWorkQuantityUnit2 || "",
      WorkQuantityUnit2ISOCode: GetConfProposal.WorkQuantityUnit2ISOCode || "",
      WorkQuantityUnit2SAPCode: GetConfProposal.WorkQuantityUnit2SAPCode || "",
      OpConfirmedWorkQuantity2: GetConfProposal.OpConfirmedWorkQuantity2 || 0.0,
      NoFurtherOpWorkQuantity2IsExpd:
        GetConfProposal.NoFurtherOpWorkQuantity2IsExpd || null,
      OpWorkQuantityUnit3: GetConfProposal.OpWorkQuantityUnit3 || "",
      WorkQuantityUnit3ISOCode: GetConfProposal.WorkQuantityUnit3ISOCode || "",
      WorkQuantityUnit3SAPCode: GetConfProposal.WorkQuantityUnit3SAPCode || "",
      OpConfirmedWorkQuantity3: GetConfProposal.OpConfirmedWorkQuantity3 || 0.0,
      NoFurtherOpWorkQuantity3IsExpd:
        GetConfProposal.NoFurtherOpWorkQuantity3IsExpd || false,
      OpWorkQuantityUnit4: GetConfProposal.OpWorkQuantityUnit4 || "",
      WorkQuantityUnit4ISOCode: GetConfProposal.WorkQuantityUnit4ISOCode || "",
      WorkQuantityUnit4SAPCode: GetConfProposal.WorkQuantityUnit4SAPCode || "",
      OpConfirmedWorkQuantity4: GetConfProposal.OpConfirmedWorkQuantity4 || 0.0,
      NoFurtherOpWorkQuantity4IsExpd:
        GetConfProposal.NoFurtherOpWorkQuantity4IsExpd || false,
      OpWorkQuantityUnit5: GetConfProposal.OpWorkQuantityUnit5 || "",
      WorkQuantityUnit5ISOCode: GetConfProposal.WorkQuantityUnit5ISOCode || "",
      WorkQuantityUnit5SAPCode: GetConfProposal.WorkQuantityUnit5SAPCode || "",
      OpConfirmedWorkQuantity5: GetConfProposal.OpConfirmedWorkQuantity5 || 0.0,
      NoFurtherOpWorkQuantity5IsExpd:
        GetConfProposal.NoFurtherOpWorkQuantity5IsExpd || false,
      OpWorkQuantityUnit6: GetConfProposal.OpWorkQuantityUnit6 || "",
      WorkQuantityUnit6ISOCode: GetConfProposal.WorkQuantityUnit6ISOCode || "",
      WorkQuantityUnit6SAPCode: GetConfProposal.WorkQuantityUnit6SAPCode || "",
      OpConfirmedWorkQuantity6: GetConfProposal.OpConfirmedWorkQuantity6 || 0.0,
      NoFurtherOpWorkQuantity6IsExpd:
        GetConfProposal.NoFurtherOpWorkQuantity6IsExpd || false,
      BusinessProcessEntryUnit: GetConfProposal.BusinessProcessEntryUnit || "",
      BusProcessEntrUnitISOCode:
        GetConfProposal.BusProcessEntrUnitISOCode || "",
      BusProcessEntryUnitSAPCode:
        GetConfProposal.BusProcessEntryUnitSAPCode || "",
      BusinessProcessConfirmedQty:
        GetConfProposal.BusinessProcessConfirmedQty || 0.0,
      NoFurtherBusinessProcQtyIsExpd:
        GetConfProposal.NoFurtherBusinessProcQtyIsExpd || false,
      to_ProdnOrdConfMatlDocItm: to_ProdnOrdConfMatlDocItm,
    };

    try {
      const resultCreate = await executeHttpRequest(
        {
          destinationName:
            cds.requires.API_PROD_ORDER_CONFIRMATION_2_SRV.credentials
              .destination,
        },
        {
          method: "POST",
          url:
            cds.requires.API_PROD_ORDER_CONFIRMATION_2_SRV.credentials.path +
            "/ProdnOrdConf2",
          headers: filledHeaders,
          data: final,
        }
      );
      return {
        Error: false,
        Result: resultCreate.data.d,
      };
    } catch (error) {
      const errorMsg = error.response?.data?.error?.message?.value;
      return {
        Error: true,
        Result: errorMsg,
      };
    }
  },

  getProductionOrderConfirmation: async function (
    sConfirmationGroup,
    sConfirmationCount
  ) {
    const API_ORCO = await getService("API_PROD_ORDER_CONFIRMATION_2_SRV");
    const { ProdnOrdConf2 } = API_ORCO.entities;

    const resultApi = await API_ORCO.run(
      SELECT.from(ProdnOrdConf2, (po) => {
        po("ConfirmationGroup"), po("ConfirmationCount");
        po.to_ProdnOrdConfMatlDocItm((docItm) => {
          docItm("MaterialDocument"),
            docItm("MaterialDocumentYear"),
            docItm("GoodsMovementType"),
            docItm("Batch");
        });
      }).where({
        ConfirmationGroup: sConfirmationGroup,
        ConfirmationCount: sConfirmationCount,
      })
    );

    return resultApi;
  },
  getProductionOrderConfirmationQuantity: async function (manufacturingOrder) {
    const API_ORCO = await getService("API_PROD_ORDER_CONFIRMATION_2_SRV");
    const { ProdnOrdConfMatlDocItm } = API_ORCO.entities;

    const result = await API_ORCO.run(
      SELECT("QuantityInEntryUnit")
        .from(ProdnOrdConfMatlDocItm)
        .where({ OrderID: manufacturingOrder })
    );

    return result;
  },
  stornoProductionOrderConfirm: async function (
    sConfirmationGroup,
    sConfirmationCount
  ) {
    await callOData({
      serviceName: "API_PROD_ORDER_CONFIRMATION_2_SRV",
      entityName: "ProcOrdConf2",
      entityNameActFunc: `CancelProdnOrdConf`,
      method: "POST",
      query: `?ConfirmationGroup='${sConfirmationGroup}'&ConfirmationCount='${sConfirmationCount}'`,
    });
  },

  //==========================================================================================
  getEWMInboundDelivery: async function (
    sManufacturingOrder,
    sMaterial,
    sBatch
  ) {
    const API_WHID = await getService("WAREHOUSEINBOUNDDELIVERY_0001");
    const { WhseInboundDeliveryItem } = API_WHID.entities;

    // Doplnenie núl:
    const paddedMaterial = sMaterial.padStart(18, "0"); // SAP Product = 18 znakov
    const paddedBatch = sBatch?.padStart(10, "0"); // Batch = 10 znakov (ak je zadaný)

    let tries = 0;
    let resultApi;
    const maxRetries = 10;
    const delayMs = 1000;

    while (tries < maxRetries) {
      resultApi = await API_WHID.run(
        SELECT.one("*").from(WhseInboundDeliveryItem).where({
          ManufacturingOrder: sManufacturingOrder,
          Product: paddedMaterial,
          Batch: paddedBatch,
        })
      );

      if (resultApi?.EWMInboundDelivery) {
        return resultApi.EWMInboundDelivery;
      }

      // ak hodnota nie je, počkaj a skús znova
      await sleep(delayMs);
      tries++;
    }

    // po vyčerpaní maxRetries vráť prázdny string alebo error
    return "";
  },
  getEWMInboundDeliveryItem: async function (sEWMInboundDelivery) {
    const API_WHID = await getService("WAREHOUSEINBOUNDDELIVERY_0001");
    const { WhseInboundDeliveryItem } = API_WHID.entities;

    const resultApi = await API_WHID.run(
      SELECT("*").from(WhseInboundDeliveryItem).where({
        EWMInboundDelivery: sEWMInboundDelivery,
      })
    );

    return resultApi;
  },
  getEWMOutboundDelivery: async function (
    sManufacturingOrder,
    sMaterial,
    sBatch
  ) {
    const API_WHID = await getService("WAREHOUSEOUTBDELIVERYORDER_0001");
    const { WhseOutboundDeliveryOrderItem } = API_WHID.entities;

    // Doplnenie núl:
    const paddedMaterial = sMaterial.padStart(18, "0"); // SAP Product = 18 znakov
    const paddedBatch = sBatch?.padStart(10, "0"); // Batch = 10 znakov (ak je zadaný)

    let tries = 0;
    let resultApi;
    const maxRetries = 10;
    const delayMs = 1000;

    while (tries < maxRetries) {
      resultApi = await API_WHID.run(
        SELECT.one("*").from(WhseOutboundDeliveryOrderItem).where({
          ManufacturingOrder: sManufacturingOrder,
          Product: paddedMaterial,
          Batch: paddedBatch,
        })
      );

      if (resultApi?.EWMInboundDelivery) {
        return resultApi.EWMInboundDelivery;
      }

      // ak hodnota nie je, počkaj a skús znova
      await sleep(delayMs);
      tries++;
    }

    // po vyčerpaní maxRetries vráť prázdny string alebo error
    return "";
  },

  postGoodReceipt: async function (sEWMInboundDelivery) {
    /*   POST <host>/sap/opu/odata/sap/API_INBOUND_DELIVERY_SRV;v=2/PostGoodsReceipt?DeliveryDocument='180000385'
    X-CSRF-Token: abc 
    If-Match: W/"'0001'" */
    const result = await callOData({
      serviceName: "WAREHOUSEINBOUNDDELIVERY_0001",
      entityName: "WhseInboundDeliveryHead",
      entityNameActFunc: `WhseInboundDeliveryHead(EWMInboundDelivery='${sEWMInboundDelivery}')/SAP__self.PostGoodsReceipt`,
      method: "POST",
    });

    return result;
  },
  postGoodReceiptOut: async function (sEWMOutboundDelivery) {
    /*   POST <host>/sap/opu/odata/sap/API_INBOUND_DELIVERY_SRV;v=2/PostGoodsReceipt?DeliveryDocument='180000385'
    X-CSRF-Token: abc 
    If-Match: W/"'0001'" */
    const result = await callOData({
      serviceName: "WAREHOUSEOUTBDELIVERYORDER_0001",
      entityName: "WhseOutboundDeliveryOrderHead",
      entityNameActFunc: `WhseOutboundDeliveryOrderHead(EWMInboundDelivery='${sEWMOutboundDelivery}')/SAP__self.PostGoodsReceipt`,
      method: "POST",
    });

    return result;
  },
  getPostGoodRec: async function (sEWMInboundDelivery) {
    const result = await mainLogic.postGoodReceipt(sEWMInboundDelivery);

    if (!result.Error) {
      result.Result = sEWMInboundDelivery;
    }

    return result;
  },
  createWHTaskDelivery: async function (aEWMInboundDeliveryItem, item) {
    /* 
    POST <host>/sap/opu/odata4/sap/api_warehouse_order_task_2/srvd_a2x/sap/warehouseorder/0001/WarehouseTask
X-CSRF-Token: kF1uaxWzKBzvw8_6BXafug==
{
    "EWMDelivery": "80011429"
} */ const errorMessages = [];
    for (const deliveryItem of aEWMInboundDeliveryItem) {
      const data = {
        EWMDelivery: deliveryItem.EWMInboundDelivery,
        EWMDeliveryItem: deliveryItem.EWMInboundDeliveryItem,
        DestinationStorageType: item.EWMStorageBinOUTType,
        DestinationStorageBin: item.EWMStorageBinOUT,
        WarehouseProcessType: "S999",
      };
      const result = await callOData({
        serviceName: "WAREHOUSEORDER_0001",
        entityName: "WarehouseTask",
        method: "POST",
        data: data,
      });

      if (result.Error) {
        const msg = `Chyba WH task pre [${deliveryItem.EWMInboundDelivery}/${deliveryItem.EWMInboundDeliveryItem}]: ${result.Result}`;
        console.error("❌", msg);
        errorMessages.push(msg);
      }
    }

    if (errorMessages.length > 0) {
      return {
        Error: true,
        Result: [
          `${errorMessages.length} z ${aEWMInboundDeliveryItem.length} skladových úloh sa nepodarilo vytvorit:`,
          ...errorMessages,
        ].join("\n"),
      };
    }

    return {
      Error: false,
      Result: `Všetky (${aEWMInboundDeliveryItem.length}) skladové úlohy boli úspešne vytvorené.`,
    };

    return result;
  },
  confirmWHTaskForDelivery: async function (sEWMInboundDelivery) {
    /*     POST <host>/sap/opu/odata4/sap/api_warehouse_order_task_2/srvd_a2x/sap/warehouseorder/0001/WarehouseTask(EWMWarehouse='1050',WarehouseTask='1000004703',WarehouseTaskItem='0')/SAP__self.ConfirmWarehouseTaskExact
    X-CSRF-Token: kF1uaxWzKBzvw8_6BXafug==
    If-Match: W/"SADL-020210617064543C~20210617064543" */
    const API_HAUN = await getService("WAREHOUSEORDER_0001");
    const { WarehouseTask } = API_HAUN.entities;

    const aWHTasks = await API_HAUN.run(
      SELECT.from(WarehouseTask).where({ EWMDelivery: sEWMInboundDelivery })
    );

    if (!aWHTasks || aWHTasks.length === 0) {
      return {
        Error: true,
        Result: `Žiadne skladové úlohy neboli nájdené pre dodávku ${sEWMInboundDelivery}.`,
      };
    }

    const confirmData = {
      DirectWhseTaskConfIsAllowed: true,
    };

    const errorMessages = [];

    for (const task of aWHTasks) {
      const query = `(EWMWarehouse='${task.EWMWarehouse}',WarehouseTask='${task.WarehouseTask}',WarehouseTaskItem='${task.WarehouseTaskItem}')/SAP__self.ConfirmWarehouseTaskExact`;

      const result = await callOData({
        serviceName: "WAREHOUSEORDER_0001",
        entityName: "WarehouseTask",
        method: "POST",
        query,
        data: confirmData,
      });

      if (result.Error) {
        const msg = `Chyba WH task [${task.WarehouseTask}/${task.WarehouseTaskItem}]: ${result.Result}`;
        console.error("❌", msg);
        errorMessages.push(msg);
      }
    }

    if (errorMessages.length > 0) {
      return {
        Error: true,
        Result: [
          `${errorMessages.length} z ${aWHTasks.length} skladových úloh sa nepodarilo potvrdiť:`,
          ...errorMessages,
        ].join("\n"),
      };
    }

    return {
      Error: false,
      Result: `Všetky (${aWHTasks.length}) skladové úlohy boli úspešne potvrdené.`,
    };
  },

  createWHTaskAndConfirmForDelivery: async function (
    sEWMInboundDelivery,
    items
  ) {
    const resultEWM = await mainLogic.getEWMInboundDeliveryItem(
      sEWMInboundDelivery
    );
    if (
      !(
        (Array.isArray(resultEWM) && resultEWM.length > 0) ||
        (resultEWM && !Array.isArray(resultEWM))
      )
    ) {
      return {
        Error: true,
        Result: `Nenašli sa dáta pre dodávku ${sEWMInboundDelivery}`,
      };
    }

    const resultCrWHTask = await mainLogic.createWHTask(resultEWM, items);

    if (resultCrWHTask.Error) {
      return resultCrWHTask;
    }
    const resultConfWHTask = await mainLogic.confirmWHTaskForDelivery(
      sEWMInboundDelivery
    );

    return resultConfWHTask;
  },

  createWHTaskAndConfirmForMat: async function (data) {
    //nefun
    const resWHSE = await mainLogic.getWhsePhyStByProdForMat(item);

    if (resWHSE.Error) {
      return resWHSE;
    }

    const resultConfWHTask = await mainLogic.confirmWHTask(sEWMInboundDelivery);

    return resultConfWHTask;
  },
  //=====================================================================================================
  // Kontrolné dávky - vytvorenie
  //=====================================================================================================
  createControlBatch: async function (entryItem) {
    const filledHeaders = await getCsrfTokenAndCookies(
      "API_INSPECTIONLOT_SRV_0001",
      "A_InspectionLot"
    );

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
        }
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
  //=====================================================================================================
  // Klasifikácia šarže - mapovanie, čítanie, zmena, zápis /doplniť priradenie triedy a pod.
  //=====================================================================================================
  // Získanie ID na základe názvu atribútu
  getCharcIDFromNameMap: async function () {
    const API_CLASS = await getService("API_CLFN_CLASS_SRV_0001");
    const { A_ClfnClassCharcForKeyDate } = API_CLASS.entities;
    const oDescMap = {
      DLZKA_NAVINU: "",
      KOD_CHYBY: "",
      PORADIE_ZMENY: "",
      POZICIA_VALEC: "",
      SARZA_POL: "",
      SERIAL_NUMBER: "",
      SIRKA_S: "",
      UROVEN_VYR: "",
      X_TVRDOST: "",
      ZMENA: "",
    };

    /*   for (const descriptor of Object.keys(oDescMap)) {
      const result = await API_CLASS.run(
        SELECT.one
          .from(A_ClfnClassCharcForKeyDate)
          .columns("CharcInternalID")
          .where({ Characteristic: descriptor })
      );

      if (result) {
        oDescMap[descriptor] = result.CharcInternalID;
      }
    } */
    const aDescriptors = Object.keys(oDescMap);

    const results = await API_CLASS.run(
      SELECT.from(A_ClfnClassCharcForKeyDate)
        .columns("Characteristic", "CharcInternalID")
        .where({ Characteristic: { in: aDescriptors } })
    );

    for (const row of results) {
      oDescMap[row.Characteristic] = row.CharcInternalID;
    }

    return oDescMap;
  },
  //=====================================================================================================
  // Získanie ID na základe atribútu triediací pojem
  getCharIDForTriedPoj: async function () {
    const API_CLASS = await getService("API_CLFN_CLASS_SRV_0001");
    const { A_ClfnClassCharcForKeyDate } = API_CLASS.entities;

    const result = await API_CLASS.run(
      SELECT.one
        .from(A_ClfnClassCharcForKeyDate)
        .columns("CharcInternalID")
        .where({ Characteristic: "TRIEDIACI_POJEM" })
    );

    return result?.CharcInternalID || "";
  },
  //=====================================================================================================
  // Získanie hodnoty atribútu triediací pojem /prerobiť na viac abstraktnejšiu funkciu
  getCharcValueTriedPoj: async function (oComponent, sCharIDForTriedPoj) {
    const API_CLPR = await getService("API_CLFN_PRODUCT_SRV_0001");
    const { A_ProductCharcValue } = API_CLPR.entities;
    const aProduct = oComponent.map((comp) => comp.Material);

    const response = await API_CLPR.run(
      SELECT.from(A_ProductCharcValue).where({
        Product: { in: aProduct },
        CharcInternalID: sCharIDForTriedPoj,
      })
    );

    const mapProductToTriediaciPojem = {};
    for (const rec of response) {
      const productKey = rec.Product.replace(/^0+/, "");
      mapProductToTriediaciPojem[productKey] =
        rec.CharcValue || rec.CharcFromNumericValue || "";
    }

    oComponent.forEach((comp) => {
      comp.TRIEDIACI_POJEM = mapProductToTriediaciPojem[comp.Material] || "";
    });
  },
  //=====================================================================================================
  // Získanie  klasifikácie zo šarže
  getBatchClassValue: async function (materials, batches, oCharcMap) {
    const API_BATCH = await getService("API_BATCH_SRV");
    const { Batch } = API_BATCH.entities;

    const response = await API_BATCH.run(
      SELECT.from(Batch, (po) => {
        po("Material"), po("Batch");
        po.to_BatchCharc((component) => {
          component("CharcInternalID"),
            component.to_BatchCharcValue((value) => {
              value("*");
            });
        });
      }).where({
        Material: { in: materials },
        Batch: { in: batches },
      })
    );

    const resultsMap = {};

    for (const batchEntry of response) {
      const key = `${batchEntry.Material}::${batchEntry.Batch}`;

      const batchCharcs = {};
      for (const charc of batchEntry.to_BatchCharc) {
        const descriptor = getKeyByValue(oCharcMap, charc.CharcInternalID);
        if (!descriptor) continue;

        let value = "";
        if (charc.to_BatchCharcValue?.length > 0) {
          const val = charc.to_BatchCharcValue[0];

          // Prioritizuj podľa obsahu
          if (val.CharcValue?.trim()) {
            value = val.CharcValue.trim();
          } else if (val.CharcToDecimalValue?.trim()) {
            value = Number(val.CharcToDecimalValue).toString();
          } else if (val.CharcToNumericValue?.trim()) {
            value = Number(val.CharcToNumericValue).toString();
          } else if (val.CharcToDate) {
            value = val.CharcToDate; // príp. naformátuj ako Date
          } else if (val.CharcToTime) {
            value = val.CharcToTime;
          }
        }

        batchCharcs[descriptor] = value;
      }

      resultsMap[key] = batchCharcs;
    }

    return resultsMap;
  },
  //=====================================================================================================
  // Vytvorenie hodnoty atribútu klasifikácie šarže
  createBatchClassValue: async function (params) {
    const filledHeaders = await getCsrfTokenAndCookies(
      "API_Batch",
      "A_BatchCharcValue"
    );

    const data = {
      Material: params.FinalMaterial,
      BatchIdentifyingPlant: params.Plant,
      Batch: params.FinalBatch,
      CharcValue: "OK",
      CharcValueDependency: "1",
      CharcFromNumericValue: null,
      CharcToNumericValue: null,
      CharcFromDate: null,
      CharcToDate: null,
      CharcFromDecimalValue: null,
      CharcToDecimalValue: null,
      Currency: null,
      CharcFromAmount: null,
      CharcToAmount: null,
      CharcFromTime: null,
      CharcToTime: null,
    };
    try {
      const resultCreate = await executeHttpRequest(
        {
          destinationName: cds.requires.API_BATCH_SRV.credentials.destination,
        },
        {
          method: "POST",
          url:
            cds.requires.API_BATCH_SRV.credentials.path +
            `/A_BatchCharcValue(Material='${params.Material}',BatchIdentifyingPlant='${params.BatchIdentifyingPlant}',Batch='${params.Batch}',CharcInternalID='${params.CharcInternalID}')`,
          headers: filledHeaders,
          data: data,
        }
      );

      return {
        Error: false,
        Result: resultCreate.data.d, // výsledok create operácie
      };
    } catch (error) {
      const errorMsg = error.response?.data?.error?.message?.value;
      return {
        Error: true,
        Result: errorMsg || error.message,
      };
    }
  },
  //=====================================================================================================
  // Zmena hodnoty atribútu klasifikácie šarže
  updateBatchClassValue: async function (params) {
    const filledHeaders = await getCsrfTokenAndCookies(
      "API_Batch",
      "A_BatchCharcValue"
    );

    // Inicializácia PATCH dát
    let data = {
      CharcValue: null,
      CharcFromNumericValue: null,
      CharcToNumericValue: null,
      CharcFromDate: null,
      CharcToDate: null,
      CharcFromDecimalValue: null,
      CharcToDecimalValue: null,
      Currency: null,
      CharcFromAmount: null,
      CharcToAmount: null,
      CharcFromTime: null,
      CharcToTime: null,
    };

    try {
      const resultUpdate = await executeHttpRequest(
        {
          destinationName: cds.requires.API_BATCH_SRV.credentials.destination,
        },
        {
          method: "PATCH",
          url:
            cds.requires.API_BATCH_SRV.credentials.path +
            `/A_BatchCharcValue(Material='${params.Material}',BatchIdentifyingPlant='${params.BatchIdentifyingPlant}',Batch='${params.Batch}',CharcInternalID='${params.CharcInternalID}',CharcValuePositionNumber='1')`,
          headers: filledHeaders,
          data: data,
        }
      );

      return {
        Error: false,
        Result: resultUpdate.data?.d || null,
      };
    } catch (error) {
      const errorMsg = error.response?.data?.error?.message?.value;
      return {
        Error: true,
        Result: errorMsg || error.message,
      };
    }
  },
};

module.exports = mainLogic;
