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
      EWMWarehouse: "100", //povinne -> lgnum
      WarehouseProcessType: "S999",  //povinne -> const
      Product: material,   //povinne -> matnr
      Batch: batch, //povinne -> neexist?(po mat doc exist?)
      AlternativeUnit: meins, //povinne 
      TargetQuantityInAltvUnit: parseFloat(menge), //povinne
      EWMStockType: "F1", //povinne -> ?? 
      EWMStockOwner: "1000000", //povinne -> const
      EntitledToDisposeParty: "1000000", //povinne -> const
      SourceStorageType: "S910", //povinne -> prazdne?
      SourceStorageBin: "GR-AREA",  //povinne -> prazdne?
      DestinationStorageType: destinationEwm.storageType, //povinne -> Lgtyp
      DestinationStorageBin: destinationEwm.storageBin //povinne -> Lgpla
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


