const cds = require("@sap/cds");
const { executeHttpRequest } = require("@sap-cloud-sdk/http-client");
const { getStorageLocation } = require("./getStorageLocation");

module.exports = {
  createMaterialDocument: async function (data) {
    const mado = await cds.connect.to("API_MATERIAL_DOCUMENT_SRV");

    let filledHeaders = {};
    const fetchHeader = { "x-csrf-token": "fetch" };

    try {
      const result = await executeHttpRequest(
        {
          destinationName:
            cds.requires.API_MATERIAL_DOCUMENT_SRV.credentials.destination,
        },
        {
          method: "GET",
          url:
            cds.requires.API_MATERIAL_DOCUMENT_SRV.credentials.path +
            "/A_MaterialDocumentHeader?$top=1",
          headers: fetchHeader,
        }
      );
      filledHeaders["Cookie"] = result.headers["set-cookie"];
      filledHeaders["x-csrf-token"] = result.headers["x-csrf-token"];
      console.log(filledHeaders); // in case you want to inspect

      const today = new Date();
      const isoDate = today.toISOString().split("T")[0] + "T00:00:00";
      let storLoc = await getStorageLocation(data.Lgtyp);

      const materialDoc = {
        GoodsMovementCode: "01",
        PostingDate: isoDate,
        DocumentDate: isoDate,
        MaterialDocumentHeaderText: "Prijem k OBJ",
        ReferenceDocument: data.Vbeln,
        CtrlPostgForExtWhseMgmtSyst: "3",
        to_MaterialDocumentItem: [
          {
            Material: data.Matnr,
            Plant: data.Werks,
            StorageLocation: storLoc.StorageLocation,
            GoodsMovementType: "101",
            PurchaseOrder: data.Ebeln,
            PurchaseOrderItem: data.Ebelp,
            GoodsMovementRefDocType: "B",
            EntryUnit: data.Meins,
            QuantityInEntryUnit: data.Menge,
            EWMWarehouse: data.Lgnum,
            EWMStorageBin: data.Lgpla,
          },
        ],
      };
      console.log(materialDoc);

      const resultMatdoc = await executeHttpRequest(
        {
          destinationName:
            cds.requires.API_MATERIAL_DOCUMENT_SRV.credentials.destination,
        },
        {
          method: "POST",
          url:
            cds.requires.API_MATERIAL_DOCUMENT_SRV.credentials.path +
            "/A_MaterialDocumentHeader",
          headers: filledHeaders,
          data: materialDoc,
        }
      );

      return resultMatdoc.data;
    } catch (error) {
      //console.error('Chyba pri volaní API_MATERIAL_DOCUMENT_SRV');
      //console.error(JSON.stringify(error.response?.data, null, 2)); // vypíše aj innererror

      const errorMsg =
        error.response.data.error?.message || "Neznáma chyba pri volaní API";
      throw new Error(`API call failed: ${errorMsg}`); // ak chceš chybu ďalej propagovať
    }
  },
};
