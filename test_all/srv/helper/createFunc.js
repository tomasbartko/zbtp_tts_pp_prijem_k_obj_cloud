const cds = require("@sap/cds");
const { executeHttpRequest } = require("@sap-cloud-sdk/http-client");
const { DOMParser } = require("xmldom");
const { parseStringPromise } = require("xml2js");
const { v4 } = require("uuid");

module.exports = {
  createBatch: async function (param) {
    let filledHeaders = await getCsrfTokenAndCookies("API_BATCH_SRV", "Batch");
    const materials = param.Materials;
    /*   const data = {
        Material: param[0].Material,
      };

      const resultBatch = await executeHttpRequest(
        {
          destinationName: cds.requires.API_BATCH_SRV.credentials.destination,
        },
        {
          method: "POST",
          url: cds.requires.API_BATCH_SRV.credentials.path + "/Batch",
          headers: filledHeaders,
          data: data,
        }
      );

      return resultBatch.data.d.Batch; */

    const boundaryBatch = "batch_boundary";
    const boundaryChangeset = "changeset_boundary_1";

    let req = "";
    materials.forEach((entry) => {
      req +=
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
      req +
      `--${boundaryChangeset}--\r\n` +
      `--${boundaryBatch}--`;
    try {
      const resultBatch = await executeHttpRequest(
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

      /* const resultBatch = `--E4205BE4C1862F8DCC7E64F524510AF50
Content-Type: multipart/mixed; boundary=E4205BE4C1862F8DCC7E64F524510AF51
Content-Length:         6585

--E4205BE4C1862F8DCC7E64F524510AF51
Content-Type: application/http
Content-Length: 3143
content-transfer-encoding: binary

HTTP/1.1 201 Created
Content-Type: application/atom+xml;type=entry
Content-Length: 2807
dataserviceversion: 2.0
location: https://my419531-api.s4hana.cloud.sap/sap/opu/odata/sap/API_BATCH_SRV/Batch(Material='A400027665',BatchIdentifyingPlant='',Batch='0000000112')
etag: W/"'SADL-202505200909075915270C~20250520090907.5915270'"

<?xml version="1.0" encoding="utf-8"?><entry m:etag="W/&quot;'SADL-202505200909075915270C~20250520090907.5915270'&quot;" xml:base="https://my419531-api.s4hana.cloud.sap/sap/opu/odata/sap/API_BATCH_SRV/" xmlns="http://www.w3.org/2005/Atom" xmlns:m="http://schemas.microsoft.com/ado/2007/08/dataservices/metadata" xmlns:d="http://schemas.microsoft.com/ado/2007/08/dataservices"><id>https://my419531-api.s4hana.cloud.sap/sap/opu/odata/sap/API_BATCH_SRV/Batch(Material='A400027665',BatchIdentifyingPlant='',Batch='0000000112')</id><title type="text">Batch(Material='A400027665',BatchIdentifyingPlant='',Batch='0000000112')</title><updated>2025-05-20T09:09:07Z</updated><category term="cds_api_batch_srv.BatchType" scheme="http://schemas.microsoft.com/ado/2007/08/dataservices/scheme"/><link href="Batch(Material='A400027665',BatchIdentifyingPlant='',Batch='0000000112')" rel="edit" title="BatchType"/><link href="Batch(Material='A400027665',BatchIdentifyingPlant='',Batch='0000000112')/to_BatchCharc" rel="http://schemas.microsoft.com/ado/2007/08/dataservices/related/to_BatchCharc" type="application/atom+xml;type=feed" title="to_BatchCharc"/><link href="Batch(Material='A400027665',BatchIdentifyingPlant='',Batch='0000000112')/to_BatchClass" rel="http://schemas.microsoft.com/ado/2007/08/dataservices/related/to_BatchClass" type="application/atom+xml;type=entry" title="to_BatchClass"/><link href="Batch(Material='A400027665',BatchIdentifyingPlant='',Batch='0000000112')/to_BatchPlant" rel="http://schemas.microsoft.com/ado/2007/08/dataservices/related/to_BatchPlant" type="application/atom+xml;type=feed" title="to_BatchPlant"/><link href="Batch(Material='A400027665',BatchIdentifyingPlant='',Batch='0000000112')/to_BatchText" rel="http://schemas.microsoft.com/ado/2007/08/dataservices/related/to_BatchText" type="application/atom+xml;type=feed" title="to_BatchText"/><content type="application/xml"><m:properties><d:Material>A400027665</d:Material><d:BatchIdentifyingPlant/><d:Batch>0000000112</d:Batch><d:BatchIsMarkedForDeletion>false</d:BatchIsMarkedForDeletion><d:MatlBatchIsInRstrcdUseStock>false</d:MatlBatchIsInRstrcdUseStock><d:Supplier/><d:BatchBySupplier/><d:CountryOfOrigin/><d:RegionOfOrigin/><d:MatlBatchAvailabilityDate m:null="true"/><d:ShelfLifeExpirationDate m:null="true"/><d:ManufactureDate m:null="true"/><d:FreeDefinedDate1 m:null="true"/><d:FreeDefinedDate2 m:null="true"/><d:FreeDefinedDate3 m:null="true"/><d:FreeDefinedDate4 m:null="true"/><d:FreeDefinedDate5 m:null="true"/><d:FreeDefinedDate6 m:null="true"/><d:CreationDateTime>2025-05-20T09:09:07.5915270Z</d:CreationDateTime><d:LastChangeDateTime>2025-05-20T09:09:07.5915270Z</d:LastChangeDateTime><d:BatchExtWhseMgmtInternalId>fa163e17-540e-1fe0-8dab-42afae365c81</d:BatchExtWhseMgmtInternalId></m:properties></content></entry>
--E4205BE4C1862F8DCC7E64F524510AF51
Content-Type: application/http
Content-Length: 3143
content-transfer-encoding: binary

HTTP/1.1 201 Created
Content-Type: application/atom+xml;type=entry
Content-Length: 2807
dataserviceversion: 2.0
location: https://my419531-api.s4hana.cloud.sap/sap/opu/odata/sap/API_BATCH_SRV/Batch(Material='A400027665',BatchIdentifyingPlant='',Batch='0000000113')
etag: W/"'SADL-202505200909075915270C~20250520090907.5915270'"

<?xml version="1.0" encoding="utf-8"?><entry m:etag="W/&quot;'SADL-202505200909075915270C~20250520090907.5915270'&quot;" xml:base="https://my419531-api.s4hana.cloud.sap/sap/opu/odata/sap/API_BATCH_SRV/" xmlns="http://www.w3.org/2005/Atom" xmlns:m="http://schemas.microsoft.com/ado/2007/08/dataservices/metadata" xmlns:d="http://schemas.microsoft.com/ado/2007/08/dataservices"><id>https://my419531-api.s4hana.cloud.sap/sap/opu/odata/sap/API_BATCH_SRV/Batch(Material='A400027665',BatchIdentifyingPlant='',Batch='0000000113')</id><title type="text">Batch(Material='A400027665',BatchIdentifyingPlant='',Batch='0000000113')</title><updated>2025-05-20T09:09:07Z</updated><category term="cds_api_batch_srv.BatchType" scheme="http://schemas.microsoft.com/ado/2007/08/dataservices/scheme"/><link href="Batch(Material='A400027665',BatchIdentifyingPlant='',Batch='0000000113')" rel="edit" title="BatchType"/><link href="Batch(Material='A400027665',BatchIdentifyingPlant='',Batch='0000000113')/to_BatchCharc" rel="http://schemas.microsoft.com/ado/2007/08/dataservices/related/to_BatchCharc" type="application/atom+xml;type=feed" title="to_BatchCharc"/><link href="Batch(Material='A400027665',BatchIdentifyingPlant='',Batch='0000000113')/to_BatchClass" rel="http://schemas.microsoft.com/ado/2007/08/dataservices/related/to_BatchClass" type="application/atom+xml;type=entry" title="to_BatchClass"/><link href="Batch(Material='A400027665',BatchIdentifyingPlant='',Batch='0000000113')/to_BatchPlant" rel="http://schemas.microsoft.com/ado/2007/08/dataservices/related/to_BatchPlant" type="application/atom+xml;type=feed" title="to_BatchPlant"/><link href="Batch(Material='A400027665',BatchIdentifyingPlant='',Batch='0000000113')/to_BatchText" rel="http://schemas.microsoft.com/ado/2007/08/dataservices/related/to_BatchText" type="application/atom+xml;type=feed" title="to_BatchText"/><content type="application/xml"><m:properties><d:Material>A400027665</d:Material><d:BatchIdentifyingPlant/><d:Batch>0000000113</d:Batch><d:BatchIsMarkedForDeletion>false</d:BatchIsMarkedForDeletion><d:MatlBatchIsInRstrcdUseStock>false</d:MatlBatchIsInRstrcdUseStock><d:Supplier/><d:BatchBySupplier/><d:CountryOfOrigin/><d:RegionOfOrigin/><d:MatlBatchAvailabilityDate m:null="true"/><d:ShelfLifeExpirationDate m:null="true"/><d:ManufactureDate m:null="true"/><d:FreeDefinedDate1 m:null="true"/><d:FreeDefinedDate2 m:null="true"/><d:FreeDefinedDate3 m:null="true"/><d:FreeDefinedDate4 m:null="true"/><d:FreeDefinedDate5 m:null="true"/><d:FreeDefinedDate6 m:null="true"/><d:CreationDateTime>2025-05-20T09:09:07.5915270Z</d:CreationDateTime><d:LastChangeDateTime>2025-05-20T09:09:07.5915270Z</d:LastChangeDateTime><d:BatchExtWhseMgmtInternalId>fa163e17-540e-1fe0-8dab-42afae367c81</d:BatchExtWhseMgmtInternalId></m:properties></content></entry>
--E4205BE4C1862F8DCC7E64F524510AF51--
--E4205BE4C1862F8DCC7E64F524510AF50--
`; */

      const messages = await extractMessages(resultBatch.data);
      //const messages = await extractMessages(resultBatch);
      if (messages.error === true) {
        throw new Error(` ${messages.data}`);
      }

      return messages.data;
    } catch (error) {
      const errorMsg =
        error.response.data.error?.message?.value ||
        "Neznáma chyba pri volaní API";
      throw new Error(`API call failed: ${errorMsg}`);
    }
  },

  createDocumentConfirm: async function (param) {
    let filledHeaders = {};
    const fetchHeader = { "x-csrf-token": "fetch" };

    try {
      const result = await executeHttpRequest(
        {
          destinationName:
            cds.requires.API_PROD_ORDER_CONFIRMATION_2_SRV.credentials
              .destination,
        },
        {
          method: "GET",
          url:
            cds.requires.API_PROD_ORDER_CONFIRMATION_2_SRV.credentials.path +
            "/ProdnOrdConf2?$top=1",
          headers: fetchHeader,
        }
      );
      filledHeaders["Cookie"] = result.headers["set-cookie"];
      filledHeaders["x-csrf-token"] = result.headers["x-csrf-token"];

      console.log(filledHeaders);

      const orderID = param.ManufacturingOrder; // 100024
      const orderOperation = param.ManufacturingOrderOperation;
      const yieldQuantity = param.Quantity;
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
            `/GetConfProposal?OrderID='${orderID}'&OrderOperation='0010'&Sequence='0'&ActivityIsToBeProposed=true&DateAndTimeIsToBeProposed=true&ConfirmationYieldQuantity=3`,
          headers: filledHeaders,
          //data: data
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
            `/GetGdsMvtProposal?OrderID='${orderID}'&OrderOperation='0010'&Sequence='0'&ActivityIsToBeProposed=true&DateAndTimeIsToBeProposed=true&ConfirmationYieldQuantity=3`,
          headers: filledHeaders,
          //data: data
        }
      );

      /* 
      const boundaryBatch = "batch_boundary";
      const boundaryChangeset = "changeset_boundary_1";

      const batchBody =
        `--${boundaryBatch}\r\n` +
        `Content-Type: multipart/mixed; boundary=${boundaryChangeset}\r\n\r\n` +
        `--${boundaryChangeset}\r\n` +
        `Content-Type: application/http\r\n` +
        `Content-Transfer-Encoding: binary\r\n\r\n` +
        `POST GetConfProposal?OrderID='${orderID}'&OrderOperation='${orderOperation}'&Sequence='0'&ActivityIsToBeProposed=true&DateAndTimeIsToBeProposed=true&ConfirmationYieldQuantity=${yieldQuantity} HTTP/1.1\r\n` +
        `Content-Type: application/json\r\n\r\n\r\n` +
        `--${boundaryChangeset}\r\n` +
        `Content-Type: application/http\r\n` +
        `Content-Transfer-Encoding: binary\r\n\r\n` +
        `POST GetGdsMvtProposal?OrderID='${orderID}'&OrderOperation='${orderOperation}'&Sequence='0'&ActivityIsToBeProposed=true&DateAndTimeIsToBeProposed=true&ConfirmationYieldQuantity=${yieldQuantity} HTTP/1.1\r\n` +
        `Content-Type: application/json\r\n\r\n\r\n` +
        `--${boundaryChangeset}--\r\n` +
        `--${boundaryBatch}--`;

      const resultBatch = await executeHttpRequest(
        {
          destinationName:
            cds.requires.API_PROD_ORDER_CONFIRMATION_2_SRV.credentials
              .destination,
        },
        {
          method: "POST",
          url:
            cds.requires.API_PROD_ORDER_CONFIRMATION_2_SRV.credentials.path +
            "/$batch",
          headers: {
            ...filledHeaders,
            "Content-Type": `multipart/mixed; boundary=${boundaryBatch}`,
          },
          data: batchBody,
        }
      );
      const rawResponse = resultBatch.data;

      if (
        rawResponse.includes("error") ||
        rawResponse.includes("errordetail")
      ) {
        console.log("Chyba");
        return;
      }

      const jsonResultGdsMtvProp = await xmlToJson(
        rawResponse,
        "<d:GetConfProposal",
        "</d:GetConfProposal>"
      );

      const jsonResultConfProp = await xmlToJson(
        rawResponse,
        "<d:GetGdsMvtProposal", //
        "</d:GetGdsMvtProposal>"
      );
      */

      const GetConfProposal = resultConfProposal.data.d.GetConfProposal;

      const GdsMvtProposal = resultGdsMvt.data.d.results;

      const now = new Date();
      const futureDate = new Date(now);
      futureDate.setFullYear(now.getFullYear() + 1);

      const executionDate =
        futureDate.toISOString().split("T")[0] + "T00:00:00";
      const executionTime = `PT${futureDate.getHours()}H${futureDate.getMinutes()}M${futureDate.getSeconds()}S`;

      //console.log(GetConfProposal);
      //console.log(GdsMvtProposal);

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
            : param.StorageLocation,
        ProductionSupplyArea: item?.ProductionSupplyArea ?? "",
        Batch:
          item?.GoodsMovementType === "101" ? param.OutBatch : param.EntryBatch,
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
          item?.GoodsMovementType === "101" ? executionDate : null, //null, //item?.ShelfLifeExpirationDate ?? "",
        ManufactureDate: null, //item?.ManufactureDate ?? "",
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
        OrderConfirmationRecordType:
          GetConfProposal.OrderConfirmationRecordType,
        ConfirmationEntryDate: null, //GetConfProposal.ConfirmationEntryDate,
        ConfirmationEntryTime: GetConfProposal.ConfirmationEntryTime,
        EnteredByUser: GetConfProposal.EnteredByUser,
        LastChangeDate: null, //GetConfProposal.LastChangeDate,
        LastChangedByUser: GetConfProposal.LastChangedByUser,
        ConfirmationExternalEntryDate: null,
        // GetConfProposal.ConfirmationExternalEntryDate,
        ConfirmationExternalEntryTime:
          GetConfProposal.ConfirmationExternalEntryTime,
        ExternalSystemConfirmation:
          GetConfProposal.ExternalSystemConfirmation ||
          "00000000-0000-0000-0000-000000000000",
        EnteredByExternalUser: GetConfProposal.EnteredByExternalUser,
        Plant: GetConfProposal.Plant, // napr. "0001"
        WorkCenterTypeCode: GetConfProposal.WorkCenterTypeCode, // napr. "A"
        WorkCenter: GetConfProposal.WorkCenter, // napr. "JMW-ARB1"
        CapacityCategoryCode: GetConfProposal.CapacityCategoryCode || "",
        CapacityRequirementSplit: parseInt(
          GetConfProposal.CapacityRequirementSplit
        ),
        Personnel: GetConfProposal.Personnel || 0,
        TimeRecording: GetConfProposal.TimeRecording,
        EmployeeWageType: GetConfProposal.EmployeeWageType || "",
        EmployeeWageGroup: GetConfProposal.EmployeeWageGroup || "",
        BreakDurationUnit: GetConfProposal.BreakDurationUnit || "",
        BreakDurationUnitISOCode:
          GetConfProposal.BreakDurationUnitISOCode || "",
        BreakDurationUnitSAPCode:
          GetConfProposal.BreakDurationUnitSAPCode || "",
        ConfirmedBreakDuration: GetConfProposal.ConfirmedBreakDuration || 0.0,
        EmployeeSuitability: GetConfProposal.EmployeeSuitability || "",
        NumberOfEmployees: GetConfProposal.NumberOfEmployees || 0.0,
        PostingDate: GetConfProposal.PostingDate || "",

        ConfirmedExecutionStartDate:
          GetConfProposal.ConfirmedExecutionStartDate || "",
        ConfirmedExecutionStartTime:
          GetConfProposal.ConfirmedExecutionStartTime || "PT00H00M00S", //executionTime,
        ConfirmedSetupEndDate: null, //GetConfProposal.ConfirmedSetupEndDate || "",
        ConfirmedSetupEndTime: "PT00H00M00S", //GetConfProposal.ConfirmedSetupEndTime,
        ConfirmedProcessingStartDate: null,
        //GetConfProposal.ConfirmedProcessingStartDate || null,
        ConfirmedProcessingStartTime: "PT00H00M00S",
        //GetConfProposal.ConfirmedProcessingStartTime,
        ConfirmedProcessingEndDate: null,
        //GetConfProposal.ConfirmedProcessingEndDate || "",
        ConfirmedProcessingEndTime: "PT00H00M00S",
        //GetConfProposal.ConfirmedProcessingEndTime || "",
        ConfirmedTeardownStartDate: null,
        //GetConfProposal.ConfirmedTeardownStartDate || "",
        ConfirmedTeardownStartTime: "PT00H00M00S", //GetConfProposal.ConfirmedTeardownStartTime,

        ConfirmedExecutionEndDate:
          GetConfProposal.ConfirmedExecutionEndDate || null, //executionDate,
        ConfirmedExecutionEndTime:
          GetConfProposal.ConfirmedExecutionEndTime || "PT00H00M00S",
        //executionTime,

        ConfirmationUnit: GetConfProposal.ConfirmationUnit,
        ConfirmationUnitISOCode: GetConfProposal.ConfirmationUnitISOCode,
        ConfirmationUnitSAPCode: GetConfProposal.ConfirmationUnitSAPCode,
        ConfirmationYieldQuantity: GetConfProposal.ConfirmationYieldQuantity,
        ConfirmationScrapQuantity: GetConfProposal.ConfirmationScrapQuantity,
        ConfirmationReworkQuantity: GetConfProposal.ConfirmationReworkQuantity,
        VarianceReasonCode: GetConfProposal.VarianceReasonCode || "",

        OpWorkQuantityUnit1: GetConfProposal.OpWorkQuantityUnit1 || "",
        WorkQuantityUnit1ISOCode:
          GetConfProposal.WorkQuantityUnit1ISOCode || "",
        WorkQuantityUnit1SAPCode:
          GetConfProposal.WorkQuantityUnit1SAPCode || "",
        OpConfirmedWorkQuantity1:
          GetConfProposal.OpConfirmedWorkQuantity1 || 0.0,
        NoFurtherOpWorkQuantity1IsExpd:
          GetConfProposal.NoFurtherOpWorkQuantity1IsExpd || false,

        OpWorkQuantityUnit2: GetConfProposal.OpWorkQuantityUnit2 || "",
        WorkQuantityUnit2ISOCode:
          GetConfProposal.WorkQuantityUnit2ISOCode || "",
        WorkQuantityUnit2SAPCode:
          GetConfProposal.WorkQuantityUnit2SAPCode || "",
        OpConfirmedWorkQuantity2:
          GetConfProposal.OpConfirmedWorkQuantity2 || 0.0,
        NoFurtherOpWorkQuantity2IsExpd:
          GetConfProposal.NoFurtherOpWorkQuantity2IsExpd || null,

        OpWorkQuantityUnit3: GetConfProposal.OpWorkQuantityUnit3 || "",
        WorkQuantityUnit3ISOCode:
          GetConfProposal.WorkQuantityUnit3ISOCode || "",
        WorkQuantityUnit3SAPCode:
          GetConfProposal.WorkQuantityUnit3SAPCode || "",
        OpConfirmedWorkQuantity3:
          GetConfProposal.OpConfirmedWorkQuantity3 || 0.0,
        NoFurtherOpWorkQuantity3IsExpd:
          GetConfProposal.NoFurtherOpWorkQuantity3IsExpd || false,

        OpWorkQuantityUnit4: GetConfProposal.OpWorkQuantityUnit4 || "",
        WorkQuantityUnit4ISOCode:
          GetConfProposal.WorkQuantityUnit4ISOCode || "",
        WorkQuantityUnit4SAPCode:
          GetConfProposal.WorkQuantityUnit4SAPCode || "",
        OpConfirmedWorkQuantity4:
          GetConfProposal.OpConfirmedWorkQuantity4 || 0.0,
        NoFurtherOpWorkQuantity4IsExpd:
          GetConfProposal.NoFurtherOpWorkQuantity4IsExpd || false,

        OpWorkQuantityUnit5: GetConfProposal.OpWorkQuantityUnit5 || "",
        WorkQuantityUnit5ISOCode:
          GetConfProposal.WorkQuantityUnit5ISOCode || "",
        WorkQuantityUnit5SAPCode:
          GetConfProposal.WorkQuantityUnit5SAPCode || "",
        OpConfirmedWorkQuantity5:
          GetConfProposal.OpConfirmedWorkQuantity5 || 0.0,
        NoFurtherOpWorkQuantity5IsExpd:
          GetConfProposal.NoFurtherOpWorkQuantity5IsExpd || false,

        OpWorkQuantityUnit6: GetConfProposal.OpWorkQuantityUnit6 || "",
        WorkQuantityUnit6ISOCode:
          GetConfProposal.WorkQuantityUnit6ISOCode || "",
        WorkQuantityUnit6SAPCode:
          GetConfProposal.WorkQuantityUnit6SAPCode || "",
        OpConfirmedWorkQuantity6:
          GetConfProposal.OpConfirmedWorkQuantity6 || 0.0,
        NoFurtherOpWorkQuantity6IsExpd:
          GetConfProposal.NoFurtherOpWorkQuantity6IsExpd || false,

        BusinessProcessEntryUnit:
          GetConfProposal.BusinessProcessEntryUnit || "",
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
      console.log(resultCreate.data.d);
      return resultCreate.data.d;
    } catch (error) {
      const errorMsg =
        error.response.data.error?.message?.value ||
        "Neznáma chyba pri volaní API";
      return {
        Error: true,
        ErrorMessage: `API call failed: ${errorMsg}`,
      };
    }
  },
  extractFilterValue: async function (whereClause, fieldName) {
    const index = whereClause.findIndex((p) => p.ref?.[0] === fieldName);
    if (index > -1 && whereClause[index + 2]?.val !== undefined) {
      return whereClause[index + 2].val;
    }
    return null;
  },

  customCreate: async function (param) {
    let filledHeaders = await getCsrfTokenAndCookies(
      "YY1_REZ_003_CDS_0001",
      "YY1_REZ_003"
    );

    const myUUID = v4();
    const batchBody = {
      SAP_UUID: "c0d4e1d6-7a2b-4f6e-91de-123456789abc",
      REZID: "123",
      CISZAK: "321",
      MATFI: "MAT123456789",
    };

    try {
      const result = await executeHttpRequest(
        {
          destinationName:
            cds.requires.YY1_REZ_003_CDS_0001.credentials.destination,
        },
        {
          method: "POST",
          url:
            cds.requires.YY1_REZ_003_CDS_0001.credentials.path + `/YY1_REZ_003`,
          headers: {
            filledHeaders,
          },
          data: batchBody,
        }
      );
      console.log(result);
      return result;
    } catch (e) {
      console.log(e.response.data.error.message);
      return e.response.data.error.message;
    }
  },

  createDocumentConfirm2_0: async function (param) {
    const orderID = param.ManufacturingOrder; // 100024
    const orderOperation = param.ManufacturingOrderOperation;
    const yieldQuantity = param.Quantity;

    let filledHeaders = await getCsrfTokenAndCookies(
      "API_PROD_ORDER_CONFIRMATION_2_SRV",
      "ProdnOrdConf2"
    );

    const batchResult = await batchRequest(param);
  },

  cancelConf: async function (param) {
    let filledHeaders = await getCsrfTokenAndCookies(
      "API_PROD_ORDER_CONFIRMATION_2_SRV",
      "ProdnOrdConf2"
    );
    try {
      const result = await executeHttpRequest(
        {
          destinationName:
            cds.requires.API_PROD_ORDER_CONFIRMATION_2_SRV.credentials
              .destination,
        },
        {
          method: "POST",
          url:
            cds.requires.API_PROD_ORDER_CONFIRMATION_2_SRV.credentials.path +
            `/CancelProdnOrdConf?ConfirmationGroup='${param.ConfirmationGroup}'&ConfirmationCount='${param.ConfirmationCount}'`,
          headers: {
            filledHeaders,
          },
          //data: batchBody,
        }
      );
      console.log(result);
      return result;
    } catch (e) {
      console.log(e);
      return e;
    }
  },
};

async function batchReqPrepareData(param) {
  const boundaryBatch = "batch_boundary";
  const boundaryChangeset = "changeset_boundary_1";

  //api, entity, param a data

  param.data = param.data ? JSON.stringify(param.data) : "";
  let req = "";
  param.forEach((entry) => {
    req +=
      `--${boundaryChangeset}\r\n` +
      `Content-Type: application/http\r\n` +
      `Content-Transfer-Encoding: binary\r\n\r\n` +
      `POST ${entry.entityName} ${entry.param} HTTP/1.1\r\n` +
      `Content-Type: application/json\r\n\r\n` +
      `${entry.data}\r\n\r\n`;
  });

  const batchBody =
    `--${boundaryBatch}\r\n` +
    `Content-Type: multipart/mixed; boundary=${boundaryChangeset}\r\n\r\n` +
    req +
    `--${boundaryChangeset}--\r\n` +
    `--${boundaryBatch}--`;

  const response = await executeHttpRequest(
    {
      destinationName: cds.requires[api].credentials.destination,
    },
    {
      method: "POST",
      url: `${cds.requires[api].credentials.path}/${entityName}${param}`,
      headers: fetchHeader,
    }
  );
}

async function extractMessages(xmlString) {
  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(xmlString, "application/xml");
  let errors = [];
  const errorDetails = xmlDoc.getElementsByTagName("errordetail");
  if (errorDetails.length > 0) {
    const message = xmlDoc.getElementsByTagName("<message>");
    for (let i = 1; i < message.length; i++) {
      if (message[i].textContent) {
        errors.push(message[i].textContent.trim());
      }
    }

    return { error: true, data: errors };
  }

  const materialElements = xmlDoc.getElementsByTagName("d:Material") || [];
  const batchElements = xmlDoc.getElementsByTagName("d:Batch") || [];

  const materials = [];
  for (let i = 0; i < materialElements.length; i++) {
    if (materialElements[i].textContent) {
      materials.push(materialElements[i].textContent.trim());
    }
  }

  const batches = [];
  for (let i = 0; i < batchElements.length; i++) {
    if (batchElements[i].textContent) {
      batches.push(batchElements[i].textContent.trim());
    }
  }

  const results = [];
  for (let i = 0; i < Math.min(materials.length, batches.length); i++) {
    results.push({ OutMat: materials[i], OutBatch: batches[i] });
  }

  return { error: false, data: results };
}

async function getCsrfTokenAndCookies(api, entita) {
  const fetchHeader = { "x-csrf-token": "fetch" };

  const response = await executeHttpRequest(
    {
      destinationName: cds.requires[api].credentials.destination,
    },
    {
      method: "GET",
      url: `${cds.requires[api].credentials.path}/${entita}?$top=1`,
      headers: fetchHeader,
    }
  );

  return {
    Cookie: response.headers["set-cookie"],
    "x-csrf-token": response.headers["x-csrf-token"],
  };
}

async function xmlToJson(rawResponse, start, end) {
  const startTag = start; // "<d:GetGdsMvtProposal"; //<d:GetConfProposal
  const endTag = end; //"</d:GetGdsMvtProposal>"; //</d:GetConfProposal

  const xmlStart = rawResponse.indexOf(startTag);
  if (xmlStart === "-1") return;
  const xmlEnd = rawResponse.indexOf(endTag) + endTag.length;
  const xmlContent = rawResponse.substring(xmlStart, xmlEnd).trim();
  const cleanedResponse = xmlContent.replace(/<(\/?)d:/g, "<$1");
  console.log(cleanedResponse);

  async function parseXmlToJson(xml) {
    try {
      const result = await parseStringPromise(xml, {
        explicitArray: false,
        trim: true,
      });
      return result;
    } catch (err) {
      console.error("Chyba pri parsovaní XML:", err);
      throw err;
    }
  }

  const parsed = await parseXmlToJson(cleanedResponse);
  const jsonString = JSON.stringify(parsed)
    .replace(/"true"/g, "true")
    .replace(/"false"/g, "false");
  const jsonResult = JSON.parse(jsonString);
  console.log("Výsledok v JSON:", jsonResult);

  return jsonResult;
}
