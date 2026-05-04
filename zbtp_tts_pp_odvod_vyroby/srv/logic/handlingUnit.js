const cds = require("@sap/cds");

const {
  getCsrfTokenAndCookies,
  getKeyByValue,
  callOData,
  callOData2_0,
  sleep,
  chunkArray,
} = require("../helper/commonFunction");
const { executeHttpRequest } = require("@sap-cloud-sdk/http-client");
const { getService } = require("../helper/serviceManager");

const mainLogic = {
  //=====================================================================================================
  // Správa Handling Unit - palety, packID a pod.
  //=====================================================================================================
  getHandlingUnit: async function (ahandlingUnitExternalIDs) {
    const API_HAUN = await getService("HANDLINGUNIT_0001");
    const { HandlingUnit } = API_HAUN.entities;

    let aHU = [];

    if (ahandlingUnitExternalIDs.length) {
      const batchSize = 19; // počet HU na jednu dávku

      for (let i = 0; i < ahandlingUnitExternalIDs.length; i += batchSize) {
        const batchHU = ahandlingUnitExternalIDs.slice(i, i + batchSize);

        const batchResult = await API_HAUN.run(
          SELECT.from(HandlingUnit, (po) => {
            po("*");
            po._HandlingUnitItem((item) => {
              item("*");
            });
          })
            .where({
              HandlingUnitExternalID: { in: batchHU },
            })
            .limit(1000),
        );

        aHU = aHU.concat(batchResult);
      }
    }

    return aHU;

    return await API_HAUN.run(
      SELECT.from(HandlingUnit, (po) => {
        po("*");
        po._HandlingUnitItem((item) => {
          item("*");
        });
      }).where({
        HandlingUnitExternalID: { in: ahandlingUnitExternalIDs },
      }),
    );
  },
  getPackVZ: async function (sManufacturingOrder) {
    // Načítam všetky palety z BO
    // Načítam všetky HU
  },
  //========================================================================================================
  // Vytvorenie HU - palety/packID
  createHandlingUnit: async function (entryData) {
    const data = {
      Warehouse: entryData.Warehouse,
      PackagingMaterial: entryData.PackagingMaterial,
      StorageBin: entryData.StorageBin,
    };

    const response = await callOData({
      serviceName: "HANDLINGUNIT_0001",
      entityName: "HandlingUnit",
      method: "POST",
      data,
    });

    if (response.Error) {
      return response;
    }

    return response.Result.HandlingUnitExternalID;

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
          .where({ Product: param.FinalMaterial, Batch: param.FinalBatch }),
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

  getWhsePhyStByProd: async function (param, maxRetries = 1) {
    const API_WHSE = await getService("CE_WHSEPHYSICALSTOCKPRODUCTS_0001");
    const { WarehousePhysicalStockProducts } = API_WHSE.entities;

    let tries = 0;
    const delayMs = 1000;

    while (tries < maxRetries) {
      const result = await API_WHSE.run(
        SELECT.one("*")
          .from(WarehousePhysicalStockProducts)
          .where({ Product: param.FinalMaterial, Batch: param.FinalBatch }),
      );

      if (result?.StockItemUUID) {
        return { Error: false, Result: result };
      }

      await sleep(delayMs);
      tries++;
    }

    return {
      Error: true,
      Result: `Nenašla sa zásoba pre šaržu ${param.FinalBatch}`,
    };
  },
  //========================================================================================================
  // Zabalenie materialu do HU
  createHandlingUnitItem: async function (item, EWMWarehouse) {
    const filledHeaders = await getCsrfTokenAndCookies(
      "HANDLINGUNIT_0001",
      "HandlingUnitItem",
    );
    const data = {
      Warehouse: EWMWarehouse || item.EWMWarehouse, //param.Warehouse,
      HandlingUnitExternalID: Number(item.PackID)
        ? item.PackID
        : item.HandlingUnit,
      StockItemUUID: item.StockItemUUID,
      /*       HandlingUnitQuantity: Number(item.Quantity), //nemusí byť množstvo potom zoberie cele  
      HandlingUnitQuantityUnit: item.QuantityUnit,
      HandlingUnitAltUnitOfMeasure: item.QuantityUnit, */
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
        },
      );
      return { Error: false, Result: result.data };
    } catch (error) {
      const errorMsg = error.response?.data?.error?.message;
      return { Error: true, Result: errorMsg };
    }
  },

  unpackHandlingUnitItem: async function (item, EWMWarehouse) {
    const data = {
      Warehouse: item.EWMWarehouse, //param.Warehouse,
      HandlingUnitExternalID: item.PackID ? item.PackID : item.HandlingUnit,
      StockItemUUID: item.StockItemUUID,
    };

    if (item.Quantity) {
      data.HandlingUnitQuantity = item.Quantity;
      data.HandlingUnitQuantityUnit = "KS";
    }

    return await callOData2_0({
      serviceName: "HANDLINGUNIT_0001",
      entityName: "HandlingUnitItem",
      method: "DELETE",
      ifMatch: true,
      data: data,
      language: "SK",
      query: `(HandlingUnitExternalID='${item.HandlingUnit}',Warehouse='${item.EWMWarehouse}',StockItemUUID=${item.StockItemUUID})`,
    });

    const filledHeaders = await getCsrfTokenAndCookies(
      "HANDLINGUNIT_0001",
      "HandlingUnitItem",
    );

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
            `/HandlingUnitItem`,
          headers: filledHeaders,
          data: data,
        },
      );
      return { Error: false, Result: result.data };
    } catch (error) {
      const errorMsg = error.response?.data?.error?.message;
      return { Error: true, Result: errorMsg };
    }
  },

  unpackHandlingUnitItemQuantity: async function (item) {
    const data = {
      ParentHandlingUnitNumber: "",
      HandlingUnitQuantity: item.Quantity,
      HandlingUnitQuantityUnit: item.Unit || "KS",
    };

    return await callOData2_0({
      serviceName: "HANDLINGUNIT_0001",
      entityName: "HandlingUnitItem",
      method: "POST",
      ifMatch: true,
      data: data,
      language: "SK",
      queryForGet: `(HandlingUnitExternalID='${item.HandlingUnit}',Warehouse='${item.EWMWarehouse}',StockItemUUID=${item.StockItemUUID})`,
      query: `(HandlingUnitExternalID='${item.HandlingUnit}',Warehouse='${item.EWMWarehouse}',StockItemUUID=${item.StockItemUUID})/SAP__self.RepackHandlingUnitItem`,
    });
  },
  //========================================================================================================
  //Zabalenie materialu do HU - zmena materialu a šarže na StockUUID a následne balenie
  createHandlingUnitItemWithWhse: async function (item, EWMWarehouse) {
    //načítaj StockUUID
    const responseWhse = await mainLogic.getWhsePhyStByProd(item);
    if (responseWhse.Error) return responseWhse;
    if (!responseWhse.Result)
      return { Error: true, Result: "Nenašla sa zásoba" };

    // Už zabelené
    if (responseWhse.Result.HandlingUnitExternalID) return { Error: false };

    item.StockItemUUID = responseWhse.Result.StockItemUUID;

    //zabaľ
    return await mainLogic.createHandlingUnitItem(item, EWMWarehouse);
  },

  packingHandlingUnitsInHandlingUnit: async function (
    sParentHandlingUnit,
    sHandlingUnits,
    sWarehouse,
  ) {
    //X-CSRF-Token: kF1uaxWzKBzvw8_6BXafug==
    //POST <host>/sap/opu/odata4/sap/api_handlingunit/srvd_a2x/sap/handlingunit/0001/HandlingUnit(HandlingUnitExternalID='800437300',Warehouse='1050')/SAP__self.RepackHandlingUnitHeader
    const filledHeaders = await getCsrfTokenAndCookies(
      "HANDLINGUNIT_0001",
      "HandlingUnit",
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
        },
      );
      return { Error: false, Result: result.status };
    } catch (error) {
      const errorMsg = error.response?.data?.error?.message?.value;
      return { Error: true, Result: errorMsg };
    }
  },
  //========================================================================================================
  //Zabalenie materialu do HU - zmena materialu a šarže na StockUUID a následne balenie
  unpackHandlingUnitItemWithWhse: async function (item) {
    //načítaj StockUUID
    const responseWhse = await mainLogic.getWhsePhyStByProd(item);
    if (responseWhse.Error) return responseWhse;
    if (!responseWhse.Result)
      return {
        Error: true,
        Result: `Nenašla sa zásoba pre šaržu ${item.Batch}`,
      };
    item.StockItemUUID = responseWhse.Result.StockItemUUID;

    //zabaľ
    return await mainLogic.unpackHandlingUnitItem(item);
  },

  unpackHandlingUnitItemWithWhseQuantity: async function (item) {
    const API_WHSE = await getService("HANDLINGUNIT_0001");
    const { HandlingUnitItem } = API_WHSE.entities;

    const responseUUID = await API_WHSE.run(
      SELECT.one("*")
        .from(HandlingUnitItem)
        .where({ Material: item.FinalMaterial, Batch: item.FinalBatch }),
    );

    if (!responseUUID)
      return {
        Error: true,
        Result: `Nenašla sa zásoba pre šaržu ${item.FinalBatch}`,
      };
    item.StockItemUUID = responseUUID.StockItemUUID;
    item.HandlingUnit =
      item.HandlingUnit || responseUUID.HandlingUnitExternalID;

    //zabaľ
    return await mainLogic.unpackHandlingUnitItemQuantity(item);
  },
  deleteHandlingUnit: async function (param, req) {
    const filledHeaders = await getCsrfTokenAndCookies(
      "HANDLINGUNIT_0001",
      "HandlingUnit",
    );

    const API_HU = await getService("HANDLINGUNIT_0001");
    const { HandlingUnit } = API_HU.entities;

    const checkHU = await API_HU.run(
      SELECT.one("HandlingUnitExternalID").from(HandlingUnit).where({
        HandlingUnitExternalID: param.HandlingUnitExternalID,
      }),
    );

    if (!checkHU) {
      return;
    }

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
        },
      );
      return result.status;
    } catch (error) {
      const errorMsg =
        error.response?.data?.error?.message ||
        error.response?.data?.error?.message?.value ||
        error.message || // fallback na error.message
        "Unknown error";
      req.reject(400, errorMsg);
    }
  },

  createPackIDForItemsLogic: async function (Head, Items) {
    /*     const maxPackID = Items.map((item) => parseInt(item.PackID, 10))
      .filter((id) => !isNaN(id))
      .reduce((max, id) => Math.max(max, id), 0); */

    // Vytvorené PACKy možem nechať - ošetrenie LOCKu a otvorených PACKov
    const uniqPackID = [
      ...new Set(
        Items.map((item) => Number(item.PackID)).filter(
          (id) => !isNaN(id) && id < 1000,
        ),
      ),
    ];

    //if (maxPackID > 10) return; // ošetri podľa potreby

    const aHandlingUnit = [];
    for (let i = 1; i <= uniqPackID.length; i++) {
      const sHandlingUnit = await mainLogic.createHandlingUnit(Head);
      if (sHandlingUnit.Error) {
        console.log(sHandlingUnit.Result);
        continue;
      }
      aHandlingUnit.push({ Count: i, PackID: sHandlingUnit });
    }

    const resultItem = Items.map((item) => {
      if (!item.PackID) {
        return item;
      }

      const numericPackID = parseInt(item.PackID, 10);

      // PackID > 1000 -> už vytvorený PACK
      if (numericPackID >= 1000) {
        return item;
      }

      const handlingUnit = aHandlingUnit.find(
        (hu) => hu.Count === numericPackID,
      );

      if (handlingUnit) {
        return {
          ...item,
          PackID: handlingUnit.PackID,
        };
      } else {
        item.Error = true;
        item.Message.push("Nepodarilo sa vytvoriť HU");
      }
      return item;
    });

    return resultItem;
  },
  packingSemiProductOnPack: async function (item, head, aCutItems, srv) {
    // Najsť vytvorené polotovary z rovnakého materialu - rôzne šarže
    const API_WHSE = await getService("YY1_REZ_REZANIE_KOTUCE_CDS_0001");
    const { YY1_REZ_REZANIE_KOTUCE } = API_WHSE.entities;

    const API_WHRES = await getService("WAREHOUSEAVAILABLESTOCK_0001");
    const { WarehouseAvailableStock } = API_WHRES.entities;

    const API_CLFN_P = await getService("API_CLFN_PRODUCT_SRV_0001");
    const { A_ProductCharcValue } = API_CLFN_P.entities;

    const API_CLASS = await getService("API_CLFN_CLASS_SRV_0001");
    const { A_ClfnClassCharcForKeyDate } = API_CLASS.entities;

    const API_HAUN = await getService("HANDLINGUNIT_0001");
    const { HandlingUnit } = API_HAUN.entities;

    const aSemiProductItems = aCutItems.filter((i) => i.OperationCode === "4");

    const aSideItems = aSemiProductItems.filter(
      (i) => i.RollSide === item.RollSide && i.PackID,
    );

    const bExistPackID = !!aSideItems.length;

    let aPackIDs = [];

    // repair
    if (item.PackID) {
      return { Error: false };
    }

    // Ak už som vytvoril v predchazajúcom kole tak skontrolujem len tie
    if (bExistPackID || item.PackID) {
      aPackIDs = item.PackID
        ? [item.PackID]
        : [...new Set(aSideItems.filter((i) => i.PackID).map((i) => i.PackID))];
    } else {
      // vynecháme BO a cez material doc

      const aItems = await API_WHSE.run(
        SELECT.from(YY1_REZ_REZANIE_KOTUCE)
          .where({
            FinalMaterial: item.FinalMaterial,
            OperationCode: "4",
            RollSide: item.RollSide,
            IsCuttingCancelled: false,
          })
          .orderBy({ SAP_CreatedDateTime: "desc" })
          .limit(15),
      );

      // zásoba + packid

      if (aItems.length) {
        const aBatch = aItems.map((i) => i.FinalBatch);

        const batchSizeWH = 15;
        let aMatWHStock = [];

        for (let i = 0; i < aBatch.length; i += batchSizeWH) {
          const batchBatches = aBatch.slice(i, i + batchSizeWH);

          const batchResult = await API_WHRES.run(
            SELECT.from(WarehouseAvailableStock).where({
              Product: item.FinalMaterial,
              Batch: { in: batchBatches },
              AvailableEWMStockQty: { ">": "0" },
              EWMStorageBin: item.EWMStorageBinOUT || head.EWMStorageBinOUT,
              EWMStockQuantityBaseUnit: item.QuantityUnit || "KG",
            }),
          );

          aMatWHStock = aMatWHStock.concat(batchResult);
        }

        aPackIDs = [
          ...new Set(aMatWHStock.map((s) => s.HandlingUnitExternalID)),
        ];
      }
    }
    let batchResult = [];
    let nCapacity;
    if (aPackIDs.length) {
      // Skontrolovať veľkosť PACkov, ak sa zmestí tak zabaliť kotučik
      const oID = await API_CLASS.run(
        SELECT.one
          .from(A_ClfnClassCharcForKeyDate)
          .columns("Characteristic", "CharcInternalID")
          .where({ Characteristic: "ZREZ_PACK_KOTUC" }),
      );

      const response = await API_CLFN_P.run(
        SELECT.one.from(A_ProductCharcValue).where({
          Product: item.FinalMaterial,
          ClassType: "001",
          CharcInternalID: oID.CharcInternalID,
        }),
      );

      nCapacity = Number(
        response?.CharcToDecimalValue || response?.CharcToNumericValue || 2,
      );

      const batchResult = (
        await Promise.all(
          chunkArray(aPackIDs).map((chunk) =>
            API_HAUN.run(
              SELECT.from(HandlingUnit, (po) => {
                po("*");
                po._HandlingUnitItem((item) => {
                  item("*");
                });
              }).where({
                HandlingUnitExternalID: { in: chunk },
              }),
            ),
          ),
        )
      ).flat();

      for (const res of batchResult) {
        if (res._HandlingUnitItem.length < nCapacity) {
          item.PackID = res.HandlingUnitExternalID;
          break;
        }
      }
    }

    if (!item.PackID) {
      // vytvoriť nový pack a zabaliť kotúčik
      const createHU = await mainLogic.createHandlingUnit({
        Warehouse: item.EWMWarehouse || head.EWMWarehouse,
        PackagingMaterial: "PACK-OBAL",
        StorageBin: item.EWMStorageBinOUT || head.EWMStorageBinOUT,
      });

      if (createHU.Error) {
        return createHU;
      }
      item.PackID = createHU;
    }

    const resultPackaging = await mainLogic.createHandlingUnitItemWithWhse(
      item,
      head.EWMWarehouse,
    );

    if (resultPackaging.Error) {
      // Ak sa nepodarí dať preč
      item.PackID = "";
      return resultPackaging;
    }

    const oHU = batchResult.find(
      (b) => b.HandlingUnitExternalID === item.PackID,
    );

    // Ak je pack plný
    if (oHU && oHU._HandlingUnitItem.length + 1 === nCapacity) {
      const print = await srv.send("printService", {
        HUs: [item.PackID],
        Batches: [],
        MetData: [],
      });

      if (print[0]?.Error || print?.Error) {
        return { Error: true, Result: `Tlač: ${print[0].Message}` };
      } else {
        return { Error: false };
      }
    }

    return resultPackaging;
  },

  updateHU: async function (param, data) {
    return await callOData2_0({
      serviceName: "HANDLINGUNIT_0001",
      entityName: "HandlingUnit",
      method: "PATCH",
      query: `(HandlingUnitExternalID='${param.HandlingUnitExternalID}',Warehouse='${param.Warehouse}')`,
      ifMatch: true,
      data: data,
    });
  },
};

module.exports = mainLogic;
