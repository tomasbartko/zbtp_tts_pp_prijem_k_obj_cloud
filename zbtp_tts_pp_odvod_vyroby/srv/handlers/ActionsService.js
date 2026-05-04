const { executeHttpRequest } = require("@sap-cloud-sdk/http-client");
const {
  createBatch,
  createControlBatch,
  changeCharValueForBatch,
  getBatch,
  createCharValueForBatch,
  createCharValueForBatchAll,
  getProduct,
  getMaterialStock,
  getTubeShellAvailStockBatch,
  getControllBatchForEntriesRoll,
} = require("../logic/materialBatch");

const {
  createDocumentConfirm,
  getProductionOrderConfirmation,
  createDocumentConfirm2,
  stornoProductionOrderConfirmation,
  createMaterialDocument,
  createOutboundDelivery,
  releaseAllocatedStock,
  updateProductionOrderTotalQuantity,
} = require("../logic/productionOrderConfirmation");

const {
  createHandlingUnit,
  createHandlingUnitItem,
  packingHandlingUnitsInHandlingUnit,
  createHandlingUnitItemWithWhse,
  getWhsePhyStByProd,
  deleteHandlingUnit,
  createPackIDForItemsLogic,
  updateHU,
  unpackHandlingUnitItemWithWhse,
  unpackHandlingUnitItemWithWhseQuantity,
  unpackHandlingUnitItemQuantity,
  getHandlingUnit,
  packingSemiProductOnPack,
} = require("../logic/handlingUnit");

const {
  createWHTaskAndConfirmForDelivery,
  createWHTaskAndConfirmForDeliveryOUT,
  createWHTaskDelivery,
  createWHTask,
  confirmWHTaskForDelivery,
  getPostGoodRec,
  getEWMInboundDelivery,
  getEWMOutboundDelivery,
  getEWMInboundDeliveryAll,
  getEWMInbAndPostGoodRec,
  stornoProdOrderConfirm,
  moveHandlingUnit,
  moveHandlingUnitAndConfirm,
  confirmWHTask,
  postReverseGoodReceipt,
  postGoodReceiptOut,
  createWMTask,
  changeStorLocBatch,
} = require("../logic/whOperation");

const {
  createBatchClassValue,
  updateBatchClassValue,
  createAllCharcValueForBatch,
  buildCharcMapWithIDs,
  updateEntryMaterialBatchClass,
  updateEntryMaterialRollLength,
  reverseEntryMaterialBatchClass,
} = require("../logic/classification");
const {
  logRezanie,
  logKotuceRezania,
  logZakazka,
  logPaleta,
  logPack,
  logPackKotuce,
  getLogRezanie,
  getLogZakazka,
  updateLogPalety,
  updateLogRezanie,
  updateLogKotuceRezania,
  updateLogZakazka,
  deleteLogPaleta,
  recoverCutData,
  updateLogPaletyData,
  updateLogPaleta,
  saveLogRezanie,
  saveLogZakazka,
  saveLogKotuceRezania,
  getLogKotuceRezania,
  getRezPaleta,
  deleteKotuceRezania,
  logLock,
  deleteLogLock,
} = require("../helper/logFunction");
const { getService } = require("../helper/serviceManager");
const {
  createTxtToDown,
  sleep,
  callOData2_0,
  productionOrderTeuz,
  buildODataFilter,
  updateLog,
  chunkArray,
  deleteLog,
  deleteLogUniq,
  formattedError,
} = require("../helper/commonFunction");

const {
  getTokenAndUrl,
  renderTemplate,
  uploadDocument,
  printTask,
} = require("../logic/print");

