sap.ui.define(
  [
    "sap/ui/core/UIComponent",
    "zbtpttsppodvodvyrobyapp/model/models",
    "zbtpttsppodvodvyrobyapp/util/ErrorHandler",
    "zbtpttsppodvodvyrobyapp/model/BaseModel",
    "zbtpttsppodvodvyrobyapp/model/TimeTablePersoService",
    "sap/m/Input",
  ],
  (
    UIComponent,
    models,
    ErrorHandler,
    BaseModel,
    uiTablePersoController,
    Input
  ) => {
    "use strict";

    return UIComponent.extend("zbtpttsppodvodvyrobyapp.Component", {
      metadata: {
        manifest: "json",
        interfaces: ["sap.ui.core.IAsyncContentCreation"],
      },
      _bDataLoaded: false,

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
        this.refreshModel();

        this.oBaseModel = BaseModel;
        BaseModel.setModel(
          this.getModel("functionModel"),
          this.getModel("actionModel")
        );
        this._startHeartbeat();

        // message handler
        //his._oMessageHandler = new MessageHandler(this.getRootControl());

        // Vypnutie zmeny čísel pri stlačení šipiek
        Input.prototype.onAfterRendering = (function (orig) {
          return function () {
            if (orig) orig.apply(this, arguments);

            // preskoč ak máš StepInput alebo výnimku
            if (this.data("allowArrows") || this.isA("sap.m.StepInput")) {
              return;
            }

            this.onsapup = this.onsapdown = function (oEvent) {
              oEvent.preventDefault();
            };
          };
        })(Input.prototype.onAfterRendering);
      },

      _startHeartbeat: function () {
        this._heartbeatInterval = setInterval(async () => {
          try {
            await this.oBaseModel.execFunction("keepAlive");
            console.log("Heartbeat: session alive");
          } catch (err) {
            console.warn("Heartbeat failed", err);
          }
        }, 5 * 60 * 1000);
      },

      refreshModel(selectedModels = []) {
        const allModels = {
          masterModel: models.createDataModel(),
          batchModel: models.createBatchModel(),
          handlingUnitModel: models.createHUModel(),
          tubeShellModel: models.createTubeShellModel(),
          logModel: models.createCutsLogModel(),
          //rollPairModel: models.createRollPairModel(),
        };

        const modelsToRefresh = selectedModels.length
          ? selectedModels
          : Object.keys(allModels);

        modelsToRefresh.forEach((modelName) => {
          this.setModel(allModels[modelName], modelName);
        });

        if (selectedModels.includes("masterModel")) this.loadInitData();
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
      destroy: function () {
        if (this._heartbeatInterval) {
          clearInterval(this._heartbeatInterval);
        }
        UIComponent.prototype.destroy.apply(this, arguments);
      },

      /*  getMessageHandler: function () {
        return this._oMessageHandler;
      }, */
    });
  }
);
