sap.ui.define(
  [
    "sap/ui/base/ManagedObject",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageBox",
  ],
  function (ManagedObject, JSONModel, MessageBox) {
    "use strict";

    return ManagedObject.extend(
      "zbtpttsppparovaniekotucovapp.controller.TubeShellController",
      {
        constructor: function (oCallerController) {
          this._oView = oCallerController.getView();
          this._oMessageHandler = oCallerController._oMessageHandler;
          this._fnGetText = oCallerController.getText.bind(oCallerController);
          this._sFragment =
            "zbtpttsppparovaniekotucovapp.view.fragments.TubeShellTabPopup";
          this.oComponent = oCallerController.getOwnerComponent();
        },
        // =========================================================================================================================
        // Výber dutinky
        // =========================================================================================================================
        show: function () {
          const oView = this._oView;
          const aOrders = oView.getModel("masterModel").getProperty("/Orders");
          const sMaterial = aOrders[0]?.Material;

          if (!sMaterial) {
            this._oMessageHandler.addMessage(
              this._fnGetText("errEmptyOrder"),
              "E"
            );
            this._oMessageHandler.show();
            return;
          }
          oView.setBusy(true);

          this._oPromise = new $.Deferred();

          const oProductionOrder = oView ///može byť problem pri viacerých zákazkach
            .getModel("masterModel")
            .getProperty("/ProductionOrder");

          const oProdOrderComp =
            oProductionOrder.to_ProductionOrderComponent.find(
              (comp) =>
                comp.TRIEDIACI_POJEM === "DUTI" ||
                comp.TRIEDIACI_POJEM === "DUTINKA"
            );

          const entryMaterial = oProdOrderComp?.Material;
          if (!entryMaterial) {
            this._oMessageHandler.addMessage(
              this._fnGetText("Dutinka sa nenachádza v komponentoch zakázky"),
              "E"
            );
            oView.setBusy(false);
            return;
          }

          this.loadTubeShells(entryMaterial)
            .then(() => {
              if (!this._oDialog) {
                this._oDialog = sap.ui.xmlfragment(
                  this._oView.getId(),
                  this._sFragment,
                  this
                );
                this._oView.addDependent(this._oDialog);
              }
              oView.setBusy(false);
              this._oDialog.open();
              this._oPromise.resolve();
            })
            .catch((oError) => {
              this._oMessageHandler.addMessage(
                this._fnGetText("errChargLoad"),
                "E"
              );
              oView.setBusy(false);
              this._oPromise.reject();
            });
          return this._oPromise;
        },

        loadTubeShells: function (entryMaterial) {
          const oFunctionModel = this._oView.getModel("functionModel");
          const oBindingCtx = oFunctionModel.bindContext(
            "/getMaterialStockTubeShell(...)"
          );

          oBindingCtx.setParameter("Material", entryMaterial);

          return oBindingCtx
            .execute()
            .then(() => {
              const oResult = oBindingCtx.getBoundContext().getObject();
              const aTubeShells = oResult?.value || [];

              const sMachine = this._oView
                .getModel("masterModel")
                .getProperty("/ShiftLog/Machine/EWMStorageBinIN");

              aTubeShells.forEach((item) => {
                const qty = item.MatlWrhsStkQtyInMatlBaseUnit || "";
                const unit = item.MaterialBaseUnit || "";
                item.QtyWithUnit = qty && unit ? `${qty} ${unit}` : "";

                item.Highlight =
                  item.EWMStorageBin === sMachine ? "Success" : "Error";
              });

              this._oView
                .getModel("tubeShellModel")
                .setProperty("/TubeShells", aTubeShells);
            })
            .catch(() => {
              this._oMessageHandler.addMessage(
                this._fnGetText("errChargLoad"),
                "E"
              );
            });
        },
        refreshTubeShellInfo: function () {
          const oView = this._oView;
          const oTubeShellInfo = oView
            .getModel("tubeShellModel")
            .getProperty("/TubeShellInfo");

          this.loadTubeShells(oTubeShellInfo.Material);

          const aTubeShells = oView
            .getModel("tubeShellModel")
            .getProperty("/TubeShells");

          const oUpdTubeShellInfo = aTubeShells.find(
            (item) => item.Batch === oTubeShellInfo.Batch
          );

          //oTubeShellInfo = oUpdTubeShellInfo;
          //doplniť class update
          oView
            .getModel("tubeShellModel")
            .setProperty("/TubeShellInfo", oUpdTubeShellInfo);
        },
        onSelect(oEvent) {
          const oView = this._oView;
          const oSelectedItem = oEvent.getParameter("listItem");
          const oContext = oSelectedItem.getBindingContext("tubeShellModel");
          const oSelectedData = oContext.getObject();
          if (oSelectedData.Highlight === "Error") {
            MessageBox.warning(this._fnGetText("errSelectTubeShell"), {
              title: "Upozornenie",
              actions: [MessageBox.Action.OK],
              onClose: function () {
                // prípadná callback logika
              },
            });
            return;
          }
          oView
            .getModel("tubeShellModel")
            .setProperty("/TubeShellInfo", oSelectedData);

          const aItems = oView.getModel("masterModel").getProperty("/Items"); //ak už existuju položky, potrebne zmeniť //možno doladiť s kontrolou
          if (aItems && aItems.length > 0) {
            for (const item of aItems) {
              item.TubeShellBatch = oSelectedData.Batch;
            }
            oView.getModel("masterModel").setProperty("Items", aItems);
          }

          this._oDialog.close();
          this._oPromise.reject();
        },
        refreshTubeShellsInfo: async function (
          oBatchInfo,
          oTubeShellInfo,
          productType
        ) {
          const oView = this._oView;
          await this.loadTubeShells(oBatchInfo, productType);
          const aTubeShells = this._oView
            .getModel("tubeShellModel")
            .getProperty("/TubeShells");
          const oSelectedTubeShell = aTubeShells.find(
            ({ Batch }) => Batch === oTubeShellInfo.Batch
          );

          oView
            .getModel("tubeShellModel")
            .setProperty("/TubeShellInfo", oSelectedTubeShell);
        },

        onClose: function (oEvent) {
          this._oDialog.close();
          this._oPromise.reject();
        },

        exit: function () {
          if (this._oDialog) {
            this._oView.removeDependent(this._oDialog);
            this._oDialog.destroy(true);
          }
          delete this._oDialog;
          delete this._oView;
        },
      }
    );
  }
);
