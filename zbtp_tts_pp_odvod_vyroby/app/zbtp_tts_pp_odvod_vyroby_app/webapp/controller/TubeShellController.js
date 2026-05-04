sap.ui.define(
  [
    "sap/ui/base/ManagedObject",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageBox",
    "zbtpttsppodvodvyrobyapp/util/Formatter",
    "sap/m/Dialog",
    "sap/m/Button",
    "sap/m/Label",
    "sap/m/Input",
    "sap/m/VBox",
    "sap/m/HBox",
  ],
  function (
    ManagedObject,
    JSONModel,
    MessageBox,
    Formatter,
    Dialog,
    Button,
    Label,
    Input,
    VBox,
    HBox,
  ) {
    "use strict";

    return ManagedObject.extend(
      "zbtpttsppodvodvyrobyapp.controller.TubeShellController",
      {
        formatter: Formatter,
        constructor: function (oCallerController) {
          this._oView = oCallerController.getView();
          this._oMessageHandler = oCallerController._oMessageHandler;
          this._fnGetText = oCallerController.getText.bind(oCallerController);
          this._sFragment =
            "zbtpttsppodvodvyrobyapp.view.fragments.TubeShellTabPopup";
          this.oComponent = oCallerController.getOwnerComponent();
        },
        // =========================================================================================================================
        // Výber dutinky
        // =========================================================================================================================
        show: function () {
          const oView = this._oView;
          const sMaterial = oView.byId("inputMaterialFinal").getValue();

          if (!sMaterial) {
            this._oMessageHandler.addMessage(
              this._fnGetText("errEmptyOrder"),
              "E",
            );
            this._oMessageHandler.show();
            return;
          }
          oView.setBusy(true);

          this._oPromise = new $.Deferred();

          const aProductionOrder = oView
            .getModel("masterModel")
            .getProperty("/ProductionOrder");

          const oProductionOrder = aProductionOrder[0];

          const oProdOrderComp =
            oProductionOrder.to_ProductionOrderComponent.find(
              (comp) =>
                !comp.MatlCompIsMarkedForDeletion &&
                (comp.TRIEDIACI_POJEM === "DUTI" ||
                  comp.TRIEDIACI_POJEM === "DUTINKA" ||
                  c.Desc.includes("DUTI")),
            );

          const entryMaterial = oProdOrderComp?.Material;
          if (!entryMaterial) {
            this._oMessageHandler.addMessage(
              this._fnGetText("Dutinka sa nenachádza v komponentoch zakázky"),
              "E",
            );
            oView.setBusy(false);
            return;
          }
          oProductionOrder.DUTINKA = entryMaterial;

          oView
            .getModel("masterModel")
            .setProperty("/ProductionOrder", aProductionOrder);

          this.loadTubeShells(oProductionOrder.DUTINKA)
            .then(() => {
              if (!this._oDialog) {
                this._oDialog = sap.ui.xmlfragment(
                  this._oView.getId(),
                  this._sFragment,
                  this,
                );
                this._oView.addDependent(this._oDialog);
              }
              oView.setBusy(false);
              this._oDialog.open();
              this._oPromise.resolve();
            })
            .catch((oError) => {
              this._oMessageHandler.addMessage(
                oError.Message || oError.message,
                "E",
              );
              oView.setBusy(false);
              this._oPromise.reject();
            });
          return this._oPromise;
        },

        loadTubeShells: function (entryMaterial) {
          const oFunctionModel = this._oView.getModel("functionModel");
          const oBindingCtx = oFunctionModel.bindContext(
            "/getMaterialStockTubeShell(...)",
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
                item.MatlWrhsStkQtyInMatlBaseUnit =
                  item.MatlWrhsStkQtyInMatlBaseUnit
                    ? item.MatlWrhsStkQtyInMatlBaseUnit
                    : item.AvailableEWMStockQty;
                item.MaterialBaseUnit = item.MaterialBaseUnit
                  ? item.MaterialBaseUnit
                  : item.EWMStockQuantityBaseUnit;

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
                oError.Message || oError.message,
                "E",
              );
            });
        },
        /*       refreshTubeShellInfo: function () {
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
        }, */
        onSelect(oEvent) {
          const oView = this._oView;
          const oTable = oView.byId("tubeShellTable");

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
          oTable.removeSelections();
          this._oDialog.close();
          this._oPromise.reject();
        },
        refreshTubeShellsInfo: async function () {
          const oView = this._oView;
          const aProductionOrder = oView
            .getModel("masterModel")
            .getProperty("/ProductionOrder");

          if (!aProductionOrder.length) return;

          const oProductionOrder = aProductionOrder[0];

          /*           const oTubeShellInfo = oView
            .getModel("tubeShellModel")
            .getProperty("/TubeShellInfo");

          const aTubeShells = oView
            .getModel("tubeShellModel")
            .getProperty("/TubeShells"); */

          const oProdOrderComp =
            oProductionOrder.to_ProductionOrderComponent.find(
              (comp) =>
                !comp.MatlCompIsMarkedForDeletion &&
                (comp.TRIEDIACI_POJEM === "DUTI" ||
                  comp.TRIEDIACI_POJEM === "DUTINKA" ||
                  comp.Desc.includes("DUTI")),
            );
          const sDUT = oProdOrderComp?.Material;

          if (!sDUT) {
            this._oMessageHandler.addMessage(
              this._fnGetText("Nenašla sa dutinka"),
              "E",
            );
            return;
          }

          await this.loadTubeShells(sDUT);

          /*           const oSelectedTubeShell = aTubeShells.find(
            ({ Batch }) => Batch === oTubeShellInfo.Batch
          );

          oView
            .getModel("tubeShellModel")
            .setProperty("/TubeShellInfo", oSelectedTubeShell); */
        },

        async showTubeShell(sDutinka) {
          const oView = this._oView;
          /*           const aProductionOrder = oView
            .getModel("masterModel")
            .getProperty("/ProductionOrder");

          if (!aProductionOrder.length) return;

          const oProductionOrder = aProductionOrder[0]; */

          /*           const oProdOrderComp =
            oProductionOrder.to_ProductionOrderComponent.find(
              (comp) =>
                !comp.MatlCompIsMarkedForDeletion &&
                (comp.TRIEDIACI_POJEM === "DUTI" ||
                  comp.TRIEDIACI_POJEM === "DUTINKA")
            );
          const sDUT = oProdOrderComp?.Material; */

          if (!sDutinka) {
            return;
          }

          const sEWMStorageBinIN = oView
            .getModel("masterModel")
            .getProperty("/ShiftLog/Machine/EWMStorageBinIN");

          const response = await this.oComponent
            .getBaseModel()
            .execFunction("getMaterialStockTubeShell", {
              Product: sDutinka,
              Unit: "KS",
              EWMStorageBinIN: sEWMStorageBinIN,
            });

          if (response.Error) {
            this._oMessageHandler.addMessage(
              this._fnGetText(response.Result),
              "W",
            );
            return;
          }
          const oTubeShellInfo = response.Result;

          oView
            .getModel("tubeShellModel")
            .setProperty("/TubeShellInfo", oTubeShellInfo);

          // show
          const that = this;
          if (!this._oDialog) {
            const aData = [
              { label: "DUTINKA", value: oTubeShellInfo.Product },
              {
                label: "Skladové miesto ",
                value: oTubeShellInfo.EWMStorageBin,
              },
              { label: "Šarža", value: oTubeShellInfo.Batch },
            ];

            const oVBox = new VBox({
              width: "100%",
              items: aData.map(
                (d) =>
                  new HBox({
                    width: "100%",
                    alignItems: "Center",
                    justifyContent: "SpaceBetween",
                    items: [
                      new Label({
                        text: d.label,
                        textAlign: "Left",
                      }).addStyleClass("sapUiTinyMarginBegin"),
                      new Input({
                        value: d.value,
                        editable: false,
                        textAlign: "Right",
                        width: "200px",
                      }),
                    ],
                  }),
              ),
            });

            // Dialog
            this._oDialog = new Dialog({
              title: "Zásoba dutiniek",
              contentWidth: "200px",
              content: oVBox,
              beginButton: new Button({
                text: "Zavrieť",
                press: function () {
                  that._oDialog.close();
                },
              }),
            });

            oView.addDependent(this._oDialog);
          }

          this._oDialog.open();
        },
        prepareTubeShell: async function () {
          const oTubeShellInfo = this._oView
            .getModel("tubeShellModel")
            .getProperty("/TubeShellInfo");

          // Neretrogradny odber
          if (!oTubeShellInfo?.Batch || oTubeShellInfo?.Batch?.length > 10)
            return;

          const aItems = this._oView
            .getModel("masterModel")
            .getProperty("/Items");

          const aItemsWOTubeShellBatch = aItems.filter(
            (item) => !item.TubeShellBatch,
          );

          if (!aItemsWOTubeShellBatch.length) return;

          const oMachine = this._oView
            .getModel("masterModel")
            .getProperty("/ShiftLog/Machine");

          const response = await this.oComponent
            .getBaseModel()
            .execAction("moveTubeShell", {
              Item: {
                Product: oTubeShellInfo.Product,
                Unit: oTubeShellInfo.EWMStockQuantityBaseUnit,
                Batch: oTubeShellInfo.Batch || "",
                ItemCount: aItemsWOTubeShellBatch.length,
                EWMWarehouse: oMachine.EWMWarehouse,
                EWMStorageBinIN: oMachine.EWMStorageBinIN,
                EWMStorageTypeIN: oMachine.EWMStorageTypeIN,
              },
            });

          if (response.Error) {
            this._oMessageHandler.addMessage(
              this._fnGetText(
                "Nenašla sa šarža dutinky so zásobou, doplniť v COGI po rezaní",
              ),
              "W",
            );

            return;
          }
          const oTubeShellInfoNew = response.Result;

          // Zmena tubeShellInfo a informácia o zmene šarže

          if (
            oTubeShellInfo.Batch &&
            oTubeShellInfoNew.Batch !== oTubeShellInfo.Batch
          ) {
            this._oMessageHandler.addMessage(
              this._fnGetText(`Zmena šarže dutinky ${oTubeShellInfoNew.Batch}`),
              "W",
            );

            this._oView
              .getModel("tubeShellModel")
              .setProperty("/TubeShellInfo", oTubeShellInfoNew);
          }

          aItemsWOTubeShellBatch.forEach(
            (item) => (item.TubeShellBatch = oTubeShellInfoNew.Batch),
          );

          this._oView.getModel("masterModel").setProperty("/Items", aItems);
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
      },
    );
  },
);
