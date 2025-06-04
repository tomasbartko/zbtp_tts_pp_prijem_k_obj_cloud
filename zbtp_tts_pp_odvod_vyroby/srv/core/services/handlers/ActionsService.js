const {
  createDocumentConfirm,
  createBatches,
  createBatch,
} = require("../logic/logic");
const {
  logRezanie,
  logKotuceRezania,
  logZakazka,
  getLogRezanie,
  getLogKotuceRezania,
  getLogZakazka,
} = require("../helper/logFunction");

module.exports = async function () {
  const API_KORE = await cds.connect.to("YY1_REZ_KOTUCE_REZANIA_CDS_0001");

  this.on("createBatchesForMaterials", async (req) => {
    const result = await createBatches(req.data.Materials);

    return result;
  });

  this.on("createLog", async (req) => {
    const Items = req.data.Items;

    //spracovanie zákazky, hlavičky a itemov
    const logRezanieResult = await logRezanie(Items);
    if (!logRezanieResult) return;
    return;

    const logZakazkaResult = await logZakazka(Items);

    if (!logZakazkaResult) return;
    for (const item of data.Items) {
      item.Batch = await createBatch();
      let logKotuceRezaniaResult = await logKotuceRezania(Items);
    }
  }),
    this.on("createProdOrderConfirm", async (req) => {
      const rezid = req.data.REZID;

      const items = await getLogKotuceRezania(API_KORE, rezid);

      //spatné hlásenie
      for (const item of items) {
        const resultCreateOrderConf = await createDocumentConfirm(item);

        item.error = resultCreateOrderConf.Error;
        if (!item.error) {
          item.ConfirmationGroup = resultCreateOrderConf.ConfirmationGroup;
          item.ConfirmationCount = resultCreateOrderConf.ConfirmationCount;
        } else {
          item.Message = resultCreateOrderConf.Message;
        }
      }

      return items;
    });
};
