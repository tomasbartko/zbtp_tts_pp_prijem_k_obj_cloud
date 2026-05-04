//=========================================
// Klasifikácia pre finálny material metalíza

const FIPR_EF_MET_M = {
  PREDAJNY_NAZOV: "",
  NAZOV_NA_ETIKETU: "",
  MIESTO_VYROBY: "",
  NOMINALNA_HRUBKA: "",
  PRIEMER: "",
  ZREZ_SIRKA: "",
  HMOTNOSTNA_HRUBKA_M: "",
  KOD_VYROBKU: "",
  CUSTOMER_DATA_MET: "",
  ZREZ_REZ_METAL: "",
  ZREZ_METAL_PAR: "",
  ZREZ_KOTUC_ODPOR: "",
  ZREZ_SIRKA_OKRAJA: "",
  ZREZ_SIRKA_STRED: "",
  SPECIFIKACIA_VYROBKU: "",
  TYP_LEPENICA: "",
  MAX_POCET_LEPENIC: "",
  DUTINKA: "",
  PALETA: "",
  ZREZ_PACK_KOTUC: "",
  ZREZ_PACK_NAPAL: "",
  KAPACITA_PALETY: "",
  NAMBER_PACK_LAYER: "",
  CERTIFIKAT: "",
  POCET_TLACE_KOTUC: "",
  POCET_TLACE_PALETA: "",
  ETIKETA_ELEKTRO: "",
  PALETOVA_ETIKETA_ELEKTRO: "",
  PACKING_LIST_ELEKTRO: "",
  HMOTNOST_BALIACI_MATERIAL: "",
  KOD_CHYBY_ODPAD: "",
  ZREZ_PACK_DLZKAK: "",
  ZREZ_PACK_DLZKAK_MIN: "",
  ZREZ_PACK_DLZKAK_MAX: "",
  ZREZ_PACK_DLZKAK_ROZ: "",
  ZOBRAZENIE_KVALITY: "",
  RESISTIVITY_MET: "",
  SIRKA_PALETY: "",
  DLZKA_PALETY: "",
  VYSKA_PALETY: "",
  HMOTNOST: "",
  CUSTOMER_SERIAL_MET: "",
};

//====================================================
// Klasifikácia pre finálny material - veľké rezanie

const FIPR_EF_M = {
  GROUP_OF_FILMS: "",
  PREDAJNY_NAZOV: "",
  MIESTO_VYROBY: "",
  NOMINALNA_HRUBKA: "",
  SIRKA: "",
  PRIEMER: "",
  HMOTNOSTNA_HRUBKA_M: "",
  KOD_VYROBKU: "",
  SPECIFIKACIA_VYROBKU: "",
  KORONA_IN_OUT: "",
  TYP_LEPENICA: "",
  MAX_POCET_LEPENIC: "",
  DUTINKA: "",
  PALETA: "",
  KAPACITA_PALETY: "",
  KAPACITA_VRSTVA: "",
  CERTIFIKAT: "",
  POCET_TLACE_KOTUC: "",
  POCET_TLACE_PALETA: "",
  ETIKETA_ELEKTRO: "",
  PALETOVA_ETIKETA_ELEKTRO: "",
  PACKING_LIST_ELEKTRO: "",
  HMOTNOST_BALIACI_MATERIAL: "",
  KOD_CHYBY_ODPAD: "",
  DLZKA_NAVINU_M: "",
  ZOBRAZIT_BALANC: "",
  BALANC_MINUS2: "",
  BALANC_MINUS: "",
  BALANC_NULA: "",
  BALANC_PLUS: "",
  BALANC_PLUS2: "",
  ZOBRAZENIE_KVALITY: "",
  SIRKA_PALETY: "",
  DLZKA_PALETY: "",
  VYSKA_PALETY: "",
  HMOTNOST: "",
  AUTOMATIC_WEIGHT: "",
  HUSTOTA_15_PERCENT: "",
  REVIZIA: "",
  TTS_CMN: "",
  TM_MAX: "",
  TM_MIN: "",
  ZREZ_PACK_DLZKAK_MAX: "",
  ZREZ_PACK_DLZKAK: "",
  ZREZ_PACK_DLZKAK_MIN: "",
};

