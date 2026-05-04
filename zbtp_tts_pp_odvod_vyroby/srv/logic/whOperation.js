const cds = require("@sap/cds");

const {
  getCsrfTokenAndCookies,
  getKeyByValue,
  callOData,
  callOData2_0,
  sleep,
} = require("../helper/commonFunction");
const { executeHttpRequest } = require("@sap-cloud-sdk/http-client");
const { getService } = require("../helper/serviceManager");

const {
  stornoProductionOrderConfirm,
} = require("../logic/productionOrderConfirmation");

const mainLogic = {
  //==========================================================================================
  getEWMInboundDelivery: async function (
    sManufacturingOrder,
    sMaterial,
    sBatch,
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

    const oWhere = {
      ManufacturingOrder: sManufacturingOrder,
      Product: paddedMaterial,
      Batch: paddedBatch,
    };
    /* 
    if (oWhere.Batch || oWhere.Batch === "" || oWhere.Batch === "0000000000") {
      oWhere.CompletionStatus = "1";
      delete oWhere.Batch;
    } */

    while (tries < maxRetries) {
      resultApi = await API_WHID.run(
        SELECT.one("*")
          .from(WhseInboundDeliveryItem)
          .where(oWhere)
          .orderBy({ EWMDelivLastChangeUTCDateTime: "desc" }),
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
  getEWMInboundDeliveryAll: async function (
    sManufacturingOrder,
    sMaterial,
    sBatch,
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

    const oWhere = {
      ManufacturingOrder: sManufacturingOrder,
      Product: paddedMaterial,
      Batch: paddedBatch,
    };
    /* 
    if (oWhere.Batch || oWhere.Batch === "" || oWhere.Batch === "0000000000") {
      oWhere.CompletionStatus = "1";
      delete oWhere.Batch;
    } */

    while (tries < maxRetries) {
      resultApi = await API_WHID.run(
        SELECT.one("*")
          .from(WhseInboundDeliveryItem)
          .where(oWhere)
          .orderBy({ EWMDelivLastChangeUTCDateTime: "desc" }),
      );

      if (resultApi) {
        return resultApi;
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
      }),
    );

    return resultApi;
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
      ifMatch: true,
    });

    return result;
  },
  postReverseGoodReceipt: async function (sEWMInboundDelivery, sDate) {
    /*   POST <host>/sap/opu/odata/sap/API_INBOUND_DELIVERY_SRV;v=2/PostGoodsReceipt?DeliveryDocument='180000385'
    X-CSRF-Token: abc 
    If-Match: W/"'0001'" */
    const result = await callOData({
      serviceName: "WAREHOUSEINBOUNDDELIVERY_0001",
      entityName: "WhseInboundDeliveryHead",
      entityNameActFunc: `WhseInboundDeliveryHead(EWMInboundDelivery='${sEWMInboundDelivery}')/SAP__self.ReverseGoodsReceipt`,
      method: "POST",
      ifMatch: true,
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
  createWHTaskBAK: async function (aEWMInboundDeliveryItem, aItems) {
    /* 
    POST <host>/sap/opu/odata4/sap/api_warehouse_order_task_2/srvd_a2x/sap/warehouseorder/0001/WarehouseTask
X-CSRF-Token: kF1uaxWzKBzvw8_6BXafug==
{
    "EWMDelivery": "80011429"
} */ const errorMessages = [];
    for (const deliveryItem of aEWMInboundDeliveryItem) {
      const oItem = aItems.find(
        (item) => item.FinalBatch === deliveryItem.Batch,
      );

      const data = {
        EWMDelivery: deliveryItem.EWMInboundDelivery,
        EWMDeliveryItem: deliveryItem.EWMInboundDeliveryItem,
        DestinationStorageType: oItem.EWMStorageTypeOUT, //Oprava
        DestinationStorageBin: oItem.EWMStorageBinOUT,
        WarehouseProcessType: "S999",
      };
      const result = await callOData({
        serviceName: "WAREHOUSEORDER_0001",
        entityName: "WarehouseTask",
        method: "POST",
        data: data,
        ifMatch: true,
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
  },

  createWHTaskDelivery: async function (
    aEWMInboundDeliveryItem,
    aItems,
    oHead,
  ) {
    /* 
    POST <host>/sap/opu/odata4/sap/api_warehouse_order_task_2/srvd_a2x/sap/warehouseorder/0001/WarehouseTask
X-CSRF-Token: kF1uaxWzKBzvw8_6BXafug==
{
    "EWMDelivery": "80011429"
} */
    const promises = [];

    for (const deliveryItem of aEWMInboundDeliveryItem) {
      const oItem = aItems.find(
        (item) => item.FinalBatch === deliveryItem.Batch,
      );

      const data = {
        EWMDelivery: deliveryItem.EWMInboundDelivery,
        EWMDeliveryItem: deliveryItem.EWMInboundDeliveryItem,
        DestinationStorageType:
          oItem.EWMStorageTypeOUT || oHead.EWMStorageTypeOUT,
        DestinationStorageBin: oItem.EWMStorageBinOUT || oHead.EWMStorageBinOUT,
        WarehouseProcessType: "S999",
      };

      promises.push(
        callOData({
          serviceName: "WAREHOUSEORDER_0001",
          entityName: "WarehouseTask",
          method: "POST",
          data,
          ifMatch: true,
        }).then((result) => ({ deliveryItem, result })),
      );
    }

    const results = await Promise.all(promises); // stačí ALL, lebo žiadny reject

    const errorMessages = results
      .filter((r) => r.result.Error)
      .map((r) => {
        const { deliveryItem, result } = r;
        return `Chyba WH task pre [${deliveryItem.EWMInboundDelivery}/${deliveryItem.EWMInboundDeliveryItem}]: ${result.Result}`;
      });

    if (errorMessages.length > 0) {
      return {
        Error: true,
        Result: [
          `${errorMessages.length} z ${aEWMInboundDeliveryItem.length} skladových úloh sa nepodarilo vytvoriť:`,
          ...errorMessages,
        ].join("\n"),
      };
    }

    return {
      Error: false,
      Result: `Všetky (${aEWMInboundDeliveryItem.length}) skladové úlohy boli úspešne vytvorené.`,
    };
  },
  confirmWHTask: async function (param) {
    data = {
      DirectWhseTaskConfIsAllowed: true,
    };

    return await callOData2_0({
      serviceName: "WAREHOUSEORDER_0001",
      entityName: "WarehouseTask",
      method: "POST",
      ifMatch: true,
      queryForGet: `(EWMWarehouse='${param.EWMWarehouse}',WarehouseTask='${param.WarehouseTask}',WarehouseTaskItem='${param.WarehouseTaskItem}')`,
      query: `(EWMWarehouse='${param.EWMWarehouse}',WarehouseTask='${param.WarehouseTask}',WarehouseTaskItem='${param.WarehouseTaskItem}')/SAP__self.ConfirmWarehouseTaskExact`,
      data: data,
    });
  },
  /*   confirmWHTaskForDeliveryBAK: async function (sEWMInboundDelivery) {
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
        ifMatch: true,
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
  }, */

  /*   confirmWHTaskForDelivery: async function (sEWMInboundDelivery) {
    const API_HAUN = await getService("WAREHOUSEORDER_0001");
    const { WarehouseTask } = API_HAUN.entities;

    const aWHTasks = await API_HAUN.run(
      SELECT.from(WarehouseTask).where({
        EWMDelivery: sEWMInboundDelivery,
        WarehouseTaskStatus: "",
      })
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

    const promises = aWHTasks.map((task) => {
      const query = `(EWMWarehouse='${task.EWMWarehouse}',WarehouseTask='${task.WarehouseTask}',WarehouseTaskItem='${task.WarehouseTaskItem}')/SAP__self.ConfirmWarehouseTaskExact`;

      return callOData({
        serviceName: "WAREHOUSEORDER_0001",
        entityName: "WarehouseTask",
        method: "POST",
        query,
        data: confirmData,
        ifMatch: true,
      }).then((result) => ({ task, result }));
    });

    const results = await Promise.all(promises);

    const errorMessages = results
      .filter((r) => r.result.Error)
      .map((r) => {
        const { task, result } = r;
        return `Chyba WH task [${task.WarehouseTask}/${task.WarehouseTaskItem}]: ${result.Result}`;
      });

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
  }, */

  confirmWHTaskForDelivery: async function (sEWMInboundDelivery) {
    const API_HAUN = await getService("WAREHOUSEORDER_0001");
    const { WarehouseTask } = API_HAUN.entities;

    let aWHTasks = await API_HAUN.run(
      SELECT.from(WarehouseTask).where({ EWMDelivery: sEWMInboundDelivery }),
    );

    aWHTasks = aWHTasks.filter(
      (task) => !task.ConfirmedByUser && task.WarehouseTaskStatus !== "C",
    );

    if (!aWHTasks || aWHTasks.length === 0) {
      return {
        Error: false,
        Result: `Žiadne skladové úlohy pre dodávku ${sEWMInboundDelivery}.`,
      };
    }

    const confirmData = { DirectWhseTaskConfIsAllowed: true };
    const results = [];
    const batchSize = 5;
    const retryLimit = 3;

    // budeme vyberať batch pomocou splice(0, batchSize) aby sme ich z poľa odstránili
    while (aWHTasks.length) {
      const batch = aWHTasks.splice(0, batchSize); // vyberie a odstráni prvých batchSize prvkov

      const batchResults = await Promise.all(
        batch.map(async (task) => {
          let attempt = 0;
          while (attempt < retryLimit) {
            try {
              const query = `(EWMWarehouse='${task.EWMWarehouse}',WarehouseTask='${task.WarehouseTask}',WarehouseTaskItem='${task.WarehouseTaskItem}')/SAP__self.ConfirmWarehouseTaskExact`;
              const result = await callOData({
                serviceName: "WAREHOUSEORDER_0001",
                entityName: "WarehouseTask",
                method: "POST",
                query,
                data: confirmData,
                ifMatch: true,
              });
              // očakávame result bez Error => považuj za úspech
              return { task, result };
            } catch (err) {
              attempt++;
              if (attempt >= retryLimit) {
                return {
                  task,
                  result: { Error: true, Result: err.message || String(err) },
                };
              }
              // exponenciálna pauza medzi retry (1s, 2s, 3s)
              await new Promise((res) => setTimeout(res, 1000 * attempt));
            }
          }
          // safety fallback (by sa nikdy nemalo stať)
          return { task, result: { Error: true, Result: "Unknown error" } };
        }),
      );

      // pridaj všetky výsledky do globálneho results
      results.push(...batchResults);

      // zlyhané tasky daj na koniec fronty, aby sa pokúsili znovu v ďalších cykloch
      const failedTasks = batchResults
        .filter((r) => r.result && r.result.Error)
        .map((r) => r.task);

      if (failedTasks.length) {
        // pridaj ich na koniec aWHTasks (ak sú ešte ďalšie úlohy, budú spracované najprv)
        aWHTasks.push(...failedTasks);
      }
      // slučka pokračuje dokým sú v aWHTasks ne-spracované alebo zlyhané úlohy
    }

    // filtrovanie chýb
    const errorMessages = results
      .filter((r) => r.result && r.result.Error)
      .map(
        (r) =>
          `Chyba WH task [${r.task.WarehouseTask}/${r.task.WarehouseTaskItem}]: ${r.result.Result}`,
      );

    if (errorMessages.length > 0) {
      return {
        Error: true,
        Result: [
          `${errorMessages.length} z ${results.length} skladových úloh sa nepodarilo potvrdiť:`,
          ...errorMessages,
        ].join("\n"),
      };
    }

    return {
      Error: false,
      Result: `Všetky (${results.length}) skladové úlohy boli úspešne potvrdené.`,
    };
  },
  createWHTaskAndConfirmForDelivery: async function (
    sEWMInboundDelivery,
    aItems,
    oHead,
  ) {
    const resultEWM =
      await mainLogic.getEWMInboundDeliveryItem(sEWMInboundDelivery);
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

    const API_HAUN = await getService("WAREHOUSEORDER_0001");
    const { WarehouseTask } = API_HAUN.entities;

    const aWHTasks = await API_HAUN.run(
      SELECT.from(WarehouseTask).where({ EWMDelivery: sEWMInboundDelivery }),
    );

    // Ak spadne confirm, ošetrené v confirmWh
    /*    const filterNotConfirmed = aWHTasks.filter(
      (task) => task.WarehouseTaskStatus !== "C"
    ); */

    const aItemsToCreate = aItems.filter(
      (item) =>
        !aWHTasks.some(
          (task) =>
            task.Product === item.FinalMaterial &&
            task.Batch === item.FinalBatch,
        ),
    );

    const aResultEWM_item = resultEWM.filter((ewmItem) =>
      aItemsToCreate.some((item) => item.FinalBatch === ewmItem.Batch),
    );

    // Ak je veľkosť 0 alebo počet taskov je menší ako počet položiek
    if (aItemsToCreate.length > 0) {
      const resultCrWHTask = await mainLogic.createWHTaskDelivery(
        aResultEWM_item,
        aItemsToCreate,
        oHead,
      );

      if (resultCrWHTask.Error) {
        return resultCrWHTask;
      }
    }

    const resultConfWHTask =
      await mainLogic.confirmWHTaskForDelivery(sEWMInboundDelivery);

    return resultConfWHTask;
  },
  createWHTaskAndConfirmForDeliveryOUT: async function (
    sEWMOutboundDelivery,
    aItems,
  ) {
    const resultEWM =
      await mainLogic.getEWMOutboundDeliveryItem(sEWMOutboundDelivery);
    if (
      !(
        (Array.isArray(resultEWM) && resultEWM.length > 0) ||
        (resultEWM && !Array.isArray(resultEWM))
      )
    ) {
      return {
        Error: true,
        Result: `Nenašli sa dáta pre dodávku ${sEWMOutboundDelivery}`,
      };
    }

    const resultCrWHTask = await mainLogic.createWHTaskDelivery(
      resultEWM,
      aItems,
    );

    if (resultCrWHTask.Error) {
      return resultCrWHTask;
    }
    const resultConfWHTask =
      await mainLogic.confirmWHTaskForDelivery(sEWMOutboundDelivery);

    return resultConfWHTask;
  },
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

  createWHTaskAndConfirmForMat: async function (data) {
    const resWHSE = await mainLogic.getWhsePhyStByProdForMat(item);

    if (resWHSE.Error) {
      return resWHSE;
    }

    const resultConfWHTask = await mainLogic.confirmWHTask(sEWMInboundDelivery);

    return resultConfWHTask;
  },
  //=======================================================================================
  //ONBOUND Delivery
  getEWMOutboundDelivery: async function (
    sManufacturingOrder,
    sMaterial,
    sBatch,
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
        SELECT.from(WhseOutboundDeliveryOrderItem).where({
          EWMOutboundDeliveryOrder: "0080000230",
          //ManufacturingOrder: sManufacturingOrder,
          //Product: paddedMaterial,
          //Batch: paddedBatch,
        }),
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
  getEWMOutboundDeliveryItem: async function (sEWMOutboundDelivery) {
    const API_WHID = await getService("WAREHOUSEOUTBDELIVERYORDER_0001");
    const { WhseOutboundDeliveryOrderItem } = API_WHID.entities;

    const resultApi = await API_WHID.run(
      SELECT("*").from(WhseOutboundDeliveryOrderItem).where({
        //EWMOutboundDelivery: sEWMOutboundDelivery,
      }),
    );

    return resultApi;
  },

  /*   createWHTaskAndConfirmForDeliveryOutbound: async function (
    sEWMInboundDelivery,
    oHead
  ) {
    const resultEWM = await mainLogic.getEWMOutboundDeliveryItem(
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

    const resultCrWHTask = await mainLogic.createWHTask(resultEWM, oHead); //pridať pre outbound

    if (resultCrWHTask.Error) {
      return resultCrWHTask;
    }
    const resultConfWHTask = await mainLogic.confirmWHTaskForDelivery(
      sEWMInboundDelivery
    );

    return resultConfWHTask;
  }, */
  moveHandlingUnit: async function (data) {
    return await callOData2_0({
      serviceName: "WAREHOUSEORDER_0001",
      entityName: "WarehouseTask",
      method: "POST",
      ifMatch: true,
      data: data,
      language: "SK",
    });
  },

  moveHandlingUnitAndConfirm: async function (data) {
    const result = await callOData2_0({
      serviceName: "WAREHOUSEORDER_0001",
      entityName: "WarehouseTask",
      method: "POST",
      ifMatch: true,
      data: data,
      language: "SK",
    });

    if (result.Error) {
      return result;
    }

    // Potvrdenie skladového príkazu
    data = {
      DirectWhseTaskConfIsAllowed: true,
    };

    return await callOData2_0({
      serviceName: "WAREHOUSEORDER_0001",
      entityName: "WarehouseTask",
      method: "POST",
      ifMatch: true,
      queryForGet: `(EWMWarehouse='${result.Result.EWMWarehouse}',WarehouseTask='${result.Result.WarehouseTask}',WarehouseTaskItem='${result.Result.WarehouseTaskItem}')`,
      query: `(EWMWarehouse='${result.Result.EWMWarehouse}',WarehouseTask='${result.Result.WarehouseTask}',WarehouseTaskItem='${result.Result.WarehouseTaskItem}')/SAP__self.ConfirmWarehouseTaskExact`,
      data: data,
      language: "SK",
    });
  },
  changeStorLocBatch: async function (entryData) {
    /*   const entryData = {
      AlternativeUnit: "KS",
      Batch: "0000001566",
      DestinationStorageBin: "REZ_MET5-IN",
      DestinationStorageType: "S105",
      EntitledToDisposeParty: "1000000",
      EWMStockOwner: "1000000",
      EWMStockType: "F1",
      EWMWarehouse: "100",
      Product: "100000090",
      SourceStorageBin: "REZ_MET5-IN",
      SourceStorageType: "S105",
      TargetQuantityInAltvUnit: 1,
      WarehouseProcessType: "S999",
    }; */

    const API_MAST = await getService("API_MATERIAL_STOCK_SRV");
    const { A_MatlStkInAcctMod } = API_MAST.entities;

    const oMatStock = await API_MAST.run(
      SELECT.one
        .from(A_MatlStkInAcctMod, (mat) => {
          (mat("Material"), mat("Batch"), mat("Plant"), mat("StorageLocation"));
        })
        .where({
          Material: entryData.Product, // entryData.Product,
          Batch: entryData.Batch, //entryData.Batch,
          MatlWrhsStkQtyInMatlBaseUnit: { ">": "0" },
        }),
    );
    const now = new Date();
    const executionDate = now.toISOString().slice(0, -1); // odstráni posledný znak

    const data = {
      PostingDate: executionDate,
      GoodsMovementCode: "04",
      CtrlPostgForExtWhseMgmtSyst: "3",
      to_MaterialDocumentItem: [
        {
          Plant: oMatStock.Plant,
          StorageLocation: oMatStock.StorageLocation, //aktual
          Material: oMatStock.Material,
          GoodsMovementType: "311",
          QuantityInEntryUnit: String(entryData.TargetQuantityInAltvUnit),
          EntryUnit: entryData.AlternativeUnit,
          IssuingOrReceivingPlant: oMatStock.Plant,
          Batch: entryData.Batch,
          IssuingOrReceivingStorageLoc: "2001", //novy
          EWMWarehouse: entryData.EWMWarehouse,
          EWMStorageBin: entryData.DestinationStorageBin,
        },
      ],
    };

    return await callOData2_0({
      serviceName: "API_MATERIAL_DOCUMENT_SRV",
      entityName: "A_MaterialDocumentHeader",
      method: "POST",
      data: data,
      language: "SK",
    });
  },
  prepareTaskDataItem: async function () {
    const oTaskData = {
      EWMWarehouse: oEntryData.EWMWarehouse,
      WarehouseProcessType: "S999",
      Product: oldestBatch.Product,
      Batch: oldestBatch.Batch || "",
      TargetQuantityInAltvUnit: oEntryData.ItemCount,
      AlternativeUnit: oldestBatch.EWMStockQuantityBaseUnit,
      EWMStockType: oldestBatch.EWMStockType,
      EntitledToDisposeParty: oldestBatch.EntitledToDisposeParty,
      EWMStockOwner: oldestBatch.EWMStockOwner,
      SourceStorageType: oldestBatch.EWMStorageType,
      SourceStorageBin: oldestBatch.EWMStorageBin,
      DestinationStorageType: oEntryData.EWMStorageTypeIN,
      DestinationStorageBin: oEntryData.EWMStorageBinIN,
    };
  },
  createWMTask: async function (data) {
    const result = await callOData2_0({
      serviceName: "WAREHOUSEORDER_0001",
      entityName: "WarehouseTask",
      method: "POST",
      data: data,
      language: "SK",
    });

    if (result.Error) return result;

    // Potvrdenie skladového príkazu (EWMWarehouse='${param.EWMWarehouse}',WarehouseTask='${param.WarehouseTask}',WarehouseTaskItem='${param.WarehouseTaskItem}')`,
    const resultConfWHTask = await mainLogic.confirmWHTask(result.Result);

    if (!resultConfWHTask.Error && result.Result.EWMStockType !== "F2") {
      const changeResult = await mainLogic.changeStorLocBatch(data);

      return changeResult;
    }

    return resultConfWHTask;
  },

  stornoProdOrderConfirm: async function (
    ConfirmationGroup,
    ConfirmationCount,
  ) {
    const resultStorno = await stornoProductionOrderConfirm(
      ConfirmationGroup,
      ConfirmationCount,
    );
    return resultStorno;
    /*     if (resultStorno.Error) {
      return resultStorno;
    } */

    /*   const sEWMOnboundDelivery = await mainLogic.getEWMOutboundDelivery(
      resultStorno.Result[0].OrderID ,
      resultStorno.Result[0].Material,
      resultStorno.Result[0].Batch
    ); */

    /*     const sEWMOnboundDelivery = await mainLogic.getEWMOutboundDelivery(
      "2000060",
      "600000010"
    ); */
  },
};

module.exports = mainLogic;
