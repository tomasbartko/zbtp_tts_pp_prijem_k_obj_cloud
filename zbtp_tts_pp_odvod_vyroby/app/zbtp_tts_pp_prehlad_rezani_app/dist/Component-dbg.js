sap.ui.define(
  [
    "sap/ui/core/UIComponent",
    "zbtpttsppprehladrezaniapp/model/models",
    "zbtpttsppprehladrezaniapp/util/ErrorHandler",
    "zbtpttsppprehladrezaniapp/model/BaseModel",
    "zbtpttsppprehladrezaniapp/model/TimeTablePersoService",
  ],
  (UIComponent, models, ErrorHandler, BaseModel, uiTablePersoController) => {
    "use strict";

    return UIComponent.extend("zbtpttsppprehladrezaniapp.Component", {
      metadata: {
        manifest: "json",
        interfaces: ["sap.ui.core.IAsyncContentCreation"],
      },

      init() {
        // call the base component's init function
        UIComponent.prototype.init.apply(this, arguments);

        // set the device model
        this.setModel(models.createDeviceModel(), "device");

        // enable routing
        this.getRouter().initialize();

        //error handler init
        this._oErrorHandler = new ErrorHandler(this);

        // set data models
        this.setModel(models.createDataModel(), "masterModel");

        this.setModel(models.createBatchModel(), "batchModel");

        this.setModel(models.createHUModel(), "handlingUnitModel");

        this.setModel(models.createTubeShellModel(), "tubeShellModel");

        this.setModel(models.createCutsLogModel(), "logModel");

        this.setModel(models.createRollPairModel(), "rollPairModel");

        this.oBaseModel = BaseModel;
        BaseModel.setModel(
          this.getModel("functionModel"),
          this.getModel("actionModel")
        );

        this._startHeartbeat();

        // message handler
        //his._oMessageHandler = new MessageHandler(this.getRootControl());
      },

      _startHeartbeat: function () {
        this._heartbeatInterval = setInterval(async () => {
          try {
            await this.oBaseModel.execFunction("keepAlive");
            console.log("Heartbeat: session alive");
          } catch (err) {
            console.warn("Heartbeat failed", err);
          }
        }, 1 * 60 * 1000);
      },

      getContentDensityClass() {
        if (!this._sContentDensityClass) {
          if (!sap.ui.Device.support.touch) {
            this._sContentDensityClass = "sapUiSizeCompact";
          } else {
            this._sContentDensityClass = "sapUiSizeCozy";
          }
        }
        return this._sContentDensityClass;
      },
      setBusy: function (bBusy) {
        this.getModel("masterModel").setProperty("/IsBusy", bBusy);
      },

      isDataLoaded: function () {
        return this._bDataLoaded;
      },

      getBaseModel: function () {
        return this.oBaseModel;
      },

      loadInitData: async function () {
        this.setBusy(true);

        try {
          if (!this._bDataLoaded) {
            //načitanie strojov
            const aMachines = await BaseModel.execFunction("getMachines");

            this.getModel("masterModel").setProperty(
              "/ShiftLogData/Machines",
              aMachines
            );

            //načitanie operatorov
            const aOperators = await BaseModel.execFunction("getOperators");

            this.getModel("masterModel").setProperty(
              "/ShiftLogData/Operators",
              aOperators
            );

            const aErrorCodes = await BaseModel.execFunction("getErrorCode");

            this.getModel("masterModel").setProperty(
              "/ErrorCodes",
              aErrorCodes
            );
          }
        } catch (err) {
        } finally {
          this.setBusy(false);
        }
      },

      addGraphOrderPoolPersoController: function (oTable) {
        if (!this._oGOPPC) {
          this._oGOPPC = new uiTablePersoController({
            table: oTable,
            resetAllMode: ResetAllMode.ServiceReset,
            persoService: GraphOrderPoolPersoService,
          });
        } else {
          this._oGOPPC.addTable(oTable);
          this._oGOPPC.applyPersonalizations(oTable);
        }
        return this._oGOPPC;
      },

      /*  getMessageHandler: function () {
        return this._oMessageHandler;
      }, */
    });
  }
);