const aFIPR_EF_M = [
  { dataModel: "", atributName: "GROUP_OF_FILMS", type: "CHAR" },
  { dataModel: "", atributName: "PREDAJNY_NAZOV", type: "CHAR" },
  { dataModel: "", atributName: "MIESTO_VYROBY", type: "CHAR" },
  { dataModel: "", atributName: "NOMINALNA_HRUBKA", type: "NUM" },
  { dataModel: "", atributName: "SIRKA", type: "NUM" },
  { dataModel: "", atributName: "PRIEMER", type: "NUM" },
  { dataModel: "", atributName: "HMOTNOSTNA_HRUBKA_M", type: "CHAR" },
  { dataModel: "", atributName: "KOD_VYROBKU", type: "CHAR" },
  { dataModel: "", atributName: "SPECIFIKACIA_VYROBKU", type: "CHAR" },
  { dataModel: "", atributName: "KORONA_IN_OUT", type: "CHAR" },
  { dataModel: "", atributName: "TYP_LEPENICA", type: "CHAR" },
  { dataModel: "", atributName: "MAX_POCET_LEPENIC", type: "NUM" },
  { dataModel: "", atributName: "DUTINKA", type: "CHAR" },
  { dataModel: "", atributName: "PALETA", type: "CHAR" },
  { dataModel: "", atributName: "KAPACITA_PALETY", type: "NUM" },
  { dataModel: "", atributName: "KAPACITA_VRSTVA", type: "NUM" },
  { dataModel: "", atributName: "CERTIFIKAT", type: "CHAR" },
  { dataModel: "", atributName: "POCET_TLACE_KOTUC", type: "CHAR" },
  { dataModel: "", atributName: "POCET_TLACE_PALETA", type: "CHAR" },
  { dataModel: "", atributName: "ETIKETA_ELEKTRO", type: "CHAR" },
  { dataModel: "", atributName: "PALETOVA_ETIKETA_ELEKTRO", type: "CHAR" },
  { dataModel: "", atributName: "PACKING_LIST_ELEKTRO", type: "CHAR" },
  { dataModel: "", atributName: "HMOTNOST_BALIACI_MATERIAL", type: "NUM" },
  { dataModel: "", atributName: "KOD_CHYBY_ODPAD", type: "CHAR" },
  { dataModel: "", atributName: "DLZKA_NAVINU_M", type: "NUM" },
  { dataModel: "", atributName: "ZOBRAZIT_BALANC", type: "CHAR" },
  { dataModel: "", atributName: "BALANC_MINUS2", type: "NUM" },
  { dataModel: "", atributName: "BALANC_MINUS", type: "NUM" },
  { dataModel: "", atributName: "BALANC_NULA", type: "NUM" },
  { dataModel: "", atributName: "BALANC_PLUS", type: "NUM" },
  { dataModel: "", atributName: "BALANC_PLUS2", type: "NUM" },
  { dataModel: "", atributName: "ZOBRAZENIE_KVALITY", type: "CHAR" },
  { dataModel: "", atributName: "SIRKA_PALETY", type: "NUM" },
  { dataModel: "", atributName: "DLZKA_PALETY", type: "NUM" },
  { dataModel: "", atributName: "VYSKA_PALETY", type: "NUM" },
  { dataModel: "", atributName: "HMOTNOST", type: "NUM" },
  { dataModel: "", atributName: "AUTOMATIC_WEIGHT", type: "CHAR" },
  { dataModel: "", atributName: "HUSTOTA_15_PERCENT", type: "NUM" },
  { dataModel: "", atributName: "REVIZIA", type: "CHAR" },
  { dataModel: "", atributName: "TTS_CMN", type: "CHAR" },
  { dataModel: "", atributName: "TM_MAX", type: "NUM" },
  { dataModel: "", atributName: "TM_MIN", type: "NUM" },
  { dataModel: "", atributName: "ZREZ_PACK_DLZKAK_MAX", type: "NUM" },
  { dataModel: "", atributName: "ZREZ_PACK_DLZKAK", type: "NUM" },
  { dataModel: "", atributName: "ZREZ_PACK_DLZKAK_MIN", type: "NUM" },
];

//========================================================
// Klasifikácia šarže pre výstupnú šaržu -> veľke rezanie 023

