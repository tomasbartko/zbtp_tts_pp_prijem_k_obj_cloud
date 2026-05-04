const cds = require("@sap/cds");

const {
  getCsrfTokenAndCookies,
  getKeyByValue,
  callOData,
  sleep,
  callOData2_0,
  handleODataError,
} = require("../helper/commonFunction");
const { getCharcValueTriedPoj, getCharID } = require("../logic/classification");

const { executeHttpRequest } = require("@sap-cloud-sdk/http-client");
const { getService } = require("../helper/serviceManager");

const mainLogic = {
  createDocumentConfirm: async function (aItems, oHead) {
    const filledHeaders = await getCsrfTokenAndCookies(
      "API_PROD_ORDER_CONFIRMATION_2_SRV",
      "ProdnOrdConf2",
    );

    const API_PROR = await getService("API_PRODUCTION_ORDER_2_SRV");
    const { A_ProductionOrder_2 } = API_PROR.entities;

    const oProdOrder = await API_PROR.run(
      SELECT.one
        .from(A_ProductionOrder_2, (po) => {
          po.ManufacturingOrder;
          po.to_ProductionOrderOperation((operation) => {
            operation("ManufacturingOrderOperation");
          });
        })
        .where({ ManufacturingOrder: aItems[0].ManufacturingOrder }),
    );

    const sManufacturingOrderOperation =
      oProdOrder?.to_ProductionOrderOperation[0]?.ManufacturingOrderOperation ||
      "0010";

    let to_ProdnOrdConfMatlDocItm = [];
    /* let sumQuantity = aItems.reduce((sum, item) => {
      return sum + Number(item.Quantity || 0);
    }, 0); */

    // súčet pre OperationCode === "1" //final 1, polotovar 4
    let sumQuantity =
      oHead.NoPostPerform || oHead.IsCuttingWithoutLog
        ? 0
        : aItems.reduce((sum, item) => {
            if (item.OperationCode !== "2") {
              return sum + Number(item.Quantity || 0);
            }
            return sum;
          }, 0);

    // súčet pre OperationCode === "2" //waste
    let sumConfirmationScrapQuantity = 0;

    aItems[0].ManufacturingOrderOperation =
      aItems[0].ManufacturingOrderOperation || "0010";

    const paramProposal = `/GetConfProposal?OrderID='${aItems[0].ManufacturingOrder}'&OrderOperation='${sManufacturingOrderOperation}'&Sequence='0'&ActivityIsToBeProposed=true&DateAndTimeIsToBeProposed=true&ConfirmationYieldQuantity=${sumQuantity}M&ConfirmationScrapQuantity=${sumConfirmationScrapQuantity}M`;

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
        },
      );
    } catch (error) {
      const errorMsg = error.response?.data?.error?.message?.value;
      return {
        Error: true,
        Result: errorMsg,
      };
    }

    const GetConfProposal = resultConfProposal.data.d.GetConfProposal;

    const sCharIDForTriedPoj = await getCharID("TRIEDIACI_POJEM");

    const chunkSize = 5;
    const aItemChunks = [];
    for (let i = 0; i < aItems.length; i += chunkSize) {
      aItemChunks.push(aItems.slice(i, i + chunkSize));
    }

    for (const chunk of aItemChunks) {
      const chunkResults = await Promise.all(
        chunk.map(async (item) => {
          let paramGdsMvtProp;
          paramGdsMvtProp = `/GetGdsMvtProposal?OrderID='${item.ManufacturingOrder}'&OrderOperation='${sManufacturingOrderOperation}'&Sequence='0'&ActivityIsToBeProposed=true&DateAndTimeIsToBeProposed=true&ConfirmationYieldQuantity=${item.Quantity}M`;

          const resultGdsMvt = await executeHttpRequest(
            {
              destinationName:
                cds.requires.API_PROD_ORDER_CONFIRMATION_2_SRV.credentials
                  .destination,
            },
            {
              method: "POST",
              url:
                cds.requires.API_PROD_ORDER_CONFIRMATION_2_SRV.credentials
                  .path + paramGdsMvtProp,
              headers: filledHeaders,
            },
          );
          const aGdsMvtProposal = resultGdsMvt.data.d.results;

          let sMatDut;

          await getCharcValueTriedPoj(aGdsMvtProposal, sCharIDForTriedPoj);

          for (const oGdsMvt of aGdsMvtProposal) {
            switch (oGdsMvt.TRIEDIACI_POJEM) {
              case "DUTINKA":
              case "DUTI":
                sMatDut = oGdsMvt.Material;
                break;
              default:
                break;
            }
          }

          const sOdpad = oHead.CutType === "S" ? "100000134" : "100001917";

          selectedKeys = new Set();

          switch (item.OperationCode) {
            case "1":
            case "4":
              if (oHead.NoPostPerform) {
                [
                  [item.FinalMaterial, "101"],
                  [item.EntryMaterial, "261"],
                ].forEach(([mat, mvt]) => selectedKeys.add(`${mat}|${mvt}`));
              } else {
                [
                  [item.FinalMaterial, "101"],
                  [item.EntryMaterial, "261"],
                  [sMatDut, "261"],
                ].forEach(([mat, mvt]) => selectedKeys.add(`${mat}|${mvt}`));
              }
              break;

            case "2":
              if (item.TubeShellBatch) {
                [
                  [sOdpad, "531"],
                  [item.EntryMaterial, "261"],
                  [sMatDut, "261"],
                ].forEach(([mat, mvt]) => selectedKeys.add(`${mat}|${mvt}`));
              } else {
                [
                  [sOdpad, "531"],
                  [item.EntryMaterial, "261"],
                ].forEach(([mat, mvt]) => selectedKeys.add(`${mat}|${mvt}`));
              }
              break;
          }

          const aGdsMvtProposalOperation = aGdsMvtProposal.filter((gdsMvt) =>
            selectedKeys.has(`${gdsMvt.Material}|${gdsMvt.GoodsMovementType}`),
          );

          const aFinalGdsMvtProposal = [];
          let sum261QuantityInEntryUnit = 0;

          for (const oFinalGds of aGdsMvtProposalOperation) {
            if (
              oFinalGds.GoodsMovementType === "261" &&
              oFinalGds.Material === item.EntryMaterial
            ) {
              sum261QuantityInEntryUnit += Number(
                oFinalGds.QuantityInEntryUnit,
              );
            } else {
              aFinalGdsMvtProposal.push(oFinalGds);
            }
          }

          const o261 = aGdsMvtProposalOperation.find(
            (oGds) =>
              oGds.GoodsMovementType === "261" &&
              oGds.Material === item.EntryMaterial,
          );

          if (o261) {
            aFinalGdsMvtProposal.push({
              ...o261,
              QuantityInEntryUnit: sum261QuantityInEntryUnit.toFixed(3),
            });
          }

          const aGdsMvtUnique = aFinalGdsMvtProposal.reduce((acc, item) => {
            const exists = acc.some(
              (x) =>
                x.Material === item.Material &&
                x.GoodsMovementType === item.GoodsMovementType,
            );
            if (!exists) acc.push(item);
            return acc;
          }, []);

          const now = new Date();
          const futureDate = new Date(now);
          futureDate.setFullYear(now.getFullYear() + 1);
          const executionDate =
            futureDate.toISOString().split("T")[0] + "T00:00:00";

          const validStr = (v) =>
            typeof v === "string" && v.trim() !== "" ? v.trim() : "";

          return aGdsMvtUnique.map((docItem) => {
            const EWMStorageBin = (() => {
              if (docItem?.GoodsMovementType === "261") {
                return (
                  validStr(item.EWMStorageBinIN) ||
                  validStr(oHead.EWMStorageBinIN)
                );
              } else if (docItem?.GoodsMovementType === "101") {
                return (
                  validStr(item.EWMStorageBinOUT) ||
                  validStr(oHead.EWMStorageBinOUT)
                );
              } else {
                return validStr(oHead.EWMStorageBinOUT);
              }
            })();

            const EWMWarehouse = (() => {
              if (docItem?.GoodsMovementType === "261") {
                return validStr(oHead.EWMWarehouse);
              } else if (docItem?.GoodsMovementType === "101") {
                return (
                  validStr(item.EWMWarehouse) || validStr(oHead.EWMWarehouse)
                );
              } else {
                return validStr(oHead.EWMWarehouse);
              }
            })();

            return {
              ConfirmationGroup: GetConfProposal.ConfirmationGroup,
              ConfirmationCount: GetConfProposal.ConfirmationCount,
              MaterialDocument: docItem?.MaterialDocument ?? "",
              MaterialDocumentItem: docItem?.MaterialDocumentItem ?? "",
              MaterialDocumentYear: docItem?.MaterialDocumentYear ?? "",
              OrderType: docItem?.OrderType ?? "",
              OrderID: docItem?.OrderID ?? "",
              OrderItem: docItem?.OrderItem ?? "",
              ManufacturingOrderCategory:
                docItem?.ManufacturingOrderCategory ?? "",
              Material: docItem?.Material ?? "",
              Plant: docItem?.Plant ?? "",
              Reservation: docItem?.Reservation ?? "",
              ReservationItem: docItem?.ReservationItem ?? "",
              StorageLocation: docItem?.StorageLocation ?? "",
              ProductionSupplyArea: docItem?.ProductionSupplyArea ?? "",
              Batch:
                docItem?.GoodsMovementType === "531"
                  ? ""
                  : docItem.Material === sMatDut
                    ? item.TubeShellBatch
                    : docItem?.GoodsMovementType === "101"
                      ? item.FinalBatch
                      : item.EntryBatch,
              InventoryValuationType: docItem?.InventoryValuationType ?? "",
              GoodsMovementType: docItem?.GoodsMovementType ?? "",
              GoodsMovementReasonCode: docItem?.GoodsMovementReasonCode ?? "",
              GoodsMovementRefDocType: docItem?.GoodsMovementRefDocType ?? "",
              InventoryUsabilityCode: docItem?.InventoryUsabilityCode ?? "",
              InventorySpecialStockType:
                docItem?.InventorySpecialStockType ?? "",
              SalesOrder: docItem?.SalesOrder ?? "",
              SalesOrderItem: docItem?.SalesOrderItem ?? "",
              WBSElementExternalID: docItem?.WBSElementExternalID ?? "",
              Supplier: docItem?.Supplier ?? "",
              Customer: docItem?.Customer ?? "",
              ReservationIsFinallyIssued:
                docItem?.ReservationIsFinallyIssued ?? "",
              IsCompletelyDelivered: docItem?.IsCompletelyDelivered ?? "",
              ShelfLifeExpirationDate:
                docItem?.GoodsMovementType === "101" ? executionDate : null,
              ManufactureDate: null,
              StorageType: docItem?.StorageType ?? "",
              StorageBin: docItem?.StorageBin ?? "",
              EWMStorageBin,
              EWMWarehouse,
              MaterialDocumentItemText: docItem?.MaterialDocumentItemText ?? "",
              EntryUnit: docItem?.EntryUnit ?? "",
              EntryUnitISOCode: docItem?.EntryUnitISOCode ?? "",
              EntryUnitSAPCode: docItem?.EntryUnitSAPCode ?? "",
              QuantityInEntryUnit:
                docItem.Material === sMatDut ? "1" : String(item.Quantity),
            };
          });
        }),
      );

      // Spojenie výsledkov z chunku
      to_ProdnOrdConfMatlDocItm.push(...chunkResults.flat());
    }

    /*   const n261Quantity = to_ProdnOrdConfMatlDocItm
      .filter((itm) => itm.GoodsMovementType === "261")
      .reduce((sum, itm) => sum + Number(itm.QuantityInEntryUnit || 0), 0);

    if (Number(oHead.EntryRollLeftQuantity) < n261Quantity) {
      return {
        Error: true,
        Result: "Nedostatočné množstvo vstupného valca na sklade",
      };
    } */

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
        GetConfProposal.CapacityRequirementSplit,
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
    let tries = 0;
    const maxRetries = 15;
    const delayMs = 3000;
    let lastErrorMsg = "";
    while (tries < maxRetries) {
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
          },
        );
        return {
          Error: false,
          Result: resultCreate.data.d,
        };
      } catch (error) {
        const errorMsg = error.response?.data?.error?.message?.value;
        lastErrorMsg = errorMsg;

        if (
          typeof errorMsg === "string" &&
          errorMsg.toLowerCase().includes("already being processed by")
        ) {
          tries++;

          console.log(
            `ProdOrdConf retry ${tries}/${maxRetries} – lock detected, waiting ${delayMs} ms`,
          );
          await sleep(delayMs);
          continue;
        }

        return {
          Error: true,
          Result: errorMsg,
        };
      }
    }

    return {
      Error: true,
      Result: `${lastErrorMsg} (počet pokusov: ${tries})`,
    };
  },
  createDocumentConfirmBAK: async function (aItems, oHead) {
    const filledHeaders = await getCsrfTokenAndCookies(
      "API_PROD_ORDER_CONFIRMATION_2_SRV",
      "ProdnOrdConf2",
    );

    const API_PROR = await getService("API_PRODUCTION_ORDER_2_SRV");
    const { A_ProductionOrder_2 } = API_PROR.entities;

    const oProdOrder = await API_PROR.run(
      SELECT.one
        .from(A_ProductionOrder_2, (po) => {
          po.ManufacturingOrder;
          po.to_ProductionOrderOperation((operation) => {
            operation("ManufacturingOrderOperation");
          });
        })
        .where({ ManufacturingOrder: aItems[0].ManufacturingOrder }),
    );

    const sManufacturingOrderOperation =
      oProdOrder?.to_ProductionOrderOperation[0]?.ManufacturingOrderOperation ||
      "0010";

    let to_ProdnOrdConfMatlDocItm = [];
    /* let sumQuantity = aItems.reduce((sum, item) => {
      return sum + Number(item.Quantity || 0);
    }, 0); */

    // súčet pre OperationCode === "1" //final 1, polotovar 4
    let sumQuantity =
      oHead.NoPostPerform || oHead.IsCuttingWithoutLog
        ? 0
        : aItems.reduce((sum, item) => {
            if (item.OperationCode !== "2") {
              return sum + Number(item.Quantity || 0);
            }
            return sum;
          }, 0);

    // súčet pre OperationCode === "2" //waste
    let sumConfirmationScrapQuantity = 0;

    aItems[0].ManufacturingOrderOperation =
      aItems[0].ManufacturingOrderOperation || "0010";

    const paramProposal = `/GetConfProposal?OrderID='${aItems[0].ManufacturingOrder}'&OrderOperation='${sManufacturingOrderOperation}'&Sequence='0'&ActivityIsToBeProposed=true&DateAndTimeIsToBeProposed=true&ConfirmationYieldQuantity=${sumQuantity}M&ConfirmationScrapQuantity=${sumConfirmationScrapQuantity}M`;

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
        },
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
      paramGdsMvtProp = `/GetGdsMvtProposal?OrderID='${item.ManufacturingOrder}'&OrderOperation='${sManufacturingOrderOperation}'&Sequence='0'&ActivityIsToBeProposed=true&DateAndTimeIsToBeProposed=true&ConfirmationYieldQuantity=${item.Quantity}M`;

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
        },
      );
      const aGdsMvtProposal = resultGdsMvt.data.d.results;
      const sCharIDForTriedPoj = await getCharID("TRIEDIACI_POJEM");
      let sMatDut;

      await getCharcValueTriedPoj(aGdsMvtProposal, sCharIDForTriedPoj);

      for (const oGdsMvt of aGdsMvtProposal) {
        switch (oGdsMvt.TRIEDIACI_POJEM) {
          case "DUTINKA":
          case "DUTI":
            sMatDut = oGdsMvt.Material;
            break;
          default:
            break;
        }
      }

      const sOdpad = oHead.CutType === "S" ? "100000134" : "100001917";

      selectedKeys = new Set();

      switch (item.OperationCode) {
        case "1": // final
        case "4": // polotovar
          if (oHead.NoPostPerform) {
            //Bez dutinky
            [
              [item.FinalMaterial, "101"],
              [item.EntryMaterial, "261"],
            ].forEach(([mat, mvt]) => selectedKeys.add(`${mat}|${mvt}`));
          } else {
            [
              [item.FinalMaterial, "101"],
              [item.EntryMaterial, "261"],
              [sMatDut, "261"],
            ].forEach(([mat, mvt]) => selectedKeys.add(`${mat}|${mvt}`));
          }
          break;

        case "2": // odpad
          if (item.TubeShellBatch) {
            [
              [sOdpad, "531"],
              [item.EntryMaterial, "261"],
              [sMatDut, "261"],
            ].forEach(([mat, mvt]) => selectedKeys.add(`${mat}|${mvt}`));
          } else {
            [
              [sOdpad, "531"],
              [item.EntryMaterial, "261"],
            ].forEach(([mat, mvt]) => selectedKeys.add(`${mat}|${mvt}`));
          }
          break;
      }

      // Finálny filter – kontrola kombinácie
      const aGdsMvtProposalOperation = aGdsMvtProposal.filter((gdsMvt) =>
        selectedKeys.has(`${gdsMvt.Material}|${gdsMvt.GoodsMovementType}`),
      );

      const aFinalGdsMvtProposal = [];
      let sum261QuantityInEntryUnit = 0;

      for (const oFinalGds of aGdsMvtProposalOperation) {
        if (
          oFinalGds.GoodsMovementType === "261" &&
          oFinalGds.Material === item.EntryMaterial
        ) {
          sum261QuantityInEntryUnit += Number(oFinalGds.QuantityInEntryUnit);
        } else {
          aFinalGdsMvtProposal.push(oFinalGds);
        }
      }

      //if (oHead.CutType !== "P") {
      //Proposal rozdeloval 261 na viacero časti do roznych šarží
      const o261 = aGdsMvtProposalOperation.find(
        (oGds) =>
          oGds.GoodsMovementType === "261" &&
          oGds.Material === item.EntryMaterial,
      );

      if (o261) {
        aFinalGdsMvtProposal.push({
          ...o261,
          QuantityInEntryUnit: sum261QuantityInEntryUnit.toFixed(3),
        });
      }
      //}

      const aGdsMvtUnique = aFinalGdsMvtProposal.reduce((acc, item) => {
        const exists = acc.some(
          (x) =>
            x.Material === item.Material &&
            x.GoodsMovementType === item.GoodsMovementType,
        );
        if (!exists) {
          acc.push(item);
        }
        return acc;
      }, []);

      const now = new Date();
      const futureDate = new Date(now);
      futureDate.setFullYear(now.getFullYear() + 1);

      const executionDate =
        futureDate.toISOString().split("T")[0] + "T00:00:00";

      const validStr = (v) =>
        typeof v === "string" && v.trim() !== "" ? v.trim() : "";

      const docs = aGdsMvtUnique.map((docItem) => {
        // ošetrenie EWM polí
        const EWMStorageBin = (() => {
          if (docItem?.GoodsMovementType === "261") {
            return (
              validStr(item.EWMStorageBinIN) || validStr(oHead.EWMStorageBinIN)
            );
          } else if (docItem?.GoodsMovementType === "101") {
            return (
              validStr(item.EWMStorageBinOUT) ||
              validStr(oHead.EWMStorageBinOUT)
            );
          } else {
            return validStr(oHead.EWMStorageBinOUT);
          }
        })();

        const EWMWarehouse = (() => {
          if (docItem?.GoodsMovementType === "261") {
            return validStr(oHead.EWMWarehouse);
          } else if (docItem?.GoodsMovementType === "101") {
            return validStr(item.EWMWarehouse) || validStr(oHead.EWMWarehouse);
          } else {
            return validStr(oHead.EWMWarehouse);
          }
        })();

        return {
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
          StorageLocation: docItem?.StorageLocation ?? "",
          ProductionSupplyArea: docItem?.ProductionSupplyArea ?? "",
          Batch:
            docItem?.GoodsMovementType === "531"
              ? ""
              : docItem.Material === sMatDut
                ? item.TubeShellBatch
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
          EWMStorageBin,
          EWMWarehouse,
          MaterialDocumentItemText: docItem?.MaterialDocumentItemText ?? "",
          EntryUnit: docItem?.EntryUnit ?? "",
          EntryUnitISOCode: docItem?.EntryUnitISOCode ?? "",
          EntryUnitSAPCode: docItem?.EntryUnitSAPCode ?? "",
          QuantityInEntryUnit:
            docItem.Material === sMatDut ? "1" : String(item.Quantity),
        };
      });

      to_ProdnOrdConfMatlDocItm.push(...docs);
    }

    /*   const n261Quantity = to_ProdnOrdConfMatlDocItm
      .filter((itm) => itm.GoodsMovementType === "261")
      .reduce((sum, itm) => sum + Number(itm.QuantityInEntryUnit || 0), 0);

    if (Number(oHead.EntryRollLeftQuantity) < n261Quantity) {
      return {
        Error: true,
        Result: "Nedostatočné množstvo vstupného valca na sklade",
      };
    } */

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
        GetConfProposal.CapacityRequirementSplit,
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
    let tries = 0;
    const maxRetries = 15;
    const delayMs = 3000;
    let lastErrorMsg = "";
    while (tries < maxRetries) {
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
          },
        );
        return {
          Error: false,
          Result: resultCreate.data.d,
        };
      } catch (error) {
        const errorMsg = error.response?.data?.error?.message?.value;
        lastErrorMsg = errorMsg;

        if (
          typeof errorMsg === "string" &&
          errorMsg.toLowerCase().includes("already being processed by")
        ) {
          tries++;

          console.log(
            `ProdOrdConf retry ${tries}/${maxRetries} – lock detected, waiting ${delayMs} ms`,
          );
          await sleep(delayMs);
          continue;
        }

        return {
          Error: true,
          Result: errorMsg,
        };
      }
    }

    return {
      Error: true,
      Result: `${lastErrorMsg} (počet pokusov: ${tries})`,
    };
  },
  createDocumentConfirm2: async function (aItems, oHead) {
    const filledHeaders = await getCsrfTokenAndCookies(
      "API_PROD_ORDER_CONFIRMATION_2_SRV",
      "ProdnOrdConf2",
    );

    let to_ProdnOrdConfMatlDocItm = [];
    /* let sumQuantity = aItems.reduce((sum, item) => {
      return sum + Number(item.Quantity || 0);
    }, 0); */

    // súčet pre OperationCode === "1" //final 1, polotovar 4
    let sumQuantity = aItems.reduce((sum, item) => {
      if (item.OperationCode !== "2") {
        return sum + Number(item.Quantity || 0);
      }
      return sum;
    }, 0);

    // súčet pre OperationCode === "2" //waste
    let sumConfirmationScrapQuantity = aItems.reduce((sum, item) => {
      if (item.OperationCode === "2") {
        return sum + Number(item.Quantity || 0);
      }
      return sum;
    }, 0);

    /*  let paramProposal;
    if (aItems[0].OperationCode === "2") {
      paramProposal = `/GetConfProposal?OrderID='${aItems[0].ManufacturingOrder}'&OrderOperation='${aItems[0].ManufacturingOrderOperation}'&Sequence='0'&ActivityIsToBeProposed=true&DateAndTimeIsToBeProposed=true&ConfirmationScrapQuantity=${sumQuantity}M`;
    } else {
      paramProposal = `/GetConfProposal?OrderID='${aItems[0].ManufacturingOrder}'&OrderOperation='${aItems[0].ManufacturingOrderOperation}'&Sequence='0'&ActivityIsToBeProposed=true&DateAndTimeIsToBeProposed=true&Quantity=${sumQuantity}M`;
    } */

    const paramProposal = `/GetConfProposal?OrderID='${aItems[0].ManufacturingOrder}'&OrderOperation='${aItems[0].ManufacturingOrderOperation}'&Sequence='0'&ActivityIsToBeProposed=true&DateAndTimeIsToBeProposed=true&Quantity=${sumQuantity}M&ConfirmationScrapQuantity=${sumConfirmationScrapQuantity}M`;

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
        },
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
        paramGdsMvtProp = `/GetGdsMvtProposal?OrderID='${item.ManufacturingOrder}'&OrderOperation='${item.ManufacturingOrderOperation}'&Sequence='0'&ActivityIsToBeProposed=true&DateAndTimeIsToBeProposed=true&ConfirmationScrapQuantity=${item.Quantity}M`;
      } else {
        paramGdsMvtProp = `/GetGdsMvtProposal?OrderID='${item.ManufacturingOrder}'&OrderOperation='${item.ManufacturingOrderOperation}'&Sequence='0'&ActivityIsToBeProposed=true&DateAndTimeIsToBeProposed=true&Quantity=${item.Quantity}M`;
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
        },
      );
      const aGdsMvtProposal = resultGdsMvt.data.d.results;
      const sCharIDForTriedPoj = await getCharID("TRIEDIACI_POJEM");
      let sMatDut, sMatOdpadSprac, sMatOdpadPredaj;

      await getCharcValueTriedPoj(aGdsMvtProposal, sCharIDForTriedPoj);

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

      const selectedKeys = new Set();

      switch (item.OperationCode) {
        case "1": // final
        case "4": // polotovar
          [
            [item.FinalMaterial, "101"],
            [item.EntryMaterial, "261"],
            [sMatDut, "261"],
          ].forEach(([mat, mvt]) => selectedKeys.add(`${mat}|${mvt}`));
          break;

        case "2": // odpad
          if (item.TubeShellBatch) {
            [
              [sMatOdpadPredaj ? sMatOdpadPredaj : sMatOdpadSprac, "531"],
              [item.EntryMaterial, "261"],
              [sMatDut, "261"],
            ].forEach(([mat, mvt]) => selectedKeys.add(`${mat}|${mvt}`));
          } else {
            [
              [sMatOdpadPredaj ? sMatOdpadPredaj : sMatOdpadSprac, "531"],
              [item.EntryMaterial, "261"],
            ].forEach(([mat, mvt]) => selectedKeys.add(`${mat}|${mvt}`));
          }
          break;
      }

      // Finálny filter – kontrola kombinácie
      let aFinalGdsMvtProposal = aGdsMvtProposal.filter((gdsMvt) =>
        selectedKeys.has(`${gdsMvt.Material}|${gdsMvt.GoodsMovementType}`),
      );

      const seen261 = new Set();
      aFinalGdsMvtProposal = aFinalGdsMvtProposal.filter((item) => {
        if (item.GoodsMovementType === "261") {
          if (seen261.has(item.Material)) return false; // duplicitná, vyhodiť
          seen261.add(item.Material);
        }
        return true; // ostatné položky ostanú
      });

      const item101 = aFinalGdsMvtProposal.find(
        (item) => item.GoodsMovementType === "101",
      );

      const item261 = aFinalGdsMvtProposal.find(
        (item) => item.GoodsMovementType === "261",
      );

      item261.QuantityInEntryUnit = item101.QuantityInEntryUnit;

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
          docItem?.GoodsMovementType === "101" ||
          docItem?.GoodsMovementType === "531"
            ? docItem?.StorageLocation
            : item.StorageLocation,
        ProductionSupplyArea: docItem?.ProductionSupplyArea ?? "",
        Batch:
          docItem?.GoodsMovementType === "531"
            ? ""
            : docItem.Material === sMatDut
              ? item.TubeShellBatch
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
          docItem?.GoodsMovementType === "261"
            ? item.EWMStorageBinIN //Párovacia aplikácia, každý kotuč može mať iný BIN
              ? item.EWMStorageBinIN
              : oHead.EWMStorageBinIN //Rezacia -> rovnaky BIN aj OUT pre všetky kotuče
            : "",
        EWMWarehouse:
          docItem?.GoodsMovementType === "261" ? oHead.EWMWarehouse : "", //ZMENA
        MaterialDocumentItemText: docItem?.MaterialDocumentItemText ?? "",
        EntryUnit: docItem?.EntryUnit ?? "",
        EntryUnitISOCode: docItem?.EntryUnitISOCode ?? "",
        EntryUnitSAPCode: docItem?.EntryUnitSAPCode ?? "",
        QuantityInEntryUnit:
          docItem.Material === sMatDut
            ? "1"
            : (docItem?.QuantityInEntryUnit ?? ""),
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
        GetConfProposal.CapacityRequirementSplit,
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
            "/ProdnOrdConf2?$expand=to_ProdnOrdConfMatlDocItm",
          headers: filledHeaders,
          data: final,
        },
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
    sConfirmationCount,
  ) {
    const API_ORCO = await getService("API_PROD_ORDER_CONFIRMATION_2_SRV");
    const { ProdnOrdConf2 } = API_ORCO.entities;

    const resultApi = await API_ORCO.run(
      SELECT.from(ProdnOrdConf2, (po) => {
        (po("ConfirmationGroup"), po("ConfirmationCount"));
        po.to_ProdnOrdConfMatlDocItm((docItm) => {
          (docItm("MaterialDocument"),
            docItm("MaterialDocumentYear"),
            docItm("GoodsMovementType"),
            docItm("Batch"));
        });
      }).where({
        ConfirmationGroup: sConfirmationGroup,
        ConfirmationCount: sConfirmationCount,
      }),
    );

    return resultApi;
  },
  getProdConfItemsForProdOrder: async function (sManufacturingOrder) {
    const API_ORCO = await getService("API_PROD_ORDER_CONFIRMATION_2_SRV");
    const { ProdnOrdConfMatlDocItm } = API_ORCO.entities;

    const resultApi = await API_ORCO.run(
      SELECT.from(ProdnOrdConfMatlDocItm).where({
        OrderID: sManufacturingOrder,
      }),
    );

    return resultApi;
  },
  getProductionOrderConfirmationQuantity: async function (manufacturingOrder) {
    const API_ORCO = await getService("API_MATERIAL_DOCUMENT_SRV");
    const { A_MaterialDocumentItem } = API_ORCO.entities;

    const result = await API_ORCO.run(
      SELECT("QuantityInBaseUnit").from(A_MaterialDocumentItem).where({
        ManufacturingOrder: manufacturingOrder,
        GoodsMovementType: "101",
        GoodsMovementIsCancelled: false,
      }),
    );

    return result;
  },
  createMaterialDocument: async function (oData) {
    return await callOData2_0({
      serviceName: "API_MATERIAL_DOCUMENT_SRV", //API_MATERIAL_DOCUMENT_SRV
      entityName: "A_MaterialDocumentHeader", //A_MaterialDocumentHeader
      data: oData,
      method: "POST",
      language: "SK",
    });
  },
  releaseAllocatedStock: async function (oHead, aItems, toSpecialStock) {
    const API_SKMAP = await getService("YY1_SKLADYMAPOVANIEAPI_CDS_0001");
    const { YY1_SkladyMapovanieAPI } = API_SKMAP.entities;

    const API_WHRES = await getService("WAREHOUSEAVAILABLESTOCK_0001");
    const { WarehouseAvailableStock } = API_WHRES.entities;

    const API_MAT = await getService("API_MATERIAL_DOCUMENT_SRV");
    const { A_MaterialDocumentItem } = API_MAT.entities;

    // za všetky kotučiky v semiorder
    const iMenge = aItems.reduce((sum, item) => sum + Number(item.Quantity), 0);

    let tries = 0;
    const maxRetries = 5;
    const delayMs = 1000;
    let oSalesOrderData;

    while (tries < maxRetries) {
      // To E
      oSalesOrderData = toSpecialStock
        ? await API_MAT.run(
            SELECT.one(
              "SpecialStockIdfgSalesOrder",
              "SpecialStockIdfgSalesOrderItem",
            )
              .from(A_MaterialDocumentItem)
              .where({
                Material: oHead.EntryMaterial,
                Batch: oHead.EntryBatch,
                GoodsMovementType: "411",
                QuantityInEntryUnit: String(iMenge),
              }),
          ) // From E
        : await API_WHRES.run(
            SELECT(
              "SpecialStockIdfgSalesOrder",
              "SpecialStockIdfgSalesOrderItem",
            )
              .one.from(WarehouseAvailableStock)
              .where({
                Product: oHead.EntryMaterial,
                Batch: oHead.EntryBatch,
                SpecialStockIdfgSalesOrder: { "!=": "" },
                EWMStorageBin: oHead.EWMStorageBinIN,
                EWMWarehouse: oHead.EWMWarehouse,
              }),
          );

      if (
        oSalesOrderData &&
        Array.isArray(oSalesOrderData) &&
        oSalesOrderData.length
      ) {
        break;
      }

      await sleep(delayMs);
      tries++;
    }

    const timestampNow = `/Date(${Date.now()})/`;

    const matDocData = {
      PostingDate: timestampNow,
      GoodsMovementCode: "04",
      CtrlPostgForExtWhseMgmtSyst: "3",
      to_MaterialDocumentItem: {
        results: [
          {
            Material: oHead.EntryMaterial,
            Batch: oHead.EntryBatch,
            Plant: aItems[0].Plant || "1000",
            QuantityInEntryUnit: String(iMenge),
            EntryUnit: "KG",
            StorageLocation: "2001", //sStorageLoc,
            GoodsMovementType: toSpecialStock ? "412" : "411",
            InventorySpecialStockType: "E",
            IssgOrRcvgMaterial: oHead.EntryMaterial,
            IssgOrRcvgBatch: oHead.EntryBatch,
            IssuingOrReceivingPlant: aItems[0].Plant || "1000",
            IssuingOrReceivingStorageLoc: "2001", //sStorageLoc,
            SpecialStockIdfgSalesOrder: Array.isArray(oSalesOrderData)
              ? oSalesOrderData[0].SpecialStockIdfgSalesOrder
              : oSalesOrderData.SpecialStockIdfgSalesOrder,

            SpecialStockIdfgSalesOrderItem: Array.isArray(oSalesOrderData)
              ? oSalesOrderData[0].SpecialStockIdfgSalesOrderItem
              : oSalesOrderData.SpecialStockIdfgSalesOrderItem,
            EWMStorageBin: oHead.EWMStorageBinIN,
            EWMWarehouse: oHead.EWMWarehouse,
          },
        ],
      },
    };

    return await mainLogic.createMaterialDocument(matDocData);
  },

  createOutboundDelivery: async function (oData) {
    return await callOData({
      serviceName: "API_OUTBOUND_DELIVERY_SRV",
      entityName: "A_OutbDeliveryHeader",
      data: oData,
      method: "POST",
    });
  },
  stornoProductionOrderConfirmation: async function (
    sConfirmationGroup,
    sConfirmationCount,
  ) {
    return (result = await callOData({
      serviceName: "API_PROD_ORDER_CONFIRMATION_2_SRV",
      entityName: "ProdnOrdConf2",
      entityNameActFunc: `CancelProdnOrdConf`,
      method: "POST",
      query: `?ConfirmationGroup='${sConfirmationGroup}'&ConfirmationCount='${sConfirmationCount}'`,
    }));
  },

  updateProductionOrderTotalQuantity: async function (
    sManufacturingOrder,
    sumItemsQuantity,
  ) {
    const API_MAT = await getService("API_MATERIAL_DOCUMENT_SRV");
    const { A_MaterialDocumentItem } = API_MAT.entities;

    const serviceName = "API_PRODUCTION_ORDER_2_SRV";
    const entityName = "A_ProductionOrder_2";

    const destination = cds.requires[serviceName].credentials.destination;
    const basePath = cds.requires[serviceName].credentials.path;

    let headers = {};
    const queryGet = `('${sManufacturingOrder}')`;

    const fetchHeader = { "x-csrf-token": "fetch" };
    const urlGet = `${cds.requires[serviceName].credentials.path}/${entityName}${queryGet}`;

    const response = await executeHttpRequest(
      {
        destinationName: cds.requires[serviceName].credentials.destination,
      },
      {
        method: "GET",
        url: urlGet,
        headers: fetchHeader,
      },
    );
    headers = {
      Cookie: response.headers["set-cookie"],
      "x-csrf-token": response.headers["x-csrf-token"],
      "If-Match":
        response?.data?.d?.__metadata?.etag || // z single entity
        response?.data?.value?.[0]?.["@odata.etag"] || // z kolekcie
        response?.data["@odata.etag"] ||
        "*",
    };

    const aMatDoc101 = await API_MAT.run(
      SELECT.from(A_MaterialDocumentItem).where({
        ManufacturingOrder: sManufacturingOrder,
        GoodsMovementType: "101",
        GoodsMovementIsCancelled: false,
      }),
    );

    const sumQuantity101 = !aMatDoc101.length
      ? 0
      : aMatDoc101.reduce(
          (acc, item) => acc + Number(item.QuantityInEntryUnit),
          0,
        );

    const sTotalQuantity = response?.data?.d?.TotalQuantity;

    if (!sTotalQuantity) {
      return;
    }

    const newQuantity = Number(sumQuantity101 + sumItemsQuantity + 1).toFixed(
      2,
    );

    //5000 ak newQuantity je vačšie tak nahradím ak je to naopak vrátim sa spať
    if (Number(sTotalQuantity) > Number(newQuantity)) {
      return { Error: false };
    }

    const data = { TotalQuantity: newQuantity };
    let url = `${basePath}/${entityName}${queryGet}`;

    let tries = 0;
    const maxRetries = 5;
    const delayMs = 3000;
    let lastErrorMsg = "";
    while (tries < maxRetries) {
      try {
        const result = await executeHttpRequest(
          { destinationName: destination },
          {
            method: "PATCH",
            url,
            headers,
            data,
          },
        );

        return {
          Error: false,
          Result: result.data?.d ?? result.data ?? "Success",
        };
      } catch (error) {
        //return handleODataError(error);
        const errorMsg = error.response?.data?.error?.message?.value;
        lastErrorMsg = errorMsg;

        if (
          typeof errorMsg === "string" &&
          errorMsg.toLowerCase().includes("already being processed by")
        ) {
          tries++;

          console.log(
            `ProdOrdConf retry ${tries}/${maxRetries} – lock detected, waiting ${delayMs} ms`,
          );
          await sleep(delayMs);
          continue;
        }

        return {
          Error: true,
          Result: errorMsg,
        };
      }
    }

    return {
      Error: true,
      Result: `${lastErrorMsg} (počet pokusov: ${tries})`,
    };
  },
};

module.exports = mainLogic;
