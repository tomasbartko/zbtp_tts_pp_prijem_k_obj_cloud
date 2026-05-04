const cds = require("@sap/cds");

const {
  getCsrfTokenAndCookies,
  getKeyByValue,
  nextLetter,
  backLetter,
  callOData,
  sleep,
} = require("../helper/commonFunction");
const { executeHttpRequest } = require("@sap-cloud-sdk/http-client");
const { getService } = require("../helper/serviceManager");
const {
  createCharValueForBatch,
  changeCharValueForBatch,
} = require("./materialBatch");
const {
  aFIPR_S,
  oBatchClassAttributeSemi,
  aBatchClassAttributeSemi,
  FIPR_S,
  SFPR_EF_MET_S,
  aSFPR_EF_MET_S,
  SFPR_EF_S,
  aSFPR_EF_S,
  aFIPR_EF_M,
  FIPR_EF_M,
  FIPR_EF_MET_M,
  SFPR_EF_M,
} = require("../schema/classDataStructure");
const { kafkaMessaging } = require("@sap/cds-dk/lib/init/registries/mta");

const mainLogic = {
  //=====================================================================================================
  // Klasifikácia šarže - mapovanie, čítanie, zmena, zápis /doplniť priradenie triedy a pod.
  //=====================================================================================================
  // Získanie ID na základe názvu atribútu
  getCharcIDFromNameMap: async function (sProduct, sClassType) {
    //FIPR_S
    const API_CLASS = await getService("API_CLFN_CLASS_SRV_0001");
    const { A_ClfnClassCharcForKeyDate } = API_CLASS.entities;

    const API_PROD_CLASS = await getService("API_CLFN_PRODUCT_SRV_0001");
    const { A_ProductClass } = API_PROD_CLASS.entities;

    // 1️⃣ Načítať všetky materiály s ich triedami naraz
    const sClass = await API_PROD_CLASS.run(
      SELECT.one
        .from(A_ProductClass, (item) => {
          item("*");
          item.to_ClassDetails((detail) => detail("*"));
        })
        .where({ Product: sProduct, ClassType: sClassType }),
    );

    let oDescMap;
    switch (sClass.to_ClassDetails.Class) {
      case "SFPR_EF_MET_S":
        oDescMap = SFPR_EF_MET_S;
        break;
      case "SFPR_EF_S":
        oDescMap = SFPR_EF_S;
        break;
      case "FIPR_EF_M":
        oDescMap = FIPR_EF_M;
        break;
      case "FIPR_EF_MET_M":
        oDescMap = FIPR_EF_MET_M;
        break;
      case "SFPR_EF_M":
        oDescMap = SFPR_EF_M;
        break;
      case "FIPR_S":
        oDescMap = FIPR_S;
        break;
    }

    //B - Batch , M - mat
    /*     const oDescMap = isPair
      ? oBatchClassAttributeSemi
      : type === "HALB"
      ? isMetalized
        ? SFPR_EF_MET_S
        : SFPR_EF_S
      : isMetalized
      ? FIPR_EF_MET_M
      : FIPR_EF_M; */

    /*   for (const descriptor of Object.keys(oDescMap)) {
      const result = await API_CLASS.run(
        SELECT.one
          .from(A_ClfnClassCharcForKeyDate)
          .columns("CharcInternalID")
          .where({ Characteristic: descriptor })
      );

      if (result) {
        oDescMap[descriptor] = result.CharcInternalID;
      }
    } */
    const aDescriptors = Object.keys(oDescMap);

    const results = await API_CLASS.run(
      SELECT.from(A_ClfnClassCharcForKeyDate)
        .columns("Characteristic", "CharcInternalID")
        .where({ Characteristic: { in: aDescriptors } }),
    );

    for (const row of results) {
      oDescMap[row.Characteristic] = row.CharcInternalID;
    }

    return oDescMap;
  },
  //=====================================================================================================
  //Ziskanie ID + doplnenie názvu z datovej štruktúry
  /* buildCharcMapWithIDs: async function (aProduct, sClassType) {
    const API_CLASS = await getService("API_CLFN_CLASS_SRV_0001");
    const { A_ClfnClassCharcForKeyDate } = API_CLASS.entities;

    const API_PROD_CLASS = await getService("API_CLFN_PRODUCT_SRV_0001");
    const { A_ProductClass } = API_PROD_CLASS.entities;

    const sClass = await API_PROD_CLASS.run(
      SELECT.one
        .from(A_ProductClass, (item) => {
          item("*");
          item.to_ClassDetails((detail) => {
            detail("*");
          });
        })
        .where({ Product: sProduct, ClassType: sClassType })
    );

    let aCharcMap;
    //sType === "FINAL" ? aFIPR_S : aBatchClassAttributeSemi;

    switch (sClass.to_ClassDetails.Class) {
      case "FIPR_S":
        aCharcMap = aFIPR_S;
        break;
      case "SFPR_EF_S":
        aCharcMap = aSFPR_EF_S;
        break;
      case "SFPR_EF_MET_S":
        aCharcMap = aSFPR_EF_MET_S;
        break;
    }

    const descriptors = aCharcMap.map((item) => item.atributName);

    const results = await API_CLASS.run(
      SELECT.from(A_ClfnClassCharcForKeyDate)
        .columns("Characteristic", "CharcInternalID")
        .where({ Characteristic: { in: descriptors } })
    );

    const idMap = {};
    for (const row of results) {
      idMap[row.Characteristic] = row.CharcInternalID;
    }

    for (const item of aCharcMap) {
      item.charcID = idMap[item.atributName] || null;
    }

    return aCharcMap; 

    const API_CLASS = await getService("API_CLFN_CLASS_SRV_0001");
    const { A_ClfnClassCharcForKeyDate } = API_CLASS.entities;

    const API_PROD_CLASS = await getService("API_CLFN_PRODUCT_SRV_0001");
    const { A_ProductClass } = API_PROD_CLASS.entities;

    // 1️⃣ Načítať všetky materiály naraz s rozšírením na triedy
    const sClasses = await API_PROD_CLASS.run(
      SELECT.from(A_ProductClass, (item) => {
        item("*");
        item.to_ClassDetails((detail) => detail("*"));
      }).where({ Product: { in: aProduct }, ClassType: sClassType })
    );

    const materialCharcMap = {};

    // 2️⃣ Pre každý materiál urč nastavenú charc mapu podľa triedy
    for (const sClass of sClasses) {
      let aCharcMap;
      switch (sClass.to_ClassDetails?.Class) {
        case "FIPR_S":
          aCharcMap = aFIPR_S;
          break;
        case "SFPR_EF_S":
          aCharcMap = aSFPR_EF_S;
          break;
        case "SFPR_EF_MET_S":
          aCharcMap = aSFPR_EF_MET_S;
          break;
        default:
          aCharcMap = [];
      }

      const descriptors = aCharcMap.map((item) => item.atributName);

      // 3️⃣ Získať všetky ID charakteristík pre túto mapu
      const results = await API_CLASS.run(
        SELECT.from(A_ClfnClassCharcForKeyDate)
          .columns("Characteristic", "CharcInternalID")
          .where({ Characteristic: { in: descriptors } })
      );

      const idMap = {};
      for (const row of results) {
        idMap[row.Characteristic] = row.CharcInternalID;
      }

      for (const item of aCharcMap) {
        item.charcID = idMap[item.atributName] || null;
      }

      materialCharcMap[sClass.Product] = aCharcMap;
    }

    return materialCharcMap;
  }, */

  buildCharcMapWithIDs: async function (materials, sClassType) {
    const API_CLASS = await getService("API_CLFN_CLASS_SRV_0001");
    const { A_ClfnClassCharcForKeyDate } = API_CLASS.entities;

    const API_PROD_CLASS = await getService("API_CLFN_PRODUCT_SRV_0001");
    const { A_ProductClass } = API_PROD_CLASS.entities;

    // 1️⃣ Načítať všetky materiály s ich triedami naraz
    const sClasses = await API_PROD_CLASS.run(
      SELECT.from(A_ProductClass, (item) => {
        item("*");
        item.to_ClassDetails((detail) => detail("*"));
      }).where({ Product: { in: materials }, ClassType: sClassType }),
    );

    // 2️⃣ Pripravime mapu materiál -> aCharcMap
    const materialCharcMap = {};
    const allDescriptorsSet = new Set(); // všetky atribúty naraz

    for (const sClass of sClasses) {
      let aCharcMap;
      const sProduct = Number(sClass.Product).toString();
      switch (sClass.to_ClassDetails?.Class) {
        case "FIPR_S":
          aCharcMap = aFIPR_S.map((x) => ({
            ...x,
            Product: sProduct,
          }));
          break;
        case "SFPR_EF_S":
          aCharcMap = aSFPR_EF_S.map((x) => ({
            ...x,
            Product: sProduct,
          }));
          break;
        case "SFPR_EF_MET_S":
          aCharcMap = aSFPR_EF_MET_S.map((x) => ({
            ...x,
            Product: sProduct,
          }));
          break;
        default:
          aCharcMap = [];
      }

      materialCharcMap[sProduct] = aCharcMap;
      aCharcMap.forEach((attr) => allDescriptorsSet.add(attr.atributName));
    }

    // 3️⃣ Jedno volanie pre všetky charakteristiky naraz
    const allDescriptors = [...allDescriptorsSet];
    const results = await API_CLASS.run(
      SELECT.from(A_ClfnClassCharcForKeyDate)
        .columns("Characteristic", "CharcInternalID")
        .where({ Characteristic: { in: allDescriptors } }),
    );

    // 4️⃣ Mapovanie charakteristík na ID
    const idMap = {};
    for (const row of results) {
      idMap[row.Characteristic] = row.CharcInternalID;
    }

    // 5️⃣ Doplníme charcID do každého materiálu
    for (const mat of Object.keys(materialCharcMap)) {
      for (const item of materialCharcMap[mat]) {
        item.charcID = idMap[item.atributName] || null;
      }
    }

    return materialCharcMap;
  },

  //=====================================================================================================
  // Získanie ID na základe atribútu triediací pojem
  getCharID: async function (sChararactistic) {
    const API_CLASS = await getService("API_CLFN_CLASS_SRV_0001");
    const { A_ClfnClassCharcForKeyDate } = API_CLASS.entities;

    const result = await API_CLASS.run(
      SELECT.one
        .from(A_ClfnClassCharcForKeyDate)
        .columns("CharcInternalID")
        .where({ Characteristic: sChararactistic }), //TRIEDIACI_POJEM
    );

    return result?.CharcInternalID || "";
  },
  //=====================================================================================================
  // Získanie hodnoty atribútu triediací pojem /prerobiť na viac abstraktnejšiu funkciu
  getCharcValueTriedPoj: async function (oComponent, sCharIDForTriedPoj) {
    const API_CLPR = await getService("API_CLFN_PRODUCT_SRV_0001");
    const { A_ProductCharcValue } = API_CLPR.entities;
    const aProduct = oComponent.map((comp) => comp.Material);

    const response = await API_CLPR.run(
      SELECT.from(A_ProductCharcValue).where({
        Product: { in: aProduct },
        CharcInternalID: sCharIDForTriedPoj,
      }),
    );

    const mapProductToTriediaciPojem = {};
    for (const rec of response) {
      const productKey = rec.Product.replace(/^0+/, "");
      mapProductToTriediaciPojem[productKey] =
        rec.CharcValue || rec.CharcFromNumericValue || "";
    }

    oComponent.forEach((comp) => {
      comp.TRIEDIACI_POJEM = mapProductToTriediaciPojem[comp.Material] || "";
    });
  },
  //=====================================================================================================
  // Získanie  klasifikácie zo šarže
  getBatchClassValue: async function (
    sMaterial,
    aBatches,
    oCharcMap,
    sClassType,
  ) {
    const API_BATCH = await getService("API_BATCH_SRV");
    const { Batch } = API_BATCH.entities;

    const API_PROD_CLASS = await getService("API_CLFN_PRODUCT_SRV_0001");
    const { A_ProductClass } = API_PROD_CLASS.entities;

    // 1️⃣ Načítať všetky materiály s ich triedami naraz
    const sClass = await API_PROD_CLASS.run(
      SELECT.one
        .from(A_ProductClass, (item) => {
          item("*");
          item.to_ClassDetails((detail) => detail("*"));
        })
        .where({ Product: sMaterial, ClassType: sClassType }),
    );

    if (!sClass) {
      return { Error: true, Result: "Nenašla sa klasifikácia šarže" };
    }

    let aAttrMap;
    switch (sClass.to_ClassDetails.Class) {
      case "SFPR_EF_MET_S":
        aAttrMap = aSFPR_EF_MET_S;
        break;
      case "SFPR_EF_S":
        aAttrMap = aSFPR_EF_S;
        break;
      case "FIPR_S":
        aAttrMap = aFIPR_S;
        break;
    }

    const response = await API_BATCH.run(
      SELECT.from(Batch, (po) => {
        (po("Material"), po("Batch"));
        po.to_BatchCharc((component) => {
          (component("CharcInternalID"),
            component.to_BatchCharcValue((value) => {
              value("*");
            }));
        });
      }).where({
        Material: sMaterial,
        Batch: { in: aBatches },
      }),
    );

    const resultsMap = {};

    for (const batchEntry of response) {
      const key = `${batchEntry.Material}::${batchEntry.Batch}`;

      const batchCharcs = {};
      for (const charc of batchEntry.to_BatchCharc) {
        const descriptor = getKeyByValue(oCharcMap, charc.CharcInternalID);
        if (!descriptor) continue;

        const attrConfig = aAttrMap.find((a) => a.atributName === descriptor);

        let value = "";
        const val = charc.to_BatchCharcValue?.[0];
        if (!val || !attrConfig) continue;

        switch (attrConfig.type) {
          case "CHAR":
            value = val.CharcValue?.trim();
            break;
          case "DEC":
            value = Number(val.CharcToDecimalValue);
            break;
          case "NUM":
            value = Number(val.CharcToNumericValue);
            break;
          case "DATE":
            value = val.CharcToDate;
            break;
          case "TIME":
            value = val.CharcToTime;
            break;
          default:
            value = val.CharcValue?.trim();
        }

        batchCharcs[descriptor] = value;
      }

      resultsMap[key] = batchCharcs;
    }

    return resultsMap;
  },
  getBatchClassValueForID: async function (sMaterial, sBatch, aCharIDs) {
    const API_BATCH = await getService("API_BATCH_SRV");
    const { Batch } = API_BATCH.entities;

    // Načítame batch s jeho charakteristikami
    const response = await API_BATCH.run(
      SELECT.one
        .from(Batch, (po) => {
          (po("Material"), po("Batch"));
          po.to_BatchCharc((component) => {
            (component("CharcInternalID"),
              component.to_BatchCharcValue((value) => {
                value("*");
              }));
          });
        })
        .where({
          Material: sMaterial,
          Batch: sBatch,
        }),
    );

    if (!response?.to_BatchCharc) return null;

    const result = {};

    for (const charID of aCharIDs) {
      const charObj = response.to_BatchCharc.find(
        (c) => c.CharcInternalID === charID,
      );
      const charValue = charObj?.to_BatchCharcValue?.[0];
      result[charID] = {};

      result[charID].Value =
        charValue?.CharcValue || charValue?.CharcFromDecimalValue || "";

      result[charID].CharcValuePositionNumber =
        charValue?.CharcValuePositionNumber;
    }

    return result;
  },
  //=====================================================================================================
  // Vytvorenie hodnoty atribútu klasifikácie šarže - VZOR
  createBatchClassValue: async function (params) {
    const filledHeaders = await getCsrfTokenAndCookies(
      "API_Batch",
      "A_BatchCharcValue",
    );

    const data = {
      Material: params.FinalMaterial,
      BatchIdentifyingPlant: params.Plant,
      Batch: params.FinalBatch,
      CharcValue: "OK",
      CharcValueDependency: "1",
      CharcFromNumericValue: null,
      CharcToNumericValue: null,
      CharcFromDate: null,
      CharcToDate: null,
      CharcFromDecimalValue: null,
      CharcToDecimalValue: null,
      Currency: null,
      CharcFromAmount: null,
      CharcToAmount: null,
      CharcFromTime: null,
      CharcToTime: null,
    };
    try {
      const resultCreate = await executeHttpRequest(
        {
          destinationName: cds.requires.API_BATCH_SRV.credentials.destination,
        },
        {
          method: "POST",
          url:
            cds.requires.API_BATCH_SRV.credentials.path +
            `/A_BatchCharcValue(Material='${params.Material}',BatchIdentifyingPlant='${params.BatchIdentifyingPlant}',Batch='${params.Batch}',CharcInternalID='${params.CharcInternalID}')`,
          headers: filledHeaders,
          data: data,
        },
      );

      return {
        Error: false,
        Result: resultCreate.data.d, // výsledok create operácie
      };
    } catch (error) {
      const errorMsg = error.response?.data?.error?.message?.value;
      return {
        Error: true,
        Result: errorMsg || error.message,
      };
    }
  },
  //=====================================================================================================
  // Zmena hodnoty atribútu klasifikácie šarže
  updateBatchClassValue: async function (params) {
    const filledHeaders = await getCsrfTokenAndCookies(
      "API_Batch",
      "A_BatchCharcValue",
    );

    // Inicializácia PATCH dát
    let data = {
      CharcValue: null,
      CharcFromNumericValue: null,
      CharcToNumericValue: null,
      CharcFromDate: null,
      CharcToDate: null,
      CharcFromDecimalValue: null,
      CharcToDecimalValue: null,
      Currency: null,
      CharcFromAmount: null,
      CharcToAmount: null,
      CharcFromTime: null,
      CharcToTime: null,
    };

    try {
      const resultUpdate = await executeHttpRequest(
        {
          destinationName: cds.requires.API_BATCH_SRV.credentials.destination,
        },
        {
          method: "PATCH",
          url:
            cds.requires.API_BATCH_SRV.credentials.path +
            `/A_BatchCharcValue(Material='${params.Material}',BatchIdentifyingPlant='${params.BatchIdentifyingPlant}',Batch='${params.Batch}',CharcInternalID='${params.CharcInternalID}',CharcValuePositionNumber='1')`,
          headers: filledHeaders,
          data: data,
        },
      );

      return {
        Error: false,
        Result: resultUpdate.data?.d || null,
      };
    } catch (error) {
      const errorMsg = error.response?.data?.error?.message?.value;
      return {
        Error: true,
        Result: errorMsg || error.message,
      };
    }
  },

  createAllCharcValueForBatch: function (oItem, oHead, aDescMap) {
    const resultAll = [];

    const aDataSet = [];

    for (const oDesc of aDescMap) {
      let rawValue = oItem[oDesc.dataModel] ?? oHead[oDesc.dataModel];

      // ak je hodnota undefined, null alebo prázdny string, nastav default podľa typu
      if (rawValue === undefined || rawValue === null || rawValue === "") {
        continue;
      }

      const data = {
        Material: oItem.FinalMaterial,
        Batch: oItem.FinalBatch,
        CharcInternalID: oDesc.charcID,
        CharcValueDependency: "1",
        BatchIdentifyingPlant: "",
        CharcValuePositionNumber: "",
      };

      //dočasne riešenie, potom zmeniť na FE !!!
      /*   if (aDescMap.atributName === "UROVEN_VYR") {
        switch (rawValue) {
          case "M":
            rawValue = "MET";
            break;
          case "S":
            rawValue = "VR";
            break;
          default:
            continue;
        }
      } */

      // podľa typu nastavíš hodnotu do správneho atribútu
      switch (oDesc.type) {
        case "NUM":
          data.CharcFromNumericValue = String(rawValue);
          break;
        case "DEC":
          data.CharcFromDecimalValue = String(rawValue);
          break;
        case "DATE":
          data.CharcFromDate = rawValue;
          break;
        case "TIME":
          data.CharcFromTime = rawValue;
          break;
        case "CHAR":
        default:
          data.CharcValue = rawValue;
          break;
      }

      aDataSet.push(data);

      /*    const result = await createCharValueForBatch(data);
      if (result.Error) {
        resultAll.push(result);
      } */
    }

    return aDataSet;
  },

  createAllCharcValueForBatchBAK: async function (oItem, oHead, aDescMap) {
    const resultAll = [];

    const aDataSet = [];

    for (const oDesc of aDescMap) {
      let rawValue = oItem[oDesc.dataModel] ?? oHead[oDesc.dataModel];

      // ak je hodnota undefined, null alebo prázdny string, nastav default podľa typu
      if (rawValue === undefined || rawValue === null || rawValue === "") {
        continue;
      }

      const data = {
        Material: oItem.FinalMaterial,
        Batch: oItem.FinalBatch,
        CharcInternalID: oDesc.charcID,
        CharcValueDependency: "1",
      };

      //dočasne riešenie, potom zmeniť na FE !!!
      if (aDescMap.atributName === "UROVEN_VYR") {
        switch (rawValue) {
          case "M":
            rawValue = "MET";
            break;
          case "S":
            rawValue = "VR";
            break;
          default:
            continue;
        }
      }

      // podľa typu nastavíš hodnotu do správneho atribútu
      switch (oDesc.type) {
        case "NUM":
          data.CharcFromNumericValue = String(rawValue);
          break;
        case "DEC":
          data.CharcFromDecimalValue = String(rawValue);
          break;
        case "DATE":
          data.CharcFromDate = rawValue;
          break;
        case "TIME":
          data.CharcFromTime = rawValue;
          break;
        case "CHAR":
        default:
          data.CharcValue = rawValue;
          break;
      }

      aDataSet.push(data);

      const result = await createCharValueForBatch(data);
      if (result.Error) {
        resultAll.push(result);
      }
    }

    return aDataSet;
  },
  updateEntryMaterialRollLength: async function (
    oHead,
    iTotalLengthItems,
    sOperator,
  ) {
    const sIdDN = await mainLogic.getCharID("DLZKA_NAVINU");

    //posledná hodnota, možno zobrať z HEAD ale ak sa popri tom zmenila
    const oCurrentValue = await mainLogic.getBatchClassValueForID(
      oHead.EntryMaterial,
      oHead.EntryBatch,
      [sIdDN],
    );

    const iCurrentValue = Number(oCurrentValue[sIdDN].Value);

    // Ak už bolo odobrané
    //if (sOperator === "+" && Number(oHead.ReelLength) === iCurrentValue)
    //  return { Error: false };

    //if (Number(oHead.ReelLength) !== iCurrentValue) return { Error: false };

    const iValue =
      sOperator === "+"
        ? iCurrentValue + iTotalLengthItems
        : iCurrentValue - iTotalLengthItems;

    const data = {
      Material: oHead.EntryMaterial,
      Batch: oHead.EntryBatch,
      CharcInternalID: sIdDN,
      CharcValueDependency: "1",
      CharcFromNumericValue: String(iValue),
      CharcValuePositionNumber:
        oCurrentValue[sIdDN]?.CharcValuePositionNumber || "1",
    };

    return await changeCharValueForBatch(data);
  },
  updateEntryMaterialBatchClassBAK: async function (oHead, iTotalLengthItems) {
    const [sIdDN, sIdCZ] = await Promise.all([
      mainLogic.getCharID("DLZKA_NAVINU"),
      mainLogic.getCharID("CISLO_ZHODU"),
    ]);

    //posledná hodnota, možno zobrať z HEAD ale ak sa popri tom zmenila
    const result = await mainLogic.getBatchClassValueForID(
      oHead.EntryMaterial,
      oHead.EntryBatch,
      [sIdDN, sIdCZ],
    );
    const iCurrentDN = Number(result[sIdDN]);
    const sCurrentCZ = result[sIdCZ];

    const sNextCZ = nextLetter(sCurrentCZ);

    const newDN = iCurrentDN - iTotalLengthItems;

    const dataDN = {
      Material: oHead.EntryMaterial,
      Batch: oHead.EntryBatch,
      CharcInternalID: sIdDN,
      CharcValueDependency: "1",
      CharcFromNumericValue: String(newDN),
    };
    const resDN = await changeCharValueForBatch(dataDN);

    // Pripravíme dáta pre update CZ
    const dataCZ = {
      Material: oHead.EntryMaterial,
      Batch: oHead.EntryBatch,
      CharcInternalID: sIdCZ,
      CharcValueDependency: "1",
      CharcValue: sNextCZ,
      CharcValuePositionNumber: result[sIdCZ]?.CharcValuePositionNumber || "1",
    };

    // Môžeme spustiť update paralelne,, nemožeme , LOCK
    // Ak je B prvá zmena ešte nebol zadaný, nemôžeme meniť
    const resCZ =
      sNextCZ === "B"
        ? await createCharValueForBatch(dataCZ)
        : await changeCharValueForBatch(dataCZ);

    return [resDN, resCZ];
  },
  updateEntryMaterialBatchClass: async function (oHead, isRepair) {
    const sIdCZ = await mainLogic.getCharID("CISLO_ZHODU");

    //posledná hodnota, možno zobrať z HEAD ale ak sa popri tom zmenila
    const result = await mainLogic.getBatchClassValueForID(
      oHead.EntryMaterial,
      oHead.EntryBatch,
      [sIdCZ],
    );
    const sCurrentCZ = result[sIdCZ].Value;

    if (isRepair && sCurrentCZ === oHead.DropNumber) {
      return { Error: false };
    }

    const sNextCZ = nextLetter(sCurrentCZ);

    // Pripravíme dáta pre update CZ
    const dataCZ = {
      Material: oHead.EntryMaterial,
      Batch: oHead.EntryBatch,
      CharcInternalID: sIdCZ,
      CharcValueDependency: "1",
      CharcValue: sNextCZ,
      CharcValuePositionNumber: result[sIdCZ]?.CharcValuePositionNumber || "1",
    };

    // AK ešte nebolo vyplnené nič tak A
    oHead.DropNumber = sCurrentCZ || "A";

    // Môžeme spustiť update paralelne,, nemožeme , LOCK
    // Ak je B prvá zmena ešte nebol zadaný, nemôžeme meniť
    return !sCurrentCZ
      ? await createCharValueForBatch(dataCZ)
      : await changeCharValueForBatch(dataCZ);
  },
  //==========================
  // Vráti zhod o pismenu v abecede dozadu
  reverseEntryMaterialBatchClass: async function (oHead) {
    const sIdCZ = await mainLogic.getCharID("CISLO_ZHODU");

    //posledná hodnota, možno zobrať z HEAD ale ak sa popri tom zmenila
    const result = await mainLogic.getBatchClassValueForID(
      oHead.EntryMaterial,
      oHead.EntryBatch,
      [sIdCZ],
    );

    const sCurrentCZ = result[sIdCZ].Value;

    //if (oHead.DropNumber !== sCurrentCZ) return { Error: false };

    const sNextCZ = backLetter(sCurrentCZ);

    // Pripravíme dáta pre update CZ
    const dataCZ = {
      Material: oHead.EntryMaterial,
      Batch: oHead.EntryBatch,
      CharcInternalID: sIdCZ,
      CharcValueDependency: "1",
      CharcValue: sNextCZ,
      CharcValuePositionNumber: result[sIdCZ]?.CharcValuePositionNumber || "1",
    };

    // Môžeme spustiť update paralelne,, nemožeme , LOCK
    // Ak je B prvá zmena ešte nebol zadaný, nemôžeme meniť
    return await changeCharValueForBatch(dataCZ);
  },

  //CLFN classification
  getCLFNClassForMat: async function (sMaterial, oCharcMap) {
    const API_CLFN_P = await getService("API_CLFN_PRODUCT_SRV_0001");
    const { A_ProductCharcValue } = API_CLFN_P.entities;

    const response = await API_CLFN_P.run(
      SELECT.from(A_ProductCharcValue).where({
        Product: sMaterial,
        ClassType: "001",
      }),
    );

    const resultsMap = {};

    for (const entry of response) {
      const descriptor = getKeyByValue(oCharcMap, entry.CharcInternalID);
      if (!descriptor) continue;

      let value = "";

      // Priorita podľa obsahu, podobne ako v getBatchClassValue
      if (entry.CharcValue?.trim()) {
        value = entry.CharcValue.trim();
      } else if (entry.CharcToDecimalValue ?? entry.CharcFromDecimalValue) {
        value = Number(
          entry.CharcToDecimalValue ?? entry.CharcFromDecimalValue,
        ).toString();
      } else if (entry.CharcToNumericValue ?? entry.CharcFromNumericValue) {
        value = Number(
          entry.CharcToNumericValue ?? entry.CharcFromNumericValue,
        ).toString();
      } else if (entry.CharcToDate) {
        value = entry.CharcToDate;
      } else if (entry.CharcToTime) {
        value = entry.CharcToTime;
      }

      if (!resultsMap) {
        resultsMap = {};
      }

      resultsMap[descriptor] = value;
    }

    return resultsMap;
  },

  getMatClassAttributesWithValue: async function (sMaterial, oMap) {
    return await module.exports.getCLFNClassForMat(sMaterial, oMap);
  },
};

module.exports = mainLogic;
