const {
  getMaterialStock,
  getProductInfoWithUnits,
  getMaterialBatchesStock,
  getControllBatchAttributes,
  getTubeShellAvailStockBatch,
  getControllBatchForEntriesRoll,
  createInspAndFillMeasuredValues,
  createUsageDecision,
} = require("../logic/materialBatch");

const {
  getProductionOrder,
  checkProductionOrder,
} = require("../logic/productionOrder");

const {
  getProductionOrderConfirmationQuantity,
  getProdConfItemsForProdOrder,
} = require("../logic/productionOrderConfirmation");

const {
  getMachines,
  getOperators,
  getErrorCode,
} = require("../logic/shiftLog");
const { getHandlingUnit } = require("../logic/handlingUnit");

const {
  getCharcIDFromNameMap,
  getMatClassAttributesWithValue,
  getBatchClassValue,
  getCharID,
  getCharcValueTriedPoj,
  getCLFNClassForMat,
  buildCharcMapWithIDs,
} = require("../logic/classification");

const {
  getEWMInboundDelivery,
  getEWMOutboundDeliveryItem,
} = require("../logic/whOperation");

const {
  getRezPaleta,
  getAllCutLogs,
  getLogKotuceRezaniaPolotovar,
  getLogsRezanie,
  getLogRezanie,
  getLogKotuceRezania,
  deleteKotuceRezania,
  updateLogPalety,
  getLogsKotuceRezaniaWhere,
} = require("../helper/logFunction");

const { sumQuantity, convertUnit } = require("../helper/commonFunction");
const { getService } = require("../helper/serviceManager");

const cds = require("@sap/cds");

