sap.ui.define(
  ["sap/ui/model/json/JSONModel", "sap/ui/Device"],
  function (JSONModel, Device) {
    "use strict";

    return {
      /**
       * Provides runtime information for the device the UI5 app is running on as a JSONModel.
       * @returns {sap.ui.model.json.JSONModel} The device model.
       */
      createDeviceModel: function () {
        var oModel = new JSONModel(Device);
        oModel.setDefaultBindingMode("OneWay");
        return oModel;
      },
      createDataModel: function () {
        const isMetalized = false;

        const oModel = new JSONModel({
          Head: {},
          Items: [],
          Orders: [],
          ProductionOrder: [],
          SemiProductionOrder: {},
          FinalMaterialClassAtr: {},
          IsMetalized: isMetalized,
          IsBusy: false,
          ShiftLogData: {
            Machines: [],
            ShiftChanges: [
              { id: "I.", desc: "Smena 6:00 - 14:00" },
              { id: "II.", desc: "Smena 14:00 - 22:00" },
              { id: "III.", desc: "Smena 22:00 - 6:00" },
            ],
            RangeWorkers: [{ id: "A" }, { id: "B" }, { id: "C" }, { id: "D" }],
            Operators: [],
            CutTypes: ["M", "S"],
          },
          ShiftLog: {
            /*       Machine: {
              ENGID: "EF_MET2",
              EWMStorageBinIN: "EF_MET2-IN",
              EWMStorageBinOUT: "EF_MET2-OUT",
              EWMStorageTypeIN: "S105",
              EWMStorageTypeOUT: "S915",
              EWMWarehouse: "200",
              RZTYP: "M",
              SAP_Description: "EF - metelizované rezanie",
            }, */
            //2000002
            Machine: {
              ENGID: isMetalized ? "EF_MET2" : "EF_VR1",
              EWMStorageBinIN: isMetalized ? "EF_MET2-IN" : "EF_VR1-IN",
              EWMStorageBinOUT: isMetalized ? "EF_MET2-OUT" : "EF_ZV-OUT",
              EWMStorageTypeIN: "S105",
              EWMStorageTypeOUT: "S915",
              EWMWarehouse: "200",
              RZTYP: isMetalized ? "M" : "S",
              SAP_Description: isMetalized
                ? "EF - metelizované rezanie"
                : "EF - veľké rezanie",
            }, // EF_2ZV-IN
            /*           Machine: {
              ENGID: "EF_2ZV",
              EWMStorageBinIN: "EF_2ZV-IN",
              EWMStorageBinOUT: "EF_2ZV-OUT",
              EWMStorageTypeIN: "S105",
              EWMStorageTypeOUT: "S915",
              EWMWarehouse: "200",
              RZTYP: "S",
              SAP_Description: "EF - veľké rezanie",
            }, */
            ShiftChange: "I.",
            RangeWorkers: "B",
            Operator: "001",
            CutType: "S",
          },
          ErrorCodes: [],
        });
        return oModel;
      },

      createBatchModel: function () {
        const oModel = new JSONModel({
          Batches: [],
          BatchInfo: {},
        });
        return oModel;
      },

      createTubeShellModel: function () {
        const oModel = new JSONModel({
          TubeShells: [],
          TubeShellInfo: {},
        });
        return oModel;
      },

      createHUModel: function () {
        const oModel = new JSONModel({
          HandlingUnit: [],
          HUWithCapacity: [],
        });
        return oModel;
      },
      createCutsLogModel: function () {
        const oLogModel = new sap.ui.model.json.JSONModel({
          Rezania: [],
          KotuceRezania: [],
          Zakazky: [],
          SelectedHeader: null,
          FilteredKotuce: [],
          FilteredZakazky: [],
        });
        return oLogModel;
      },

      createRollPairModel: function () {
        return new sap.ui.model.json.JSONModel({ KotuceRezania: [] });
      },
    };
  }
);