const FIPR_S = {
  POZICIA_VALEC: "",
  KOD_CHYBY: "",
  HMOTNOST: "",
  SIRKA: "",
  DLZKA_NAVINU_S: "",
  HMOTNOSTNA_HRUBKA: "",
  LEPENICA_1: "",
  LEPENICA_2: "",
  PROFIL_VALCA_1: "",
  PROFIL_VALCA_2: "",
  PROFIL_VALCA_3: "",
  PROFIL_VALCA_4: "",
  PROFIL_VALCA_5: "",
  PROFIL_VALCA_6: "",
  MAX_TVRDOST: "",
  MIN_TVRDOST: "",
  X_TVRDOST: "",
  DELTA_TVRDOST: "",
  RAMENO_ZHODU: "",
  CISLO_ZHODU: "",
  JE_PALETA: "",
  JE_SAMPLE_PALETA: "",
  POCET_KOTUCOV: "",
  BALANC: "",
  PORADIE_ZMENY: "",
  ZMENA: "",
  PRIEMER_DUTINKY: "",
  SARZA_POL: "",
  POZNAMKA: "",
  SIRKA_S: "",
  DLZKA_NAVINU: "",
  TERBALANC: "",
  OUR_PROD: "",
  COMPLETE: "",
  UROVEN_VYR: "",
  CUSTOMERN: "",
  SONPN: "",
  HMOTNOST_BRUTTO: "",
  WEIGHT_DATE: "",
  WEIGHT_TIME: "",
  ZMENAW: "",
  VENDORBATCHN: "",
  RAW_ORIGIN: "",
  PALLET_SIZE: "",
  SEPARATNA_PALETA: "",
  METAL_KOTUC_STRANA: "",
};

const aFIPR_S = [
  { dataModel: "RollSide", atributName: "POZICIA_VALEC", type: "CHAR" },
  {
    dataModel: "Quantity",
    atributName: "HMOTNOST",
    type: "DEC",
  }, //ITEM
  { dataModel: "RollWidth", atributName: "SIRKA", type: "DEC" }, //ITEM
  { dataModel: "RollLength", atributName: "DLZKA_NAVINU", type: "DEC" }, //ITEM
  { dataModel: "MassThickness", atributName: "HMOTNOSTNA_HRUBKA", type: "DEC" }, //ITEM
  { dataModel: "Rupture1", atributName: "LEPENICA_1", type: "NUM" }, //ITEM
  { dataModel: "Rupture2", atributName: "LEPENICA_2", type: "NUM" }, //ITEM
  /*   { dataModel: "Rupture3", atributName: "LEPENICA_3", type: "NUM" },
  { dataModel: "Rupture4", atributName: "LEPENICA_4", type: "NUM" },
  { dataModel: "", atributName: "PROFIL_VALCA_1", type: "CHAR" },
  { dataModel: "", atributName: "PROFIL_VALCA_2", type: "CHAR" },
  { dataModel: "", atributName: "PROFIL_VALCA_3", type: "CHAR" },
  { dataModel: "", atributName: "PROFIL_VALCA_4", type: "CHAR" },
  { dataModel: "", atributName: "PROFIL_VALCA_5", type: "CHAR" },
  { dataModel: "", atributName: "PROFIL_VALCA_6", type: "CHAR" }, */
  { dataModel: "RollHardnessMax", atributName: "MAX_TVRDOST", type: "DEC" }, //ITEM
  { dataModel: "RollHardnessMin", atributName: "MIN_TVRDOST", type: "DEC" }, //ITEM
  { dataModel: "RollHardnessX", atributName: "X_TVRDOST", type: "DEC" }, //ITEM
  { dataModel: "RollHardnessDelta", atributName: "DELTA_TVRDOST", type: "DEC" }, //ITEM
  { dataModel: "Operator", atributName: "CISLO_OPERATORA", type: "NUM" }, //HEAD
  { dataModel: "", atributName: "HMOTNOST_PALETA_BRUTTO", type: "DEC" }, //??
  { dataModel: "ErrorCode", atributName: "KOD_CHYBY", type: "CHAR" }, //ITEM
  { dataModel: "ArmNumber", atributName: "RAMENO_ZHODU", type: "DEC" }, //ITEM
  { dataModel: "DropNumber", atributName: "CISLO_ZHODU", type: "CHAR" }, //HEAD
  { dataModel: "IsPalette", atributName: "JE_PALETA", type: "CHAR" }, //??
  {
    dataModel: "IsSamplePalette",
    atributName: "JE_SAMPLE_PALETA",
    type: "CHAR",
  }, //??
  { dataModel: "RollCount", atributName: "POCET_KOTUCOV", type: "NUM" }, //??
  { dataModel: "Balanc", atributName: "BALANC", type: "CHAR" }, //ITEM
  { dataModel: "ShiftChange", atributName: "PORADIE_ZMENY", type: "CHAR" }, //HEAD
  { dataModel: "RangeWorkers", atributName: "ZMENA", type: "CHAR" }, //HEAD
  { dataModel: "CoreDiameter", atributName: "PRIEMER_DUTINKY", type: "DEC" }, //??

  //{ dataModel: "EntryMaterial", atributName: "MATERIAL_POL", type: "NUM" }, //ITEM
  { dataModel: "EntryBatch", atributName: "SARZA_POL", type: "NUM" }, //ITEM
  { dataModel: "Note", atributName: "POZNAMKA", type: "CHAR" }, //ITEM
  { dataModel: "RollWidth", atributName: "SIRKA_S", type: "DEC" }, //ITEM
  { dataModel: "RollLength", atributName: "DLZKA_NAVINU_S", type: "DEC" }, //ITEM
  { dataModel: "", atributName: "TERBALANC", type: "CHAR" }, //??
  { dataModel: "IsOurProd", atributName: "OUR_PROD", type: "CHAR" }, //??
  { dataModel: "IsComplete", atributName: "COMPLETE", type: "CHAR" }, //??
  { dataModel: "ProductionLevel", atributName: "UROVEN_VYR", type: "CHAR" }, //ITEM
  { dataModel: "", atributName: "CUSTOMERN", type: "CHAR" }, //??
  { dataModel: "", atributName: "SONPN", type: "CHAR" }, //??
  { dataModel: "WeightBrutto", atributName: "HMOTNOST_BRUTTO", type: "DEC" }, //??
  { dataModel: "WeightDate", atributName: "WEIGHT_DATE", type: "DATE" }, //??
  { dataModel: "WeighTime", atributName: "WEIGHT_TIME", type: "TIME" }, //??
  { dataModel: "", atributName: "ZMENAW", type: "CHAR" }, //??
  { dataModel: "", atributName: "VENDORBATCHN", type: "CHAR" }, //??
  { dataModel: "", atributName: "RAW_ORIGIN", type: "CHAR" }, //??
  { dataModel: "", atributName: "PALLET_SIZE", type: "CHAR" }, //??
  {
    dataModel: "IsSeparatePalette",
    atributName: "SEPARATNA_PALETA",
    type: "CHAR",
  }, //??
  // { dataModel: "RollSide", atributName: "METAL_KOTUC_STRANA", type: "CHAR" }, //ITEM
];

