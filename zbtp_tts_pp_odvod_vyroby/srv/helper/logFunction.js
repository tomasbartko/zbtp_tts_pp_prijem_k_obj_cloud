const {
  createLog,
  deleteLog,
  deleteLogAll,
  deleteLogUniq,
  createLogLock,
  createLogRezanie,
  updateLog,
  buildODataFilter,
  updateLogPaleta,
  updateLogPaletaData,
  callOData2_0,
} = require("../helper/commonFunction");
const { getService } = require("../helper/serviceManager");
const mainLogic = require("../logic/logic");

module.exports = {
  /*Custom business objects---------------------------------------------------------------------------------------------*/

  /*Rezanie------------------------------------------------------------*/
  logRezanie: async function (data) {
    //zmeniť názvy v BO

    const logData = {
      CutID: data.CutID, // String(10)
      CutType: data.CutType || "", // String(1), default "A"
      CutState: data.CutState || "", // String(1), default "B"
      IsCuttingCancelled: data.IsCuttingCancelled || false, // Boolean
      IsCuttingCancellationDoc: data.IsCuttingCancellationDoc || false, // Boolean
      StornoDocumentNumber: data.StornoDocumentNumber || "", // String(10)
      Plant: data.Plant || "", // String(4)
      Operator: data.Operator || "", // String(10)
      EntryMaterial: data.EntryMaterial || "", // String(18)
      EntryBatch: data.EntryBatch || "", // String(10)
      DropNumber: data.DropNumber || "", // String(1)
      ShiftChange: data.ShiftChange || "", // String(1)
      RangeWorkers: data.RangeWorkers || "", // String(40)
      Machine: data.Machine || "", // String(10)
      CuttingStation: data.CuttingStation || "", // String(20)
      Waste: data.CutType === "M" ? "0" : String(data.Waste || "0"), // Decimal(13,3) → String
      WasteUnit: data.WasteUnit || "", // String(3)
      VarCutLengthIndic: data.VarCutLengthIndic || false, // Boolean
      ReelLength: String(data.ReelLength || "0"), // Decimal(13,3) → String
      ReelLengthUnit: data.ReelLengthUnit || "", // String(3)
      IsCuttingWithoutLog: data.NoPostPerform || false, // Boolean
      UnusableWasteWeight:
        data.CutType === "M" ? String(data.Waste || "0") : "0", // Decimal(13,3) → String
      LeftMarginWidth: String(data.LeftMarginWidth || "0"), // Decimal(13,3) → String
      EWMWarehouse: data.EWMWarehouse,
      EWMStorageBinIN: data.EWMStorageBinIN,
      EWMStorageTypeIN: data.EWMStorageTypeIN,
      EWMStorageBinOUT: data.EWMStorageBinOUT,
      EWMStorageTypeOUT: data.EWMStorageTypeOUT,
    };

    const result = await createLogRezanie(
      "YY1_REZ_REZANIE_CDS_0001",
      "YY1_REZ_REZANIE",
      logData,
    );
    return result;
  },
  getLogRezanie: async function (sCutID) {
    const api = await getService("YY1_REZ_REZANIE_CDS_0001");
    const { YY1_REZ_REZANIE } = api.entities;

    return await api.run(
      SELECT.from(YY1_REZ_REZANIE).where({
        CutID: sCutID,
      }),
    );
  },
  getLogsRezanie: async function (param) {
    const api = await getService("YY1_REZ_REZANIE_CDS_0001");
    const { YY1_REZ_REZANIE } = api.entities;

    const conditions = [];

    if (param.CutID) {
      conditions.push("CutID =");
      conditions.push(param.CutID);
    } else {
      if (param.CutIDs && param.CutIDs.length) {
        conditions.push(`CutID in`);
        conditions.push(param.CutIDs);
      }

      if (param.DateFrom && param.DateTo) {
        const modDateFrom = param.DateFrom + ".000Z";
        const modDateTo = param.DateTo + ".000Z";

        if (conditions.length) {
          conditions.push(
            `and SAP_CreatedDateTime >=`,
            modDateFrom,
            `and SAP_CreatedDateTime <=`,
            modDateTo,
          );
        } else {
          conditions.push(
            `SAP_CreatedDateTime >=`,
            modDateFrom,
            `and SAP_CreatedDateTime <=`,
            modDateTo,
          );
        }
      }

      if (param.CutType) {
        const cutTypeArray = param.CutType.includes(",")
          ? param.CutType.split(",")
          : [param.CutType];

        if (conditions.length) conditions.push(`and CutType in`);
        conditions.push(cutTypeArray);
      }
    }

    // voláme .where s rozbaleným poľom (AND medzi objektmi)
    return await api.run(SELECT.from(YY1_REZ_REZANIE).where(...conditions));
  },

  deleteLogRezanie(req, param) {
    const api = "YY1_REZ_REZANIE_CDS_0001";
    const entita = "YY1_REZ_REZANIE";
    const filter = buildODataFilter(param);

    return deleteLog(api, entita, filter, req);
  },

  updateLogRezanie(data, oCompletData) {
    const filterData = {
      CutID: data.CutID,
    };
    const filter = buildODataFilter(filterData);

    const logData = oCompletData
      ? oCompletData
      : {
          CutID: data.CutID, // String(10)
          CutType: data.CutType || "", // String(1), default "A"
          CutState: data.CutState || "", // String(1), default "B"
          IsCuttingCancelled: data.IsCuttingCancelled || false, // Boolean
          IsCuttingCancellationDoc: data.IsCuttingCancellationDoc || false, // Boolean
          StornoDocumentNumber: data.StornoDocumentNumber || "", // String(10)
          Plant: data.Plant || "", // String(4)
          Operator: data.Operator || "", // String(10)
          EntryMaterial: data.EntryMaterial || "", // String(18)
          EntryBatch: data.EntryBatch || "", // String(10)
          DropNumber: data.DropNumber || "", // String(1)
          ShiftChange: data.ShiftChange || "", // String(1)
          RangeWorkers: data.RangeWorkers || "", // String(40)
          Machine: data.Machine || "", // String(10)
          CuttingStation: data.CuttingStation || "", // String(20)
          Waste: String(data.Waste || "0"), // Decimal(13,3) → String
          WasteUnit: data.WasteUnit || "", // String(3)
          VarCutLengthIndic: data.VarCutLengthIndic || false, // Boolean
          ReelLength: String(data.ReelLength || "0"), // Decimal(13,3) → String
          ReelLengthUnit: data.ReelLengthUnit || "", // String(3)
          IsCuttingWithoutLog: data.IsCuttingWithoutLog || false, // Boolean
          UnusableWasteWeight: String(data.UnprocessableWaste || "0"), // Decimal(13,3) → String
          LeftMarginWidth: String(data.LeftMarginWidth || "0"), // Decimal(13,3) → String
          EWMWarehouse: data.EWMWarehouse,
          EWMStorageBinIN: data.EWMStorageBinIN,
          EWMStorageTypeIN: data.EWMStorageTypeIN,
          EWMStorageBinOUT: data.EWMStorageBinOUT,
          EWMStorageTypeOUT: data.EWMStorageTypeOUT,
        };

    return updateLog(
      "YY1_REZ_REZANIE_CDS_0001",
      "YY1_REZ_REZANIE",
      filter,
      logData,
    );
  },
  saveLogRezanie: async function (data, isUpdate = false) {
    const service = "YY1_REZ_REZANIE_CDS_0001";
    const entity = "YY1_REZ_REZANIE";

    // Základné dáta
    const logData = {
      CutID: data.CutID,
      CutType: data.CutType || "",
      CutState: data.CutState || "",
      IsCuttingCancelled: data.IsCuttingCancelled || false,
      IsCuttingCancellationDoc: data.IsCuttingCancellationDoc || false,
      StornoDocumentNumber: data.StornoDocumentNumber || "",
      Plant: data.Plant || "",
      Operator: data.Operator || "",
      EntryMaterial: data.EntryMaterial || "",
      EntryBatch: data.EntryBatch || "",
      DropNumber: data.DropNumber || "",
      ShiftChange: data.ShiftChange || "",
      RangeWorkers: data.RangeWorkers || "",
      Machine: data.Machine || "",
      CuttingStation: data.CuttingStation || "",
      Waste: data.CutType === "M" ? "0" : String(data.Waste ?? "0"), // ak je metalizácia, vždy 0
      WasteUnit: data.WasteUnit || "",
      VarCutLengthIndic: data.VarCutLengthIndic || false,
      ReelLength: String(data.ReelLength ?? "0"),
      ReelLengthUnit: data.ReelLengthUnit || "",
      IsCuttingWithoutLog: data.IsCuttingWithoutLog || false,
      UnusableWasteWeight:
        data.CutType === "M"
          ? String(data.Waste ?? "0")
          : String(data.UnprocessableWaste ?? "0"),
      LeftMarginWidth: String(data.LeftMarginWidth ?? "0"),
      EWMWarehouse: data.EWMWarehouse || "",
      EWMStorageBinIN: data.EWMStorageBinIN || "",
      EWMStorageTypeIN: data.EWMStorageTypeIN || "",
      EWMStorageBinOUT: data.EWMStorageBinOUT || "",
      EWMStorageTypeOUT: data.EWMStorageTypeOUT || "",
    };

    if (isUpdate) {
      const filter = buildODataFilter({ CutID: data.CutID });
      return updateLog(service, entity, filter, logData);
    } else {
      return await createLogRezanie(service, entity, logData);
    }
  },

  /*Kotúče rezania------------------------------------------------------------*/
  logKotuceRezania: async function (data) {
    //zmeniť názvy v BO
    const logData = {
      CutID: data.CutID,
      ArmNumber: data.ArmNumber || "0",
      ManufacturingOrder: data.ManufacturingOrder || "",
      FinalMaterial: data.FinalMaterial || "",
      OperationCode: data.OperationCode || "",
      ErrorCode: data.ErrorCode || "",
      Sample: data.Sample || false,
      CreateControlBatch: data.CreateControlBatch || true,
      ControlBatchID: data.ControlBatchID || "",
      Quantity: String(data.Quantity || "0"), // Decimal → String
      QuantityUnit: data.QuantityUnit || "KG",
      RollLength: String(data.RollLength || "0"), // Decimal → String
      RollLengthUnit: data.RollLengthUnit || "",
      RollWidth: String(data.RollWidth || "0"), // Decimal → String
      RollWidthUnit: data.RollWidthUnit || "",
      MassThickness: String(data.MassThickness || "0"), // Decimal → String
      MassThicknessUnit: data.MassThicknessUnit || "",
      Rupture1: String(data.Rupture1 || "0"), // Decimal → String
      Rupture2: String(data.Rupture2 || "0"), // Decimal → String
      RuptureUnit: data.RuptureUnit || "",
      Balanc: data.Balanc || "",
      Note: data.Note || "",
      HandlingUnit: data.HandlingUnit || "",
      RollHardnessMax: String(data.RollHardnessMax || "0"), // Decimal → String
      RollHardnessMin: String(data.RollHardnessMin || "0"), // Decimal → String
      RollHardnessX: String(data.RollHardnessX || "0"), // Decimal → String
      RollHardnessDelta: String(data.RollHardnessDelta || "0"), // Decimal → String
      RollHardnessMaxUnit: data.RollHardnessMaxUnit || "",
      RollSide: data.RollSide || "",
      SemiProduct: data.SemiProduct || false,
      PairRoll: data.PairRoll || "",
      ManufacturingOrderPack: data.ManufacturingOrder || "",
      //PackID: data.PackID || "0",
      PackID: data.PackID || "0",
      SemiProductCharg: data.SemiProductCharg || "",
      WasteWeight: String(data.WasteWeight || "0"), // Decimal → String
      YellowLabel: data.YellowLabel || false,
      DeltaThickness: String(data.DeltaThickness || "0"), // Decimal → String
      MicrometricThickness: String(data.MicrometricThickness || "0"), // Decimal → String
      CoreWeight: String(data.CoreWeight || "0"), // Decimal → String
      IsCuttingCancelled: data.IsCuttingCancelled || false,
      IsCuttingCancellationDoc: data.IsCuttingCancellationDoc || false,
      CutState: data.CutState || "",
      FinalBatch: data.FinalBatch || "",
      MaterialDocument: data.MaterialDocument || "",
      MaterialDocumentYear: data.MaterialDocumentYear || "",
      ConfirmationGroup: data.ConfirmationGroup || "",
      ConfirmationCount: data.ConfirmationCount || "",
      DropDuringCurrentCut: data.DropDuringCurrentCut || false,
      MoveID: data.MoveID || "",
      WMMaterialDocument: data.WMMaterialDocument || "",
      WMMaterialDocumentYear: data.WMMaterialDocumentYear || "",
      StockOrderID: data.StockOrderID || "",
    };
    const result = await createLog(
      "YY1_REZ_REZANIE_KOTUCE_CDS_0001",
      "YY1_REZ_REZANIE_KOTUCE",
      logData,
    );

    return result;
  },
  getLogKotuceRezania: async function (sCutID) {
    const api = await getService("YY1_REZ_REZANIE_KOTUCE_CDS_0001");
    const { YY1_REZ_REZANIE_KOTUCE } = api.entities;

    return await api.run(
      SELECT.from(YY1_REZ_REZANIE_KOTUCE).where({ CutID: sCutID }),
    );
  },
  getLogsKotuceRezania: async function (aCutID) {
    const api = await getService("YY1_REZ_REZANIE_KOTUCE_CDS_0001");
    const { YY1_REZ_REZANIE_KOTUCE } = api.entities;

    return await api.run(
      SELECT.from(YY1_REZ_REZANIE_KOTUCE).where({ CutID: { in: aCutID } }),
    );
  },
  getLogsKotuceRezaniaWhere: async function (oWhere) {
    const api = await getService("YY1_REZ_REZANIE_KOTUCE_CDS_0001");
    const { YY1_REZ_REZANIE_KOTUCE } = api.entities;

    return await api.run(SELECT.from(YY1_REZ_REZANIE_KOTUCE).where(oWhere));
  },

  deleteKotuceRezania(req, param) {
    const api = "YY1_REZ_REZANIE_KOTUCE_CDS_0001";
    const entita = "YY1_REZ_REZANIE_KOTUCE";
    const filter = buildODataFilter(param);

    return deleteLogAll(api, entita, param, req);
  },
  updateLogKotuceRezania(data) {
    const filterData = {
      CutID: data.CutID,
      ArmNumber: data.ArmNumber,
      FinalBatch: data.FinalBatch,
    };
    const filter = buildODataFilter(filterData);

    const logData = {
      CutID: data.CutID,
      ArmNumber: data.ArmNumber || "",
      ManufacturingOrder: data.ManufacturingOrder || "",
      FinalMaterial: data.FinalMaterial || "",
      OperationCode: data.OperationCode || "",
      ErrorCode: data.ErrorCode || "",
      Sample: data.Sample || false,
      CreateControlBatch: data.CreateControlBatch || true,
      ControlBatchID: data.ControlBatchID || "",
      Quantity: String(data.Quantity || "0"), // Decimal → String
      QuantityUnit: data.QuantityUnit || "",
      RollLength: String(data.RollLength || "0"), // Decimal → String
      RollLengthUnit: data.RollLengthUnit || "M",
      RollWidth: String(data.RollWidth || "0"), // Decimal → String
      RollWidthUnit: data.RollWidthUnit || "MM",
      MassThickness: String(data.MassThickness || "0"), // Decimal → String
      MassThicknessUnit: data.MassThicknessUnit || "",
      Rupture1: String(data.Rupture1 || "0"), // Decimal → String
      Rupture2: String(data.Rupture2 || "0"), // Decimal → String
      RuptureUnit: data.RuptureUnit || "M",
      Balanc: data.Balanc || "",
      Note: data.Note || "",
      HandlingUnit: data.HandlingUnit || "",
      RollHardnessMax: String(data.RollHardnessMax || "0"), // Decimal → String
      RollHardnessMin: String(data.RollHardnessMin || "0"), // Decimal → String
      RollHardnessX: String(data.RollHardnessX || "0"), // Decimal → String
      RollHardnessDelta: String(data.RollHardnessDelta || "0"), // Decimal → String
      RollHardnessMaxUnit: data.RollHardnessMaxUnit || "",
      RollSide: data.RollSide || "",
      SemiProduct: data.SemiProduct || false,
      PairRoll: data.PairRoll || "",
      ManufacturingOrderPack: data.ManufacturingOrderPack || "",
      PackID: data.PackID || "0",
      SemiProductCharg: data.SemiProductCharg || "",
      WasteWeight: String(data.WasteWeight || "0"), // Decimal → String
      YellowLabel: data.YellowLabel || false,
      DeltaThickness: String(data.DeltaThickness || "0"), // Decimal → String
      MicrometricThickness: String(data.MicrometricThickness || "0"), // Decimal → String
      CoreWeight: String(data.CoreWeight || "0"), // Decimal → String
      IsCuttingCancelled: data.IsCuttingCancelled || false,
      IsCuttingCancellationDoc: data.IsCuttingCancellationDoc || false,
      CutState: data.CutState || "",
      FinalBatch: data.FinalBatch || "",
      MaterialDocument: data.MaterialDocument || "",
      MaterialDocumentYear: data.MaterialDocumentYear || "",
      ConfirmationGroup: data.ConfirmationGroup || "",
      ConfirmationCount: data.ConfirmationCount || "",
      DropDuringCurrentCut: data.DropDuringCurrentCut || false,
      MoveID: data.MoveID || "",
      WMMaterialDocument: data.WMMaterialDocument || "",
      WMMaterialDocumentYear: data.WMMaterialDocumentYear || "",
      StockOrderID: data.StockOrderID || "",
    };

    return updateLog(
      "YY1_REZ_REZANIE_KOTUCE_CDS_0001",
      "YY1_REZ_REZANIE_KOTUCE",
      filter,
      logData,
    );
  },
  saveLogKotuceRezania: async function (data, isUpdate = false) {
    const service = "YY1_REZ_REZANIE_KOTUCE_CDS_0001";
    const entity = "YY1_REZ_REZANIE_KOTUCE";

    const filter = buildODataFilter({
      CutID: data.CutID,
      ArmNumber: data.ArmNumber,
      FinalBatch: data.FinalBatch,
    });

    const logData = {
      CutID: data.CutID,
      ArmNumber: data.ArmNumber || "0",
      ManufacturingOrder: data.ManufacturingOrder || "",
      FinalMaterial: data.FinalMaterial || "",
      OperationCode: data.OperationCode || "",
      ErrorCode: data.ErrorCode || "",
      Sample: data.Sample || false,
      CreateControlBatch: data.CreateControlBatch ?? true,
      ControlBatchID: data.ControlBatchID || "",
      Quantity: String(data.Quantity ?? "0"),
      QuantityUnit: data.QuantityUnit || "KG",
      RollLength: String(data.RollLength ?? "0"),
      RollLengthUnit: data.RollLengthUnit || "M",
      RollWidth: String(data.RollWidth ?? "0"),
      RollWidthUnit: data.RollWidthUnit || "MM",
      MassThickness: String(data.MassThickness ?? "0"),
      MassThicknessUnit: data.MassThicknessUnit || "",
      Rupture1: String(data.Rupture1 ?? "0"),
      Rupture2: String(data.Rupture2 ?? "0"),
      RuptureUnit: data.RuptureUnit || "M",
      Balanc: data.Balanc || "",
      Note: data.Note || "",
      HandlingUnit: data.HandlingUnit || "",
      RollHardnessMax: String(data.RollHardnessMax ?? "0"),
      RollHardnessMin: String(data.RollHardnessMin ?? "0"),
      RollHardnessX: String(data.RollHardnessX ?? "0"),
      RollHardnessDelta: String(data.RollHardnessDelta ?? "0"),
      RollHardnessMaxUnit: data.RollHardnessMaxUnit || "",
      RollSide: data.RollSide || "",
      SemiProduct: data.SemiProduct || false,
      PairRoll: data.PairRoll || "",
      ManufacturingOrderPack:
        data.ManufacturingOrderPack || data.ManufacturingOrder || "",
      PackID: data.PackID || "",
      SemiProductCharg: data.SemiProductCharg || "",
      WasteWeight: String(data.WasteWeight ?? "0"),
      YellowLabel: data.YellowLabel || false,
      DeltaThickness: String(data.DeltaThickness ?? "0"),
      MicrometricThickness: String(data.MicrometricThickness ?? "0"),
      CoreWeight: String(data.CoreWeight ?? "0"),
      IsCuttingCancelled: data.IsCuttingCancelled || false,
      IsCuttingCancellationDoc: data.IsCuttingCancellationDoc || false,
      CutState: data.CutState || "",
      FinalBatch: data.FinalBatch || "",
      MaterialDocument: data.MaterialDocument || "",
      MaterialDocumentYear: data.MaterialDocumentYear || "",
      ConfirmationGroup: data.ConfirmationGroup || "",
      ConfirmationCount: data.ConfirmationCount || "",
      DropDuringCurrentCut: data.DropDuringCurrentCut || false,
      MoveID: data.MoveID || "",
      WMMaterialDocument: data.WMMaterialDocument || "",
      WMMaterialDocumentYear: data.WMMaterialDocumentYear || "",
      StockOrderID: data.StockOrderID || "",
      EntryMaterial: data.EntryMaterial || "",
      EntryBatch: data.EntryBatch || "",
    };

    if (isUpdate) {
      return updateLog(service, entity, filter, logData);
    } else {
      return await createLog(service, entity, logData);
    }
  },
  /*Zakázky rezania------------------------------------------------------------*/
  logZakazka: async function (data) {
    //zmeniť názvy v BO
    const logData = {
      CutID: data.CutID, // String(10)
      ManufacturingOrder: data.ManufacturingOrder, // String(12)
      IsCuttingCancelled: data.IsCuttingCancelled || false, // Boolean
      IsCuttingCancellationDoc: data.IsCuttingCancellationDoc || false, // Boolean
      CutState: data.CutState,
      Material: data.Material,
      Waste: String(data.Waste), // Decimal(13,3) → String
      WasteUnit: data.WasteUnit, // String(3)
      ConfirmationGroup: data.ConfirmationGroup, // String(10)
      ConfirmationCount: data.ConfirmationCount, // String(8)
      UnusableWasteWeight: String(data.UnusableWasteWeight), // Decimal(13,3) → Strin
    };
    const result = await createLog(
      "YY1_REZ_ZAKAZKY_CDS_0001",
      "YY1_REZ_ZAKAZKY",
      logData,
    );
    return result;
  },
  getLogZakazka: async function (sCutID) {
    const api = await getService("YY1_REZ_ZAKAZKY_CDS_0001");
    const { YY1_REZ_ZAKAZKY } = api.entities;

    return await api.run(SELECT.from(YY1_REZ_ZAKAZKY).where({ CutID: sCutID }));
  },
  getLogsZakazka: async function (aCutID) {
    const api = await getService("YY1_REZ_ZAKAZKY_CDS_0001");
    const { YY1_REZ_ZAKAZKY } = api.entities;

    return await api.run(
      SELECT.from(YY1_REZ_ZAKAZKY).where({ CutID: { in: aCutID } }),
    );
  },
  getLogZakazkaAll: async function (param) {
    const api = await getService("YY1_REZ_ZAKAZKY_CDS_0001");
    const { YY1_REZ_ZAKAZKY } = api.entities;

    return await api.run(SELECT.from(YY1_REZ_ZAKAZKY).where(param));
  },
  deleteLogZakazka(req, param) {
    const api = "YY1_REZ_ZAKAZKY_CDS_0001";
    const entita = "YY1_REZ_ZAKAZKY";
    const filter = buildODataFilter(param);

    return deleteLog(api, entita, filter, req);
  },
  updateLogZakazka(data) {
    const filterData = {
      CutID: data.CutID,
      ManufacturingOrder: data.ManufacturingOrder,
    };

    const logData = {
      CutID: data.CutID, // String(10)
      ManufacturingOrder: data.ManufacturingOrder, // String(12)
      IsCuttingCancelled: data.IsCuttingCancelled || false, // Boolean
      IsCuttingCancellationDoc: data.IsCuttingCancellationDoc || false, // Boolean
      CutState: data.CutState,
      Material: data.Material,
      Waste: String(data.Waste), // Decimal(13,3) → String
      WasteUnit: data.WasteUnit, // String(3)
      ConfirmationGroup: data.ConfirmationGroup, // String(10)
      ConfirmationCount: data.ConfirmationCount, // String(8)
      UnusableWasteWeight: String(data.UnusableWasteWeight), // Decimal(13,3) → Strin
    };
    const filter = buildODataFilter(filterData);

    return updateLog(
      "YY1_REZ_ZAKAZKY_CDS_0001",
      "YY1_REZ_ZAKAZKY",
      filter,
      logData,
    );
  },
  saveLogZakazka: async function (data, isUpdate = false) {
    const service = "YY1_REZ_ZAKAZKY_CDS_0001";
    const entity = "YY1_REZ_ZAKAZKY";

    const filter = buildODataFilter({
      CutID: data.CutID,
      ManufacturingOrder: data.ManufacturingOrder,
    });

    const logData = {
      CutID: data.CutID || "",
      ManufacturingOrder: data.ManufacturingOrder || "",
      IsCuttingCancelled: data.IsCuttingCancelled || false,
      IsCuttingCancellationDoc: data.IsCuttingCancellationDoc || false,
      CutState: data.CutState || "",
      Material: data.Material || "",
      Waste: String(data.Waste ?? "0"), // Decimal(13,3) → String
      WasteUnit: data.WasteUnit || "",
      ConfirmationGroup: data.ConfirmationGroup || "",
      ConfirmationCount: data.ConfirmationCount || "",
      UnusableWasteWeight: String(data.UnusableWasteWeight ?? "0"), // Decimal(13,3) → String
    };

    if (isUpdate) {
      return updateLog(service, entity, filter, logData);
    } else {
      return await createLog(service, entity, logData);
    }
  },
  /*Palety rezania------------------------------------------------------------*/
  logPaleta: async function (data) {
    const logData = {
      HandlingUnitExternalID: data.HandlingUnitExternalID || "",
      Unit: data.Unit || "",
      CuttingWorkstation: "",
      ManufacturingOrder: data.ManufacturingOrder || "",
      Material: data.Material || "",
      SalesOrder: data.SalesOrder || "",
      SalesOrderItem: data.SalesOrderItem || "",
      Capacity: data.Capacity,
      CuttingWorkstation: data.CuttingWorkstation,
      PalletOrder: String(data.PalletOrder),
    };
    const result = await createLog(
      "YY1_REZ_PALETY_CDS_0001",
      "YY1_REZ_PALETY",
      logData,
    );
    return result;
  },
  getRezPaleta: async function (aManufacturingOrder) {
    const API_PALET = await getService("YY1_REZ_PALETY_CDS_0001");
    const { YY1_REZ_PALETY } = API_PALET.entities;

    return await API_PALET.run(
      SELECT.from(YY1_REZ_PALETY)
        .where({
          ManufacturingOrder: { in: aManufacturingOrder },
        })
        .limit(1000),
    );
  },
  deleteLogPaleta(param, req) {
    const api = "YY1_REZ_PALETY_CDS_0001";
    const entita = "YY1_REZ_PALETY";
    //const filter = buildODataFilter(param);

    return deleteLog(api, entita, param, req);
  },

  updateLogPalety(data, isMetalized = false, operator, Packaging) {
    const logData = {
      HandlingUnitExternalID: data.HandlingUnit,
      ManufacturingOrder: !Packaging
        ? data.ManufacturingOrder
        : data.ManufacturingOrderPack, // Uložená zakázka pre palety
      Material: data.FinalMaterial,
    };
    const filter = buildODataFilter(logData);

    return updateLogPaleta(
      "YY1_REZ_PALETY_CDS_0001",
      "YY1_REZ_PALETY",
      filter,
      logData,
      isMetalized,
      operator,
    );
  },
  updateLogPaletyData(data) {
    const filterData = {
      HandlingUnitExternalID: data.HandlingUnitExternalID,
      ManufacturingOrder: data.ManufacturingOrder,
      Material: data.Material,
    };

    const filter = buildODataFilter(filterData);

    return updateLogPaletaData(
      "YY1_REZ_PALETY_CDS_0001",
      "YY1_REZ_PALETY",
      filter,
      data,
    );
  },

  updateLogPaleta: async function (param, data) {
    return await callOData2_0({
      serviceName: "YY1_REZ_PALETY_CDS_0001",
      entityName: "YY1_REZ_PALETY",
      method: "PATCH",
      query: `?$filter=HandlingUnitExternalID eq '${param.HandlingUnitExternalID}' and ManufacturingOrder eq '${param.ManufacturingOrder}' and Material eq '${param.Material}'`,
      UUID: true,
      data: data,
    });
  },
  /*PACKING ------------------------------------------------------------*/
  logPack: async function (data) {
    const logData = {
      ManufacturingOrder: data.ManufacturingOrder,
      PackID: data.PackID,
      PackFinalPO: data.PackFinalPO, //||
      RollSide: data.RollSide,
      CuttingStation: data.CuttingStation, //??
      HandlingUnit: data.HandlingUnit,
      PackWeight: data.PackWeight,
      PackMeins: data.PackMeins,
      RollWidth: data.RollWidth,
      RollWidthUnit: data.RollWidthUnit,
      PackCapacity: data.PackCapacity, //??
      RollCount: data.RollCount, //??
      ReqRollLength: data.ReqRollLength,
      ReqRollLengthUnit: data.ReqRollLengthUnit,
      Machine: data.Machine,
      FirstRollPackDate: data.FirstRollPackDate,
    };
    const result = await createLog(
      "YY1_REZ_PACK_CDS_0001",
      "YY1_REZ_PACK",
      logData,
    );
    return result;
  },
  deleteLogPack(req, param) {
    const api = "YY1_REZ_PACK_CDS_0001";
    const entita = "YY1_REZ_PACK";
    const filter = buildODataFilter(param);

    return deleteLog(api, entita, filter, req);
  },

  logPackKotuce: async function (data) {
    const logData = {
      Material: data.Material,
      Batch: data.Batch,
      ManufacturingOrder: data.ManufacturingOrder,
      PackID: data.PackID,
      CutID: data.CutID,
      ArmNumber: data.ArmNumber,
      RollSide: data.RollSide,
    };
    const result = await createLog(
      "YY1_REZ_PACK_KOTUCE_CDS_0001",
      "YY1_REZ_PACK_KOTUCE",
      logData,
    );
    return result;
  },
  deleteLogPackKotuce(req, param) {
    const api = "YY1_REZ_PACK_KOTUCE_CDS_0001";
    const entita = "YY1_REZ_PACK_KOTUCE";
    const filter = buildODataFilter(param);

    return deleteLog(api, entita, filter, req);
  },

  //======================================
  // LOCK
  logLock: async function (data) {
    const logData = {
      EngID: data.Machine,
      Operator: data.Operator,
      OrderID: data.ManufacturingOrder,
    };
    const result = await createLogLock(
      "YY1_REZ_LOCK_ODVOD_CDS_0001",
      "YY1_REZ_LOCK_ODVOD",
      logData,
    );
    return result;
  },

  deleteLogLock(ManufacturingOrder) {
    const api = "YY1_REZ_LOCK_ODVOD_CDS_0001";
    const entita = "YY1_REZ_LOCK_ODVOD";

    const filterData = {
      OrderID: ManufacturingOrder,
    };

    const filter = buildODataFilter(filterData);

    return deleteLogUniq(api, entita, filter);
  },

  recoverCutData: async function (sCutID) {
    const headArr = await module.exports.getLogRezanie(sCutID);
    const Items = (await module.exports.getLogKotuceRezania(sCutID)) || [];
    const Orders = (await module.exports.getLogZakazka(sCutID)) || [];

    if (!headArr?.length) {
      return {
        Head: {
          Error: true,
          Message: `Žiadna hlavička rezania pre CutID ${sCutID}`,
        },
        Items: [],
        Orders: [],
      };
    }

    const Head = headArr[0];

    // Pridanie pomocných polí ak sa používajú (napr. Error/Message/CutState)
    Items.forEach((item) => {
      item.Error = false;
      item.Message = [];
      item.CutState = item.CutState || "0";
    });

    Orders.forEach((order) => {
      order.CutState = order.CutState || "0";
    });

    return {
      Head,
      Items,
      Orders,
    };
  },
  getAllCutLogs: async function (param) {
    let aRezania, aZakazky, aKotuceRezania, sCutID, aCutID;

    if (param.ManufacturingOrder) {
      const oZakPar = { ManufacturingOrder: param.ManufacturingOrder };

      aZakazky = await module.exports.getLogZakazkaAll(oZakPar);
      if (!aZakazky.length) return null;

      aCutID = aZakazky.map((zak) => zak.CutID);
      param.CutIDs = aCutID;

      aRezania = await module.exports.getLogsRezanie(param);

      if (!Array.isArray(aRezania) || aRezania.length === 0) return;
      aCutID = aRezania.map((rezanie) => rezanie.CutID);

      aZakazky = await module.exports.getLogsZakazka(aCutID);

      const aMapZak = [...new Set(aZakazky.map((z) => z.ManufacturingOrder))];

      const sWhere = [];

      if (aMapZak && aMapZak.length) {
        if (aMapZak.length === 1) {
          sWhere.push(`![ManufacturingOrder] = '${aMapZak[0]}'`);
        } else {
          sWhere.push(
            `![ManufacturingOrder] in (${aMapZak.map((z) => `'${z}'`).join(",")})`,
          );
        }
      }

      if (aCutID && aCutID.length) {
        if (aCutID.length === 1) {
          sWhere.push(`![CutID] = '${aCutID[0]}'`);
        } else {
          sWhere.push(`![CutID] in (${aCutID.map((c) => `'${c}'`).join(",")})`);
        }
      }

      // spojíme OR
      const sFilter = sWhere.join(" OR ");

      aKotuceRezania = await module.exports.getLogsKotuceRezaniaWhere(sFilter);
    } else if (param.HU || param.Batch) {
      const oWhere = {};
      if (param.HU) {
        oWhere.HandlingUnit = param.HU;
      }
      if (param.Batch) {
        oWhere.FinalBatch = param.Batch;
      }
      aKotuceRezania = await module.exports.getLogsKotuceRezaniaWhere(oWhere);

      if (!aKotuceRezania.length) return;

      aCutID = aKotuceRezania.map((rezanie) => rezanie.CutID);

      aRezania = await module.exports.getLogsRezanie({ CutID: aCutID[0] });

      aZakazky = await module.exports.getLogsZakazka(aCutID);

      const aMapZak = [...new Set(aZakazky.map((z) => z.ManufacturingOrder))];

      const sWhere = [];

      if (aMapZak && aMapZak.length) {
        if (aMapZak.length === 1) {
          sWhere.push(`![ManufacturingOrder] = '${aMapZak[0]}'`);
        } else {
          sWhere.push(
            `![ManufacturingOrder] in (${aMapZak.map((z) => `'${z}'`).join(",")})`,
          );
        }
      }

      if (aCutID && aCutID.length) {
        if (aCutID.length === 1) {
          sWhere.push(`![CutID] = '${aCutID[0]}'`);
        } else {
          sWhere.push(`![CutID] in (${aCutID.map((c) => `'${c}'`).join(",")})`);
        }
      }

      // spojíme OR
      const sFilter = sWhere.join(" OR ");

      aKotuceRezania = await module.exports.getLogsKotuceRezaniaWhere(sFilter);
    } else {
      aRezania = await module.exports.getLogsRezanie(param);

      if (!aRezania.length) return;

      if (!Array.isArray(aRezania) || aRezania.length === 0) return;
      aCutID = aRezania.map((rezanie) => rezanie.CutID);

      aZakazky = await module.exports.getLogsZakazka(aCutID);

      const aMapZak = [...new Set(aZakazky.map((z) => z.ManufacturingOrder))];

      const sWhere = [];

      if (aMapZak && aMapZak.length) {
        if (aMapZak.length === 1) {
          sWhere.push(`![ManufacturingOrder] = '${aMapZak[0]}'`);
        } else {
          sWhere.push(
            `![ManufacturingOrder] in (${aMapZak.map((z) => `'${z}'`).join(",")})`,
          );
        }
      }

      if (aCutID && aCutID.length) {
        if (aCutID.length === 1) {
          sWhere.push(`![CutID] = '${aCutID[0]}'`);
        } else {
          sWhere.push(`![CutID] in (${aCutID.map((c) => `'${c}'`).join(",")})`);
        }
      }

      // spojíme OR
      const sFilter = sWhere.join(" OR ");

      aKotuceRezania = await module.exports.getLogsKotuceRezaniaWhere(sFilter);
    }

    return {
      Rezania: aRezania,
      KotuceRezania: aKotuceRezania,
      Zakazky: aZakazky,
    };
  },
};