module.exports = async function () {
  (this.on("keepAlive", async (req) => {
    return "OK";
  }),
    this.on("test", async (req) => {
      /*   const api = await getService("API_INSPECTIONLOT_SRV_0001");
      const {
        A_InspectionCharacteristic,
        A_InspectionResultValue,
        A_InspLotUsageDecision,
        A_InspectionLot,
      } = api.entities;

      const resultUD = await api.run(
        SELECT.from(A_InspLotUsageDecision).where({
          InspectionLot: "890000000952",
        }),
      ); */

      const sth = await createUsageDecision("890000000957");

      const API_MIG_ZAS = await getService("YY1_MIGRACIA_ZASOB_CDS_0001");
      const { YY1_MIGRACIA_ZASOB } = API_MIG_ZAS.entities;

      const aMigrStock = await API_MIG_ZAS.run(
        SELECT("*").from(YY1_MIGRACIA_ZASOB).where({
          Batch: "0000040768",
        }),
      );

      return await createInspAndFillMeasuredValues(aMigrStock);

      return await getControllBatchAttributes("0000007514");

      const API_ORCO = await getService("API_MATERIAL_DOCUMENT_SRV");
      const { A_MaterialDocumentItem } = API_ORCO.entities;

      const result = await API_ORCO.run(
        SELECT.from(A_MaterialDocumentItem).where({
          MaterialDocument: "4900004168",
        }),
      );

      const API_HAUN = await getService("WAREHOUSEORDER_0001");

      const { WarehouseTask } = API_HAUN.entities;

      return await API_HAUN.run(
        SELECT.from(WarehouseTask)
          .where({ Batch: "0000004955" })
          .orderBy({ WarehouseTask: "desc" }),
      );

      const API_COGI = await getService("YY1_COGI_INFO_CDS_0001");
      const { YY1_COGI_INFO } = API_COGI.entities;

      const resultCogi = await API_COGI.run(
        SELECT.from(YY1_COGI_INFO).where({
          Batch: "0000004800",
        }),
      );

      console.log("");

      return getEWMOutboundDeliveryItem();

      // ); ///sap/opu/odata/sap/API_INBOUND_DELIVERY_SRV/A_InboundDeliveryHeader
      //return getLogRezanie("0000000030");
      /*     const API_ORCO = await getService("WAREHOUSEINBOUNDDELIVERY_0001");
    const { WhseInboundDeliveryItem } = API_ORCO.entities;

    return await API_ORCO.run(
      SELECT.from(WhseInboundDeliveryItem).where({
        EWMInboundDelivery: "180000059",
      })
    ); */
      //getProductionOrderConfirmation("401", "3");
      /*    const API_ORCO = await getService("API_PROD_ORDER_CONFIRMATION_2_SRV");
    const { ProdnOrdConf2 } = API_ORCO.entities;

    return await API_ORCO.run(
      SELECT.from(ProdnOrdConf2, (po) => {
        po("*"),
          po.to_ProdnOrdConfMatlDocItm((docItm) => {
            docItm("*");
          });
      })
        .where({ OrderID: "2000000" })
        .orderBy({ ConfirmationCount: "desc" })
    ); */
      /*    serviceName: "WAREHOUSEORDER_0001",
    entityName: "WarehouseTask", */
      /*     const API_HAUN = await getService("WAREHOUSEORDER_0001");
    const { WarehouseTask } = API_HAUN.entities;

    return await API_HAUN.run(
      SELECT.from(WarehouseTask)
        .where({ WarehouseTask: "1000000319" })
        .orderBy({ WarehouseTask: "desc" })
    ); */
      //return getEWMInboundDelivery("2000000", "400000011", "123");
      /*    const API_ORCO = await getService("WAREHOUSEORDER_0001"); //WAREHOUSEORDER_0001.WarehouseOrder
    const { WarehouseTask } = API_ORCO.entities;

    const resultApi = await API_ORCO.run(
      SELECT.from(WarehouseTask)
        .where({ Product: "400000011", Batch: "0000000155" })
        .orderBy("WhseTaskCrtnUTCDateTime")
    );

    
 */
      /*     const api = await getService("YY1_REZ_REZANIE_CDS_0001");
    const { YY1_REZ_REZANIE } = api.entities;


    const result = await API_WHSE.run(
      SELECT.one("*")
        .from(WarehousePhysicalStockProducts)
        .where({ Product: "100000017" })
    );
    return result; */
      //const availabilityGroups = response.map((item) => item.replace(/^Z/, "")); */
      /*   const sgetCharID = await getCharID(API_CLASS);

    const { A_ProductCharcValue } = API_CLPROD.entities;
    let response = await API_CLPROD.run(
      SELECT("CharcValue").one.from(A_ProductCharcValue).where({
        Product: "P600000022",
        CharcInternalID: sgetCharID,
      })
    ); */

      //return response;
      /*  const API_WHSE = await getService("WAREHOUSESTORAGEBIN_0001");
    const { WarehouseStorageBin } = API_WHSE.entities;
    return await API_WHSE.run(
      SELECT.from(WarehouseStorageBin).where({
        EWMStorageBin: "P600000022",
      })
    );
 */

      //return getMatClassAttributesWithValue("400000011");
      //WAREHOUSESTORAGEBIN_0001.WarehouseStorageBin;
      //A_ClfnClassCharcForKeyDate //A_ClfnClassForKeyDate

      const API_BATCH = await getService("API_BATCH_SRV");
      const { Batch } = API_BATCH.entities;

      // Načítame batch s jeho charakteristikami
      return await API_BATCH.run(
        SELECT.one
          .from(Batch, (po) => {
            (po("Material"), po("Batch"));
            po.to_BatchCharc((component) => {
              (component("CharcInternalID"),
                component.to_BatchCharcValue((value) => {
                  value("*");
                }));
            });
          })
          .where({
            Material: "600000010",
            Batch: "0000001245",
          }),
      );

      return;
      return getProductionConfirmationForManufacturingOrder("4000185");

      return await getBatchClassValue(["600000011"], "023");

      const API_WHSE1 = await getService("API_CLFN_PRODUCT_SRV_0001");
      const { A_ProductClass } = API_WHSE1.entities;
      return await API_WHSE1.run(
        SELECT.from(A_ProductClass, (item) => {
          item.to_ClassDetails((detail) => {
            detail("Class");
          });
        }).where({ Product: "" }),
      );

      const API_WHSE = await getService("API_CLFN_CLASS_SRV_0001");
      const { A_ClfnClassForKeyDate } = API_WHSE.entities;
      return await API_WHSE.run(SELECT.from(A_ClfnClassForKeyDate));
    }));

  // =========================================================================================================================
  // Načítanie všetkych dát zo zakázky
  // =========================================================================================================================
  this.on("getProductionOrder", async (req) => {
    const sManufacturingOrder = req.data.ManufacturingOrder;
    if (!sManufacturingOrder) req.reject(400, "err_order_miss");

    const oProductionOrder = await getProductionOrder(sManufacturingOrder);

    //dočasne -> potom nechať len checkProd
    if (!oProductionOrder || !Object.keys(oProductionOrder).length) {
      return req.reject(400, "err_order_no_exist", { sManufacturingOrder });
    }
    const resultProduct = await getProductInfoWithUnits([
      oProductionOrder.Material,
    ]);

    const aResultProductUnit =
      resultProduct && resultProduct.length > 0
        ? resultProduct[0].to_ProductUnitsOfMeasure.filter(
            (unit) =>
              unit.AlternativeUnit === "KS" || unit.AlternativeUnit === "PC",
          )
        : [];

    oProductionOrder.ProductType = resultProduct[0].ProductType;

    oProductionOrder.ProductDescription =
      resultProduct[0].to_Description[0].ProductDescription;

    const resCheck = checkProductionOrder(
      oProductionOrder,
      sManufacturingOrder,
    );

    if (resCheck.Error) {
      oProductionOrder.Error = true;
      oProductionOrder.Result = resCheck.Result;
    }

    const aResultProdOrderConf =
      await getProductionOrderConfirmationQuantity(sManufacturingOrder);

    /*    const aProdOrderConfItem = await getProdConfItemsForProdOrder(
      sManufacturingOrder
    ); */

    /*    const itemCount = aProdOrderConfItem.reduce((acc, item) => {
      if (item.GoodsMovementType === "101") acc++;
      if (item.GoodsMovementType === "102") acc--;
      return acc;
    }, 0); */

    oProductionOrder.ReceivedRollCount = aResultProdOrderConf.length;

    oProductionOrder.QuantityInEntryUnit = sumQuantity(
      aResultProdOrderConf,
      "QuantityInBaseUnit",
    );

    oProductionOrder.IsSemiProductionOrder =
      oProductionOrder.ProductType === "HALB" ? true : false;

    //zmenit
    /*     if (!aResultProductUnit.length)
      req.reject(
        400,
        `V kmeňovom zázname materiálu ${oProductionOrder.Material} chýba prepočet KG na KS !`
      ); */

    oProductionOrder.ProductionUnitAlt =
      aResultProductUnit.length > 0
        ? aResultProductUnit[0].AlternativeUnit
        : "";

    oProductionOrder.QuantityInEntryUnitAlt =
      aResultProductUnit.length > 0
        ? convertUnit(
            oProductionOrder.QuantityInEntryUnit,
            aResultProductUnit[0].QuantityNumerator,
            aResultProductUnit[0].QuantityDenominator,
          )
        : "";

    oProductionOrder.TotalQuantityAlt =
      aResultProductUnit.length > 0
        ? convertUnit(
            oProductionOrder.TotalQuantity,
            aResultProductUnit[0].QuantityNumerator,
            aResultProductUnit[0].QuantityDenominator,
          )
        : "";
    const aComponent = oProductionOrder.to_ProductionOrderComponent.map(
      (item) => item.Material,
    );
    const aComponentInfo = await getProductInfoWithUnits(aComponent);

    for (const comp of oProductionOrder.to_ProductionOrderComponent) {
      const oComponentInfo = aComponentInfo.find(
        (item) => item.Product === comp.Material,
      );
      comp.ProductType = oComponentInfo.ProductType;
      comp.Desc = oComponentInfo.to_Description.find(
        (d) => d.Language === "SK",
      )?.ProductDescription;
    }

    const sCharIDForTriedPoj = await getCharID("TRIEDIACI_POJEM");

    await getCharcValueTriedPoj(
      oProductionOrder.to_ProductionOrderComponent,
      sCharIDForTriedPoj,
    );

    const oMap = await getCharcIDFromNameMap(oProductionOrder.Material, "001");

    oProductionOrder.FinalMaterialClassAtr =
      await getMatClassAttributesWithValue(oProductionOrder.Material, oMap);

    return [oProductionOrder];
  });

  // =========================================================================================================================
  // Načítanie zásoby na šaržiach pre vstupný material
  // =========================================================================================================================
  this.on("getMaterialStock", async (req) => {
    const { Material: sMaterial } = req.data;

    const API_MIG_ZAS = await getService("YY1_MIGRACIA_ZASOB_CDS_0001");
    const { YY1_MIGRACIA_ZASOB } = API_MIG_ZAS.entities;

    const results = await getMaterialStock(sMaterial);
    if (!results.length) {
      return [];
    }

    const resultProd = await getProductInfoWithUnits([sMaterial]);

    const description = resultProd[0]?.to_Description.find(
      (desc) => desc.Language === "SK",
    );

    const oDescMap = await getCharcIDFromNameMap(sMaterial, "023");

    const aBatches = [...new Set(results.map((r) => r.Batch))];

    // Zavolaj batch funkciu na všetky materiály a batchy naraz
    const batchClassValuesMap = await getBatchClassValue(
      sMaterial,
      aBatches,
      oDescMap,
      "023",
    );

    if (batchClassValuesMap?.Error) {
      req.reject(400, batchClassValuesMap.Result);
    }

    // Kontrola na kontrolnú dávku
    let aControllBatchAll = await getControllBatchForEntriesRoll(
      sMaterial,
      aBatches,
    );

    aControllBatchAll = aControllBatchAll.filter(
      (m) => m.to_InspectionLotWithStatus.InspLotStatusCanceled !== "X",
    );

    //Bez KD
    const missingBatches = results
      .map((r) => r.Batch)
      .filter((batch) => !aControllBatchAll.some((c) => c.Batch === batch));

    if (missingBatches.length) {
      // 14.04.2026 kontrola na migrovanú zásobu, potrebné prebrať KD a namerané hodnoty do delty a rezistivity
      const aMigrStock = await API_MIG_ZAS.run(
        SELECT("*")
          .from(YY1_MIGRACIA_ZASOB)
          .where({
            Batch: { in: missingBatches },
          }),
      );

      // Ak som našiel zmigrovanú šaržu
      if (aMigrStock.length) {
        await createInspAndFillMeasuredValues(aMigrStock);

        const aError = aMigrStock.filter((m) => m.Error).map((m) => m.Message);

        if (aError.length) {
          req.reject(400, aError.join("|"));
        }

        // Ak sa podarilo načítam ešte raz
        aControllBatchAll = await getControllBatchForEntriesRoll(
          sMaterial,
          aBatches,
        );
      }
    }

    const finalResults = results.map((res) => {
      const key = `${res.Material}::${res.Batch}`;
      const oControllBatch = aControllBatchAll.filter(
        (controll) =>
          controll.Material === res.Material && controll.Batch === res.Batch,
      );

      //oControllBatch.to_InspectionLotWithStatus.InspectionLotStatusReleased InspLotStatusInspCompleted ; InspLotStsShrtTrmInspCmpltd

      return {
        IsControllBatchCompl: !oControllBatch.length
          ? true
          : /*      : oControllBatch?.to_InspectionLotWithStatus
                ?.InspLotStatusInspCompleted ||
              oControllBatch?.to_InspectionLotWithStatus
                ?.InspLotStatusRsltsConfirmed ||
              oControllBatch?.to_InspectionLotWithStatus
                ?.InspLotStsShrtTrmInspCmpltd ||
              oControllBatch?.to_InspectionLotWithStatus
                ?.InspectionLotStatusReleased
            ? true */
            oControllBatch.some((batch) => batch.IsControllBatchCompl),
        ...res,
        ...(batchClassValuesMap[key] || {}),
        ...description,
      };
    });

    return finalResults;
  });
  this.on("getMaterialStockRollPair", async (req) => {
    const { Material: sMaterial } = req.data;

    const results = await getMaterialStock(sMaterial);
    const resultProd = await getProductInfoWithUnits([sMaterial]);

    const description = resultProd[0]?.to_Description.find(
      (desc) => desc.Language === "SK",
    );

    const aBatches = [...new Set(results.map((r) => r.Batch))];

    const oWhere = {
      FinalBatch: { in: aBatches },
    };

    const aRezKotuceRezania = await getLogsKotuceRezaniaWhere(oWhere);

    // Zavolaj batch funkciu na všetky materiály a batchy naraz

    const finalResults = results.map((res) => {
      const oRezKotuceRezania = aRezKotuceRezania.find(
        (rez) => rez.FinalBatch === res.Batch,
      );
      return {
        ...res,
        ...description,
        ...oRezKotuceRezania,
      };
    });

    return finalResults;
  });
  (this.on("getMaterialStockForBatches", async (req) => {
    const { Material, Batches } = req.data;

    return await getMaterialBatchesStock(Material, Batches);
  }),
    // =========================================================================================================================
    // Náčítanie šarži zásoby pre dutinky
    // =========================================================================================================================
    this.on("getMaterialStockTubeShell", async (req) => {
      const oEntryData = req.data;

      //return { Error: true };

      return await getTubeShellAvailStockBatch(oEntryData);

      /*   const results = await getMaterialStock(sMaterial);
      const resultProd = await getProductInfoWithUnits([sMaterial]);

      const description = resultProd[0].to_Description.find(
        (desc) => desc.Language === "SK"
      );

      const finalResult = [];
      for (const res of results) {
        finalResult.push({
          ...res,
          ...description,
        });
      } 

      return finalResult; */
    }));
  // =========================================================================================================================
  // Náčítanie paliet pre zákazku
  // =========================================================================================================================
  this.on("getHandlingUnitsForProductionOrder", async (req) => {
    const sManufacturingOrder = req.data.ManufacturingOrder;

    return await getRezPaleta([sManufacturingOrder]);

    /*    if (!Array.isArray(aManufacturingOrder)) {
      aManufacturingOrder = [aManufacturingOrder];
    } */

    /*  aManufacturingOrder = aManufacturingOrder
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    if (!Array.isArray(aManufacturingOrder)) {
      aManufacturingOrder = [aManufacturingOrder];
    }

    const aResultPalet = await getRezPaleta(aManufacturingOrder);

    const aHandlingUnits = [];
    const handlingUnitIDs = aResultPalet.map(
      (item) => item.HandlingUnitExternalID,
    );
    const aResultHaUnAll = await getHandlingUnit(handlingUnitIDs);

    // Nettto kotúčiky / kotúčik na palete
    for (const resHu of aResultHaUnAll) {
      const sum = resHu._HandlingUnitItem.reduce(
        (acc, r) => acc + r.HandlingUnitQuantity,
        0,
      );
      resHu.NettoWeight = Math.round(sum * 1000) / 1000;
    }

    // Naplnenie výsledku
    for (const item of aResultPalet) {
      const huData = aResultHaUnAll.find(
        (hu) => hu.HandlingUnitExternalID === item.HandlingUnitExternalID,
      );

      const isShipped =
        !huData ||
        (huData._HandlingUnitItem.length === 1 &&
          huData._HandlingUnitItem[0].Batch === huData.HandlingUnitExternalID &&
          huData._HandlingUnitItem[0].StorageLocation === "3000");

      aHandlingUnits.push({
        ManufacturingOrder: item.ManufacturingOrder,
        Warehouse: huData?.Warehouse,
        ApiData: huData,
        ...item,
        IsPalletConfirmed: item.IsPalletConfirmed ? true : false,
        IsPACKsConfirmed: item.IsPACKsConfirmed ? true : false,
        IsPalletPosted: item.IsPalletPosted ? true : false,
        IsSample: item.IsSample ? true : false,
        NettoWeight: huData?.NettoWeight,
        BruttoWeight: huData?.GrossWeight,
        WeightUnit: huData?.HandlingUnitTareWeightUnit,
        RollCount: huData?._HandlingUnitItem.length || item.RollCount,
        IsShipped: isShipped,
        StorageLocation: huData?._HandlingUnitItem[0]?.StorageLocation || "",
      });
    }

    return aHandlingUnits;*/
  });
  // =========================================================================================================================
  // Kontrolne dávky
  // =========================================================================================================================
  this.on("getControllBatchAttr", async (req) => {
    const { EntryBatch } = req.data;
    //const EntryBatch = "0000001249";

    return await getControllBatchAttributes(EntryBatch);
  });
  // =========================================================================================================================
  // Náčítanie operátorov
  // =========================================================================================================================
  this.on("getOperators", async (req) => {
    const results = await getOperators();

    return results;
  });

  // =========================================================================================================================
  // Náčítanie vyrobných zariadeni
  // =========================================================================================================================
  this.on("getMachines", async (req) => {
    const results = await getMachines();

    return results;
  });

  // =========================================================================================================================
  // Náčítanie číselníku chýb
  // =========================================================================================================================
  this.on("getErrorCode", async (req) => {
    const results = await getErrorCode();

    return results;
  });
  // =========================================================================================================================
  // Náčítanie logov rezania
  // =========================================================================================================================
  this.on("getAllCutLogs", async (req) => {
    const param = req.data;

    const oCutsLogs = await getAllCutLogs(param);

    if (!oCutsLogs || !oCutsLogs?.Zakazky?.length) {
      return oCutsLogs;
    }

    const aMapMaterials = [
      ...new Set(oCutsLogs.Zakazky.map((z) => z.Material)),
    ];

    const aMaterialsFinalClassAtr = [];
    for (const sMaterial of aMapMaterials) {
      const oMap = await getCharcIDFromNameMap(sMaterial, "001");

      aMaterialsFinalClassAtr.push({
        Material: sMaterial,
        ClassValue: await getMatClassAttributesWithValue(sMaterial, oMap),
      });
    }

    // Potrebna klasifikácia
    for (const oZak of oCutsLogs.Zakazky) {
      oZak.FinalMaterialClassAtr = aMaterialsFinalClassAtr.find(
        (c) => c.Material === oZak.Material,
      )?.ClassValue;
    }

    return oCutsLogs;
  });
  // =========================================================================================================================
  // Itemy pre parrovaciu aplikáciu
  // =========================================================================================================================
  this.on("getItemsToPair", async (req) => {
    const { ManufacturingOrder } = req.data;

    return getLogKotuceRezaniaPolotovar(ManufacturingOrder);
  });

  //=======================================
  // Všetky packy VZ
  /* this.on("getPacksVZ", async (req) => {
    const { ManufacturingOrder } = req.data;

    const allHUVZ = 

    return getPackVZ(ManufacturingOrder);
  }); */
};
