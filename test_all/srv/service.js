const {
  createBatch,
  createDocumentConfirm,
  extractFilterValue,
  cancelConf,
  customCreate,
} = require("./helper/createFunc");
const cds = require("@sap/cds");

module.exports = async function () {
  const cupa = await cds.connect.to("CE_PURCHASEORDER_0001");
  const pror = await cds.connect.to("API_PRODUCTION_ORDER_2_SRV");
  const prorco = await cds.connect.to("API_PROD_ORDER_CONFIRMATION_2_SRV");
  const mast = await cds.connect.to("API_MATERIAL_STOCK_SRV");

  this.on("READ", "PurchaseOrderItem", async (req) => {
    console.log("passing request to remote system ...");

    const result = await customCreate();
    /*  const param = {
      ConfirmationGroup: "725",
      ConfirmationCount: "10",
    };

    const result = await cancelConf(param);
 */
    return result;
  });

  this.on("READ", "ProductionOrder", async (req) => {
    console.log("passing request to remote system ...");
    const { A_ProductionOrder_2 } = pror.entities;

    const parameters = req.query.SELECT.where;
    if (!parameters) return req.reject(500, "Fillter missing");

    const manufacturingOrder = await extractFilterValue(
      parameters,
      "ManufacturingOrder"
    );
    if (!manufacturingOrder)
      return req.reject(400, "ManufacturingOrder not provided");

    const resultProd = await pror.run(
      SELECT.from(A_ProductionOrder_2, (po) => {
        po("*") /* , po("Material") */;
        po.to_ProductionOrderComponent((component) => {
          component("*");
        });
        po.to_ProductionOrderItem((item) => {
          item("*");
        });
        po.to_ProductionOrderOperation((operation) => {
          operation("*");
        });
        po.to_ProductionOrderStatus((status) => {
          status("*");
        });
      }).where({ ManufacturingOrder: manufacturingOrder })
    );

    //console.log(resultProd);
    if (!resultProd) {
      return req.reject(400, "Zakazka neexistuje");
    }
    return resultProd;
  });

  this.on("READ", "ProdOrderConfirm", async (req) => {
    console.log("read");
    const { ProdnOrdConf2, ProdnOrdConfMatlDocItm } = prorco.entities;

    const resultProd = await prorco.run(
      SELECT.from(ProdnOrdConf2, (po) => {
        po("*");
        po.to_ProdnOrdConfMatlDocItm((docItem) => {
          docItem("*");
        });
      }).where({
        ConfirmationGroup: "725",
        ConfirmationCount: "10",
      })
    );

    const resultItem = await prorco.run(
      SELECT.from(ProdnOrdConfMatlDocItm).where({
        OrderID: "100041",
      })
    );

    return resultProd;
  });
  this.on("READ", "Batch", async (req) => {
    let data = req.data;

    const resultBatch = await createBatch(data.Items);
    return resultBatch;
  });

  this.on("CREATE", "ProdOrderConfirm", async (req) => {
    let data = req.data;

    /*  const resultBatch = await createBatch(data.Items);

    if (resultBatch) {
      for (let i = 0; i < resultBatch.length; i++) {
        data.Items[i].OutBatch = resultBatch[i].OutBatch;
      }
    } */

    for (const item of data.Items) {
      const resultCreateOrderConf = await createDocumentConfirm(item);
      item.Error = resultCreateOrderConf?.Error
        ? resultCreateOrderConf.ErrorMessage
        : "";
    }

    return data;
  });

  /*       //const resultBatch = await createBatch(resultProd);
      const input = {
        OrderID : '100040',//resultProd[0].ManufacturingOrder ? resultProd[0].ManufacturingOrder : resultProd.ManufacturingOrder,
        Batch : '0000000111',//resultBatch.d.Batch,
        ConfirmationYieldQuantity : '20.000'
      }

      const resultCreateOrderConf = await createDocumentConfirm(input);

      return resultCreateOrderConf;
}); */

  this.on("READ", "MaterialStock", async (req) => {
    const { A_MaterialStock } = mast.entities;
    const parameters = req.query.SELECT.where;

    const material = await extractFilterValue(parameters, "Material");

    const resultMaterialStock = await mast.run(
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

    return resultMaterialStock;
  });

  this.before("getBatchesForMaterials", async (req) => {
    const materials = req.data?.Materials;
    if (!Array.isArray(materials) || materials.length === 0) {
      req.reject(400, "Materials must be a non-empty array");
    }

    const allStrings = materials.every((mat) => typeof mat === "string");
    if (!allStrings) {
      req.reject(400, "All Materials must be strings");
    }
  });

  this.on("getBatchesForMaterials", async (req) => {
    const materials = req.data;

    const results = await createBatch(materials);

    return results;
  });
};
