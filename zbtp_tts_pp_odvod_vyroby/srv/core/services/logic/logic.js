const {
  getCsrfTokenAndCookies,
  extractMessages,
} = require("../helper/commonFunction");
const { executeHttpRequest } = require("@sap-cloud-sdk/http-client");

module.exports = {
  getManufacturingOrder: async function (api, manufacturingOrder) {
    const { A_ProductionOrder_2 } = api.entities;

    return await api.run(
      SELECT.from(A_ProductionOrder_2, (po) => {
        po("ManufacturingOrder"),
          po("Material"),
          po("StorageLocation"),
          po("SalesOrder"),
          po("SalesOrderItem"),
          po("ProductionUnit"),
          po("TotalQuantity"),
          po("MfgOrderConfirmedYieldQty");
        po.to_ProductionOrderComponent((component) => {
          component("Material"),
            component("Plant"),
            component("RequiredQuantity"),
            component("WithdrawnQuantity"),
            component("BaseUnit");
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

  getMaterialStock: async function (api, material) {
    const { A_MaterialStock } = api.entities;

    return await api.run(
      SELECT.from(A_MaterialStock, (po) => {
        po("*");
        po.to_MatlStkInAcctMod((mat) => {
          mat("Material"),
            mat("Batch"),
            mat("Plant"),
            mat("StorageLocation"),
            mat("MaterialBaseUnit"),
            mat("MatlWrhsStkQtyInMatlBaseUnit"),
            mat("SDDocument"),
            mat("SDDocumentItem");
        });
      }).where({
        Material: material,
      })
    );
  },

  getOperators: async function (api) {
    const { YY1_REZ_OPERATOR } = api.entities;

    return await api.run(SELECT.from(YY1_REZ_OPERATOR));
  },

  getMachines: async function (api) {
    const { YY1_REZ_STROJ } = api.entities;

    return await api.run(SELECT.from(YY1_REZ_STROJ));
  },

  createBatches: async function (materials) {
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

      const messages = await extractMessages(result.data);

      return messages.data;
    } catch (error) {
      const errorMsg =
        error.response.data.error?.message?.value ||
        "Neznáma chyba pri volaní API";
      return errorMsg;
    }
  },
  createBatch: async function (material) {
    const filledHeaders = await getCsrfTokenAndCookies(
      "API_BATCH_SRV",
      "Batch"
    );
    const data = { Material: material };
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
    return result.data.d.Batches.Batch;
  },

  createDocumentConfirm: async function (entryItem) {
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

    console.log(final);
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
      result = {
        ...resultCreate.data.d,
        Error: false,
        Message: "",
      };

      return result;
    } catch (error) {
      const errorMsg =
        error.response.data.error?.message?.value ||
        "Neznáma chyba pri volaní API";
      return {
        Error: true,
        Message: `Volanie API zlyhalo: ${errorMsg}`,
      };
    }
  },
};