module.exports = async function () {
  this.on("test", async (req) => {
    /*  const LOCK_API = await getService("YY1_REZ_LOCK_ODVOD_CDS_0001");
    const { YY1_REZ_LOCK_ODVOD } = LOCK_API.entities;
    // Spustim lock
    // zavolám ?

    const res5 = await LOCK_API.run(SELECT.from(YY1_REZ_LOCK_ODVOD).where());

    const api = "YY1_REZ_REZANIE_CDS_0001";
    const entita = "YY1_REZ_REZANIE";

    const filterData = {
      CutID: "0000000052",
    };

    const filter = buildODataFilter(filterData);

    const del = await deleteLogUniq(api, entita, filter);

    return; */
    // Skúsim zapísať všetky naraz
    const Head = {
      ENGID: "MET1",
      Operator: "Pavlik",
    };

    const Orders = [
      { ManufacturingOrder: "4000520" },
      { ManufacturingOrder: "4000522" },
      { ManufacturingOrder: "4000523" },
    ];

    const aLogData = Orders.map((o) => {
      return {
        ManufacturingOrder: o.ManufacturingOrder,
        ENGID: Head.ENGID,
        OPERATOR: Head.Operator,
      };
    });

    const aOrderID2 = Orders.map((o) => o.ManufacturingOrder);

    const resGetLock = await LOCK_API.run(
      SELECT.one.from(YY1_REZ_LOCK_ODVOD).where({
        EngID: { "<>": Head.ENGID },
        OrderID: { in: aOrderID2 },
      }),
    );

    const results = await Promise.allSettled(
      aLogData.map((oLogData) => logLock(oLogData)),
    );

    // Ak jedna chyba načitávam čo mám na pracovisku
    const res = await LOCK_API.run(SELECT.from(YY1_REZ_LOCK_ODVOD).where());

    const aOrderID = res.map((o) => {
      return { ManufacturingOrder: o.OrderID };
    });

    if (results.some((r) => r.status === "rejected" || r.value.Error)) {
      const results = await Promise.allSettled(
        aOrderID.map((oOrder) => deleteLogLock(oOrder)),
      );

      if (results.some((r) => r.status === "rejected" || r.value.Error)) {
        Head.Error = true;
        Head.Result = "Nepodarilo sa vymazať LOCK! ";
        return { Head };
      }
    }

    // cele vymažem buď po chybe alebo po odvode

    const results2 = await Promise.allSettled(
      aOrderID.map((oOrder) => deleteLogLock(oOrder)),
    );

    if (results.some((r) => r.status === "rejected" || r.value.Error)) {
      Head.Error = true;
      Head.Result = "Nepodarilo sa vymazať LOCK! ";
      return { Head };
    }

    return;
    return await updateProductionOrderTotalQuantity("4000488", 150);

    //return await updateProductionOrderTotalQuantity("4000282", 10);

    const resultDelete = await deleteKotuceRezania(req, {
      FinalBatch: "0000007315",
      CutID: "0000001050",
      ArmNumber: "03",
    });

    if (resultDelete.Error) {
      return;
    }

    const entryItem = {
      FinalMaterial: "400000111",
      FinalBatch: "0000007192",
      HandlingUnit: "1000002451",
    };

    const resPack = await createHandlingUnitItemWithWhse(entryItem, "100");

    if (resPack.Error) {
      return resPack;
    }

    return;

    await this.send("printService", {
      HUs: ["12345"],
      Batches: [],
      MetData: [],
    });

    await packingSemiProductOnPack({
      FinalBatch: "0000005414",
      FinalMaterial: "600023998",
      PackID: "",
      EWMWarehouse: "100",
      RollSide: "S",
      QuantityUnit: "KG",
      EWMStorageBinOUT: "REZ_MET5-OUT",
    });

    return;
    await unpackHandlingUnitItemWithWhseQuantity({
      EWMWarehouse: "100",
      FinalBatch: "0000001711",
      FinalMaterial: "600000020",
      HandlingUnit: "7000001229",
      Quantity: 2,
      StockItemUUID: "fa163eaf-5600-1fe1-80e9-3fe4350257e9",
    });

    await unpackHandlingUnitItemQuantity({
      EWMWarehouse: "100",
      FinalBatch: "0000001711",
      FinalMaterial: "600000020",
      HandlingUnit: "7000001229",
      Quantity: 2,
      StockItemUUID: "fa163eaf-5600-1fe1-80e9-3fe4350257e9",
    });

    return;

    const API_COGI = await getService("YY1_COGI_INFO_CDS_0001");
    const { YY1_COGI_INFO } = API_COGI.entities;

    const resultCogi = await API_COGI.run(
      SELECT.from(YY1_COGI_INFO).where({
        Batch: "0000004800	",
      }),
    );

    console.log("");

    /*   const API_REZ_KOT = await getService("YY1_REZ_REZANIE_KOTUCE_CDS_0001");
    const { YY1_REZ_REZANIE_KOTUCE } = API_REZ_KOT.entities;

    const API_KOT_REZ = await getService("YY1_REZ_KOTUCE_REZANIA_CDS_0001");
    const { YY1_REZ_KOTUCE_REZANIA } = API_KOT_REZ.entities;

    const resulKOTREZ = await API_KOT_REZ.run(
      SELECT.from(YY1_REZ_KOTUCE_REZANIA)
    );

    for (const oResKot of resulKOTREZ) {
      delete oResKot.to__ErrorCode;
      delete oResKot.to_ErrorCode;
      delete oResKot.to_SAPSysAdminDataChangeUser;
      delete oResKot.to_SAPSysAdminDataCreateUser;
      delete oResKot.$metadata;

      delete oResKot.SAP_CreatedByUser;
      delete oResKot.SAP_CreatedByUser_Text;
      delete oResKot.SAP_CreatedDateTime;
      delete oResKot.SAP_LastChangedByUser;
      delete oResKot.SAP_LastChangedByUser_Text;
      delete oResKot.SAP_LastChangedDateTime;
      delete oResKot.SAP_UUID;
      oResKot.Quantity = oResKot.Quantity;
      delete oResKot.Quantity;
      oResKot.PackID = oResKot.PackID_New;
      delete oResKot.PackID_New;

      const res = await callOData2_0({
        serviceName: "YY1_REZ_REZANIE_KOTUCE_CDS_0001",
        entityName: "YY1_REZ_REZANIE_KOTUCE",
        data: oResKot,
        method: "POST",
      });
      if (res.Error) {
        console.log(res.Result);
      }
    } */

    return;
    // 1636
    const API_ORCO = await getService("API_PROD_ORDER_CONFIRMATION_2_SRV");
    const { ProdnOrdConf2 } = API_ORCO.entities;

    const resultApi = await API_ORCO.run(
      SELECT.from(ProdnOrdConf2, (po) => {
        po("*");
        po.to_ProdnOrdConfMatlDocItm((docItm) => {
          docItm("*");
        });
      }).where({
        ConfirmationGroup: "1637",
      }),
    );

    return resultApi;

    const API_WHRES = await getService("WAREHOUSEAVAILABLESTOCK_0001");
    const { WarehouseAvailableStock } = API_WHRES.entities;

    const API_MAT = await getService("API_MATERIAL_DOCUMENT_SRV");
    const { A_MaterialDocumentItem } = API_MAT.entities;

    const bSpecialStock = true;

    // z E
    const tstm = bSpecialStock
      ? await API_MAT.run(
          SELECT.one(
            "SpecialStockIdfgSalesOrder",
            "SpecialStockIdfgSalesOrderItem",
          )
            .from(A_MaterialDocumentItem)
            .where({
              Material: "600000011",
              Batch: "0000002635",
              GoodsMovementType: "411",
              QuantityInEntryUnit: "6.93",
            }),
        ) // Do volnej
      : await API_WHRES.run(
          SELECT("*")
            .one.from(WarehouseAvailableStock)
            .where({
              Product: "600000011",
              Batch: "0000002635",
              SpecialStockIdfgSalesOrder: { "!=": "" },
              EWMStorageBin: "REZ_ME14-IN",
              EWMWarehouse: "100",
            }),
        );

    const matDocData = {
      CtrlPostgForExtWhseMgmtSyst: "3",
      GoodsMovementCode: "04",
      PostingDate: "/Date(1763710648550)/",
      to_MaterialDocumentItem: {
        results: [
          {
            Material: "600000011",
            Batch: "0000002635",
            Plant: "1000",
            QuantityInEntryUnit: "6.93",
            EntryUnit: "KG",
            EWMStorageBin: "REZ_ME14-IN",
            EWMWarehouse: "100",
            GoodsMovementType: bSpecialStock ? "412" : "411",
            InventorySpecialStockType: "E",
            SpecialStockIdfgSalesOrder: tstm.SpecialStockIdfgSalesOrder,
            SpecialStockIdfgSalesOrderItem: tstm.SpecialStockIdfgSalesOrderItem,
            IssgOrRcvgBatch: "0000002635",
            IssgOrRcvgMaterial: "600000011",
            IssuingOrReceivingPlant: "1000",
            IssuingOrReceivingStorageLoc: "2001",
            StorageLocation: "2001",
          },
        ],
      },
    };

    const createMatDoc = await createMaterialDocument(matDocData);

    if (createMatDoc.Error) {
      boItem.Error = true;
      boItem.Message.push(createMatDoc.Result);
      console.log("mat dok failed");
    }
    return createMatDoc;
    //const result =  await getBatch("400000060", "0000001712");

    //result.to_BatchCharc.filter(item => item.to_BatchCharcValue && item.to_BatchCharcValue.length > 0)
    /*    const result10 = await confirmWHTask();

    return result10; */
    /*         const item = {
      FinalBatch: "0000000320",
      FinalMaterial: "A400027665",
    };
    const result = await getWhsePhyStByProd(item); */
    //POST <host>/sap/opu/odata4/sap/api_handlingunit/srvd_a2x/sap/handlingunit/0001/HandlingUnit(HandlingUnitExternalID='800437300',Warehouse='1050')/SAP__self.RepackHandlingUnitHeader

    /*  const sWareHouse = "2750";
    const sParentHandlingUnit = "300000209";
    const aHandlingUnits = [
      { HandlingUnit: "300000216" },
      { HandlingUnit: "300000215" },
    ];

    const result = await packingHandlingUnitsInHandlingUnit(
      sParentHandlingUnit,
      aHandlingUnits,
      sWareHouse
    );


*/
    /*     const data = {
      HandlingUnitAltUnitOfMeasure: "PC",
      HandlingUnit: "1000000158",
      HandlingUnitQuantity: 1,
      HandlingUnitQuantityUnit: "KG",
      StockItemUUID: "fa163eaf-5600-1fe0-99f3-b0c72c89d3fb",
      Warehouse: "200",
    };
    const result = createHandlingUnitItem(data, "200"); */

    //select z EWM -> všetky materialy + všetky šarže
    // return getBatch("0000000409");
    /*     const data2 = {
      Material: "600000010",
      Batch: "0000000409",
      CharcInternalID: "827",
    };

    return createBatchWithClass(data2); */

    /*    const resultStorno = await stornoProdOrderConfirm("309", "21");

    return; */

    /*     const API_WHSE = await getService("API_MATERIAL_DOCUMENT_SRV");
    const { WarehousePhysicalStockProducts } = API_WHSE.entities;

    return await API_WHSE.run(
      SELECT.one("*")
        .from(WarehousePhysicalStockProducts)
        .where({ Batch: "0000000163" })
        .orderBy({ Batch: "desc" })
    ); */

    return await createCharValueForBatchAll();

    const data2 = {
      Batch: "0000000120",
      CharcFromDecimalValue: 560,
      CharcInternalID: "829",
      Material: "600000010",
    };

    const result3 = await buildCharcMapWithIDs();

    return changeCharValueForBatch(data2);

    const API_WHSE = await getService("CE_WHSEPHYSICALSTOCKPRODUCTS_0001");
    const { WarehousePhysicalStockProducts } = API_WHSE.entities;

    const result = await API_WHSE.run(
      SELECT.one("*")
        .from(WarehousePhysicalStockProducts)
        .where({ Batch: "0000000163" })
        .orderBy({ Batch: "desc" }),
    );

    const data = {
      EWMWarehouse: result.EWMWarehouse, // "200" ← sklad
      WarehouseProcessType: "S999", // vlastný proces typu preskladnenie alebo HU pohyb
      Product: result.Product, // "400000011"
      Batch: result.Batch, // "0000000162"
      TargetQuantityInAltvUnit: result.EWMStockQuantityInBaseUnit || 1, // 2 KG → počet, môžeš nastaviť 1 ak zabaluješ do HU
      AlternativeUnit: result.EWMStockQuantityAltvUnit || "",
      EWMStockType: result.EWMStockType || "", // "F3" = Quality Inspection stock, "F" = Unrestricted
      EWMStockOwner: "0001000000", // "1000000"
      EntitledToDisposeParty: result.EntitledToDisposeParty, // "1000000"
      SourceStorageType: result.EWMStorageType, // "S970"
      SourceStorageBin: result.EWMStorageBin, // "CL-AREA"
      SourceHandlingUnit: result.HandlingUnitNumber, // ak nie je v stocke, vlož HU manuálne
      DestinationStorageType: "Z002", // cieľové úložisko (príklad)
      DestinationStorageBin: "EF_2ZV", // cieľový bin
      //DestinationHandlingUnit: "1000000158", // zabalenie do rovnakého HU
    };

    return createWHTask("", data);
  });

  // =========================================================================================================================
  // Vytvorenie šarží + kontrolných dávok - po úspešnej kontrole
  // =========================================================================================================================
  this.on("createBatchAndControlBatch", async (req) => {
    const aItems = req.data.Items;

    const processItem = async (item) => {
      if (!item.FinalBatch) {
        const { Error: bathErr, Result: batchRes } = await createBatch(
          item.FinalMaterial,
          item.Plant,
        );
        if (bathErr) {
          item.Error = true;
          item.Message = batchRes;
        } else {
          item.FinalBatch = batchRes;
        }
      }

      if (!item.CreateControlBatch || item.Error || item.ControlBatchID) return;

      const { Error, Result } = await createControlBatch(item);

      if (Error) {
        item.Error = true;
        item.Message = Result;
      } else {
        item.ControlBatchID = Result;
      }
    };

    const chunks = chunkArray(aItems, 5);
    for (const chunk of chunks) {
      await Promise.all(chunk.map(processItem));
    }

    return aItems;
  });

  /*   this.on("createBatchAndControlBatch", async (req) => {
    //const userId = req.user.id;
    const aItems = req.data.Items;

    for (const item of aItems) {
      if (!item.FinalBatch) {
        const { Error: bathErr, Result: batchRes } = await createBatch(
          item.FinalMaterial,
          item.Plant,
        );
        if (bathErr) {
          item.Error = true;
          item.Message = batchRes;
        } else {
          item.FinalBatch = batchRes;
        }
      }

      if (!item.CreateControlBatch || item.Error || item.ControlBatchID)
        continue;

      const { Error, Result } = await createControlBatch(item);

      if (Error) {
        item.Error = true;
        item.Message = Result;
      } else {
        item.ControlBatchID = Result;
      }
    }

    return aItems;
  }); */

  // =========================================================================================================================
  // Vytvorenie palety (HU) pre zakázku
  // =========================================================================================================================
  (this.on("createHandlingUnitForProdOrder", async (req) => {
    const oHandlingUnitData = req.data.Head;

    //vytvorenie handling unit
    oHandlingUnitData.HandlingUnitExternalID = await createHandlingUnit(
      oHandlingUnitData,
      req,
    );
    //priradenie ku zákazke a materialu tab. palety
    const { Error, Result } = await logPaleta(oHandlingUnitData);

    return Result;
  }),
    // =========================================================================================================================
    // Výmaz palety (HU) v rámci zakázky
    // =========================================================================================================================
    this.on("deleteHandlingUnitForProdOrder", async (req) => {
      const data = req.data;
      await deleteHandlingUnit(data, req);

      await deleteLogPaleta(data, req);
      return;
    }),
    this.on("createHandlingUnitItem", async (req) => {
      const data = req.data;

      const response = await getWhsePhyStByProd(data, 10);
      if (response.Error) return response;

      data.StockItemUUID = response.Result.StockItemUUID;
      return createHandlingUnitItem(data);
    }),
    /*     this.on("createPackID",  async (req) => {
      const { Head } = req.data;

      //nakoniec zapisať packid na item 
     }); */
    // =========================================================================================================================
    // Vytvorenie PackID pre položky (2 položky - 1 PackID)
    // =========================================================================================================================
    this.on("createPackIDForItems", async (req) => {
      const { Head, Items } = req.data;
      return await createPackIDForItemsLogic(Head, Items);
    }),
    // =========================================================================================================================
    // Párovacia aplikácia  -> vytvorenie HU (PackID), zabalenie materialu a pridanie HU (PackID) na HU (Paleta)
    // =========================================================================================================================
    this.on("packagingMat", async (req) => {
      const { Head, Items } = req.data;

      // === 1. Vytvorenie PackIDs =========================================================
      const aItems = await createPackIDForItemsLogic(Head, Items);

      // === 2. Zabalenie =========================================================
      for (const item of aItems) {
        const resHandling = await createHandlingUnitItemWithWhse(
          item,
          Head.EWMWarehouse,
        );

        if (resHandling.Error) {
          item.Error = true;
          item.Message.push(`API HU item: ${resHandling.Result}`);
          console.log(`API HU item: ${resHandling.Result}`);
          continue;
        }

        item.CutState = "3";
      }

      // === 3. Balenie HU do HU =========================================================
      const uniquePackIDWithHU = aItems.reduce((acc, item) => {
        if (
          item.CutState === "3" && //ak je zabalený mat.
          item.PackID && //ak má packId -> odpad a polotovar
          !acc.some((e) => e.PackID === item.PackID) //ak ešte nebol pridaný
        ) {
          acc.push({
            PackID: item.PackID,
            HandlingUnit: item.HandlingUnit,
          });
        }
        return acc;
      }, []);

      for (const uniq of uniquePackIDWithHU) {
        const { Error, Result } = await packingHandlingUnitsInHandlingUnit(
          uniq.HandlingUnit,
          uniq.PackID,
          Head.EWMWarehouse,
        );

        if (Error) {
          uniq.Error = true;
          uniq.Message = `API HU do HU: ${Result}`;
          console.log(`API HU do HU: ${Result}`);
          continue;
        }

        const item = aItems.find(
          (i) =>
            i.HandlingUnit === uniq.HandlingUnit && i.PackID === uniq.PackID,
        );

        if (item) {
          item.CutState = "4";
          const resUpdatePalety = await updateLogPalety(item);
          if (resUpdatePalety.Error) {
            item.Error = true;
            item.Message.push(`API log. palety: ${resUpdatePalety.Result}`);
            console.log(`API log. palety: ${resUpdatePalety.Result}`);
          }
        }
        const errorMap = new Map(
          uniquePackIDWithHU
            .filter((pack) => pack.Error)
            .map((pack) => [pack.PackID, pack.Message]),
        );

        if (errorMap.size > 0) {
          for (const item of Items) {
            const errorMsg = errorMap.get(item.PackID);
            if (errorMsg) {
              item.Error = true;
              item.Message.push(errorMsg);
            }
          }
        }
      }

      return Items;
    }),
    // =========================================================================================================================
    // Vytvorenie spätného hlásenia
    // + zápis hlavičky, zákaziek a položiek
    // + zabalenie výstupného materiálu a šarže na HU
    // ++ v prípade metalízy zabalenie PackID na paletu
    // =========================================================================================================================
    this.on("createProdOrderConfirm_V1", async (req) => {
      const { Head, Items, Orders } = req.data;
      let sCutState = "1";
      console.log("START Prod. Order Confirm");

      const { Error, Result: sCutID } = await logRezanie(Head);
      if (Error) req.reject(400, "Chyba pri zápise rezania - vyladiť");
      Head.CutID = sCutID;
      isMetalized = Head.CutType === "M";
      let aModifyItems = [];

      //jedna zakázka jedno hlásenie
      for (const order of Orders) {
        order.CutID = Head.CutID;
        let oMatDoc;
        const matchingItems = Items.filter(
          (item) => item.ManufacturingOrder === order.ManufacturingOrder,
        );

        const createOrderRes = await createDocumentConfirm(matchingItems);
        if (createOrderRes.Error) {
          order.Error = true;
          order.Message.push(`API log. zak. ${createOrderRes.Result}`);
          console.log("Create DOC ERR");
        } else {
          order.ConfirmationGroup = createOrderRes.Result.ConfirmationGroup;
          order.ConfirmationCount = createOrderRes.Result.ConfirmationCount;
          sCutState = "2";
          order.CutState = sCutState;
          console.log("Create DOC SUCCESS");

          const resultPostGR = await getEWMInbAndPostGoodRec(
            order.ManufacturingOrder,
            order.Material,
            matchingItems[0].FinalBatch,
          );

          if (resultPostGR.Error) {
            order.Error = true;
            order.Message.push(`API príjem dodávky. ${resultPostGR.Result}`);
            console.log("POST GR ERR");
            continue;
          }
          console.log("POST GR SUCCESS");

          const resultCreateWH = await createWHTaskAndConfirmForDelivery(
            resultPostGR.Result,
          );
          if (resultCreateWH.Error) {
            order.Error = true;
            order.Message.push(
              `API vytvorenie WHTask a potvrdenie. ${resultCreateWH.Result}`,
            );
            console.log("CREATE WHTASK and Confirm ERR");
            continue;
          }
          console.log("CREATE WHTASK and Confirm SUCCESS");
        }

        //vždy
        const logZakazkaRes = await logZakazka(order);
        if (logZakazkaRes.Error) {
          order.Error = true;
          order.Message.push(`API log. zak. ${logZakazkaRes.Result}`);
          console.log("Create log zak ERR");
        }
        console.log("Create log SUCCCESS");
        //ak nie je chyba
        if (!order.Error) {
          //klasicke rezanie
          if (!isMetalized) {
            for (const item of matchingItems) {
              item.CutState = "1";
              const resHandlingUnititem = await createHandlingUnitItemWithWhse(
                item,
                Head.EWMWarehouse,
              );

              if (resHandlingUnititem.Error) {
                item.Error = true;
                item.Message.push(
                  `API HandlingUnitItem: ${resHandlingUnititem.Result}`,
                );
                console.log("PACK material ERR");
                continue;
              }
              item.CutState = "2";
              console.log("PACK material SUCCESS");
              //ak nie je chyba update count
              const resUpdatePalety = await updateLogPalety(item);

              if (resUpdatePalety.Error) {
                item.Error = true;
                item.Message.push(`API log. palety: ${resUpdatePalety.Result}`);
                console.log("UPDATE log palety ERR");
                continue;
              }
              console.log("UPDATE log palety SUCCCESS");
            }
          }
          //metaliza rezanie zabalenie
          if (isMetalized) {
            for (const item of matchingItems) {
              item.CutState = "1";
              const resHandlingUnititem = await createHandlingUnitItemWithWhse(
                item,
                Head.EWMWarehouse,
              );

              if (resHandlingUnititem.Error) {
                item.Error = true;
                item.Message.push(
                  `API HandlingUnitItem: ${resHandlingUnititem.Result}`,
                );
                console.log("META PACK ERR");
                continue;
              }
              console.log("META PACK SUCCESS");
              item.CutState = "2";
            }
          }

          oMatDoc = await getProductionOrderConfirmation(
            order.ConfirmationGroup,
            order.ConfirmationCount,
          );
        }

        for (const item of matchingItems) {
          item.CutID = Head.CutID;
          item.ConfirmationGroup = order.ConfirmationGroup;
          item.ConfirmationCount = order.ConfirmationCount;

          const docItem101 = oMatDoc[0].to_ProdnOrdConfMatlDocItm.find(
            (docItem) =>
              docItem.Batch === item.FinalBatch &&
              docItem.GoodsMovementType === "101",
          );

          item.MaterialDocument = docItem101?.MaterialDocument;
          item.MaterialDocumentYear = docItem101?.MaterialDocumentYear;

          const { Error, Result } = await logKotuceRezania(item);

          if (Error) {
            item.Error = true;
            item.Message.push(`API log. kotuceRezania: ${Result}`);
            console.log("KOTUC LOG ERR");
          }
          console.log("KOTUC LOG SUCCCESS");
          aModifyItems.push(item);
        }
      }
      //ak je metaliza, tak balenie PackID na Paletu
      if (isMetalized) {
        //doplniť podmienku na úspešne
        const seenPackIDs = new Set();
        const uniquePackIDWithHU = [];

        aModifyItems.forEach((item) => {
          if (!seenPackIDs.has(item.PackID) && item.CutState === "2") {
            //musí byť material zabalený na palete
            seenPackIDs.add(item.PackID);
            uniquePackIDWithHU.push({
              PackID: item.PackID,
              HandlingUnit: item.HandlingUnit,
            });
          }
        });

        for (let uniqPackIDWithHU of uniquePackIDWithHU) {
          const { Error, Result } = await packingHandlingUnitsInHandlingUnit(
            uniqPackIDWithHU.HandlingUnit,
            uniqPackIDWithHU.PackID,
            Head.EWMWarehouse, //doplnit
          );
          if (Error) {
            uniqPackIDWithHU.Error = true;
            uniqPackIDWithHU.Message = `API log. balenie HU do HU: ${Result}`;
            console.log("HU IN HU LOG ERR");
          } else {
            console.log("HU IN HU LOG SUCC");

            const item = aModifyItems.find(
              (item) =>
                item.HandlingUnit === uniqPackIDWithHU.HandlingUnit &&
                item.PackID === uniqPackIDWithHU.PackID,
            );
            const resUpdatePalety = await updateLogPalety(item); // Zabalim material na HU 2x

            if (resUpdatePalety.Error) {
              item.Error = true;
              item.Message.push(`API log. palety: ${resUpdatePalety.Result}`);
              console.log("UPDATE log palety ERR");
              continue;
            }
            console.log("UPDATE log palety SUCCCESS");
          }
        }

        //ak chyba pri balení hu do hu
        const errorMap = new Map(
          uniquePackIDWithHU
            .filter((pack) => pack.Error)
            .map((pack) => [pack.PackID, pack.Message]),
        );

        if (errorMap.size > 0) {
          for (const item of aModifyItems) {
            const errorMsg = errorMap.get(item.PackID);
            if (errorMsg) {
              item.Error = true;
              item.Message.push(errorMsg);
            }
          }
        }
      }
      return { Items: aModifyItems, Head: Head, Orders: Orders };
    }));

  // CutState - Stav procesu rezania:  TEST2
  // 1 - Rezanie spustené (začiatok procesu, hlavička vytvorená)
  // 2 - Vytvorenie odvodu (zákazka vytvorená, potvrdenie dokumentu)
  // 5 - Vytvorenie Handling Unit položky (kotúče / položky handling unit)
  // 6 - Zabalenie Handling Unit do palety (balenie handling unit do palety)
  // 7 - Rezanie spracované s chybami (chyby v hlavičke alebo ce lom rezaní)
  // 8 - Zakázka spracovaná s chybami (chyby v niektorých položkách)
  // 9 - Úspešne spracované (všetko bez chyby, dokončené)

  this.on("createProdOrderConfirm", async (req) => {
    const API_COGI = await getService("YY1_COGI_INFO_CDS_0001");
    const { YY1_COGI_INFO } = API_COGI.entities;

    const API_ORCO = await getService("API_PROD_ORDER_CONFIRMATION_2_SRV");
    const { ProdnOrdConfMatlDocItm } = API_ORCO.entities;

    const LOCK_API = await getService("YY1_REZ_LOCK_ODVOD_CDS_0001");
    const { YY1_REZ_LOCK_ODVOD } = LOCK_API.entities;

    //Recovery Run ====================================
    let sHeadCutState;
    const sItemCutState = [],
      sOrderCutState = [];
    //=================================================
    let finalResult = { Items: [], Head: null, Orders: [] };
    let isMetalized;
    let { Head, Items, Orders, CutID } = req.data;

    const isRepair = !!CutID;

    //Recovery Run =========================================================================
    if (isRepair) {
      ({ Head, Items, Orders } = await recoverCutData(CutID));

      // Head cut state
      sHeadCutState = Head.CutState;

      // Items cut state
      for (const item of Items) {
        sItemCutState.push({
          FinalBatch: item.FinalBatch,
          CutState: item.CutState,
        });
        item.PackID = item.PackID;
      }

      // Orders cut state
      for (const order of Orders) {
        sOrderCutState.push({
          ManufacturingOrder: order.ManufacturingOrder,
          CutState: order.CutState,
        });
      }
    }

    console.log("START Prod. Order Confirm");

    finalResult = { Items, Head, Orders };

    isMetalized = Head.CutType === "M" || Head.CutType === "P";
    Head.Error = false;
    Head.Message = [];

    Orders = Orders.filter((order) =>
      Items.some(
        (item) => item.ManufacturingOrder === order.ManufacturingOrder,
      ),
    );

    // ====================================================================================
    // LOCK cez BO
    const aLogData = Orders.map((o) => {
      return {
        ManufacturingOrder: o.ManufacturingOrder,
        Machine: Head.Machine,
        Operator: Head.Operator,
      };
    });

    const resPostLog = await Promise.allSettled(
      aLogData.map((oLogData) => logLock(oLogData)),
    );

    // Ak jedna chyba načitávam čo mám na pracovisku
    const resGetLock = await LOCK_API.run(
      SELECT.from(YY1_REZ_LOCK_ODVOD).where({
        EngID: Head.Machine,
      }),
    );

    const aOrderID = resGetLock.map((o) => o.OrderID);

    if (resPostLog.some((r) => r.status === "rejected" || r.value.Error)) {
      // AK bola chyba mažem všetko

      if (aOrderID.length) {
        const results = await Promise.allSettled(
          aOrderID.map((sOrder) => deleteLogLock(sOrder)),
        );

        // AK by náhodou bola chyba aj sem
        if (results.some((r) => r.status === "rejected" || r.value.Error)) {
          Head.Error = true;
          Head.Message = "Nepodarilo sa vymazať LOCK! ";
          return finalResult;
        }
      }

      const myOrders = Orders.map((o) => o.ManufacturingOrder);

      const where = {
        /* EngID: { "<>": Head.Machine }, */
      };

      if (myOrders.length) {
        if (myOrders.length > 1) {
          where.OrderID = { in: myOrders };
        } else {
          where.OrderID = myOrders[0];
        }

        // Inak dám vedieť prečo
        const resGetLock = await LOCK_API.run(
          SELECT.one.from(YY1_REZ_LOCK_ODVOD).where(where),
        );

        if (resGetLock) {
          Head.Error = true;
          Head.Message.push(
            `Odvod je momentálne blokovaný uživateľom ${resGetLock.Operator} na pracovisku ${resGetLock.EngID}, skuste neskôr`,
          );
          return finalResult;
        }
      }
    }

    try {
      // === 1. Vykonaj spracovanie pre každú objednávku ===
      for (const order of Orders) {
        let oMatDoc;
        let resultPostGR;
        order.Error = false;
        order.Message = [];

        const matchingItems = Items.filter(
          (item) => item.ManufacturingOrder === order.ManufacturingOrder,
        );
        // Neviem či može nastať ale ak obj. nemá položky - tak err  ---> poriešiť či vobec zapisovať obj. bez položiek pri metalize ??
        if (matchingItems.length === 0) continue;

        // === Preskoč spracovanie ak už je vyšší krok hotový ===========================================================
        const currentCutState = parseInt(order.CutState || "0");
        if (currentCutState >= 6) continue;

        // Vytvorenie položky pre odpad
        // Pri met. ak ešte neprešlo hlásenie
        if (isMetalized && Number(order.CutState) < 2 && order.Waste > 0) {
          const baseItem = matchingItems[0];

          const wasteItem = {
            ...baseItem,
            OperationCode: "2",
            Quantity: order.Waste,
            TubeShellBatch: "", // bez dutinky ak ide o odpad na zákazku
            PackID: "",
            HandlingUnit: "",
            IsOrderWaste: true,
            ManufacturingOrder: order.ManufacturingOrder,
          };

          matchingItems.push(wasteItem);
        }
        // Z viazanej na voľnu zásobu
        //transfromStock(Head, matchingItems)
        //CutState = 1 - only polotovar a metalized a ešte nebolo preučtované
        if (
          isMetalized &&
          order.CutState === "0" &&
          matchingItems.some((item) => item.OperationCode === "4")
        ) {
          const result = await releaseAllocatedStock(
            Head,
            matchingItems,
            false,
          );

          if (result.Error) {
            order.Error = true;
            order.Message.push(`Preučtovanie zásoby ${result.Result}`);
            console.log(`Preučtovanie zásoby. ${result.Result}`);
            continue;
          }
          order.CutState = "1";
        } else {
          order.CutState = order.CutState || "1";
        }

        // 1.1 Vytvorenie potvrdenia objednávky (ak ešte nebolo)
        if (currentCutState < 2) {
          //Kontrola či už existuje odpad ak už raz bolo rezané, a ďalšia kontrola o aku app ide
          //Vytvorenie položky na odpad
          if (
            !isMetalized &&
            Head.CutType !== "P" && //velke rezanie alebo metalíza
            order.Waste > 0
          ) {
            const baseItem = matchingItems[0];

            const wasteItem = {
              ...baseItem,
              OperationCode: "2",
              Quantity: order.Waste,
              TubeShellBatch: "", // bez dutinky ak ide o odpad na zákazku
              PackID: "",
              HandlingUnit: "",
              IsOrderWaste: true,
              ManufacturingOrder: order.ManufacturingOrder,
            };

            matchingItems.push(wasteItem);
          }

          // Párovanie - z každej položky zvlašť odpad
          if (Head.CutType === "P") {
            const newWasteItems = matchingItems
              .filter((item) => item.OperationCode !== "2" && item.Waste > 0)
              .map((item) => {
                const wasteQty = Number(item.Waste.toFixed(3));

                return {
                  ...item,
                  OperationCode: "2", // označíme ako odpad
                  Quantity: wasteQty, // množstvo odpadu
                  TubeShellBatch: "", // bez dutinky
                  PackID: "",
                  HandlingUnit: "",
                  IsOrderWaste: true,
                  EntryMaterial: item.EntryMaterial, // zachováme pôvodný vstupný materiál
                  EntryBatch: item.EntryBatch, // zachováme pôvodnú šaržu vstuputest
                  ManufacturingOrder: order.ManufacturingOrder,
                };
              });

            if (newWasteItems.length > 0) {
              matchingItems.push(...newWasteItems);
            }
          }

          //======================================================================
          // Pri polotovarovej zak. musím zvyšiť objem zak. lebo inak padá odvod do COGI, tak isto pri párovaní
          /*       if (
            (isMetalized &&
              matchingItems.some((item) => item.OperationCode === "4")) ||
            Head.CutType === "P"
          ) { */
          const sumQuantity = matchingItems.reduce(
            (acc, item) => acc + Number(item.Quantity),
            0,
          );

          const updRes = await updateProductionOrderTotalQuantity(
            order.ManufacturingOrder,
            sumQuantity,
          );

          if (updRes.Error) {
            order.Error = true;
            order.Message.push(
              `Chyba pri navýšení kapacity zákazky: ${updRes.Result}`,
            );
            console.log(`API log. zak. ${updRes.Result}`);
            continue;
          }
          //}

          const createOrderRes = await createDocumentConfirm(
            matchingItems,
            Head,
          );
          if (createOrderRes.Error) {
            order.Error = true;
            order.Message.push(`Chyba pri odvode: ${createOrderRes.Result}`);
            console.log(`API log. zak. ${createOrderRes.Result}`);
            continue;
          }

          order.ConfirmationGroup = createOrderRes.Result.ConfirmationGroup;
          order.ConfirmationCount = createOrderRes.Result.ConfirmationCount;
          order.CutState = "2";
        }

        order.CutState = "4";

        if (!order.ConfirmationGroup) {
          const resultApi = await API_ORCO.run(
            SELECT.from(ProdnOrdConfMatlDocItm, (item) => {
              item("ConfirmationGroup", "ConfirmationCount");
            }).where({
              Batch: matchingItems[0].Batch,
            }),
          );

          order.ConfirmationGroup = resultApi?.ConfirmationGroup;
          order.ConfirmationCount = resultApi?.ConfirmationCount;
        }

        // 1.4 Príprava údajov pre položky
        oMatDoc = await getProductionOrderConfirmation(
          order.ConfirmationGroup,
          order.ConfirmationCount,
        );

        // ===========================================================
        // Vymaz kľuča

        // Hladá zásobu ale vymazať potrebujeme aj tak
        const findInEWM = await getWhsePhyStByProd(matchingItems[0], 20);

        //if (findInEWM.Error) {
        const resultsDeleteLog = await deleteLogLock(order.ManufacturingOrder);

        // AK by náhodou bola chyba aj sem
        if (resultsDeleteLog.Error) {
          Head.Error = true;
          Head.Result =
            "Nepodarilo sa vymazať LOCK! " + resultsDeleteLog.Result;
        }
        //}

        for (const item of matchingItems) {
          item.Error = false;
          item.Message = [];

          item.CutState = item.CutState ? item.CutState : "1";

          item.ConfirmationGroup = order.ConfirmationGroup;
          item.ConfirmationCount = order.ConfirmationCount;

          const oDocItem = oMatDoc?.[0]?.to_ProdnOrdConfMatlDocItm?.find(
            (docItem) =>
              docItem.Batch === item.FinalBatch &&
              docItem.GoodsMovementType === "101",
          );

          item.MaterialDocument = oDocItem?.MaterialDocument;
          item.MaterialDocumentYear = oDocItem?.MaterialDocumentYear;

          //bez balenia polotovar a odpad, pre odpad koniec
          if (item.OperationCode === "2") {
            item.CutState = isMetalized ? "3" : "2";
            continue;
          }

          if (item.OperationCode === "4") {
            if (isMetalized && Number(item.CutState) < 3) {
              const packagingSemi = await packingSemiProductOnPack(
                item,
                Head,
                matchingItems,
                this,
              );

              if (packagingSemi.Error) {
                item.Error = true;
                item.Message.push(
                  `Chyba pri balení polotovaru: ${packagingSemi.Result}`,
                );
              } else {
                item.CutState = "3";
              }
            }
            if (!isMetalized) {
              item.CutState = "2";
            }
            continue;
          }

          if (parseInt(item.CutState || "0") < 2) {
            const resHandling = await createHandlingUnitItemWithWhse(
              item,
              Head.EWMWarehouse,
            );

            if (resHandling.Error) {
              item.Error = true;
              item.Message.push(
                `Balenie kotučika ${item.FinalBatch} na paletu ${item.HandlingUnit} skončilo chybou: ${resHandling.Result}`,
              );
              console.log(`API HU item: ${resHandling.Result}`);
              continue;
            }
            item.CutState = "2";
            if (!isMetalized) {
              const resUpdatePalety = await updateLogPalety(
                item,
                isMetalized,
                "+",
              );
              if (resUpdatePalety.Error) {
                item.Error = true;
                item.Message.push(
                  `Chyba pri aktualizovaní množstva na palete ${item.HandlingUnit} : ${resUpdatePalety.Result}`,
                );
                console.log(`API log. palety: ${resUpdatePalety.Result}`);
                continue;
              }
            }
          }
        }
      }

      //=================================================
      // Výmaz záznamu z odpadu za zakázku ak nejaky bol
      const API_HU = await getService("HANDLINGUNIT_0001");
      const { HandlingUnit } = API_HU.entities;

      Items = Items.filter((item) => !item.IsOrderWaste);

      //=================================================================================================
      // === 2. Balenie HU do HU pre metalizáciu =========================================================
      if (isMetalized) {
        const packsMap = new Map();

        for (const item of Items) {
          if (!item.PackID || item.OperationCode !== "1") continue;

          if (!packsMap.has(item.PackID)) {
            packsMap.set(item.PackID, {
              PackID: item.PackID,
              HandlingUnit: item.HandlingUnit,
              allInState2: true,
            });
          }

          // ak sa nezabalil čo i len jeden, takže musí byť dva a vyššie?
          if (Number(item.CutState) < 2) {
            packsMap.get(item.PackID).allInState2 = false;
          }
        }

        const uniquePackIDWithHU = [...packsMap.values()].filter(
          (p) => p.allInState2,
        );

        const uniquePackID = uniquePackIDWithHU.map((item) => item.PackID);

        if (uniquePackID.length) {
          const aUniqPackID = await API_HU.run(
            SELECT("HandlingUnitExternalID", "ParentHandlingUnitNumber")
              .from(HandlingUnit)
              .where({
                HandlingUnitExternalID: { in: uniquePackID },
              }),
          );

          for (const uniq of uniquePackIDWithHU) {
            // Ak už bol PACK balený, netreba znova
            const aPackItem = Items.filter(
              (i) =>
                i.HandlingUnit === uniq.HandlingUnit &&
                i.PackID === uniq.PackID,
            );

            if (
              aUniqPackID.some(
                (pack) =>
                  pack.HandlingUnitExternalID === uniq.PackID &&
                  pack.ParentHandlingUnitNumber,
              )
            ) {
              aPackItem.forEach((item) => {
                if (item.CutState === "2") {
                  item.CutState = "3";
                }
              });
              continue;
            }

            const resPackHUinHU = await packingHandlingUnitsInHandlingUnit(
              uniq.HandlingUnit,
              uniq.PackID,
              Head.EWMWarehouse,
            );

            if (resPackHUinHU?.Error) {
              aPackItem.forEach((item) => {
                item.Error = true;
                item.Message.push(
                  `Chyba pri balení packu ${item.PackID} na paletu ${item.HandlingUnit}: ${resPackHUinHU.Result}`,
                );
              });
              console.log(`API HU do HU: ${resPackHUinHU.Result}`);
              continue;
            }

            //Stačí za jednu položku aktualizovať pack++ na paletu
            const resUpdatePalety = await updateLogPalety(
              aPackItem[0],
              isMetalized,
              "+",
              Head.CutType === "P",
            );

            if (resUpdatePalety.Error) {
              aPackItem.forEach((item) => {
                item.Error = true;
                item.Message.push(
                  `Chyba pri aktualizovaní množstva na paletu ${item.HandlingUnit}: ${resUpdatePalety.Result}`,
                );
              });
              console.log(`API log. palety: ${resUpdatePalety.Result}`);
            } else {
              aPackItem.forEach((item) => {
                if (item.CutState === "2") {
                  item.CutState = "3";
                }
              });
            }
          }
        }
      }

      // === 3. Nastav klasifikačné hodnoty pre šarže materiálu ================================================
      const uniqueMaterials = [...new Set(Items.map((i) => i.FinalMaterial))];
      const materialCharcMap = await buildCharcMapWithIDs(
        uniqueMaterials,
        "023",
      );

      for (const item of Items) {
        const orderReady = Orders.find(
          (order) => order.ManufacturingOrder === item.ManufacturingOrder,
        );

        if (!orderReady || orderReady.CutState !== "4") continue;

        const haveBatch = !!item.FinalBatch; //item.OperationCode !== "2";
        const isMetalizedCut = item.CutState === "3" && isMetalized;
        const isNonMetalizedCut = item.CutState === "2" && !isMetalized;

        // Ak je to odpad bez šarže, do ktorej by sa zapisala klasifikácia
        if (item.OperationCode === "2" && !haveBatch) {
          item.CutState = isMetalized ? "4" : "3";
        }

        if (haveBatch && (isMetalizedCut || isNonMetalizedCut)) {
          // kontrola na existenciu či už neboli zapísané atributy
          //const oBatch await getBatch("")

          let tries = 0;
          const maxRetries = 20;
          const delayMs = 1000;

          let oBatch;
          while (tries < maxRetries) {
            oBatch = await getBatch(item.FinalMaterial, item.FinalBatch);
            if (oBatch) {
              break;
            }

            await sleep(delayMs);
            tries++;
          }

          const oBatchWClass = (oBatch?.to_BatchCharc || []).filter(
            (item) =>
              item.to_BatchCharcValue && item.to_BatchCharcValue.length > 0,
          );

          if (oBatchWClass.length > 10) {
            item.CutState = isMetalized ? "4" : "3";
            continue;
          }

          const batchAttributes = materialCharcMap[item.FinalMaterial] || [];

          const aDataSet = createAllCharcValueForBatch(
            item,
            Head,
            batchAttributes,
          );
          //await sleep(delayMs);
          const errors = await createCharValueForBatchAll(aDataSet);

          if (errors.length > 0) {
            item.Error = true;
            item.Message.push(...errors);
            console.log(errors.join("; "));
          }

          if (!item.Error) item.CutState = isMetalized ? "4" : "3";
        }
      }

      // === 4. Zmena hodnot klasifikácie vstupného kotúča ====================================================
      /*  if (iTotalRollLength > 0 && Head.CutType !== "P") {
        const [resDN, resCZ] = await updateEntryMaterialBatchClass(
          Head,
          iTotalRollLength
        );

        [resDN, resCZ].forEach((res, idx) => {
          if (res?.Error) {
            Head.Error = true;
            const charLabel = idx === 0 ? "Dlžka návinu" : "Číslo zhodu";
            const msg = `API update klasifikácia vstup. kotuča (${charLabel}): ${res.Result}`;
            Head.Message.push(msg);
            console.error(msg);
          }
        });
      } */

      const maxValue = Math.max(...Items.map((i) => Number(i.RollLength)));
      if (Head.CutType !== "P" /*  && Head.CutState !== "2" */) {
        if (Number(Head.CutState) < 2) {
          const resRL = await updateEntryMaterialRollLength(
            Head,
            maxValue,
            "-",
          );

          if (resRL?.Error) {
            Head.Error = true;
            const msg = `Chyba pri zmene klasifikácie vstup. kotuča (dĺžka návinu): ${resRL.Result}`;
            Head.Message.push(msg);
            console.error(msg);
          } else {
            Head.CutState = "2";
          }
        }

        if (Number(Head.CutState) === 2) {
          const resCZ = await updateEntryMaterialBatchClass(Head, isRepair);

          if (resCZ?.Error) {
            Head.Error = true;
            const msg = `Chyba pri zmene klasifikácie vstup. kotuča (č.zhodu): ${resCZ.Result}`;
            Head.Message.push(msg);
            console.error(msg);
          } else {
            Head.CutState = "3";
          }
        }
      } else {
        Head.CutState = "3";
      }
      // === 5. Nastav konečné stavy ===
      for (const item of Items) {
        if (item.Error) continue;

        if (isMetalized && item.CutState >= "4") {
          item.CutState = "9"; // finálne OK pre metalizáciu
        } else if (!isMetalized && item.CutState >= "3") {
          item.CutState = "9"; // finálne OK pre veľke rezanie
        }
      }

      for (const order of Orders) {
        if (order.Error) continue;

        const relatedItems = Items.filter(
          (i) => i.ManufacturingOrder === order.ManufacturingOrder,
        );

        const allItemsOK = relatedItems.every((i) => i.CutState === "9");

        if (parseInt(order.CutState || "0") >= 4 && allItemsOK) {
          order.CutState = "9"; // objednávka je kompletne spracovaná
        }
      }

      const allOrdersOK = Orders.every((o) => o.CutState === "9");
      const allItemsOK = Items.every((i) => i.CutState === "9");
      const bHeadOK = Number(Head.CutState) >= 3;

      // Všetko v poriadku 9, ak hlavička zle ostáva head podľa hlavičky, inak ak zakazky aj položky zle tak 5, ak iba jedno tak 4
      Head.CutState =
        allOrdersOK && allItemsOK && bHeadOK
          ? "9"
          : !bHeadOK
            ? Head.CutState
            : !allOrdersOK && !allItemsOK
              ? "5"
              : "4";

      // Kontrola na COGI či sa nenašla nejaká chyba
      const aMapConfirmationGroup = Orders.map(
        (order) => order.ConfirmationGroup,
      );

      const aMapConfirmationCount = Orders.map(
        (order) => order.ConfirmationCount,
      );

      const resultCogi = await API_COGI.run(
        SELECT.from(YY1_COGI_INFO).where({
          ConfirmationGroup: { in: aMapConfirmationGroup },
          ConfirmationCount: { in: aMapConfirmationCount },
        }),
      );

      if (resultCogi.length) {
        for (const res of resultCogi) {
          const oOrder = Orders.find(
            (order) =>
              Number(order.ConfirmationGroup) ===
                Number(res.ConfirmationGroup) &&
              Number(order.ConfirmationCount) === Number(res.ConfirmationCount),
          );
          if (!oOrder) continue;
          const sMsg = `Log COGI: ${res.SystemMessageVariable1} ${res.SystemMessageVariable2} ${res.SystemMessageVariable3} ${res.SystemMessageVariable4}`;
          oOrder.Error = true;
          oOrder.Message.push(sMsg);
          console.log(sMsg);
        }
      }
    } catch (e) {
      Head.Error = true;
      // pekné serializovanie
      const sformattedError = formattedError(e);
      Head.Message.push(`Neočakávaná chyba pri rezaní:\n${sformattedError}`);
    } finally {
      console.log("=== FINAL LOGGING START ===");

      try {
        // Premaz keby náhodou
        const resGetLock = await LOCK_API.run(
          SELECT.from(YY1_REZ_LOCK_ODVOD).where({
            EngID: Head.Machine,
          }),
        );

        if (resGetLock.length) {
          const aOrderID = resGetLock.map((o) => o.OrderID);

          if (aOrderID.length) {
            const results = await Promise.allSettled(
              aOrderID.map((sOrder) => deleteLogLock(sOrder)),
            );

            // AK by náhodou bola chyba aj sem
            if (results.some((r) => r.status === "rejected" || r.value.Error)) {
              Head.Error = true;
              Head.Message = "Nepodarilo sa vymazať LOCK! ";
              return finalResult;
            }
          }
        }

        if (isRepair) {
          console.log("=== cuttingProcess REPAIR MODE ===");

          if (Head.CutState !== sHeadCutState) {
            const res = await saveLogRezanie(Head, true);
            if (res.Error) {
              Head.Error = true;
              Head.Message.push(
                `Neočakávaná chyba pri update rezania (${Head.CutID}): ${res.Result}`,
              );
              console.log("❌ Chyba update logRezanie:", res.Result);
            }
          }

          await Promise.all(
            Orders.map(async (order) => {
              const old = sOrderCutState.find(
                (o) => o.ManufacturingOrder === order.ManufacturingOrder,
              );
              if (old && old.CutState !== order.CutState) {
                const res = await saveLogZakazka(order, true);
                if (res.Error) {
                  order.Error = true;
                  order.Message.push(
                    `Chyba pri update logu zákazky (${order.ManufacturingOrder}): ${res.Result}`,
                  );
                  console.log(
                    `❌ Chyba update logZakazka pre ${order.ManufacturingOrder}:`,
                    res.Result,
                  );
                }
              }
            }),
          );

          const batchSize = 5;
          for (let i = 0; i < Items.length; i += batchSize) {
            const batch = Items.slice(i, i + batchSize);

            await Promise.all(
              batch.map(async (item) => {
                const old = sItemCutState.find(
                  (x) => x.FinalBatch === item.FinalBatch,
                );
                if (old && old.CutState !== item.CutState) {
                  const res = await saveLogKotuceRezania(item, true);
                  if (res.Error) {
                    item.Error = true;
                    item.Message.push(
                      `Chyba pri update logu kotúča (${item.Material}, ${item.FinalBatch}): ${res.Result}`,
                    );
                    console.log(
                      `❌ Chyba update logKotuceRezania pre ${item.Material}:`,
                      res.Result,
                    );
                  }
                }
              }),
            );
          }
          console.log("✅ cuttingProcess REPAIR MODE finalized");
          return { Head, Orders, Items };
        }

        const resLogRezenie = await saveLogRezanie(Head);
        if (resLogRezenie.Error) {
          Head.Error = true;
          Head.Message.push(`Chyba logRezanie : ${resLogRezenie.Result}`);
          console.log("Chyba logRezanie vo finally bloku:", sCutID);
          return finalResult;
        }

        Head.CutID = resLogRezenie.Result;

        for (const item of Items) item.CutID = Head.CutID;
        for (const order of Orders) order.CutID = Head.CutID;

        /* for (const order of Orders) {
          const res = await saveLogZakazka(order);
          if (res.Error) {
            console.log(
              `Chyba logZakazka pre ${order.ManufacturingOrder}:`,
              res.Result,
            );
            order.Message
              .push(`Chyba logZakazka pre ${order.ManufacturingOrder}:
            ${res.Result}`);
          }
        } */

        const orderBatchSize = 5;
        for (let i = 0; i < Orders.length; i += orderBatchSize) {
          const batch = Orders.slice(i, i + orderBatchSize);
          await Promise.all(
            batch.map(async (order) => {
              const res = await saveLogZakazka(order);
              if (res.Error) {
                console.log(
                  `Chyba logZakazka pre ${order.ManufacturingOrder}:`,
                  res.Result,
                );
                order.Message.push(
                  `Chyba logZakazka pre ${order.ManufacturingOrder}: ${res.Result}`,
                );
              }
            }),
          );
        }

        const itemBatchSize = 5;
        for (let i = 0; i < Items.length; i += itemBatchSize) {
          const batch = Items.slice(i, i + itemBatchSize);
          await Promise.all(
            batch.map(async (item) => {
              const res = await saveLogKotuceRezania(item);
              if (res.Error) {
                console.log(
                  `Chyba logKotuceRezania pre ${item.Material}:`,
                  res.Result,
                );
                item.Message.push(
                  `Chyba logKotuceRezania pre ${item.Material}: ${res.Result}`,
                );
              }
            }),
          );
        }

        /*   for (const item of Items) {
          const res = await saveLogKotuceRezania(item);
          if (res.Error) {
            console.log(
              `Chyba logKotuceRezania pre ${item.Material}:`,
              res.Result,
            );
            item.Message.push(`Chyba logZakazka pre ${item.ManufacturingOrder}:
            ${res.Result}`);
          }
        } */

        console.log("=== cuttingProcess FINALIZED ===");
      } catch (e) {
        Head.Error = true;
        const sFormErr = formattedError(e);
        Head.Message.push(`Neočakávaná chyba pri rezaní:\n${sFormErr}`);

        console.log("❌ Neočakávaná chyba vo finally bloku:", sFormErr);
      }
    }
    console.log(finalResult);
    return finalResult;
  });
  //TEST3
  this.on("stornoProductionOrderConfirm", async (req) => {
    //Može byť aj viacero hlásení, takže presunú na zakazku
    const { /* ConfirmationGroup, ConfirmationCount, */ CutID } = req.data;

    /*     const API_HAUN = await getService("WAREHOUSEORDER_0001");
    const { WarehouseTask } = API_HAUN.entities; */

    /*   const aWHTasks = await API_HAUN.run(
      SELECT.from(WarehouseTask).where({ Batch: "0000001338" })
    );
 */
    let { Head, Items, Orders } = await recoverCutData(CutID);
    Head.Message = [];

    if (!Items.length || !Orders.length) {
      Head = Head || {};
      Head.Error = true;
      Head.Message.push("Chybajú vstupné údaje");

      return { Head: Head, Orders: Orders, Items: Items };
    }

    const isMetalized = Head.CutType === "M";

    const API_ORCO = await getService("API_PROD_ORDER_CONFIRMATION_2_SRV");
    const { ProdnOrdConf2 } = API_ORCO.entities;

    const API_HU = await getService("HANDLINGUNIT_0001");
    const { HandlingUnit } = API_HU.entities;

    const API_WHRES = await getService("WAREHOUSEAVAILABLESTOCK_0001");
    const { WarehouseAvailableStock } = API_WHRES.entities;

    /*     const API_MATDOC = await getService("API_MATERIAL_DOCUMENT_SRV");
    const { A_MaterialDocumentHeader, A_MaterialDocumentItem } =
      API_MATDOC.entities; */

    //let aMatWHStockSemi;
    /*    if (isMetalized) {
      // Najdi polotovar
      const aSemiMaterials = Items.filter((item) => item.OperationCode === "4");

      // Jednotne musím pre polotovar aj final
      if (
        aSemiMaterials.length &&
        !Orders.find(
          (order) =>
            order.ManufacturingOrder === aSemiMaterials[0].ManufacturingOrder,
        ).IsCuttingCancelled
      ) {
        const aBatch = aSemiMaterials.map((item) => item.FinalBatch);

        aMatWHStockSemi = await API_WHRES.run(
          SELECT.from(WarehouseAvailableStock).where({
            Product: aSemiMaterials[0].FinalMaterial,
            Batch: { in: aBatch },
            AvailableEWMStockQty: { ">": "0" },
            EWMStockQuantityBaseUnit: aSemiMaterials[0].QuantityUnit,
          }),
        );

        const foundBatches = aMatWHStockSemi.map((stock) => stock.Batch);
        const missingBatches = aBatch.filter(
          (batch) => !foundBatches.includes(batch),
        );

        if (missingBatches.length) {
          Head.Error = true;
          Head.Message.push(
            `Neexistuje zásoba na šaržiach polotovaru: ${missingBatches.join(
              ", ",
            )}`,
          );

          return { Head: Head, Orders: Orders, Items: Items };
        }
      }
    } */

    const aConfirmationGroup = Orders.map((o) => o.ConfirmationGroup);

    const aConfirmationCount = Orders.map((o) => o.ConfirmationCount);

    const aProdOrderConf = await API_ORCO.run(
      SELECT.from(ProdnOrdConf2, (po) => {
        (po("ConfirmationGroup"), po("ConfirmationCount"));
        po.to_ProdnOrdConfMatlDocItm((docItm) => {
          (docItm("MaterialDocument"),
            docItm("MaterialDocumentYear"),
            docItm("GoodsMovementType"),
            docItm("Batch"),
            docItm("Material"),
            docItm("EntryUnit"));
        });
      }).where({
        ConfirmationGroup: { in: aConfirmationGroup },
        ConfirmationCount: { in: aConfirmationCount },
        IsReversed: false,
      }),
    );

    for (const order of Orders) {
      order.Message = [];

      const resultApi = aProdOrderConf.find(
        (p) =>
          p.ConfirmationGroup === order.ConfirmationGroup &&
          p.ConfirmationCount === order.ConfirmationCount,
      );

      if (!resultApi) {
        continue;
      }

      const aTtems101 = resultApi.to_ProdnOrdConfMatlDocItm.filter(
        (item) => item.GoodsMovementType === "101",
      );

      // Kontrola či nechýba zásoba na šarži
      const aBatch = aTtems101.map((item) => item.Batch);

      // Paralelné volanie API pre každý batch
      const aMatWHStock = (
        await Promise.all(
          chunkArray(aBatch).map((chunk) =>
            API_WHRES.run(
              SELECT.from(WarehouseAvailableStock).where({
                Product: aTtems101[0].Material,
                Batch: { in: chunk },
                AvailableEWMStockQty: { ">": "0" },
                EWMStockQuantityBaseUnit: aTtems101[0].EntryUnit,
              }),
            ),
          ),
        )
      ).flat();

      const foundBatches = aMatWHStock.map((stock) => stock.Batch);
      const missingBatches = aBatch.filter(
        (batch) => !foundBatches.includes(batch),
      );

      if (missingBatches.length) {
        Head.Error = true;
        Head.Message.push(
          `Neexistuje zásoba pre šarže: ${missingBatches.join(", ")}`,
        );

        return { Head: Head, Orders: Orders, Items: Items };
      }

      // rozbaliť všetky packy  + kontrola na polotovar -> či nebol balený
      if (isMetalized) {
        const uniquePacks = Object.values(
          Items.filter((item) => item.PackID).reduce((acc, item) => {
            acc[item.PackID] = {
              PackID: item.PackID,
              HandlingUnit: item.HandlingUnit,
            };
            return acc;
          }, {}),
        );

        const aPackID = uniquePacks.map((item) => item.PackID);

        const aUniqPackID = (
          await Promise.all(
            chunkArray(aPackID).map((chunk) =>
              API_HU.run(
                SELECT.from(HandlingUnit, (hu) => {
                  hu("*");
                  hu._HandlingUnitItem((item) => {
                    item("*");
                  });
                }).where({
                  HandlingUnitExternalID: { in: chunk },
                }),
              ),
            ),
          )
        ).flat();

        for (const oPack of uniquePacks) {
          const oUniqPackID = aUniqPackID.find(
            (hu) => hu.HandlingUnitExternalID === oPack.PackID,
          );
          // Hľadám či má pack -> parentHandlingUnit
          // 28.04.2026 - otvorené packy, môžem vybaliť len pokiaľ je aj posledný PACK preč, nezmizne sám, aj keby hej tk musim palety ponížiť o PACK
          if (!oUniqPackID || !oUniqPackID.ParentHandlingUnitNumber) continue;

          // Načítam všetky položky
          const packLength = oUniqPackID._HandlingUnitItem;
          const aItemsLength = Items.filter((i) => i.PackID === oPack.PackID);

          // Ak ostal rovnaký počet kotučikov ako sa nachádza v packu tak pokračujem inak idem ďalej
          // Ak nebude počet rovnaký, mám otvorený pack kde sú ešte kotučiky z ineho rezanie
          if (packLength.length !== aItemsLength.length) {
            continue;
          }

          const unPackPackFromPalett = await packingHandlingUnitsInHandlingUnit(
            "",
            oPack.PackID,
            Head.EWMWarehouse,
          );

          if (unPackPackFromPalett.Error) {
            console.log("unpack pack failed");
            order.Error = true;
            order.Message.push("Nepodarilo sa rozbaliť všetky packy z palety");
          }

          const aPackItem = Items.filter(
            (i) =>
              i.HandlingUnit === oPack.HandlingUnit &&
              i.PackID === oPack.PackID,
          );

          if (unPackPackFromPalett.Error) {
            aPackItem.forEach((item) => {
              item.Error = true;
              item.Message.push(`API HU do HU: ${unPackPackFromPalett.Result}`);
            });
            console.log(`API HU do HU: ${unPackPackFromPalett.Result}`);
            continue;
          }

          const resUpdatePalety = await updateLogPalety(
            aPackItem[0],
            isMetalized,
            "-",
          );

          if (resUpdatePalety.Error) {
            aPackItem.forEach((item) => {
              item.Error = true;
              item.Message.push(`API log. palety: ${resUpdatePalety.Result}`);
            });
            console.log(`API log. palety: ${resUpdatePalety.Result}`);
          }
        }
      }

      let orderItems = Items.filter(
        (item) => item.ManufacturingOrder === order.ManufacturingOrder,
      );

      for (const boItem of orderItems) {
        boItem.Message = [];

        const gr101 = aTtems101.find(
          (item101) => item101.Batch === boItem.FinalBatch,
        );

        const oMatWHStock = aMatWHStock.find(
          (item) => item.Batch === boItem.FinalBatch,
        );

        /*      const oMatDoc122 = aMatDoc122.find(
          (item) => item.Batch === boItem.FinalBatch
        ); */

        if (!oMatWHStock?.Product) {
          boItem.Error = true;
          boItem.Message.push(
            `Zásoba pre šaržu  ${gr101.Batch} nebola nájdena`,
          );
          console.log("stock not found");
          continue;
        }

        if (oMatWHStock.HandlingUnitExternalID) {
          const oUnpackData = {
            FinalBatch: boItem.FinalBatch,
            FinalMaterial: boItem.FinalMaterial,
            EWMWarehouse: Head.EWMWarehouse,
            HandlingUnit: boItem.PackID ? boItem.PackID : boItem.HandlingUnit,
          };

          const resultUnpack =
            await unpackHandlingUnitItemWithWhse(oUnpackData);

          if (resultUnpack.Error) {
            boItem.Error = true;
            boItem.Message.push(resultUnpack.Result);
            console.log("unpack failed");
            continue;
          }

          // Metalizované rozbaľujem pack z palety, tu kotučik z palety
          if (!isMetalized) {
            const resUpdatePalety = await updateLogPalety(
              boItem,
              isMetalized,
              "-",
            );

            if (resUpdatePalety.Error) {
              boItem.Error = true;
              boItem.Message.push(`API log. palety: ${resUpdatePalety.Result}`);
              console.log(`API log. palety: ${resUpdatePalety.Result}`);
            }
          }

          console.log("unpack success");
        }

        // Ak nie je na OUT zóne
        if (oMatWHStock.EWMStorageBin !== Head.EWMStorageBinOUT) {
          const oTaskData = {
            EWMWarehouse: oMatWHStock.EWMWarehouse,
            WarehouseProcessType: "S999",
            Product: oMatWHStock.Product,
            Batch: oMatWHStock.Batch,
            TargetQuantityInAltvUnit: oMatWHStock.AvailableEWMStockQty,
            AlternativeUnit: oMatWHStock.EWMStockQuantityBaseUnit,
            EWMStockType: oMatWHStock.EWMStockType,
            EntitledToDisposeParty: oMatWHStock.EntitledToDisposeParty,
            EWMStockOwner: oMatWHStock.EWMStockOwner,
            SourceStorageType: oMatWHStock.EWMStorageType,
            SourceStorageBin: oMatWHStock.EWMStorageBin,
            DestinationStorageType: Head.EWMStorageTypeOUT,
            DestinationStorageBin: Head.EWMStorageBinOUT, //"PR-AREA",
          };

          if (
            oMatWHStock.SpecialStockIdfgSalesOrder &&
            oMatWHStock.SpecialStockIdfgSalesOrderItem
          ) {
            oTaskData.SpecialStockIdfgSalesOrder =
              oMatWHStock.SpecialStockIdfgSalesOrder;
            oTaskData.SpecialStockIdfgSalesOrderItem =
              oMatWHStock.SpecialStockIdfgSalesOrderItem;
          }

          const createWHTask = await createWMTask(oTaskData);

          if (createWHTask.Error) {
            boItem.Error = true;
            boItem.Message.push(createWHTask.Result);
            console.log("task failed");
            continue;
          }
        }
      }

      // nahram palety a porovnám skutočny počet s tým čo je v BO?

      if (Items.some((item) => item.Error)) {
        return { Head: Head, Orders: Orders, Items: Items };
      }

      // Keď všetko hotovo, stornujem
      const resultStorno = await stornoProductionOrderConfirmation(
        order.ConfirmationGroup,
        order.ConfirmationCount,
      );

      if (resultStorno.Error) {
        order.Error = true;
        order.Message.push(
          "Chyba pri stornovaní spatného hlásenia: " + resultStorno.Result,
        );
        console.log("storno failed");

        return { Head: Head, Orders: Orders, Items: Items };
      }

      /*  const oMatDoc = await getProductionOrderConfirmation(
        order.ConfirmationGroup,
        order.ConfirmationCount,
      ); */

      //console.log(oMatDoc);
    }

    // Zistim max. dlžku návinu
    const maxValue = Math.max(...Items.map((i) => Number(i.RollLength)));

    const resRL = await updateEntryMaterialRollLength(Head, maxValue, "+");

    if (resRL?.Error) {
      Head.Error = true;
      const msg = `API update klasifikácia vstup. kotuča (dĺžka návinu): ${resRL.Result}`;
      Head.Message.push(msg);
      console.error(msg);
    }

    // číslo zhodu znížim naspať
    const resCZ = await reverseEntryMaterialBatchClass(Head);

    if (resCZ.Error) {
      Head.Error = true;
      Head.Message.push(resCZ.Result);
      console.log("reverse failed");
    }

    // Metalíza + polotovarová zakázka, preučtujem zásobu naspať
    if (isMetalized) {
      const matchingItems = Items.filter((item) => item.OperationCode === "4");

      if (matchingItems.length) {
        const result = await releaseAllocatedStock(Head, matchingItems, true);

        if (result.Error) {
          Head.Error = true;
          Head.Message.push(`Preučtovanie zásoby ${result.Result}`);
          console.log(`Preučtovanie zásoby. ${result.Result}`);
        }
      }
    }

    // ====================================
    // vymaz paliet ak nejaká už neexistuje

    const aHU = [...new Set(Items.map((i) => i.HandlingUnit))].filter(Boolean);

    if (aHU.length) {
      const oWhere = {};

      if (aHU.length > 1) {
        oWhere.HandlingUnitExternalID = { in: aHU };
      } else {
        oWhere.HandlingUnitExternalID = aHU[0];
      }

      const aHURes = await API_HU.run(
        SELECT.from(HandlingUnit).where({
          HandlingUnitExternalID: aHU,
        }),
      );

      const aFoundIDs = new Set(
        aHURes.map((oHU) => oHU.HandlingUnitExternalID),
      );

      const api = "YY1_REZ_PALETY_CDS_0001";
      const entita = "YY1_REZ_PALETY";

      // Tie čo chýbajú (sú v aHU ale nie v aHURes)
      const aMissing = aHU.filter((sID) => !aFoundIDs.has(sID));

      for (const sMissHU of aMissing) {
        const filterData = {
          HandlingUnitExternalID: sMissHU,
        };

        const filter = buildODataFilter(filterData);

        await deleteLogUniq(api, entita, filter);
      }
    }

    // Ak to padne v lubovolnom bode tak to nvm už skontrolovať čo može ist dalej a čo nie
    /*   if (Head.Error) {
      return { Head: Head, Orders: Orders, Items: Items };
    } */

    console.log("reverse succcess");

    // Nastaviť storno v BO -> rezanie, zákazka,  kotuče
    Head.IsCuttingCancelled = true;
    Head.IsCuttingCancellationDoc = false;
    Head.StornoDocumentNumber = ""; //resultStorno; doplniť
    /*    Head.CutState =
      Head.Error ||
      Orders.some((order) => order.Error) ||
      Items.some((item) => item.Error)
        ? Head.CutState
        : "0"; */

    const updateLogRezanieRes = await updateLogRezanie(Head);
    if (updateLogRezanieRes.Error) {
      Head.Error = true;
      Head.Message.push(updateLogRezanieRes.Result);
      console.log(
        "Chyba logRezanie vo finally bloku:",
        updateLogRezanieRes.Result,
      );
      return { Head, Items, Orders };
    }

    for (const order of Orders) {
      order.IsCuttingCancelled = true;
      order.IsCuttingCancellationDoc = false;
      order.StornoDocumentNumber = ""; //resultStorno; doplnit

      const res = await updateLogZakazka(order);
      if (res?.Error) {
        Head.Error = true;
        Head.Message.push(
          `Chyba updateLogZakazka pre ${order.ManufacturingOrder}: ${res.Result}`,
        );
        return { Head, Items, Orders };
      }
    }

    for (const item of Items) {
      item.IsCuttingCancelled = true;
      item.IsCuttingCancellationDoc = false;
      item.StornoDocumentNumber = ""; //resultStorno; doplnit

      const res = await updateLogKotuceRezania(item);
      if (res?.Error) {
        item.Error = true;
        item.Message.push(
          `Chyba updateLogKotuceRezania pre ${item.Material}: ${res.Result}`,
        );
      }
      if (isMetalized) continue;

      const resUpdatePalety = await updateLogPalety(item, isMetalized, "-");
      if (resUpdatePalety.Error) {
        item.Error = true;
        item.Message.push(`API log. palety: ${resUpdatePalety.Result}`);
        console.log(`API log. palety: ${resUpdatePalety.Result}`);
      }
    }

    return { Head, Items, Orders };
  });
  this.on("createMaterialDocument", async (req) => {
    const oItem = req.data?.Item;

    const now = new Date().toISOString().slice(0, 19);

    /*     const oMatDoc = {
      PostingDate: now,
      GoodsMovementCode: "01",
      CtrlPostgForExtWhseMgmtSyst: "3",
      to_MaterialDocumentItem: [
        {
          Material: oItem.EntryMaterial,
          Batch: oItem.Batch,
          Plant: oItem.Plant,
          StorageLocation: oItem.StorageLocation,
          GoodsMovementType: "531",
          ManufacturingOrder: oItem.ManufacturingOrder,



          QuantityInEntryUnit: oItem.ConfirmationYielQuantity,
          EntryUnit: "",
        },
      ],
    }; */

    const oMatDoc = {
      PostingDate: now,
      GoodsMovementCode: "01",
      CtrlPostgForExtWhseMgmtSyst: "3",
      to_MaterialDocumentItem: [
        {
          Material: "600000010",
          Batch: "0000000414",
          Plant: "1000",
          StorageLocation: "2200",
          GoodsMovementType: "531",
          ManufacturingOrder: "3000104",
          /*   IsCompletelyDelivered: false, */
          /*          EWMWarehouse: oItem.EWMWarehouse,
          EWMStorageBin: oItem.EWMStorageBin, */
          /*          GoodsMovementRefDocType: "", */
          QuantityInEntryUnit: "1",
          EntryUnit: "KG",
        },
      ],
    };

    return await createMaterialDocument(oMatDoc);
  });
  this.on("printService", async (req) => {
    const { HUs, Batches, MetData } = req.data;

    const aData = [];
    if (HUs?.length) {
      for (const sHU of HUs) {
        aData.push({
          HandlingUnitID: sHU,
          BatchId: "",
        });
      }
    }

    if (Batches?.length) {
      for (const sBatch of Batches) {
        aData.push({
          HandlingUnitID: "",
          BatchId: sBatch,
        });
      }
    }

    if (MetData?.length) {
      for (const oMetData of MetData) {
        aData.push({
          ArmNumber: oMetData.ArmNumber,
          ManufacturingOrder: oMetData.ManufacturingOrder,
          RollLength: oMetData.RollLength,
          FinalBatch: oMetData.FinalBatch,
          FinalMaterial: oMetData.FinalMaterial,
          EntryBatch: oMetData.EntryBatch,
          DropNumber: oMetData.DropNumber,
          RollSide: oMetData.RollSide,
          //CustomerShortText: oMetData.CustomerShortText,
          //MaterialName: oMetData.MaterialName,
          WorkCenter: oMetData.WorkCenter,
          ConfirmationYieldQuantity: oMetData.Quantity,
          RollWidth_S: oMetData.RollWidth_S,
          ShiftChange: oMetData.ShiftChange,
          RangeWorkers: oMetData.ShiftChange,
          Operator: oMetData.Operator,
          OperatorName: oMetData.OperatorName,
          MassThickness: oMetData.MassThickness,
        });
      }
    }

    if (!aData.length) {
      return { Error: true, Message: "Žiadne dáta " };
    }

    const printData = {
      PrintParams: aData,
    };

    const destination = cds.requires["ZBTP_PRINT_API"].credentials.destination;
    const basePath = cds.requires["ZBTP_PRINT_API"].credentials.path;
    const url = MetData?.length
      ? `${basePath}printFromStruct`
      : `${basePath}print`; //
    const method = "POST";

    const headers = {
      "Content-Type": "application/json",
      Accept: "application/json",
    };

    try {
      const resPrint = await executeHttpRequest(
        { destinationName: destination },
        {
          method,
          url,
          headers,
          data: printData,
        },
      );

      const oResData = resPrint.data.value;

      return oResData;
    } catch (error) {
      console.error("Chyba pri volaní API:", error.message);
      return {
        Error: true,
        Message: error.message || error.Message,
      };
    }
  });

  this.on("print", async (req) => {
    const {
      FormName,
      TemplateName,
      DocumentName,
      Qname,
      XmlData,
      NumberOfCopies,
    } = req.data;

    //GET form token and url
    const { Token: formToken, Url: formUrl } = await getTokenAndUrl("FORM_API");

    //POST render
    const pdfBuffer = await renderTemplate(
      formToken,
      formUrl,
      "EWM_HU_LABEL_SK", //"EWM_HU_LABEL_SK",
      "EWM_HU_LABEL_TEMP", //"EWM_HU_LABEL_TEMP"
      XmlData,
    );

    //GET print token and url
    const { Token: printToken, Url: printUrl } =
      await getTokenAndUrl("PRINT_API");

    //uplad document
    const sDocumentID = await uploadDocument(
      pdfBuffer,
      printToken,
      printUrl,
      DocumentName, //"HU_FORM"
      NumberOfCopies,
    );

    //print task
    const result = await printTask(
      printToken,
      printUrl,
      Qname,
      sDocumentID,
      DocumentName, //"HU_FORM"
    );

    return;
  });

  this.on("updatePaleta", async (req) => {
    const data = req.data?.HUData;

    /*  const data = {
      HandlingUnitExternalID: "7000000210",
      IsSample: "X",
      ManufacturingOrder: "4000185",
      Material: "400000001",
    }; */

    await updateLogPaletyData(data);
  });

  this.on("reservationPalett", async (req) => {
    const {
      HandlingUnitExternalID,
      Warehouse,
      CuttingWorkstation,
      Reserve,
      StorageBin,
      StorageType,
      ManufacturingOrder,
      Material,
    } = req.data;

    const param = {
      HandlingUnitExternalID: HandlingUnitExternalID,
      ManufacturingOrder: ManufacturingOrder,
      Material: Material,
    };

    const entryData = {
      CuttingWorkstation: CuttingWorkstation || "",
    };

    const resultUpdHU = await updateLogPaleta(param, entryData);

    if (resultUpdHU.Error) {
      req.reject(400, resultUpdHU.Result);
    }

    if (!Reserve) return;

    //ešte premiestníť //z povodného na nový BIN , pozrieť kto to už ma
    const moveData = {
      EWMWarehouse: Warehouse,
      SourceHandlingUnit: HandlingUnitExternalID,
      WarehouseProcessType: "S999",
      DestinationStorageType: StorageType,
      DestinationStorageBin: StorageBin,
    };

    const resultMoveHU = await moveHandlingUnit(moveData);

    if (resultMoveHU.Error) {
      req.reject(400, resultMoveHU.Result);
    }
    const confParam = {
      EWMWarehouse: resultMoveHU.Result.EWMWarehouse,
      WarehouseTask: resultMoveHU.Result.WarehouseTask,
      WarehouseTaskItem: resultMoveHU.Result.WarehouseTaskItem,
    };

    const resultConfWHTask = await confirmWHTask(confParam);

    if (resultConfWHTask.Error) {
      req.reject(400, resultConfWHTask.Result);
    }
  });
  this.on("moveMaterialBatch", async (req) => {
    const aItems = req.data.Items;

    for (const item of aItems) {
      /*   const oTaskData = {
      AlternativeUnit: "KG",
      Batch: "0000001417",
      DestinationStorageBin: "PR-AREA",
      DestinationStorageType: "S915",
      EntitledToDisposeParty: "1000000",
      EWMStockOwner: "1000000",
      EWMStockType: "F2",
      EWMWarehouse: "100",
      Product: "600000012",
      SourceStorageBin: "REZ_MET5-OUT",
      SourceStorageType: "S915",
      TargetQuantityInAltvUnit: 6.8,
      WarehouseProcessType: "S999",
    }; */

      // Unpack

      const unpackItem = {
        FinalMaterial: item.Product,
        FinalBatch: item.Batch,
        Quantity: item.TargetQuantityInAltvUnit,
        Unit: item.AlternativeUnit,
        EWMWarehouse: item.EWMWarehouse,
      };

      const resultUnpack =
        await unpackHandlingUnitItemWithWhseQuantity(unpackItem);

      if (resultUnpack.Error) {
        if (!resultUnpack.Result.includes("Nenašla sa zásoba")) {
          item.Error = true;
          item.Message = resultUnpack.Result;
          continue;
        }
      }

      if (item.DestinationStorageBin) {
        const { Error, Result } = await createWMTask(item);

        if (Error) {
          item.Error = true;
          item.Message = Result;
        }
      }
    }
    return { Items: aItems };
  });

  // Okrem preskladnenia potrebné aj prehľadať voľnú zásobu, podľa vybraných miest
  this.on("moveTubeShell", async (req) => {
    const oEntryData = req.data.Item;

    /*     const oEntryData = {
      Batch: "0000001566",
      EWMStorageBinIN: "REZ_MET5-IN",
      EWMStorageTypeIN: "S105",
      EWMWarehouse: "100",
      ItemCount: 5,
      Product: "100000090",
      Unit: "KS",
    }; */

    const { Error, Result: oldestBatch } =
      await getTubeShellAvailStockBatch(oEntryData);

    if (Error) return { Error, Result: "Nenašla sa žiadna zásoba dutiniek" };

    let result = { Result: oldestBatch };

    if (oldestBatch.HandlingUnitExternalID) {
      const item = {
        FinalMaterial: oldestBatch.Product,
        FinalBatch: oldestBatch.Batch,
        EWMWarehouse: oldestBatch.EWMWarehouse,
        HandlingUnit: oldestBatch.HandlingUnitExternalID,
        Quantity:
          oldestBatch.AvailableEWMStockQty < oEntryData.ItemCount
            ? oldestBatch.AvailableEWMStockQty
            : oEntryData.ItemCount,
      };
      const resultUnpack = await unpackHandlingUnitItemWithWhseQuantity(item);

      if (resultUnpack.Error) {
        return resultUnpack;
      }
    }

    if (oEntryData.EWMStorageBinIN !== oldestBatch.EWMStorageBin) {
      const oTaskData = {
        EWMWarehouse: oEntryData.EWMWarehouse,
        WarehouseProcessType: "S999",
        Product: oldestBatch.Product,
        Batch: oldestBatch.Batch || "",
        TargetQuantityInAltvUnit:
          oldestBatch.AvailableEWMStockQty < oEntryData.ItemCount
            ? oldestBatch.AvailableEWMStockQty
            : oEntryData.ItemCount,
        AlternativeUnit: oldestBatch.EWMStockQuantityBaseUnit,
        EWMStockType: oldestBatch.EWMStockType,
        EntitledToDisposeParty: oldestBatch.EntitledToDisposeParty,
        EWMStockOwner: oldestBatch.EWMStockOwner,
        SourceHandlingUnit: "",
        SourceStorageType: oldestBatch.EWMStorageType,
        SourceStorageBin: oldestBatch.EWMStorageBin,
        DestinationStorageType: oEntryData.EWMStorageTypeIN,
        DestinationStorageBin: oEntryData.EWMStorageBinIN,
      };

      if (
        oldestBatch.SpecialStockIdfgSalesOrder &&
        oldestBatch.SpecialStockIdfgSalesOrderItem
      ) {
        oTaskData.SpecialStockIdfgSalesOrder =
          oldestBatch.SpecialStockIdfgSalesOrder;
        oTaskData.SpecialStockIdfgSalesOrderItem =
          oldestBatch.SpecialStockIdfgSalesOrderItem;
      }

      // Preskladnenie
      const wmResult = await createWMTask(oTaskData);

      if (wmResult.Error) {
        return wmResult;
      }
    }
    return result;
  });

  this.on("editHU", async (req) => {
    const oEntryData = req.data.HUEdit;

    if (oEntryData.BruttoWeight) {
      const updateData = {
        GrossWeight: oEntryData.BruttoWeight,
        WeightUnit: oEntryData.WeightUnit,
      };
      const result = await updateHU(oEntryData, updateData);
      if (result.Error) {
        return result;
      }
    }

    if (oEntryData.Capacity) {
      delete oEntryData.BruttoWeight;
      delete oEntryData.Warehouse;
      delete oEntryData.WeightUnit;
      const result = await updateLogPaletyData(oEntryData);
      if (result.Error) {
        return result;
      }
    }

    return { Error: false };
  });

  this.on("closeProductionOrder", async (req) => {
    const sManufacturingOrder = req.data.ManufacturingOrder;

    await productionOrderTeuz({
      serviceName: "API_PRODUCTION_ORDER_2_SRV_0001",
      entityName: "A_ProductionOrder_2",
      method: "POST",
      query: `('${sManufacturingOrder}')`,
      aufnr: sManufacturingOrder,
    });
  });

  this.on("changeHUonRoll", async (req) => {
    const API_PALET = await getService("YY1_REZ_PALETY_CDS_0001");
    const { YY1_REZ_PALETY } = API_PALET.entities;

    const API_WHRES = await getService("WAREHOUSEAVAILABLESTOCK_0001");
    const { WarehouseAvailableStock } = API_WHRES.entities;

    const API_PROR = await getService("API_PRODUCTION_ORDER_2_SRV");
    const { A_ProductionOrderStatus_2 } = API_PROR.entities;

    const API_HAUN = await getService("HANDLINGUNIT_0001");
    const { HandlingUnit } = API_HAUN.entities;

    const aItems = req.data.Items;

    const oItem = aItems[0];

    //Check manufacturing order stat

    const valuesToFind = [
      "I0001", // Created
      //"I0045", // Technically completed
      "I0076", // Deleted
      "I0046", // ??
      "I0073", // Locked
      "I0077", // Released but blocked
      //"I0012", // Delivered
    ];

    const aProdStatus = await API_PROR.run(
      SELECT.one.from(A_ProductionOrderStatus_2).where({
        ManufacturingOrder: oItem.ManufacturingOrder,
        StatusCode: { in: valuesToFind },
      }),
    );

    if (aProdStatus?.length) {
      const aStates = aProdStatus.map((stat) => stat.StatusName);

      return {
        Error: true,
        Result: `Nie je možné manipulovať s paletou, zakázka ${oItem.ManufacturingOrder} ma nesprávne statusy: ${aStates.join(",")}`,
      };
    }

    /*  const oItem = {
      CutID: "0000000650",
      HandlingUnit: "7000001071",
      HandlingUnitNew: "7000001072",
      FinalMaterial: "400033842",
      FinalBatch: "0000004476",
      PackID: "",
      ManufacturingOrder: "2000302",
    }; */

    // Kontrola na existenciu HU + kontrola či nebola povodna paleta alebo nová paleta už expedovaná
    const allHU = [oItem.HandlingUnitNew, oItem.HandlingUnit];

    if (oItem.PackID) {
      allHU.push(oItem.PackID);
    }
    const aHu = await getHandlingUnit(allHU);

    const oHUDestination = aHu.find(
      (hu) => hu.HandlingUnitExternalID === oItem.HandlingUnitNew,
    );

    if (!oHUDestination) {
      return {
        Error: true,
        Result: "Cieľová paleta nebola nájdena",
      };
    }

    if (oHUDestination.PackagingMaterial !== "PALETA") {
      return {
        Error: true,
        Result: `Nesprávny typ HU ${oHUDestination.PackagingMaterial}`,
      };
    }

    const oOldHU = aHu.find(
      (hu) => hu.HandlingUnitExternalID === oItem.HandlingUnit,
    );

    if (!oOldHU) {
      return {
        Error: true,
        Result: "Pôvodná paleta nebola nájdena",
      };
    }

    if (
      !oItem.PackID &&
      oOldHU?._HandlingUnitItem[0]?.Batch === oOldHU.HandlingUnitExternalID
    ) {
      return {
        Error: true,
        Result: "Paleta bola expedovaná",
      };
    }

    if (oItem.PackID) {
      const oOldPackID = aHu.find(
        (hu) => hu.HandlingUnitExternalID === oItem.PackID,
      );
      if (!oOldPackID) {
        return {
          Error: true,
          Result: `Pôvodný pack nebol nájdený`,
        };
      }

      if (
        oOldPackID._HandlingUnitItem[0].Batch === oOldHU.HandlingUnitExternalID
      ) {
        return {
          Error: true,
          Result: "Paleta bola expedovaná",
        };
      }
    }

    const oPaleta = await API_PALET.run(
      SELECT.from(YY1_REZ_PALETY).where({
        HandlingUnitExternalID: {
          in: [oItem.HandlingUnitNew, oItem.HandlingUnit],
        },
      }),
    );

    const oOldPallet = oPaleta.find(
      (pallet) => pallet.HandlingUnitExternalID === oItem.HandlingUnit,
    );

    const oNewPallet = oPaleta.find(
      (pallet) => pallet.HandlingUnitExternalID === oItem.HandlingUnitNew,
    );
    if (!(Number(oNewPallet.RollCount) < Number(oNewPallet.Capacity))) {
      return {
        Error: true,
        Result: `Paleta ${oItem.HandlingUnitNew} je plná vyberte inú paletu`,
      };
    }

    let aMatWHStock;
    for (const oItem of aItems) {
      // Kontrola či ešte existuje zásoba na šarži
      aMatWHStock = await API_WHRES.run(
        SELECT.one.from(WarehouseAvailableStock).where({
          Product: oItem.FinalMaterial,
          Batch: oItem.FinalBatch,
        }),
      );

      if (!aMatWHStock) {
        return {
          Error: true,
          Result: `Zásoba pre šaržu ${oItem.FinalBatch} nebola nájdená`,
        };
      }
    }

    const oMatWHStock = aMatWHStock[0];

    const mapMaterials = [...new Set(aItems.map((i) => i.FinalMaterial))];
    const mapBatches = [...new Set(aItems.map((i) => i.FinalBatch))];

    // doplniť
    // kontrola kvality
    const aControllBatchAll = await getControllBatchForEntriesRoll(
      mapMaterials,
      mapBatches,
    );

    if (aControllBatchAll.some((batch) => batch.IsControllBatchCompl)) {
      return {
        Error: true,
        Result: `Niektoré kotúčiky v PACKu nie sú uvoľnené z kontrolnej dávky`,
      };
    }

    if (!oHUDestination.StorageBin.includes("OUT")) {
      return {
        Error: true,
        Result: `Cieľová paleta sa nenachádza na outovej zóne pracoviska`,
      };
    }

    if (!oHUDestination.StorageBin.includes("OUT")) {
      return {
        Error: true,
        Result: `Cieľová paleta sa nenachádza na outovej zóne pracoviska`,
      };
    }

    // Ak PACKID
    if (oItem.PackID) {
      if (oHUDestination.StorageBin !== oOldHU.StorageBin) {
        const data = {
          EWMWarehouse: oHUDestination.Warehouse,
          SourceHandlingUnit: oItem.PackID,
          WarehouseProcessType: "S999",
          DestinationStorageType: "S915",
          DestinationStorageBin: oHUDestination.StorageBin,
        };

        // Potrebne PACK preskladniť na IN zónu
        const moveHU = await moveHandlingUnitAndConfirm(data);

        if (moveHU.Error) {
          return moveHU;
        }
      }

      // Zmena parent HandlingUnit na PACK id
      const unPackPackFromPalett = await packingHandlingUnitsInHandlingUnit(
        oItem.HandlingUnitNew,
        oItem.PackID,
        oHUDestination.Warehouse,
      );

      if (unPackPackFromPalett.Error) {
        console.log("unpack pack failed");
        return unPackPackFromPalett;
      }
    } else {
      // Ak bez PACKID
      // Unpack // kotučik + HU
      if (oItem.HandlingUnit) {
        const oUnpackData = {
          FinalBatch: oItem.FinalBatch,
          FinalMaterial: oItem.FinalMaterial,
          EWMWarehouse: oOldHU.Warehouse,
          HandlingUnit: oOldHU.HandlingUnitExternalID,
        };

        const resultUnpack = await unpackHandlingUnitItemWithWhse(oUnpackData);
        if (resultUnpack.Error) {
          return resultUnpack;
        }
      }

      // Preskladnenie kotučika tam kde je HU
      if (oMatWHStock.EWMStorageBin !== oHUDestination.StorageBin) {
        const oTaskData = {
          EWMWarehouse: oMatWHStock.EWMWarehouse,
          WarehouseProcessType: "S999",
          Product: oMatWHStock.Product,
          Batch: oMatWHStock.Batch,
          TargetQuantityInAltvUnit: oMatWHStock.AvailableEWMStockQty,
          AlternativeUnit: oMatWHStock.EWMStockQuantityBaseUnit,
          EWMStockType: oMatWHStock.EWMStockType,
          EntitledToDisposeParty: oMatWHStock.EntitledToDisposeParty,
          EWMStockOwner: oMatWHStock.EWMStockOwner,
          SourceStorageType: oMatWHStock.EWMStorageType,
          SourceStorageBin: oMatWHStock.EWMStorageBin,
          DestinationStorageType: oHUDestination.StorageType,
          DestinationStorageBin: oHUDestination.StorageBin,
        };

        if (
          oMatWHStock.SpecialStockIdfgSalesOrder &&
          oMatWHStock.SpecialStockIdfgSalesOrderItem
        ) {
          oTaskData.SpecialStockIdfgSalesOrder =
            oMatWHStock.SpecialStockIdfgSalesOrder;
          oTaskData.SpecialStockIdfgSalesOrderItem =
            oMatWHStock.SpecialStockIdfgSalesOrderItem;
        }

        const createWHTask = await createWMTask(oTaskData);

        if (createWHTask.Error) {
          return createWHTask;
        }
      }
      // Zabalenie kotučika na paletu
      const entryItem = {
        FinalMaterial: oItem.FinalMaterial,
        FinalBatch: oItem.FinalBatch,
        HandlingUnit: oItem.HandlingUnitNew,
      };

      const resPack = await createHandlingUnitItemWithWhse(
        entryItem,
        oMatWHStock.EWMWarehouse,
      );

      if (resPack.Error) {
        return resPack;
      }
    }

    // Zmena kapacity palety vždy -1
    const resUpdatePaletyOld = await updateLogPalety(oItem, false, "-");
    if (resUpdatePaletyOld.Error) {
      console.log("upd old");
      return resUpdatePaletyOld;
    }

    // Zmena kapacity palety vždy -1
    const oUpdNew = {
      HandlingUnit: oNewPallet.HandlingUnitExternalID,
      ManufacturingOrder: oNewPallet.ManufacturingOrder, // Uložená zakázka pre palety
      FinalMaterial: oNewPallet.Material,
    };
    const resUpdatePaletyNew = await updateLogPalety(oUpdNew, false, "+");
    if (resUpdatePaletyNew.Error) {
      console.log("upd new");
      return resUpdatePaletyNew;
    }

    // Zmena palety na BO kotučika
    const Items = (await getLogKotuceRezania(oItem.CutID)) || [];

    if (oItem.PackID) {
      for (const oKotuc of Items.filter(
        (item) => item.PackID === oItem.PackID,
      )) {
        const filter = buildODataFilter({
          CutID: oKotuc.CutID,
          ArmNumber: oKotuc.ArmNumber,
          FinalBatch: oKotuc.FinalBatch,
        });

        const oUpdData = {
          HandlingUnit: oItem.HandlingUnitNew,
        };

        const res = await updateLog(
          "YY1_REZ_REZANIE_KOTUCE_CDS_0001",
          "YY1_REZ_REZANIE_KOTUCE",
          filter,
          oUpdData,
        );
        if (res.Error) {
          return res;
        }
      }
    } else {
      const oKotuc = Items.find((item) => item.FinalBatch === oItem.FinalBatch);
      const filter = buildODataFilter({
        CutID: oKotuc.CutID,
        ArmNumber: oKotuc.ArmNumber,
        FinalBatch: oKotuc.FinalBatch,
      });

      const oUpdData = {
        HandlingUnit: oItem.HandlingUnitNew,
      };

      const res = await updateLog(
        "YY1_REZ_REZANIE_KOTUCE_CDS_0001",
        "YY1_REZ_REZANIE_KOTUCE",
        filter,
        oUpdData,
      );
      if (res.Error) {
        return res;
      }
    }

    return { Error: false };
  });

  this.on("changeHUonRollMet", async (req) => {
    const aLog = [];
    const log = (msg) => aLog.push(msg);
    const stop = (msg) => ({
      Error: true,
      Result: `${aLog.join("\n")}\n--- STOP ---\n${msg}`,
    });

    const API_PALET = await getService("YY1_REZ_PALETY_CDS_0001");
    const { YY1_REZ_PALETY } = API_PALET.entities;

    const API_WHRES = await getService("WAREHOUSEAVAILABLESTOCK_0001");
    const { WarehouseAvailableStock } = API_WHRES.entities;

    const API_PROR = await getService("API_PRODUCTION_ORDER_2_SRV");
    const { A_ProductionOrder_2, A_ProductionOrderStatus_2 } =
      API_PROR.entities;

    const API_HAUN = await getService("HANDLINGUNIT_0001");
    const { HandlingUnit } = API_HAUN.entities;

    const aItems = req.data.Items;
    const oItem = aItems[0];

    log("Začiatok spracovania presunu kotúčov");

    const valuesToFind = [
      "I0001", // Created
      //"I0045", // Technically completed
      "I0076", // Deleted
      "I0046", // ??
      "I0073", // Locked
      "I0077", // Released but blocked
      //"I0012", // Delivered
    ];

    const aMapProdOrders = [oItem.ManufacturingOrder];
    if (oItem.ManufacturingOrderNew) {
      aMapProdOrders.push(oItem.ManufacturingOrderNew);
    }

    const aProdOrders = await API_PROR.run(
      SELECT.from(A_ProductionOrder_2, (prod) => {
        prod("*");
        prod.to_ProductionOrderStatus((stat) => stat("*"));
      }).where({
        ManufacturingOrder: {
          in: aMapProdOrders,
        },
      }),
    );

    log("Načítané výrobné zákazky");

    const oProductionOrderOld = aProdOrders.find(
      (o) => o.ManufacturingOrder === oItem.ManufacturingOrder,
    );

    if (!oProductionOrderOld) {
      return stop(`Zakázka ${oItem.ManufacturingOrder} sa nenašla`);
    }

    log(`Nájdená pôvodná zákazka ${oItem.ManufacturingOrder}`);

    const aStatesOld = oProductionOrderOld.to_ProductionOrderStatus.filter(
      (s) => valuesToFind.includes(s.StatusCode),
    );

    if (aStatesOld.length) {
      return stop(
        `Nie je možné manipulovať s paletou, zakázka ${oItem.ManufacturingOrder} má nesprávne statusy ${aStatesOld
          .map((s) => s.StatusCode)
          .join(",")}`,
      );
    }

    log("Status starej zákazky je v poriadku");

    const oProductionOrderNew = aProdOrders.find(
      (o) => o.ManufacturingOrder === oItem.ManufacturingOrderNew,
    );

    if (!oProductionOrderNew) {
      return stop(`Zakázka ${oItem.ManufacturingOrderNew} sa nenašla`);
    }

    //log(`Nájdená nová zákazka ${oItem.ManufacturingOrderNew}`);

    const aStates = oProductionOrderNew.to_ProductionOrderStatus.filter((s) =>
      valuesToFind.includes(s.StatusCode),
    );

    if (aStates.length) {
      return stop(
        `Nie je možné manipulovať s paletou, zakázka ${oItem.ManufacturingOrderNew} má nesprávne statusy ${aStates
          .map((s) => s.StatusCode)
          .join(",")}`,
      );
    }

    log("Statusy novej zákazky je v poriadku");

    const deffMat =
      oProductionOrderNew.Material !== oProductionOrderOld.Material;

    if (deffMat) {
      return stop("Materiál na zákazkach nie je rovnaký");
    }

    //og("Materiál zákaziek je rovnaký");

    const SDChange =
      oProductionOrderNew.SalesOrder !== oProductionOrderOld.SalesOrder ||
      oProductionOrderNew.SalesOrderItem !== oProductionOrderOld.SalesOrderItem;

    /*   if (SDChange) {
      log("Detekovaná zmena SD zákazky");
    } */

    const allHU = [oItem.HandlingUnitNew, oItem.HandlingUnit];

    if (oItem.PackID) {
      allHU.push(oItem.PackID);
    }

    const aHu = await getHandlingUnit(allHU);

    //log("Načítané Handling Units");

    const oHUDestination = aHu.find(
      (hu) => hu.HandlingUnitExternalID === oItem.HandlingUnitNew,
    );

    if (!oHUDestination) {
      return stop("Cieľová paleta nebola nájdená");
    }

    if (oHUDestination.PackagingMaterial !== "PALETA") {
      return stop(`Nesprávny typ HU ${oHUDestination.PackagingMaterial}`);
    }

    //log(`Cieľová paleta ${oItem.HandlingUnitNew} pripravená`);

    const oOldHU = aHu.find(
      (hu) => hu.HandlingUnitExternalID === oItem.HandlingUnit,
    );

    if (!oOldHU) {
      return stop("Pôvodná paleta nebola nájdená");
    }

    //log(`Pôvodná paleta ${oItem.HandlingUnit} nájdená`);

    const oOldPackID = aHu.find(
      (hu) => hu.HandlingUnitExternalID === oItem.PackID,
    );

    if (!oOldPackID) {
      return stop("Pôvodný pack nebol nájdený");
    }

    //log(`Pack ${oItem.PackID} nájdený`);

    if (
      oOldPackID._HandlingUnitItem[0].Batch === oOldHU.HandlingUnitExternalID
    ) {
      return stop(`Paleta ${oOldHU.HandlingUnitExternalID} bola už expedovaná`);
    }

    //log("Paleta ešte nebola expedovaná");

    const oPaleta = await API_PALET.run(
      SELECT.from(YY1_REZ_PALETY).where({
        HandlingUnitExternalID: {
          in: [oItem.HandlingUnitNew, oItem.HandlingUnit],
        },
      }),
    );

    //log("Načítané záznamy paliet");

    const oOldPallet = oPaleta.find(
      (pallet) => pallet.HandlingUnitExternalID === oItem.HandlingUnit,
    );

    const oNewPallet = oPaleta.find(
      (pallet) => pallet.HandlingUnitExternalID === oItem.HandlingUnitNew,
    );

    if (!(Number(oNewPallet.RollCount) < Number(oNewPallet.Capacity))) {
      return stop(`Paleta ${oItem.HandlingUnitNew} ma plnú kapacitu`);
    }

    //log("Kapacita cieľovej palety je voľná");

    for (const item of aItems) {
      const oMatWHStock = await API_WHRES.run(
        SELECT.one.from(WarehouseAvailableStock).where({
          Product: item.FinalMaterial,
          Batch: item.FinalBatch,
        }),
      );

      if (!oMatWHStock) {
        return stop(`Zásoba pre šaržu ${item.FinalBatch} nebola nájdená`);
      }

      //log(`Zásoba pre šaržu ${item.FinalBatch} existuje`);
    }

    const mapMaterials = [...new Set(aItems.map((i) => i.FinalMaterial))];
    const mapBatches = [...new Set(aItems.map((i) => i.FinalBatch))];

    const aControllBatchAll = await getControllBatchForEntriesRoll(
      mapMaterials,
      mapBatches,
    );

    if (aControllBatchAll.some((batch) => batch.IsControllBatchCompl)) {
      return stop("Niektoré kotúče nie sú uvoľnené z kontrolnej dávky");
    }

    //log("Kontrola kontrolných dávok úspešná");

    if (!oHUDestination.StorageBin.includes("OUT")) {
      return stop("Cieľová paleta sa nenachádza na OUT zóne pracoviska");
    }

    //log("Cieľová paleta je na OUT zóne");

    const unPackPackFromPalett = await packingHandlingUnitsInHandlingUnit(
      "",
      oItem.PackID,
      oOldHU.Warehouse,
    );

    if (unPackPackFromPalett.Error) {
      return stop("Nepodarilo sa rozbaliť pack z palety");
    }

    //log("Pack bol odpojený z pôvodnej palety");

    const sStorageBinDest = oHUDestination.StorageBin.split("-")[0] + "-IN";

    if (SDChange || oHUDestination.StorageBin !== oOldHU.StorageBin) {
      const data = {
        EWMWarehouse: oHUDestination.Warehouse,
        SourceHandlingUnit: oItem.PackID,
        WarehouseProcessType: "S999",
        DestinationStorageType: "S105",
        DestinationStorageBin: SDChange
          ? sStorageBinDest
          : oHUDestination.StorageBin,
      };

      const moveHU = await moveHandlingUnitAndConfirm(data);

      if (moveHU.Error) {
        return stop(`Preskladnenie PACKu ${oItem.PackID} zlyhalo`);
      }

      log(`PACK ${oItem.PackID} bol preskladnený`);
    }

    const Head = {
      NoPostPerform: true,
      EWMStorageBinIN: sStorageBinDest,
      EWMStorageBinOUT: oHUDestination.StorageBin,
      EWMWarehouse: oHUDestination.Warehouse,
    };

    let sNewPackID = "";

    if (SDChange) {
      log("Začína preúčtovanie kotúčov");

      for (const item of aItems) {
        const resultUnpack = await unpackHandlingUnitItemWithWhse({
          FinalBatch: item.FinalBatch,
          FinalMaterial: item.FinalMaterial,
          EWMWarehouse: oHUDestination.Warehouse,
          HandlingUnit: item.PackID,
        });

        if (resultUnpack.Error) {
          return stop(`Rozbalenie kotúča ${item.FinalBatch} z packu zlyhalo`);
        }
      }

      log("Kotúče rozbalené z packu");

      const matchingItems = [];

      for (const item of aItems) {
        const { Error: bathErr, Result: batchRes } = await createBatch(
          item.FinalMaterial,
          item.Plant || "1000",
        );

        if (bathErr) {
          return stop("Nepodarilo sa vytvoriť šaržu");
        }

        matchingItems.push({
          EWMStorageBinIN: sStorageBinDest,
          EWMStorageBinOUT: oHUDestination.StorageBin,
          EWMWarehouse: oHUDestination.Warehouse,
          ManufacturingOrder: item.ManufacturingOrderNew,
          Quantity: item.Quantity,
          OperationCode: "1",
          FinalMaterial: item.FinalMaterial,
          FinalBatch: batchRes || "",
          EntryMaterial: item.FinalMaterial,
          EntryBatch: item.FinalBatch,
        });

        item.FinalBatch = batchRes;
      }

      const createOrderRes = await createDocumentConfirm(matchingItems, Head);

      if (createOrderRes.Error) {
        return stop("Chyba pri preúčtovaní kotúčov");
      }

      log("Kotúče boli preúčtované");

      const data = {
        Warehouse: oHUDestination.Warehouse,
        PackagingMaterial: "PACK-OBAL",
        StorageBin: oHUDestination.StorageBin,
      };

      sNewPackID = await createHandlingUnit(data);

      log(`Vytvorený nový pack ${sNewPackID}`);

      for (const item of aItems) {
        item.PackID = sNewPackID;

        const resHandling = await createHandlingUnitItemWithWhse(
          item,
          oHUDestination.Warehouse,
        );

        if (resHandling.Error) {
          return stop(`Balenie kotúča ${item.FinalBatch} zlyhalo`);
        }
      }

      log("Kotúče zabalené do nového packu");
    }

    const resPackHUinHU = await packingHandlingUnitsInHandlingUnit(
      oItem.HandlingUnitNew,
      SDChange ? sNewPackID : oItem.PackID,
      oHUDestination.Warehouse,
    );

    if (resPackHUinHU?.Error) {
      return stop("Zabalenie packu na paletu zlyhalo");
    }

    log("Pack bol zabalený na cieľovú paletu");

    const resUpdatePaletyOld = await updateLogPalety(oItem, false, "-");
    if (resUpdatePaletyOld.Error) {
      return stop("Nepodarilo sa znížiť prijaté množstvo pôvodnej palety");
    }

    log("Prijaté množstvo pôvodnej palety znížené");

    const oUpdNew = {
      HandlingUnit: oNewPallet.HandlingUnitExternalID,
      ManufacturingOrder: oNewPallet.ManufacturingOrder,
      FinalMaterial: oNewPallet.Material,
    };

    const resUpdatePaletyNew = await updateLogPalety(oUpdNew, false, "+");
    if (resUpdatePaletyNew.Error) {
      return stop("Nepodarilo sa zvýšiť prijaté množstvo novej palety");
    }

    log("Prijaté množstvo novej palety zvýšené");

    const aItemsKotuce = (await getLogKotuceRezania(oItem.CutID)) || [];

    const aPackItems = aItemsKotuce.filter(
      (item) => item.PackID === oOldPackID.HandlingUnitExternalID,
    );

    for (const item of aPackItems) {
      const oItemLocal = aItems.find((i) => i.ArmNumber === item.ArmNumber);

      const resultDelete = await deleteKotuceRezania(req, {
        FinalBatch: item.FinalBatch,
        CutID: item.CutID,
        ArmNumber: item.ArmNumber,
      });

      if (resultDelete.Error) {
        return stop("Mazanie logu kotúča zlyhalo");
      }

      item.FinalBatch = oItemLocal.FinalBatch;
      item.ManufacturingOrder = oItemLocal.ManufacturingOrderNew;
      item.ManufacturingOrderPack = oItemLocal.ManufacturingOrderNew;
      item.PackID = oItemLocal.PackID;
      item.HandlingUnit = oItemLocal.HandlingUnitNew;

      const res = await saveLogKotuceRezania(item);

      if (res.Error) {
        return stop("Uloženie logu kotúča zlyhalo");
      }
    }

    if (SDChange) {
      const aMapBatch = aItems.map((i) => i.FinalBatch);

      this.send("printService", {
        HUs: [sNewPackID],
        Batches: aMapBatch,
        MetData: [],
      });
    }

    log("Log kotúčov bol aktualizovaný");

    log("Proces úspešne dokončený");

    return {
      Error: false,
      Result: aLog.join("\n"),
      PackIDNew: sNewPackID,
    };
  });

  this.on("getHandlingUnitsForProductionOrderAct", async (req) => {
    const API_HU = await getService("HANDLINGUNIT_0001");
    const { HandlingUnit } = API_HU.entities;

    let aManufacturingOrder = req.data.ManufacturingOrders;

    /*    if (!Array.isArray(aManufacturingOrder)) {
        aManufacturingOrder = [aManufacturingOrder];
      } */

    if (!Array.isArray(aManufacturingOrder)) {
      aManufacturingOrder = [aManufacturingOrder];
    }

    const aResultPalet = await getRezPaleta(aManufacturingOrder);

    const aHandlingUnits = [];
    const handlingUnitIDs = aResultPalet.map(
      (item) => item.HandlingUnitExternalID,
    );
    const aResultHaUnAll = await getHandlingUnit(handlingUnitIDs);

    // Nettto kotúčiky / kotúčik na palete pre veľké rezanie
    for (const resHu of aResultHaUnAll) {
      const sum = resHu._HandlingUnitItem.reduce(
        (acc, r) => acc + r.HandlingUnitQuantity,
        0,
      );
      resHu.NettoWeight = Math.round(sum * 1000) / 1000;
    }

    const aMapHU = [
      ...new Set(
        aResultHaUnAll
          .filter((hu) => hu.HandlingUnitExternalID)
          .map((hu) => hu.HandlingUnitExternalID),
      ),
    ];

    let aHUPack = [];
    if (aMapHU.length) {
      const batchSize = 15;
      // Packy ktoré majú parent HU
      for (let i = 0; i < aMapHU.length; i += batchSize) {
        const batchHU = aMapHU.slice(i, i + batchSize);

        const batchResult = await API_HU.run(
          SELECT.from(HandlingUnit, (head) => {
            head("*");
            head._HandlingUnitItem((item) => {
              item("*");
            });
          })
            .where({
              ParentHandlingUnitNumber: { in: batchHU },
            })
            .limit(1000),
        );

        aHUPack = aHUPack.concat(batchResult);
      }
    }

    let aMetNettoWeight = 0;
    for (const resHu of aHUPack) {
      const sum = resHu._HandlingUnitItem.reduce(
        (acc, r) => acc + r.HandlingUnitQuantity,
        0,
      );
      aMetNettoWeight += sum;
    }
    aMetNettoWeight = Math.round(aMetNettoWeight * 1000) / 1000;

    // Naplnenie výsledku ???????????????
    for (const item of aResultPalet) {
      const huData = aResultHaUnAll.find(
        (hu) => hu.HandlingUnitExternalID === item.HandlingUnitExternalID,
      );

      const isShipped =
        huData?._HandlingUnitItem.length === 1 &&
        huData?._HandlingUnitItem[0].Batch === huData.HandlingUnitExternalID &&
        huData?._HandlingUnitItem[0].StorageLocation === "3000";

      const oHUItem = {
        ManufacturingOrder: item.ManufacturingOrder,
        Warehouse: huData?.Warehouse,
        ApiData: huData || {},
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
        PalletPacks: [],
      };

      // Metalized
      if (aHUPack.length) {
        const aHUPackPallet = aHUPack.filter(
          (pack) =>
            pack.ParentHandlingUnitNumber === item.HandlingUnitExternalID,
        );

        let aMetNettoWeight = 0;
        for (const resHu of aHUPackPallet) {
          const sum = resHu._HandlingUnitItem.reduce(
            (acc, r) => acc + r.HandlingUnitQuantity,
            0,
          );
          aMetNettoWeight += sum;
        }
        aMetNettoWeight = Math.round(aMetNettoWeight * 1000) / 1000;

        oHUItem.RollCount = aHUPackPallet?.length || item.RollCount;
        oHUItem.NettoWeight = aMetNettoWeight;
        oHUItem.StorageLocation =
          aHUPackPallet[0]?._HandlingUnitItem[0]?.StorageLocation || "";

        // Otvorené packy
        oHUItem.PalletPacks = aHUPackPallet;
      }

      aHandlingUnits.push(oHUItem);
    }

    return aHandlingUnits;
  });
};
