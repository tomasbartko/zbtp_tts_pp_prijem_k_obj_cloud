const {
  getManufacturingOrder,
  getMaterialStock,
  getMachines,
  getOperators,
} = require("../logic/logic");

const cds = require("@sap/cds");

module.exports = async function () {
  const API_PROR = await cds.connect.to("API_PRODUCTION_ORDER_2_SRV");
  const API_MAST = await cds.connect.to("API_MATERIAL_STOCK_SRV");
  const API_MACH = await cds.connect.to("YY1_REZ_STROJ_CDS_0001");
  const API_OPER = await cds.connect.to("YY1_REZ_OPERATOR_CDS_0001");

  /* výrobná zak.--------------------------------------------------*/
  this.on("getManufacturingOrder", async (req) => {
    const manufacturingOrder = req.data.ManufacturingOrder;
    if (!manufacturingOrder) return req.reject(400, "Chyba produkčná zákazka");

    const result = await getManufacturingOrder(API_PROR, manufacturingOrder);
    if (result.length === 0)
      return req.reject(400, `Zakázka ${manufacturingOrder} neexistuje`);

    return result;
  });

  /* zásoba, šarže--------------------------------------------------*/
  this.on("getMaterialStock", async (req) => {
    const material = req.data.Material;

    const results = await getMaterialStock(API_MAST, material);

    return results;
  });
  /* operator ID------------------------------------------------------*/
  this.on("getOperators", async (req) => {
    const results = await getOperators(API_OPER);

    return results;
  });

  /* vyrobne zar.---------------------------------------------------*/
  this.on("getMachines", async (req) => {
    const results = await getMachines(API_MACH);

    return results;
  });
};
