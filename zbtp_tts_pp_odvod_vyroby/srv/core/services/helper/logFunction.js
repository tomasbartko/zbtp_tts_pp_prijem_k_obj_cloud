const { createLog } = require("../helper/commonFunction");

module.exports = {
  logRezanie: async function (data) {
    const logData = {
      REZID: 1,
      SAP_Description: "",
      RZTYP: "",
      CNSGN: "",
      STSGN: "",
      CNREZ: null,
      WERKS: "", //data.Plant,
      OPRID: null,
      MATVL: "", //data.FinalMaterial,
    };

    const result = await createLog(
      "YY1_REZ_REZANIE_CDS_0001",
      "YY1_REZ_REZANIE",
      logData
    );
    return result;
  },
  logKotuceRezania: async function (data) {
    const logData = {
      //REZID: "",
      CISRAM: "",
      CISZAK: data.ManufacturingOrder,
      MATFI: data.FinalMaterial,
      KOPER: data.ManufacturingOrderOperation,
      KODCHYBY: "",
      SAMKOT: "",
      CRILT: "",
      HMOTNOST: data.ConfirmationYieldQuantity,
      DLZKAN: null,
      SIRKOT: null,
      HMHRUBKA: null,
      VZPCK: null,
      PCKID: "",
      CISPAL: "",
      CHAFI: data.EntryCharg,
    };
    const result = await createLog(
      "YY1_REZ_KOTUCE_REZANIA",
      "YY1_REZ_KOTUCE_REZANIA",
      logData
    );
    return result;
  },

  logZakazka: async function (data) {
    const logData = {
      //REZID: "",
      AUFNR: data.ManufacturingOrder,
      CNSGN: "",
      STSGN: "",
      REZST: "",
      MATNR: data.FinalMaterial,
      ODPAD: null,
      ODPME: "",
      //CONF_NO: "",
      //CONF_CNT: "",
      ODPNS: null,
    };
    const result = await createLog(
      "YY1_REZ_ZAKAZKY",
      "YY1_REZ_ZAKAZKY",
      logData
    );
    return result;
  },

  getLogRezanie: async function (api, param) {
    const { YY1_REZ_REZANIE } = api.entities;

    return await api.run(SELECT.from(YY1_REZ_REZANIE).where({ REZID: param }));
  },
  getLogKotuceRezania: async function (api, param) {
    const { YY1_REZ_KOTUCE_REZANIA } = api.entities.where({ REZID: param });

    return await api.run(SELECT.from(YY1_REZ_KOTUCE_REZANIA));
  },
  getLogZakazka: async function (api, param) {
    const { YY1_REZ_ZAKAZKY } = api.entities.where({ REZID: param });

    return await api.run(SELECT.from(YY1_REZ_ZAKAZKY));
  },
};