//========================================================
// Klasifikácia šarže pre vstupný kotuč - veľke rezanie

const SFPR_EF_S = {
  PORADIE_ZMENY: "",
  ZMENA: "",
  POZICIA_VALEC: "",
  SIRKA_S: "",
  DLZKA_NAVINU: "",
  X_TVRDOST: "",
  KOD_CHYBY: "",
  SERIAL_NUMBER: "",
  SARZA_POL: "",
  UROVEN_VYR: "",
  CISLO_ZHODU: "", //nove
};

const aSFPR_EF_S = [
  { dataModel: "ShiftChange", atributName: "PORADIE_ZMENY", type: "CHAR" },
  { dataModel: "RangeWorkers", atributName: "ZMENA", type: "CHAR" },
  { dataModel: "RollSide", atributName: "POZICIA_VALEC", type: "CHAR" },
  { dataModel: "RollWidth_S", atributName: "SIRKA_S", type: "DEC" },
  { dataModel: "RollLength", atributName: "DLZKA_NAVINU", type: "DEC" },
  { dataModel: "RollHardness_X", atributName: "X_TVRDOST", type: "DEC" },
  { dataModel: "ErrorCode", atributName: "KOD_CHYBY", type: "CHAR" },
  { dataModel: "ErrorCode", atributName: "SERIAL_NUMBER", type: "DEC" },
  { dataModel: "EntryBatch", atributName: "SARZA_POL", type: "DEC" },
  { dataModel: "ProductionLevel", atributName: "UROVEN_VYR", type: "CHAR" },
  { dataModel: "DropNumber", atributName: "CISLO_ZHODU", type: "CHAR" },
];

