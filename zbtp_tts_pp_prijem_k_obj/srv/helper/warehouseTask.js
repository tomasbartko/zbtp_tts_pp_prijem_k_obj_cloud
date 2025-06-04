const cds = require('@sap/cds');
const { executeHttpRequest } = require('@sap-cloud-sdk/http-client');

module.exports = {
  createWarehouseTask: async function (data) {
    
    let filledHeaders = {};
    const fetchHeader = { "x-csrf-token": "fetch" };
    
    try {
    const result = await executeHttpRequest({
    destinationName: cds.requires.WAREHOUSEORDER_0001.credentials.destination
    },{
    method: 'GET',
    url: cds.requires.WAREHOUSEORDER_0001.credentials.path + '/WarehouseTask?$top=1',
    headers: fetchHeader
    });
    filledHeaders['Cookie'] = result.headers["set-cookie"];
    filledHeaders['x-csrf-token'] = result.headers['x-csrf-token'];
    console.log(filledHeaders);
    
    const today = new Date();
    const isoDate = today.toISOString().split('T')[0] + 'T00:00:00';
  
    //potrebné zistit, ktore hodnoty su konštanty a ktoré je potrebné ťahať zo systému 
    const data = {
        "EWMWarehouse": "2750", //povinne 
        "WarehouseProcessType": "S999",  //povinne 
        "Product": "46",   //povinne  // zadaval
        "Batch": "0000000083", //povinne 
        "EWMStockType": "F", //povinne 
        "EWMStockOwner": "0027412710", //povinne 
        "EntitledToDisposeParty": "27412710", //povinne 
        "AlternativeUnit": "KG", //povinne 
        "TargetQuantityInAltvUnit": 100, ////povinne  //zadaval
        "SourceStorageType": "S910", ////povinne  
        "SourceStorageBin": "GR-AREA",  // //povinne 
        "DestinationStorageType": "S001",  //povinnne // zadaval
        "DestinationStorageBin": "S001-02-04", //povinne //zadaval
        "SourceHandlingUnit": "", //?povinne v príklade od SAPu
        "DestinationHandlingUnit": "", //?povinne v príklade od SAPu
      }
    console.log(data);
    
   const resultTask = await executeHttpRequest(
        {
          destinationName: cds.requires.WAREHOUSEORDER_0001.credentials.destination
        },
        {
          method: 'POST',
          url: cds.requires.WAREHOUSEORDER_0001.credentials.path + '/WarehouseTask',
          headers: filledHeaders,
          data: data
        }
      );

      return resultTask.data;
    } catch (error) {
      //console.error('Chyba pri volaní API_MATERIAL_DOCUMENT_SRV');
      //console.error(JSON.stringify(error.response?.data, null, 2)); // vypíše aj innererror
      
      const errorMsg = error.response.data.error?.message?.value || 'Neznáma chyba pri volaní API';
      throw new Error(`API call failed: ${errorMsg}`); // ak chceš chybu ďalej propagovať
    }    
  }
};


