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
  // Evidencia - value help
  getOperators: async function () {
    const API_OPER = await getService("YY1_REZ_OPERATOR_CDS_0001");
    const { YY1_REZ_OPERATOR } = API_OPER.entities;

    return await API_OPER.run(SELECT.from(YY1_REZ_OPERATOR));
  },

  getMachines: async function () {
    const API_MACH = await getService("YY1_REZ_STROJ_CDS_0001");
    const { YY1_REZ_STROJ } = API_MACH.entities;
    const API_SKMAP = await getService("YY1_SKLADYMAPOVANIEAPI_CDS_0001");
    const { YY1_SkladyMapovanieAPI } = API_SKMAP.entities;

    //Volanie BO stroje
    const resultStroje = await API_MACH.run(
      SELECT.from(YY1_REZ_STROJ).where({ RZTYP: { in: ["M", "S"] } }),
    );
    //id
    const binsFromStroje = [...new Set(resultStroje.map((item) => item.ENGID))];

    const aBinWithOutIn = [];
    for (const bin of binsFromStroje) {
      aBinWithOutIn.push(bin);
      aBinWithOutIn.push(`${bin}-IN`);
      aBinWithOutIn.push(`${bin}-OUT`);
    }

    //Storage location
    const resultMapovanie = await API_SKMAP.run(
      SELECT.from(YY1_SkladyMapovanieAPI).where({
        EWMStorageBin: { in: aBinWithOutIn },
      }),
    );
    //EWM
    const API_WHSE = await getService("WAREHOUSESTORAGEBIN_0001");
    const { WarehouseStorageBin } = API_WHSE.entities;

    const batchSize = 20; // backend limit môže byť 20–50, závisí od S/4
    let aBinInfo = [];

    for (let i = 0; i < aBinWithOutIn.length; i += batchSize) {
      const chunk = aBinWithOutIn.slice(i, i + batchSize);
      const result = await API_WHSE.run(
        SELECT("EWMStorageType", "EWMStorageBin", "EWMWarehouse")
          .from(WarehouseStorageBin)
          .where({ EWMStorageBin: { in: chunk } }),
      );
      aBinInfo.push(...result);
    }

    //filtrovanie EWMStorageType === EWMAvailabilityGroup
    /*   const filterStorageLoc = Object.values(
      resultMapovanie
        .filter((item) => {
          // EWMStorageType musí začínať na Z
          if (!item.EWMStorageType?.startsWith("Z")) return false;

          // odstráň Z a porovnaj s AvailabilityGroup
          const stripped = item.EWMStorageType.slice(1); // napr. "003"
          return stripped === item.EWMAvailabilityGroup;
        })
        .reduce((acc, item) => {
          // zober len prvý výskyt StorageBinu
          if (!acc[item.EWMStorageBin]) {
            acc[item.EWMStorageBin] = item;
          }
          return acc;
        }, {})
    ); */

    //priradenie storage location
    resultStroje.forEach((res) => {
      const binIn = aBinInfo.find(
        (bin) => bin.EWMStorageBin === `${res.ENGID}-IN`,
      );
      const binOut = aBinInfo.find(
        (bin) => bin.EWMStorageBin === `${res.ENGID}-OUT`,
      );

      const storageLocation = resultMapovanie.find(
        (stor) => (
          stor.EWMStorageBin === binIn?.EWMStorageBin,
          stor.EWMStorageType === binIn?.EWMStorageType,
          stor.EWMWarehouse === binIn?.EWMWarehouse
        ),
      );

      /*      const storageLocation2 = resultMapovanie.find(
        (stor) => (
          stor.EWMStorageBin === binOut?.EWMStorageBin,
          stor.EWMStorageType === binOut?.EWMStorageType,
          stor.EWMWarehouse === binOut?.EWMWarehouse
        )
      ); */

      res.StorageLocation = storageLocation?.StorageLocation;
      res.EWMStorageBinIN = binIn?.EWMStorageBin || null;
      res.EWMStorageTypeIN = binIn?.EWMStorageType || null;
      res.EWMWarehouse = binIn?.EWMWarehouse || null;

      res.EWMStorageBinOUT = binOut?.EWMStorageBin || null;
      res.EWMStorageTypeOUT = binOut?.EWMStorageType || null;

      // napr. StorageLocation nastavíš podľa BINU (napr. IN)
      res.EWMWarehouse = binIn?.EWMWarehouse || null;
    });

    return resultStroje;
  },

  //=====================================================================================================
  // Číselník pre kód chyby v položkách
  getErrorCode: async function () {
    const API_KODC = await getService("YY1_REZ_KOD_CHYBY_CDS_0001");
    const { YY1_REZ_KOD_CHYBY } = API_KODC.entities;

    return await API_KODC.run(SELECT.from(YY1_REZ_KOD_CHYBY));
  },
};

module.exports = mainLogic;