//========================================================
// Klasifikácia šarže pre vstupný kotuč - metalíza

const SFPR_EF_MET_S = {
  MACHINE_MET: "",
  PORADIE_ZMENY: "",
  ZMENA: "",
  OPERATOR_MET: "",
  SIRKA_S: "",
  DLZKA_NAVINU: "",
  TIENIACA_TRUBICA: "",
  TEMPLATE_NUMBER_MET: "",
  DEFECT_CODE_MET: "",
  POZICIA_VALEC: "",
  SARZA_POL: "",
  UROVEN_VYR: "",
  CISLO_ZHODU: "",
};

const aSFPR_EF_MET_S = [
  { dataModel: "Machine", atributName: "MACHINE_MET", type: "CHAR" }, //opraviT
  { dataModel: "ShiftChange", atributName: "PORADIE_ZMENY", type: "NUM" },
  { dataModel: "RangeWorkers", atributName: "ZMENA", type: "CHAR" },
  { dataModel: "Operator", atributName: "OPERATOR_MET", type: "CHAR" },
  { dataModel: "RollWidth_S", atributName: "SIRKA_S", type: "DEC" },
  { dataModel: "RollLength", atributName: "DLZKA_NAVINU", type: "DEC" },
  { dataModel: "", atributName: "TIENIACA_TRUBICA", type: "CHAR" },
  { dataModel: "", atributName: "TEMPLATE_NUMBER_MET", type: "CHAR" },
  { dataModel: "ErrorCode", atributName: "DEFECT_CODE_MET", type: "CHAR" },
  { dataModel: "RollSide", atributName: "POZICIA_VALEC", type: "CHAR" },
  { dataModel: "EntryBatch", atributName: "SARZA_POL", type: "NUM" }, // Opravit
  { dataModel: "ProductionLevel", atributName: "UROVEN_VYR", type: "CHAR" },
  { dataModel: "DropNumber", atributName: "CISLO_ZHODU", type: "CHAR" },

  //  { dataModel: "RollSide", atributName: "METAL_KOTUC_STRANA", type: "CHAR" },
];

//========================================================
// Klasifikácia šarže pre vstupný kotuč - veľke rezanie

const oBatchClassAttributeSemi = {
  MACHINE_MET: "",
  PORADIE_ZMENY: "",
  ZMENA: "",
  OPERATOR_MET: "",
  SIRKA_S: "",
  DLZKA_NAVINU: "",
  TIENIACA_TRUBICA: "",
  TEMPLATE_NUMBER_MET: "",
  DEFECT_CODE_MET: "",
  POZICIA_VALEC: "",
  SARZA_POL: "",
  UROVEN_VYR: "",
};

const aBatchClassAttributeSemi = [
  { dataModel: "Machine", atributName: "MACHINE_MET", type: "CHAR" },
  { dataModel: "ShiftChange", atributName: "PORADIE_ZMENY", type: "CHAR" },
  { dataModel: "RangeWorkers", atributName: "ZMENA", type: "CHAR" },
  { dataModel: "Operator", atributName: "OPERATOR_MET", type: "CHAR" },
  { dataModel: "RollWidth_S", atributName: "SIRKA_S", type: "DEC" },
  { dataModel: "RollLength", atributName: "DLZKA_NAVINU", type: "DEC" },
  { dataModel: "", atributName: "TIENIACA_TRUBICA", type: "CHAR" },
  { dataModel: "", atributName: "TEMPLATE_NUMBER_MET", type: "CHAR" },
  { dataModel: "", atributName: "DEFECT_CODE_MET", type: "CHAR" },
  { dataModel: "RollSide", atributName: "POZICIA_VALEC", type: "CHAR" },
  { dataModel: "EntryBatch", atributName: "SARZA_POL", type: "NUM" },
  { dataModel: "ProductionLevel", atributName: "UROVEN_VYR", type: "CHAR" },
];

