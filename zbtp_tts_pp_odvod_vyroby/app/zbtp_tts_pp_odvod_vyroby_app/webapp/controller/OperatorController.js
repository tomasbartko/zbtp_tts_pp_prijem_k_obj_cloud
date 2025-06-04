sap.ui.define(
  [
    "sap/ui/base/ManagedObject",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageBox",
    "sap/m/MessageToast",
  ],
  function (ManagedObject, JSONModel, MessageBox, MessageToast) {
    "use strict";

    return ManagedObject.extend(
      "zbtpttsppodvodvyrobyapp.controller.OperatorController",
      {
        constructor: function (oView) {
          this._oView = oView;
          this._sFragment = "zbtpttsppodvodvyrobyapp.view.fragments.operator";
        },

        exit: function () {
          if (this._oDialog) {
            this._oView.removeDependent(this._oDialog);
            this._oDialog.destroy(true);
          }
          delete this._oDialog;
          delete this._oView;
        },

        show: function () {
          this._oPromise = new $.Deferred();

          if (!this._oDialog) {
            this._oDialog = sap.ui.xmlfragment(
              this._oView.getId(),
              this._sFragment,
              this
            );
            this._oView.addDependent(this._oDialog);
            //this._initModel(oComponents);
            this._oDialog.open();
          } else {
            //this._initModel(oComponents);
            this._oDialog.open();
          }

          return this._oPromise;
        },

        _initModel: function (oComponents) {
          this._oDialog.setModel(new JSONModel(oComponents), "operatorModel");
        },

        onValueHelpMachine: function (oEvent) {
          const oView = this._oView;
          const oInput = oEvent.getSource();
          let aMachines = [];
          const oFunctionModel = oView.getModel("functionModel");
          const oBindingCtx = oFunctionModel.bindContext("/getMachines(...)");

          oBindingCtx
            .execute()
            .then(() => {
              const oResult = oBindingCtx.getBoundContext().getObject();

              oResult.value.forEach((element) => {
                aMachines.push({
                  id: element.ENGID,
                  type: element.RZTYP,
                  description: element.SAP_Description,
                });
              });

              const oMachineModel = new sap.ui.model.json.JSONModel({
                machines: aMachines,
              });

              if (!this._oMachineDialog) {
                this._oMachineDialog = new sap.m.SelectDialog({
                  title: "Vyber stroj",
                  items: {
                    path: "/machines",
                    template: new sap.m.StandardListItem({
                      title: "{id}",
                      info: "{type}",
                      description: "{desc}",
                    }),
                  },
                  confirm: function (oEvt) {
                    const oSelectedItem = oEvt.getParameter("selectedItem");
                    if (oSelectedItem) {
                      oInput.setValue(oSelectedItem.getTitle());
                      oView
                        .getModel("masterModel")
                        .setProperty(
                          "/Operator/Machine",
                          oSelectedItem.getTitle()
                        );
                    }
                  },
                  cancel: function () {
                    // nič
                  },
                });

                this._oMachineDialog.setModel(oMachineModel);
              }

              this._oMachineDialog.open();
            })
            .catch((oError) => {
              //doplniť
              console.log("Chyba akcie:", oError);
            });
        },
        onValueHelpShiftChange: function (oEvent) {
          const oView = this._oView;
          const oInput = oEvent.getSource();

          const aShiftChange = [
            { id: "I.", desc: "Smena 6:00 - 14:00" },
            { id: "II.", desc: "Smena 14:00 - 22:00" },
            { id: "III.", desc: "Smena 22:00 - 6:00" },
          ];

          const oShiftChange = new sap.ui.model.json.JSONModel({
            shiftChange: aShiftChange,
          });

          if (!this._oShiftChangeDialog) {
            this._oShiftChangeDialog = new sap.m.SelectDialog({
              title: "Vyber číslo zmeny",
              items: {
                path: "/shiftChange",
                template: new sap.m.StandardListItem({
                  title: "{id}",
                  description: "{desc}",
                }),
              },
              search: function (oEvt) {
                const sValue = oEvt.getParameter("value");
                const oFilter = new sap.ui.model.Filter(
                  "id",
                  sap.ui.model.FilterOperator.Contains,
                  sValue
                );
                oEvt.getSource().getBinding("items").filter([oFilter]);
              },
              confirm: function (oEvt) {
                const oSelectedItem = oEvt.getParameter("selectedItem");
                if (oSelectedItem) {
                  oInput.setValue(oSelectedItem.getTitle());
                  oView
                    .getModel("masterModel")
                    .setProperty(
                      "/Operator/ShiftChange",
                      oSelectedItem.getTitle()
                    );
                }
              },
              cancel: function () {
                //
              },
            });
            this._oShiftChangeDialog.setContentHeight("20%");
            this._oShiftChangeDialog.setModel(oShiftChange);
          }

          this._oShiftChangeDialog.open();
        },
        onValueHelpRangeWorkers: function (oEvent) {
          const oView = this._oView;
          const oInput = oEvent.getSource();

          const aRangeWorkers = [
            { id: "A" },
            { id: "B" },
            { id: "C" },
            { id: "D" },
          ];

          // Vytvor model
          const oRangeWorkers = new sap.ui.model.json.JSONModel({
            rangeWorkers: aRangeWorkers,
          });

          // Vytvor SelectDialog len raz
          if (!this._oRangeWorkersDialog) {
            this._oRangeWorkersDialog = new sap.m.SelectDialog({
              title: "Vyber okruh pracovníkov",
              items: {
                path: "/rangeWorkers",
                template: new sap.m.StandardListItem({
                  title: "{id}",
                }),
              },
              search: function (oEvt) {
                const sValue = oEvt.getParameter("value");
                const oFilter = new sap.ui.model.Filter(
                  "id",
                  sap.ui.model.FilterOperator.Contains,
                  sValue
                );
                oEvt.getSource().getBinding("items").filter([oFilter]);
              },
              confirm: function (oEvt) {
                const oSelectedItem = oEvt.getParameter("selectedItem");
                if (oSelectedItem) {
                  oInput.setValue(oSelectedItem.getTitle());
                  oView
                    .getModel("masterModel")
                    .setProperty(
                      "/Operator/RangeWorkers",
                      oSelectedItem.getTitle()
                    );
                }
              },
              cancel: function () {
                // nič
              },
            });
            this._oRangeWorkersDialog.setContentHeight("15%");
            this._oRangeWorkersDialog.setModel(oRangeWorkers);
          }

          this._oRangeWorkersDialog.open();
        },
        onValueHelpOperator: function (oEvent) {
          const oView = this._oView;
          const oInput = oEvent.getSource();
          const aOperator = [];
          const oFunctionModel = oView.getModel("functionModel");
          const oBindingCtx = oFunctionModel.bindContext("/getOperators(...)");

          oBindingCtx
            .execute()
            .then(() => {
              const oResult = oBindingCtx.getBoundContext().getObject();
              oResult.value.forEach((element) => {
                aOperator.push({
                  id: element.OPRID,
                  desc: element.SAP_Description,
                });
              });

              const oOperator = new sap.ui.model.json.JSONModel({
                operator: aOperator,
              });

              if (!this._oOperatorVHDialog) {
                this._oOperatorVHDialog = new sap.m.SelectDialog({
                  title: "Vyber ID pracovníka",
                  items: {
                    path: "/operator",
                    template: new sap.m.StandardListItem({
                      title: "{id}",
                      description: "{desc}",
                    }),
                  },
                  search: function (oEvt) {
                    const sValue = oEvt.getParameter("value");
                    const oFilter = new sap.ui.model.Filter(
                      "id",
                      sap.ui.model.FilterOperator.Contains,
                      sValue
                    );
                    oEvt.getSource().getBinding("items").filter([oFilter]);
                  },
                  confirm: function (oEvt) {
                    const oSelectedItem = oEvt.getParameter("selectedItem");
                    if (oSelectedItem) {
                      oInput.setValue(oSelectedItem.getTitle());
                      oView
                        .getModel("masterModel")
                        .setProperty(
                          "/Operator/OperatorID",
                          oSelectedItem.getTitle()
                        );
                    }
                  },
                  cancel: function () {
                    // nič
                  },
                });

                this._oOperatorVHDialog.setModel(oOperator);
              }

              this._oOperatorVHDialog.open();
            })
            .catch((oError) => {
              //doplniť
              console.log("Chyba akcie:", oError);
            });
        },
        onConfirm() {
          const oView = this._oView;
          const oOperatorModel = oView
            .getModel("masterModel")
            .getProperty("/Operator");

          const bAllFieldsFilled =
            oOperatorModel.Machine?.trim() &&
            oOperatorModel.ShiftChange?.trim() &&
            oOperatorModel.RangeWorkers?.trim() &&
            oOperatorModel.OperatorID?.trim();

          if (!bAllFieldsFilled) {
            MessageBox.error("Vyplňte všetky povinné polia.");
            return;
          }

          const sOperator = `${oOperatorModel.Machine} - ${oOperatorModel.OperatorID} / ${oOperatorModel.ShiftChange} / ${oOperatorModel.RangeWorkers}`;
          oView.byId("txtOperator").setText(sOperator);
          this.onClose();
        },

        onClose: function (oEvent) {
          this._oDialog.close();
          this._oPromise.reject();
        },
      }
    );
  }
);
