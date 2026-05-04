const cds = require("@sap/cds");
const { createMaterialDocument } = require("./helper/matDocCreate");
const { createWarehouseTask } = require("./helper/warehouseTask");

const {
  registerDestinationCache,
} = require("@sap-cloud-sdk/connectivity/dist/scp-cf");

module.exports = async function () {
  const cupa = await cds.connect.to("CE_PURCHASEORDER_0001");
  const matd = await cds.connect.to("API_MATERIAL_DOCUMENT_SRV");
  const mata = await cds.connect.to("API_MRP_MATERIALS_SRV_01");
  // const wseh = await cds.connect.to("WHSEPHYSICALINVENTORYDOC_0001");
  // const whse = await cds.connect.to("CE_WHSEPHYSICALSTOCKPRODUCTS_0001");
  // const whse_ord = await cds.connect.to("WAREHOUSEORDER_0001");
  // const hus = await cds.connect.to("HANDLINGUNIT_0001");

  this.on("getData", async (req) => {
    const { PurchaseOrderItem } = cupa.entities;
    const { A_MaterialDocumentItem } = matd.entities;

    const resultPurchase = await cupa.run(
      SELECT(
        "*",
        "PurchaseOrder",
        "PurchaseOrderItem",
        "Material",
        "Plant",
        "OrderQuantity",
        "BaseUnit",
        "StorageLocation",
        "PurchaseOrderItemText"
      )
        .from(PurchaseOrderItem)
        .where({
          PurchaseOrder: req.data.Ebeln,
          PurchaseOrderItem: req.data.Ebelp,
        })
        .limit(10)
    );

    if (!resultPurchase?.length) {
      req.reject(
        404,
        `No data found for PurchaseOrder: ${req.data.Ebeln} and Item: ${req.data.Ebelp}`
      );
    }

    const returnMatdoc = await matd.run(
      SELECT("*").from(A_MaterialDocumentItem).where({
        Material: resultPurchase[0].Material,
        Plant: resultPurchase[0].Plant,
        PurchaseOrder: req.data.Ebeln,
        PurchaseOrderItem: req.data.Ebelp,
        // StorageLocation: resultPurchase[0].StorageLocation,
      })
    );

    let menge = 0;
    if (!returnMatdoc?.length) {
    } else {
      for (let i = 0; i < returnMatdoc.length; i++) {
        if (returnMatdoc[i].DebitCreditCode === "S") {
          menge += Number(returnMatdoc[i].QuantityInBaseUnit);
        } else {
          menge -= Number(returnMatdoc[i].QuantityInBaseUnit);
        }
      }
    }

    return {
      matnr: resultPurchase[0].Material,
      werks: resultPurchase[0].Plant,
      meins: resultPurchase[0].BaseUnit,
      mengeA: menge,
      mengeC: resultPurchase[0].OrderQuantity,
      maktx: resultPurchase[0].PurchaseOrderItemText,
    };
  });

  this.on("createDoc", async (req) => {
    if (req.data.Menge > (req.data.Total_Menge - req.data.Actual_Menge)) {
      req.reject(
        400,`Nedostatočne množstvo`
      );
    }
    return resultMatDocCreate = await createMaterialDocument(req.data);
  });
};