const O_CLAS_KZM = {
  AUTOODPAD: "",
  ZOBR_HMOTNHRUBKU: "",
  ZOBR_BALANC: "",
  ZOBR_QMUDAJE: "",
  POZAD_SAMPLE: "",
  TYP_BALENIA: "",
  ETIKETA_ELEKTRO: "",
  ETIKETA_BOPP: "",
  PALETOVA_ETIKETA_ELEKTRO: "",
  PALETOVA_ETIKETA_BOPP: "",
  PACKING_LIST_ELEKTRO: "",
  PACKING_LIST_BOPP: "",
  POCET_TLACE_KOTUC: "",
  POCET_TLACE_PALETA: "",
  KORONA_IN_OUT: "",
  MIESTO_VYROBY: "",
  PREDAJNY_NAZOV_EF: "",
  PREDAJNY_NAZOV_BOPP: "",
  KOD_VYROBKU: "",
  KOD_SPECIFIKACIE: "",
  CERTIFIKAT: "",
  DUTINKA: "",
  DUTINKAT: "",
  TYP_LEPENICA: "",
  OZNACENIE_KONCA_FOLIE: "",
  LOKALNE_OZNACENIE_MATERIALU: "",
  PMI_SPECIFIKACIA: "",
  VYROBNA_LINKA: "",
  ZREZ_REZ_METAL: "",
  ZREZ_METAL_PAR: "",
  CUSTOM_DATA: "",
  NAZOV_NA_ETIKETU: "",
  KUPNEZMLUVY: "",
  PM_DIM_STATUS: "",
  KOTUC_HMOTNOST: "",
  KOTUC_HMOTNOSTU: "",
  SIRKA: "",
  SIRKAU: "",
  KOTUC_NAPALETU: "",
  KOTUC_NAPALETUU: "",
  POCET_SAMPLE: "",
  POCET_SAMPLEU: "",
  NOMINALNA_HRUBKA: "",
  NOMINALNA_HRUBKAU: "",
  KORONA: "",
  KORONAU: "",
  DLZKA_NAVINU_M: "",
  DLZKA_NAVINU_MU: "",
  BALANC_MINUS: "",
  BALANCU: "",
  BALANC_NULA_1: "",
  BALANC_NULA_2: "",
  BALANC_PLUS: "",
  HMOTNOST_BALIACI_MATERIAL: "",
  HMOTNOST_BALIACI_MATERIALU: "",
  MAX_POCET_LEPENIC: "",
  KAPACITA_PALETY: "",
  KAPACITA_PALETYU: "",
  HRUBKA: "",
  HRUBKAU: "",
  PALETA: "",
  PALETAT: "",
  VYSKA_PALETY: "",
  PALETAU: "",
  DLZKA_PALETY: "",
  SIRKA_PALETY: "",
  DLZKA: "",
  DLZKAU: "",
  PRIEMER: "",
  PRIEMERU: "",
  SIRKA_ZAKLADNEHO_VALCA: "",
  SIRKA_ZAKLADNEHO_VALCAU: "",
  ZREZ_KOTUC_ODPOR: "",
  ZREZ_SIRKA_OKRAJA: "",
  ZREZ_SIRKA: "",
  ZREZ_PACK_NAPAL: "",
  ZREZ_PACK_KOTUC: "",
  ZREZ_PACK_DLZKAK: "",
  ZREZ_PACK_DLZKAK_MIN: "",
  ZREZ_PACK_DLZKAK_MAX: "",
  ZREZ_PACK_DLZKAK_ROZ: "",
  PRIEMER_DUTINKY: "",
  DELTA_THICK_FROM: "",
  DELTA_THICK_TO: "",
};

// trieda 001 pre mat. veľke rezanie
const SFPR_EF_M = {
  VYROBNA_LINKA: "",
  HRUBKA: "",
  SIRKA_ZAKLADNEHO_VALCA: "",
  DLZKA: "",
  KORONA: "",
  SPECIFIKACIA_VYROBKU: "",
  ETIKETA_ELEKTRO: "",
  HMOTNOSTNA_HRUBKA_M: "",
  ZOBRAZENIE_KVALITY: "",
  AUTOMATIC_WEIGHT: "",
  SIRKA: "",
  ET: "",
  HUSTOTA_15_PERCENT: "",
};

module.exports = {
  O_CLAS_KZM,

  oBatchClassAttributeSemi,
  aBatchClassAttributeSemi,

  SFPR_EF_S,
  aSFPR_EF_S,

  FIPR_EF_M,
  aFIPR_EF_M,

  FIPR_EF_MET_M,

  SFPR_EF_M,

  SFPR_EF_MET_S,
  aSFPR_EF_MET_S,

  FIPR_S,
  aFIPR_S,
};
