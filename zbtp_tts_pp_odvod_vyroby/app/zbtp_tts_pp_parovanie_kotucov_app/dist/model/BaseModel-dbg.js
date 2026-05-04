sap.ui.define(
  [
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/ui/core/format/DateFormat",
  ],
  function (JSONModel, Filter, FilterOperator, coreDateFormat) {
    "use strict";

    return {
      oModel: null,

      setModel: function (oFunctionModel, oActionModel) {
        this.oFunctionModel = oFunctionModel;
        this.oActionModel = oActionModel;
      },

      execFunction: async function (sFunctionName, oParameters) {
        const oFunctionModel = this.oFunctionModel;

        const oBindingCtx = oFunctionModel.bindContext(
          `/${sFunctionName}(...)`,
        );

        if (oParameters) {
          for (const [key, value] of Object.entries(oParameters)) {
            if (value !== null && value !== undefined && value !== "") {
              oBindingCtx.setParameter(key, value);
            }
          }
        }

        await oBindingCtx.execute();
        const result = oBindingCtx.getBoundContext().getObject();

        return result?.value || [];
      },

      execAction: async function (sActionName, oParameters) {
        const oActionModel = this.oActionModel;

        const oBindingCtx = oActionModel.bindContext(`/${sActionName}(...)`);

        if (oParameters) {
          for (const [key, value] of Object.entries(oParameters)) {
            if (value !== null && value !== undefined && value !== "") {
              oBindingCtx.setParameter(key, value);
            }
          }
        }

        await oBindingCtx.execute();

        const result = oBindingCtx.getBoundContext().getObject();

        return result?.value || [];
      },

      createHead(ShiftLog, BatchInfo, ProductionOrder) {
        return {
          CutID: "", // String(10)
          CutType: "P", // String(1) //pozriet ako je metalíza
          CutState: "1", // String(1)
          IsCuttingCancelled: false, // Boolean
          IsCuttingCancellationDoc: false, // Boolean
          StornoDocumentNumber: "", // String(10)
          Plant: ProductionOrder.Plant, // String(4)
          Operator: ShiftLog.Operator, // String(10)
          EntryMaterial: BatchInfo?.Material, // String(18)
          EntryBatch: BatchInfo?.Batch, //String(10)
          DropNumber: BatchInfo?.CISLO_ZHODU, // String(1) //z kotuča A,B,C,D ---------------------
          ShiftChange: ShiftLog.ShiftChange, // String(1)
          RangeWorkers: ShiftLog.RangeWorkers, // String(40)
          Machine: ShiftLog.Machine.ENGID, // String(10)
          EWMWarehouse: ShiftLog.Machine.EWMWarehouse,
          //EWMStorageType: ShiftLog.EWMStorageType,
          EWMStorageBinIN: BatchInfo?.EWMStorageBinIN,
          EWMStorageTypeIN: BatchInfo?.EWMStorageTypeIN,
          EWMStorageBinOUT: ShiftLog.Machine.EWMStorageBinOUT,
          EWMStorageTypeOUT: ShiftLog.Machine.EWMStorageTypeOUT,
          CuttingStation: "", // String(20) /Asi nie je potrebné
          Waste: 0.0, // Decimal(13,3)  //Zapis z obrazovky -------------------
          WasteUnit: "", // String(3)
          VarCutLengthIndic: false, // Boolean
          ReelLength: BatchInfo?.DLZKA_NAVINU || 0.0, // Decimal(13,3)  //dlzka valca na začiatku rezania --------
          ReelLengthUnit: "KG", // String(3)
          IsCuttingWithoutLog: false, // Boolean
          UnusableWasteWeight: 0.0, // Decimal(13,3) //zvyšková hmotnost?
          LeftMarginWidth: 0.0, // Decimal(13,3) // okraj z obrazovky
          Error: false, // Boolean
          Message: [],
        };
      },
      createOrder(ProductionOrder) {
        return {
          CutID: "",
          CutState: "1",
          ManufacturingOrder: ProductionOrder.ManufacturingOrder,
          TotalQuantity: ProductionOrder.TotalQuantity,
          QuantityInEntryUnit: ProductionOrder.QuantityInEntryUnit,
          ProductionUnit: ProductionOrder.ProductionUnit,
          QuantityInEntryUnitAlt: ProductionOrder.QuantityInEntryUnitAlt || 0,
          TotalQuantityAlt: ProductionOrder.TotalQuantityAlt || 0,
          ProductionUnitAlt: ProductionOrder.ProductionUnitAlt || "",
          IsCuttingCancelled: false,
          IsCuttingCancellationDoc: false,
          Material: ProductionOrder.Material,
          Waste: 0.0, //z obrazovky
          WasteUnit: "",
          ConfirmationGroup: "",
          ConfirmationCount: "",
          UnusableWasteWeight: 0.0, //z obrazovky?
          IsSemiProductionOrder: ProductionOrder.IsSemiProductionOrder,
          Error: false,
          Message: [],
        };
      },

      createItem(iArmNumber, ProductionOrder, BatchInfo, oTubeShellInfo) {
        const decimalFields = [
          "Quantity",
          "RollLength",
          "RollWidth",
          "MicrometricThickness",
          "MassThickness",
          "Rupture1",
          "Rupture2",
          "Balanc",
          "RollHardnessMax",
          "RollHardnessMin",
          "RollHardnessX",
          "RollHardnessDelta",
          "WasteWeight",
          "DeltaThickness",
          "MicrometricThickness",
          "CoreWeight",
        ];

        const oItem = {
          CutID: "",
          CutState: "1",
          ArmNumber: BatchInfo.RAMENO_ZHODU,
          RollSide: BatchInfo.RollSide, // L/P
          DropDuringCurrentCut: true,
          ManufacturingOrder: ProductionOrder.ManufacturingOrder,
          ManufacturingOrderOperation:
            ProductionOrder.to_ProductionOrderOperation[0]
              .ManufacturingOrderOperation, //čo ak je operácii viac
          FinalMaterial: ProductionOrder.Material,
          OperationCode: BatchInfo.OperationCode, //z obr.
          ErrorCode: "", //
          Quantity: BatchInfo.Quantity,
          QuantityUnit: BatchInfo.QuantityUnit, //prezistit
          RollLength: BatchInfo.RollLength,
          RollLengthUnit: BatchInfo.RollLengthUnit,
          RollWidth: BatchInfo?.SIRKA, //dopočitava sa
          RollWidthUnit: BatchInfo.RollWidthUnit,
          MicrometricThickness: BatchInfo.MicrometricThickness, //??
          MicroThicknessUnit: BatchInfo.MicroThicknessUnit,
          MassThickness: BatchInfo.MassThickness, //??
          MassThicknessUnit: BatchInfo.MassThicknessUnit,
          Rupture1: BatchInfo.Rupture1,
          Rupture2: BatchInfo.Rupture2,
          RuptureUnit: BatchInfo.RuptureUnit,
          Balanc: BatchInfo.Balanc, //??
          Note: BatchInfo.Note,
          RollHardnessMax: BatchInfo.RollHardnessMax, //Class
          RollHardnessMin: BatchInfo.RollHardnessMin, //class
          RollHardnessX: BatchInfo.RollHardnessX, //class
          RollHardnessDelta: BatchInfo.RollHardnessDelta, //class
          RollHardnessMaxUnit: BatchInfo.RollHardnessMaxUnit,
          SemiProduct: false, //Príznak - prepis operácie na polotovar
          PairRoll: "",
          ManufacturingOrderPack: "", //ta istá
          PackID: BatchInfo.PackID, //HU
          SemiProductCharg: BatchInfo.Batch, //?? entryCharg?
          WasteWeight: BatchInfo.WasteWeight,
          YellowLabel: false,
          DeltaThickness: BatchInfo.DeltaThickness,
          MicrometricThickness: BatchInfo.MicrometricThickness,
          CoreWeight: BatchInfo.CoreWeight,
          IsCuttingCancelled: false,
          IsCuttingCancellationDoc: false,
          FinalBatch: "",
          MaterialDocument: "",
          MaterialDocumentYear: "",
          ConfirmationGroup: "",
          ConfirmationCount: "",
          MoveID: "", //??
          WMMaterialDocument: "",
          WMMaterialDocumentYear: "",
          StockOrderID: "", //zapisať WM do Item?
          Packaging: "", //balenie
          HandlingUnit: BatchInfo.HandlingUnit, //paleta
          EntryMaterial: BatchInfo.EntryMaterial,
          EntryBatch: BatchInfo.EntryBatch,
          StorageLocation: BatchInfo.StorageLocation ?? "2600", //NEZABUDNUT POZRIET -> vždy 2000 ??
          TubeShellBatch: oTubeShellInfo?.Batch || "",
          Plant: ProductionOrder.Plant, // String(4)
          Error: false,
          Message: [],
        };

        decimalFields.forEach((field) => {
          if (
            oItem[field] !== undefined &&
            oItem[field] !== null &&
            oItem[field] !== ""
          ) {
            oItem[field] = Number(oItem[field]).toString();
          }
        });

        return oItem;
      },

      createItemFromBatch(
        ProductionOrder,
        BatchInfo,
        ShiftLog,
        ManufacturingOrderPack,
      ) {
        return {
          CutID: "",
          CutState: "1",
          ArmNumber: String(BatchInfo.ArmNumber),
          RollSide: BatchInfo.RollSide,
          // L/P
          DropDuringCurrentCut: true,
          ManufacturingOrder: ProductionOrder.ManufacturingOrder,
          ManufacturingOrderOperation:
            ProductionOrder.to_ProductionOrderOperation[0]
              .ManufacturingOrderOperation, //čo ak je operácii viac
          FinalMaterial: ProductionOrder.Material,
          OperationCode: "1", //z obr.
          ErrorCode: "", //
          Quantity: BatchInfo.EWMQuantity,
          QuantityUnit: BatchInfo.EWMStockQuantityBaseUnit, //prezistit
          RollLength: BatchInfo?.RollLength,
          RollLengthUnit: BatchInfo.RollLengthUnit,
          RollWidth: BatchInfo?.RollWidth, //dopočitava sa
          RollWidthUnit: BatchInfo.RollWidthUnit,
          MicrometricThickness:
            BatchInfo.MicrometricThickness || BatchInfo.MicrometricThickness, //??
          MicroThicknessUnit: BatchInfo.MicroThicknessUnit,
          MassThickness: BatchInfo.MassThickness, //??
          MassThicknessUnit: BatchInfo.MassThicknessUnit,
          Rupture1: BatchInfo.Rupture1,
          Rupture2: BatchInfo.Rupture1,
          RuptureUnit: BatchInfo.RuptureUnit,
          Balanc: BatchInfo.Balanc, //??
          Note: BatchInfo.Note,
          RollHardnessMax: BatchInfo.RollHardnessMax, //Class
          RollHardnessMin: BatchInfo.RollHardnessMin, //class
          RollHardnessX: BatchInfo.RollHardnessX, //class
          RollHardnessDelta: BatchInfo.RollHardnessDelta, //class
          RollHardnessMaxUnit: BatchInfo.RollHardnessMaxUnit,
          SemiProduct: false, //Príznak - prepis operácie na polotovar
          PairRoll: "",
          ManufacturingOrderPack: ManufacturingOrderPack.ManufacturingOrder, //ta istá
          PackID: "", //HU
          SemiProductCharg: "", //?? entryCharg?
          WasteWeight: BatchInfo.WasteWeight,
          YellowLabel: false,
          DeltaThickness: BatchInfo.DeltaThickness,
          //MicrometricThickness: BatchInfo.MicrometricThickness,
          CoreWeight: BatchInfo.CoreWeight,
          IsCuttingCancelled: false,
          IsCuttingCancellationDoc: false,
          FinalBatch: "",
          MaterialDocument: "",
          MaterialDocumentYear: "",
          ConfirmationGroup: "",
          ConfirmationCount: "",
          MoveID: "", //??
          WMMaterialDocument: "",
          WMMaterialDocumentYear: "",
          StockOrderID: "", //zapisať WM do Item?
          Packaging: "", //balenie
          HandlingUnit: "", //paleta
          EntryMaterial: BatchInfo.Material,
          EntryBatch: BatchInfo.Batch,
          StorageLocation: BatchInfo?.StorageLocation,
          EWMStorageBinIN: BatchInfo?.EWMStorageBin,
          EWMStorageTypeIN: BatchInfo?.EWMStorageType,
          EWMWarehouse: BatchInfo?.EWMWarehouse,
          /*           EWMStorageBinOUT: BatchInfo?.EWMStorageBin,
          EWMStorageTypeOUT: BatchInfo?.EWMStorageType,
          EWMWarehouse: BatchInfo?.EWMWarehouse, */
          TubeShellBatch: "",
          Plant: ProductionOrder.Plant, // String(4)
          Error: false,
          Message: [],
          ProductionLevel: BatchInfo.UROVEN_VYR,
          Waste: 0.0, //doplnené pre párovaciu applikáciu

          TargetQuantityInAltvUnit: BatchInfo.EWMQuantity,
          AlternativeUnit: BatchInfo.EWMStockQuantityBaseUnit,
          EWMStockType: BatchInfo.EWMStockType,
          EntitledToDisposeParty: BatchInfo.EntitledToDisposeParty,
          EWMStockOwner: BatchInfo.EWMStockOwner,
        };
      },

      refreshOrders: async function (aOrders) {
        const productionOrders = [];
        const orders = [];

        for (const { ManufacturingOrder } of aOrders) {
          const result = await this.execFunction("getProductionOrder", {
            ManufacturingOrder,
          });
          productionOrders.push(...result);
          orders.push(this._oBaseModel.createOrder(result[0]));
        }

        return { productionOrders, orders };
      },

      calculateMassThickness: function (
        RollLenght,
        RollWidth,
        CoreWeight,
        RollDensity,
      ) {
        let fMassThickness;

        //ak je zadaná hustota použiť tu ak nie konštanta
        const locRollDenstiny = RollDensity ? RollDensity : 910;
        return (fMassThickness =
          (CoreWeight / (RollLenght * RollWidth * locRollDenstiny)) *
          1000000000);
      },
    };
  },
);
