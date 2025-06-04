const cds = require('@sap/cds');
const { executeHttpRequest } = require('@sap-cloud-sdk/http-client');

module.exports = {
  createMaterialDocument: async function (data) {
    const mado = await cds.connect.to('API_MATERIAL_DOCUMENT_SRV');
    
    let filledHeaders = {};
    const fetchHeader = { "x-csrf-token": "fetch" };
    
    try {
    const result = await executeHttpRequest({
    destinationName: cds.requires.API_MATERIAL_DOCUMENT_SRV.credentials.destination
    },{
    method: 'GET',
    url: cds.requires.API_MATERIAL_DOCUMENT_SRV.credentials.path + '/A_MaterialDocumentHeader?$top=1',
    headers: fetchHeader
    });
    filledHeaders['Cookie'] = result.headers["set-cookie"];
    filledHeaders['x-csrf-token'] = result.headers['x-csrf-token'];
    console.log(filledHeaders); // in case you want to inspect
    
    const today = new Date();
    const isoDate = today.toISOString().split('T')[0] + 'T00:00:00';
  
    const materialDoc = {
      "GoodsMovementCode": "01",  
      "PostingDate": isoDate,
      "DocumentDate": isoDate,
      "MaterialDocumentHeaderText": "Prijem k OBJ", //
      "ReferenceDocument": data.Preskl_05Set[0].Vbeln, //
      "CtrlPostgForExtWhseMgmtSyst": "3",
      "to_MaterialDocumentItem": [
        {
          "Material": data.Preskl_05Set[0].Matnr, 
          "Plant": data.Preskl_05Set[0].Werks, 
          "StorageLocation": data.Preskl_05Set[0].Lgort, 
          "GoodsMovementType": "101", 
          "PurchaseOrder": data.Preskl_05Set[0].Ebeln, 
          "PurchaseOrderItem": data.Preskl_05Set[0].Ebelp, 
          "GoodsMovementRefDocType": "B" ,
          "EntryUnit": data.Preskl_05Set[0].Meins, 
          "QuantityInEntryUnit": data.Preskl_05Set[0].Menge, 
          "EWMWarehouse": data.Preskl_05Set[0].EWMWarehouse, 
          "EWMStorageBin": data.Preskl_05Set[0].EWMStorageBin 
        }
      ]
    }
    console.log(materialDoc);
    
   const resultMatdoc = await executeHttpRequest(
        {
          destinationName: cds.requires.API_MATERIAL_DOCUMENT_SRV.credentials.destination
        },
        {
          method: 'POST',
          url: cds.requires.API_MATERIAL_DOCUMENT_SRV.credentials.path + '/A_MaterialDocumentHeader',
          headers: filledHeaders,
          data: materialDoc
        }
      );

      return resultMatdoc.data;
    } catch (error) {
      //console.error('Chyba pri volaní API_MATERIAL_DOCUMENT_SRV');
      //console.error(JSON.stringify(error.response?.data, null, 2)); // vypíše aj innererror
      
      const errorMsg = error.response.data.error?.message?.value || 'Neznáma chyba pri volaní API';
      throw new Error(`API call failed: ${errorMsg}`); // ak chceš chybu ďalej propagovať
    }    
  }
};


