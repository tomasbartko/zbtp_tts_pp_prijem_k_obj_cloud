const cds = require("@sap/cds");

const {
  getCsrfTokenAndCookies,
  getKeyByValue,
  callOData,
  sleep,
} = require("../helper/commonFunction");
const { executeHttpRequest } = require("@sap-cloud-sdk/http-client");
const { getService } = require("../helper/serviceManager");

const mainLogic = {
  //=====================================================================================================
  // Výrobné zakázky
  //=====================================================================================================
  getProductionOrder: async function (manufacturingOrder) {
    const API_PROR = await getService("API_PRODUCTION_ORDER_2_SRV");
    const { A_ProductionOrder_2 } = API_PROR.entities;

    return await API_PROR.run(
      SELECT.one
        .from(A_ProductionOrder_2, (po) => {
          (po("ManufacturingOrder"),
            po("Material"),
            po("StorageLocation"),
            po("SalesOrder"),
            po("SalesOrderItem"),
            po("ProductionUnit"),
            po("TotalQuantity"),
            po("MfgOrderConfirmedYieldQty"),
            po("MRPController"),
            po("ManufacturingOrderType"),
            po("Plant"));
          po.to_ProductionOrderComponent((component) => {
            (component("*"),
              component("Material"),
              component("Plant"),
              component("RequiredQuantity"),
              component("WithdrawnQuantity"),
              component("BaseUnit"),
              component("SalesOrder"),
              component("SalesOrderItem"));
          });
          /*     po.to_ProductionOrderItem((item) => {
          item("ManufacturingOrderOperation");
        }); */
          po.to_ProductionOrderOperation((operation) => {
            operation("ManufacturingOrderOperation");
          });
          po.to_ProductionOrderStatus((status) => {
            (status("StatusCode"), status("StatusName"));
          });
        })
        .where({ ManufacturingOrder: manufacturingOrder }),
    );
  },
  //=====================================================================================================
  //  Počiatočná kontrola výrobnej zakázky
  checkProductionOrder: function (oProductionOrder) {
    //Existencia zakazky
    const sManufacturingOrder = oProductionOrder.ManufacturingOrder;

    // Kontrola typu zákazky
    const sOrderType = oProductionOrder.ManufacturingOrderType;
    if (sOrderType === "BOPP" || sOrderType === "ELFL") {
      return {
        Error: true,
        Result: `Výrobná zákazka ${sManufacturingOrder} má nepovolený typ (${sOrderType}).`,
      };
    }

    // Kontrola stavov zákazky
    const aProductionOrderStatus = oProductionOrder.to_ProductionOrderStatus;

    const valuesToFind = new Set([
      "I0001", // Created
      "I0045", // Technically completed
      "I0076", // Deleted
      "I0046", // ??
      "I0073", // Locked
      "I0077", // Released but blocked
      "I0012", // Delivered
    ]);

    // Ak ide o metalizáciu alebo polotovarovú zákazku s 1 ks, vynechaj "I0012"
    if (
      ((oProductionOrder.ManufacturingOrderType === "MREZ" ||
        oProductionOrder.ManufacturingOrderType === "MET") &&
        oProductionOrder.ProductType === "HALB") ||
      Number(oProductionOrder.TotalQuantity) === 1
    ) {
      valuesToFind.delete("I0012");
    }

    const result = aProductionOrderStatus.filter((item) =>
      valuesToFind.has(item.StatusCode),
    );

    if (result.length > 0) {
      const foundStatuses = result.map((r) => r.StatusName).join(", ");
      return {
        Error: true,
        Result: `Výrobná zákazka ${sManufacturingOrder} má nesprávny status/y: ${foundStatuses}.`,
      };
    }

    if (
      !oProductionOrder.to_ProductionOrderStatus.some(
        (i) => i.StatusCode === "I0002",
      )
    ) {
      return {
        Error: true,
        Result: `Výrobná zákazka ${sManufacturingOrder} nebola uvoľnená`,
      };
    }

    // Ak je všetko v poriadku
    return { Error: false };
  },
};

module.exports = mainLogic;
