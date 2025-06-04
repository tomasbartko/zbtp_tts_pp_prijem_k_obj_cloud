const cds = require("@sap/cds");
const { createMaterialDocument } = require('./helper/matDocCreate');
const { createWarehouseTask } = require('./helper/warehouseTask');
const { registerDestinationCache } = require("@sap-cloud-sdk/connectivity/dist/scp-cf");


module.exports = async function () {
    const cupa = await cds.connect.to("CE_PURCHASEORDER_0001");
    const matd = await cds.connect.to("API_MATERIAL_DOCUMENT_SRV");
    const mata = await cds.connect.to("API_MRP_MATERIALS_SRV_01");
    const wseh = await cds.connect.to("WHSEPHYSICALINVENTORYDOC_0001");
    const whse = await cds.connect.to("CE_WHSEPHYSICALSTOCKPRODUCTS_0001");
    const whse_ord = await cds.connect.to("WAREHOUSEORDER_0001");
    const hus = await cds.connect.to("HANDLINGUNIT_0001");

this.on("READ", "PRESKL_05SET_GET_ENTITY", async (req) => {
    console.log("passing request to remote system ...");

    const { PurchaseOrderItem } = cupa.entities;
    const { A_MaterialDocumentItem } = matd.entities;
    const { A_MRPMaterial } = mata.entities;

    const where = req.query.SELECT.where;
    if (!where?.length) return req.reject(500, "Fillter missing");

    let PurchaseOrderParam, PurchaseOrderItemParam;

    for (let i = 0; i < where.length; i++) {
      if (where[i].ref && where[i].ref[0] === "ebeln")
        PurchaseOrderParam = where[i + 2]?.val;
      if (where[i].ref && where[i].ref[0] === "ebelp")
        PurchaseOrderItemParam = where[i + 2]?.val;
    }
    if (!PurchaseOrderParam) req.reject(500, "Ebeln missing");
    if (!PurchaseOrderItemParam) req.reject(500, "Ebelp missing");

/*       const resultPurchase = await cupa.run(SELECT("Material","Plant", "Unit").from(PurchaseOrder)
              .where({
                PurchaseOrder: PurchaseOrderParam,
                PurchaseOrderItem: PurchaseOrderItemParam,
              })
              .limit(1)
      ); */

      const resultPurchase = await cupa.run(SELECT( "*",  "PurchaseOrder","PurchaseOrderItem","Material","Plant", "OrderQuantity", "BaseUnit" ,"StorageLocation", "PurchaseOrderItemText" ).from(PurchaseOrderItem).where({
        PurchaseOrder: PurchaseOrderParam,
        PurchaseOrderItem: PurchaseOrderItemParam,
      })
      .limit(10)
);
console.log(resultPurchase);


      if (!resultPurchase?.length)
        req.reject(
          404,
          `No data found for PurchaseOrder: ${PurchaseOrderParam} and Item: ${PurchaseOrderItemParam}`
        );
      const { Material, Plant, BaseUnit, StorageLocation , PurchaseOrderItemText, OrderQuantity} = resultPurchase[0];

      const returnMatdoc = await matd.run(
        SELECT("*"/* ,"DebitCreditCode","QuantityInBaseUnit" */).from(A_MaterialDocumentItem).where({
          Material: Material,
          Plant: Plant,
          PurchaseOrder: PurchaseOrderParam,
          PurchaseOrderItem: PurchaseOrderItemParam,
          StorageLocation: StorageLocation
        })
      );
      console.log(returnMatdoc);
      if (!returnMatdoc?.length)
        req.reject(
          404,
          `No data found for Material: ${Material} and Plant: ${Plant}`
        );


    /*   const returnMatDesc = await mata.run(
        SELECT("MaterialName" ).from(A_MRPMaterial).where({ Material: Material })
      );
      if (!returnMatDesc?.length)
        req.reject(404, `No data found for Material: ${Material}`); */

      let menge = 0;
      for (let i = 0; i < returnMatdoc.length; i++) {
        if ( returnMatdoc[i].DebitCreditCode === "S"){
          menge += Number(returnMatdoc[i].QuantityInBaseUnit);
        } else {
          menge -= Number(returnMatdoc[i].QuantityInBaseUnit);
        }
      }

      
      return {
        matnr: Material,
        werks: Plant,
        meins: BaseUnit,
        mengeA: OrderQuantity,
        mengeC: menge,
        maktx: PurchaseOrderItemText,
      };
    
  });
  this.on("READ", "Preskl_05Warehouse", async (req) => {

    const {WarehouseTask , WarehouseOrder} = whse_ord.entities;

    //vzor preskladnenia 
    const resulTask =  await whse_ord.run(SELECT.from(WarehouseTask).where({
      WarehouseTask : '1000000300'
    }));

    //

    const restulOrder = await whse_ord.run(SELECT.from(WarehouseOrder).where({
      WarehouseOrder : '2000000300'
    }
    ));
    const result = { task: resulTask[0], order: restulOrder[0]};



    return resulTask;

  }); 

   this.on("READ", "Preskl_05HeaderSet", async (req) => {
    console.log("passing request to remote system ...");

    const { HandlingUnit, HandlingUnitItem } = hus.entities;

    const where = req.query.SELECT.where;
    if (!where?.length) return req.reject(500, "Fillter missing");

    let HandlingUnitParam, Material;
    let message = "";

    for (let i = 0; i < where.length; i++) {
      if (where[i].ref && where[i].ref[0] === "Venum")
        HandlingUnitParam = where[i + 2]?.val;
      if (where[i].ref && where[i].ref[0] === "Message")
        Material = where[i + 2]?.val;
    }

    if (!HandlingUnitParam) req.reject(500, "Ebeln missing");


    const resultHUWarehouse = await hus.run(
      SELECT.from(HandlingUnitItem, hui => {
        hui('Material', 'Warehouse'),
        hui._HandlingUnit(handlingUnit => {
          handlingUnit('*')
        })
      })
      .where({HandlingUnitExternalID: HandlingUnitParam }) 
    );


    if (resultHUWarehouse && resultHUWarehouse.length > 0) {

      if (Material && resultHUWarehouse[0].Material !== "") {
        let foundMaterial = resultHUWarehouse[0].Material.padStart(18, '0');
        let materialExternal = Material.padStart(18, '0');

        if (foundMaterial !== materialExternal) {
            message = "Skladová jednotka sa nezhoduje s materiálom";
        }
      }

      return {
        lgnum: resultHUWarehouse[0].Warehouse,
        lgtyp: resultHUWarehouse[0]._HandlingUnit.StorageType,
        lgpla: resultHUWarehouse[0]._HandlingUnit.StorageBin,
        werks: resultHUWarehouse[0]._HandlingUnit.StorageLocation,
        message: message
      }
    } else {
      return {
        lgnum: "",
        lgtyp: "",
        lgpla: "",
        werks: "",
        message: "No data found for Venum"
      }
    }

}); 

this.on("CREATE", "Preskl_05HeaderSet", async function (req, res) {
    req.data.Vbeln = `R01${req.data.Vbeln}`;

    console.log(req.data);


      //REQUEST to create matdoc
    const resultMatDocCreate = await createMaterialDocument(req.data);
      // save Matdoc and MatdocYear


  //transfer order 
    const resultWarehouseTask = await createWarehouseTask(req.data);
    
    const  result = {
        Preskl_05ID: req.data.Preskl_05Set[0].Ebeln,
        Ebeln: req.data.Preskl_05Set[0].Ebeln, 
        MaterialDocument: resultMatDocCreate.d.MaterialDocument,
        MaterialDocumentYear: resultMatDocCreate.d.MaterialDocumentYear,
      }

      req.reply(result); // toto nahrádza `return result;`
  });
}
