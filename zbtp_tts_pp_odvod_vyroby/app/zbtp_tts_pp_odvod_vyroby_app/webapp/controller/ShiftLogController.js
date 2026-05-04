sap.ui.define(
  ["sap/ui/base/ManagedObject", "sap/ui/model/json/JSONModel"],
  function (ManagedObject, JSONModel) {
    "use strict";

    return ManagedObject.extend(
      "zbtpttsppodvodvyrobyapp.controller.ShiftLogController",
      {
        constructor: function (oCallerController) {
          this._oView = oCallerController.getView();
          this._oMessageHandler = oCallerController._oMessageHandler;
          this._fnGetText = oCallerController.getText.bind(oCallerController);
          this._sFragment =
            "zbtpttsppodvodvyrobyapp.view.fragments.ShiftLogPopup";
          this.baseModel = oCallerController.getOwnerComponent().getBaseModel();
        },

        // =========================================================================================================================
        // Nastavenie obsluhy
        // =========================================================================================================================
        show: function () {
          const oView = this._oView;
          const sShiftLog = oView.byId("txtShiftLog").getText();

          this._oPromise = new $.Deferred();

          if (!this._oDialog) {
            this._oDialog = sap.ui.xmlfragment(
              this._oView.getId(),
              this._sFragment,
              this
            );
            this._oView.addDependent(this._oDialog);
          }

          // Načítať stroje a operátorov hneď pri show //presunuté do component.js
          /*     Promise.all([this._loadMachines(), this._loadOperators()])
            .then(() => {
              this._oDialog.open();
            })
            .catch((oError) => {
              const sError = oError.message;
              this._oMessageHandler.addMessage(
                this._fnGetText("errResponse", [sError]),
                "E"
              );
            }); */

          this._oDialog.open();

          const bVisible = !sShiftLog;
          oView.byId("inputMachine").setVisible(bVisible);
          oView.byId("lblMachine").setVisible(bVisible);
          return this._oPromise;
        },

        _loadMachines: function () {
          const oView = this._oView;
          const oFunctionModel = oView.getModel("functionModel");
          const oBindingCtx = oFunctionModel.bindContext("/getMachines(...)");

          return oBindingCtx.execute().then(() => {
            const oResult = oBindingCtx.getBoundContext().getObject();

            const aMachines = oResult.value.map((element) => ({
              id: element.ENGID,
              type: element.RZTYP,
              desc: element.SAP_Description,
            }));

            const oMachineModel = new JSONModel({
              machines: aMachines,
            });
            this._oMachineModel = oMachineModel; // ulož si model pre ďalšie použitie
          });
        },

        _loadOperators: function () {
          const oView = this._oView;
          const oFunctionModel = oView.getModel("functionModel");
          const oBindingCtx = oFunctionModel.bindContext("/getOperators(...)");

          return oBindingCtx.execute().then(() => {
            const oResult = oBindingCtx.getBoundContext().getObject();
            const aOperators = oResult.value.map((element) => ({
              id: element.OPRID,
              desc: element.SAP_Description,
            }));

            const oOperatorModel = new JSONModel({
              operator: aOperators,
            });
            this._oOperatorModel = oOperatorModel; // uloženie pre použitie v VH dialógoch
          });
        },

        onValueHelpMachine: function (oEvent) {
          const oView = this._oView;
          //const oInput = oEvent.getSource();

          if (!this._oMachineDialog) {
            this._oMachineDialog = new sap.m.SelectDialog({
              title: "Vyber stroj",
              items: {
                path: "/ShiftLogData/Machines",
                template: new sap.m.StandardListItem({
                  title: "{ENGID}",
                  info: "{RZTYP}",
                  description: "{SAP_Description}",
                }),
              },
              search: (oEvt) => {
                const sValue = oEvt.getParameter("value");
                const oBinding = oEvt.getSource().getBinding("items");

                const aFilters = [];
                if (sValue) {
                  aFilters.push(
                    new sap.ui.model.Filter({
                      filters: [
                        new sap.ui.model.Filter(
                          "ENGID",
                          sap.ui.model.FilterOperator.Contains,
                          sValue
                        ),
                        new sap.ui.model.Filter(
                          "RZTYP",
                          sap.ui.model.FilterOperator.Contains,
                          sValue
                        ),
                        new sap.ui.model.Filter(
                          "SAP_Description",
                          sap.ui.model.FilterOperator.Contains,
                          sValue
                        ),
                      ],
                      and: false,
                    })
                  );
                }
                oBinding.filter(aFilters);
              },
              confirm: (oEvt) => {
                const oSelectedItem = oEvt.getParameter("selectedItem");
                if (!oSelectedItem) return;

                //oInput.setValue(oSelectedItem.getTitle());
                const oMachine = oSelectedItem.getBindingContext().getObject();

                oView
                  .getModel("masterModel")
                  .setProperty("/ShiftLog/Machine", oMachine);
              },
              cancel: function () {},
            });
            this._oMachineDialog.setModel(oView.getModel("masterModel"));
          }

          this._oMachineDialog.open();
        },
        onValueHelpShiftChange: function (oEvent) {
          const oView = this._oView;
          //const oInput = oEvent.getSource();

          if (!this._oShiftChangeDialog) {
            this._oShiftChangeDialog = new sap.m.SelectDialog({
              title: "Vyber číslo zmeny",
              items: {
                path: "/ShiftLogData/ShiftChanges",
                template: new sap.m.StandardListItem({
                  title: "{id}",
                  description: "{desc}",
                }),
              },
              confirm: function (oEvt) {
                const oSelectedItem = oEvt.getParameter("selectedItem");
                if (!oSelectedItem) return;

                const sShiftChange = oSelectedItem.getTitle();
                //oInput.setValue(sShiftChange);

                oView
                  .getModel("masterModel")
                  .setProperty("/ShiftLog/ShiftChange", sShiftChange);
              },
              cancel: function () {},
            });
            this._oShiftChangeDialog.setContentHeight("30%");
            this._oShiftChangeDialog.setModel(oView.getModel("masterModel"));
          }

          this._oShiftChangeDialog.open();
        },
        onValueHelpRangeWorkers: function (oEvent) {
          const oView = this._oView;
          //const oInput = oEvent.getSource();

          // Vytvor SelectDialog len raz
          if (!this._oRangeWorkersDialog) {
            this._oRangeWorkersDialog = new sap.m.SelectDialog({
              title: "Vyber okruh pracovníkov",
              items: {
                path: "/ShiftLogData/RangeWorkers",
                template: new sap.m.StandardListItem({
                  title: "{id}",
                }),
              },
              confirm: function (oEvt) {
                const oSelectedItem = oEvt.getParameter("selectedItem");
                if (!oSelectedItem) return;
                const sRangeWorkers = oSelectedItem.getTitle();
                //oInput.setValue(sRangeWorkers);
                oView
                  .getModel("masterModel")
                  .setProperty("/ShiftLog/RangeWorkers", sRangeWorkers);
              },
              cancel: function () {},
            });
            this._oRangeWorkersDialog.setContentHeight("20%");
            this._oRangeWorkersDialog.setModel(oView.getModel("masterModel"));
          }

          this._oRangeWorkersDialog.open();
        },
        onValueHelpOperator: function (oEvent) {
          const oView = this._oView;
          //const oInput = oEvent.getSource();

          if (!this._oOperatorVHDialog) {
            this._oOperatorVHDialog = new sap.m.SelectDialog({
              title: "Vyber ID pracovníka",
              items: {
                path: "/ShiftLogData/Operators",
                template: new sap.m.StandardListItem({
                  title: "{OPRID}",
                  description: "{SAP_Description}",
                }),
              },
              search: (oEvt) => {
                const sValue = oEvt.getParameter("value");
                const oBinding = oEvt.getSource().getBinding("items");

                const aFilters = [];
                if (sValue) {
                  aFilters.push(
                    new sap.ui.model.Filter({
                      filters: [
                        new sap.ui.model.Filter(
                          "OPRID",
                          sap.ui.model.FilterOperator.Contains,
                          sValue
                        ),
                        new sap.ui.model.Filter(
                          "SAP_Description",
                          sap.ui.model.FilterOperator.Contains,
                          sValue
                        ),
                      ],
                      and: false,
                    })
                  );
                }
                oBinding.filter(aFilters);
              },
              confirm: (oEvt) => {
                const oSelectedItem = oEvt.getParameter("selectedItem");
                if (!oSelectedItem) return;
                const sOperator = oSelectedItem.getTitle();
                //oInput.setValue(sOperator);
                oView
                  .getModel("masterModel")
                  .setProperty("/ShiftLog/Operator", sOperator);
              },
              cancel: function () {},
            });
            this._oOperatorVHDialog.setModel(oView.getModel("masterModel"));
          }

          this._oOperatorVHDialog.open();
        },
        onConfirm() {
          this._oMessageHandler.clearAllMessages();
          const oView = this._oView;
          const oShiftLogModel = oView
            .getModel("masterModel")
            .getProperty("/ShiftLog");

          const bAllFieldsFilled =
            oShiftLogModel.Machine?.ENGID.trim() &&
            oShiftLogModel.ShiftChange?.trim() &&
            oShiftLogModel.RangeWorkers?.trim() &&
            oShiftLogModel.Operator?.trim();

          if (!bAllFieldsFilled) {
            this._oMessageHandler.addMessage(
              this._fnGetText("errEntryDataMiss"),
              "E"
            );
            return;
          }

          const sShiftLog = `${oShiftLogModel.Machine?.ENGID} - ${oShiftLogModel.Operator} / ${oShiftLogModel.ShiftChange} / ${oShiftLogModel.RangeWorkers}`;
          oView.byId("txtShiftLog").setText(sShiftLog);

          const bVisible = oShiftLogModel.Machine.RZTYP === "M" ? true : false;

          oView.getModel("masterModel").setProperty("/IsMetalized", bVisible);

          // Nastavenie kodov pre met. alebo vr
          const aErrorCodes = oView
            .getModel("masterModel")
            .getProperty("/ErrorCodes");

          const filteredErrorCodes = aErrorCodes.filter((item) => {
            const code = Number(item.KODCHYBY);
            if (item.KODCHYBY === "00") return true; // vždy zobraz 00
            if (bVisible) {
              return code >= 50;
            } else {
              return code <= 49;
            }
          });
          oView
            .getModel("masterModel")
            .setProperty("/ErrorCodes", filteredErrorCodes);

          this.onClose();
        },

        onClose: function (oEvent) {
          const oView = this._oView;
          const sShiftLog = oView.byId("txtShiftLog").getText();
          if (!sShiftLog) {
            this._oMessageHandler.addMessage(
              this._fnGetText("Potrebné zadať údaje obsluhy."),
              "E"
            );

            return;
          }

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
