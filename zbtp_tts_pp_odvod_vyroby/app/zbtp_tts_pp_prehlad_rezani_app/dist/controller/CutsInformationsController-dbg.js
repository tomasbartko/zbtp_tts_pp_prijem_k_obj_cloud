sap.ui.define(
  ["sap/ui/core/mvc/Controller", "sap/m/MessageToast", "sap/m/MessageBox"],
  function (Controller, MessageToast, MessageBox) {
    "use strict";

    return Controller.extend(
      "zbtpttsppprehladrezaniapp.controller.CutsInformationsContoller",
      {
        // =========================================================================================================================
        // Logy rezania
        // =========================================================================================================================
        constructor: function (oCallerController) {
          this._oView = oCallerController.getView();
          this._oMessageHandler = oCallerController._oMessageHandler;
          this._fnGetText = oCallerController.getText.bind(oCallerController);
          this._sFragment =
            "zbtpttsppprehladrezaniapp.view.CutsInformationsPopup";
          this._oComponent = oCallerController.getOwnerComponent();
        },
        // =========================================================================================================================
        // Zobrazenia vyskakovaciaho
        // =========================================================================================================================
        show: function () {
          this._oPromise = new $.Deferred();
          if (!this._oDialog) {
            this._oDialog = sap.ui.xmlfragment(
              this._oView.getId(),
              this._sFragment,
              this,
            );
            this._oView.addDependent(this._oDialog);
          }
          this._oComponent.setBusy(false);
          this._oDialog.open();
          this._oPromise.resolve();
          return this._oPromise;
        },

        onloadLogs: async function () {
          const oView = this._oView;
          const oCutPanel = oView.byId("HeadPanel");

          // Získanie vstupných param.
          const oDateFrom = oView.byId("dateFrom").getDateValue();
          const oDateTo = oView.byId("dateTo").getDateValue();
          const sManufacturingOrder = oView.byId("zakazka").getValue();
          const sMaterial = oView.byId("material").getValue();
          const chkS = oView.byId("checkS").getSelected();
          const chkM = oView.byId("checkM").getSelected();
          const chkB = oView.byId("checkB").getSelected();

          if (chkS) CutType.push("S");
          if (chkM) CutType.push("M");
          if (chkB) CutType.push("B");

          const bDatesFilled = oDateFrom && oDateTo;
          const bMaterial = !!sMaterial;
          const bOrder = !!sManufacturingOrder;

          // Validácia povinných dátumov
          if (!(bDatesFilled || bMaterial || bOrder)) {
            MessageBox.error(
              this._fnGetText("Vyplnte obdobie, zákazku alebo material"),
            );
            return;
          }

          // Pomocná funkcia na zlúčenie dátumu + času
          let oDateTimeFrom, oDateTimeTo;

          if (bDatesFilled) {
            const mergeDateAndTime = (date, time, fallbackTime) => {
              const result = new Date(date);
              if (time instanceof Date) {
                result.setHours(
                  time.getHours(),
                  time.getMinutes(),
                  time.getSeconds(),
                );
              } else {
                result.setHours(...fallbackTime); // napr. [0,0,0] alebo [23,59,0]
              }
              return result;
            };

            // Získanie časov
            const oTimeFrom = oView.byId("timeFrom").getDateValue();
            const oTimeTo = oView.byId("timeTo").getDateValue();

            // Spojené datetime hodnoty
            oDateTimeFrom = mergeDateAndTime(oDateFrom, oTimeFrom, [0, 0, 0]);
            oDateTimeTo = mergeDateAndTime(oDateTo, oTimeTo, [23, 59, 0]);

            // Výsledok v ISO formáte bez milisekúnd
            const toLocalISOStringShort = (date) => {
              return new Date(date.getTime() - date.getTimezoneOffset() * 60000)
                .toISOString()
                .slice(0, 19); // "YYYY-MM-DDTHH:MM:SS"
            };

            oDateTimeFrom = toLocalISOStringShort(oDateTimeFrom);
            oDateTimeTo = toLocalISOStringShort(oDateTimeTo);
          }
          const mParams = {
            DateFrom: oDateTimeFrom,
            DateTo: oDateTimeTo,
            Material: sMaterial,
            Order: sManufacturingOrder,
            CutType: CutType,
          };

          try {
            const oResult = await this._oComponent
              .getBaseModel()
              .execFunction("getAllCutLogs", mParams);

            if (
              !oResult ||
              !Array.isArray(oResult.Rezania) ||
              oResult.Rezania === 0
            ) {
              MessageToast.show(
                "Za zadané obdobie neboli nájdene žiadne logy rezania",
              );
              return;
            }

            const rezania = oResult.Rezania || [];
            const kotuceRezania = oResult.KotuceRezania || [];
            const zakazky = oResult.Zakazky || [];

            // obohatenie všetkých polí o CutStateText
            const enrichedRezania = this.enrichWithCutStateText(rezania);
            const enrichedKotuceRezania =
              this.enrichWithCutStateText(kotuceRezania);
            const enrichedZakazky = this.enrichWithCutStateText(zakazky);

            const oLogModel = this._oView.getModel("logModel");
            oLogModel.setProperty("/Rezania", enrichedRezania || []);
            oLogModel.setProperty(
              "/KotuceRezania",
              enrichedKotuceRezania || [],
            );
            oLogModel.setProperty("/Zakazky", enrichedZakazky || []);

            enrichedRezania.sort((a, b) => a.ArmNumber - b.ArmNumber);

            oLogModel.setProperty("/SelectedCuts", enrichedRezania); // reset selected

            this._oView.byId("headTable").setVisible(true);
            oCutPanel.setExpanded(true);
            this._oView.byId("ordersTable").setVisible(false);
            this._oView.byId("itemsTable").setVisible(false);
          } catch (oError) {
            this._oMessageHandler.addMessage(
              this._fnGetText("errChargLoad"),
              "E",
            );
            return Promise.reject(oError);
          }
        },
        onHeaderSelect: function (oEvent) {
          this._oComponent.setBusy(true);
          const oView = this._oView;
          const oList = oEvent.getSource();
          const oSelectedItem = oEvent.getParameter("listItem");
          if (!oSelectedItem) return;
          const oOrderPanel = oView.byId("OrderPanel");
          const oItemPanel = oView.byId("ItemPanel");

          const oContext = oSelectedItem.getBindingContext("logModel");
          const oSelectedHeader = oContext.getObject();
          const oLogModel = this._oView.getModel("logModel");

          const aHeaderCuts = oLogModel.getProperty("/Rezania");

          const oPrevSelectedHeader = oLogModel.getProperty("/SelectedCuts");

          // Toggle – ak klikáš na tú istú zákazku, resetni filter a skry tabuľky
          if (
            oPrevSelectedHeader &&
            oPrevSelectedHeader.length === 1 &&
            oPrevSelectedHeader[0].CutID === oSelectedHeader.CutID
          ) {
            oLogModel.setProperty("/SelectedCuts", aHeaderCuts);
            oLogModel.setProperty("/FilteredZakazky", []);
            oLogModel.setProperty("/FilteredKotuce", []);

            this._oView.byId("ordersTable").setVisible(false);
            this._oView.byId("itemsTable").setVisible(false);
            oList.removeSelections(true);
            this._oComponent.setBusy(false);
            return;
          }

          // Nastav novú zákazku
          oLogModel.setProperty("/SelectedCuts", [oSelectedHeader]);

          // Zobraz tabuľky Zakázky a Kotúče
          this._oView.byId("ordersTable").setVisible(true);
          this._oView.byId("itemsTable").setVisible(true);

          // Filter podľa CutID
          const sCutID = oSelectedHeader.CutID;

          const aFilteredZakazky = (
            oLogModel.getProperty("/Zakazky") || []
          ).filter((item) => item.CutID === sCutID);
          const aFilteredKotuce = (
            oLogModel.getProperty("/KotuceRezania") || []
          ).filter((item) => item.CutID === sCutID);

          oLogModel.setProperty("/FilteredZakazky", aFilteredZakazky);
          oOrderPanel.setExpanded(true);
          oLogModel.setProperty("/FilteredKotuce", aFilteredKotuce);
          oItemPanel.setExpanded(true);
          oList.removeSelections(true);
          this._oComponent.setBusy(false);
        },
        setCutStateText(sCutState, sStructure, isMetalized = false) {
          let sErrorMessage;

          if (sStructure === "Head") {
            if (sCutState === "9") {
              sErrorMessage = "Rezanie úspešne dokončené";
            } else {
              switch (nextStep) {
                case "1":
                  sErrorMessage = "Chyba pri zmene dĺžky návinu vstup. kotúča";
                  break;
                case "2":
                  sErrorMessage = "Chyba pri zmene č. zhodu vstup. kotúča";
                  break;
                default:
                  sErrorMessage =
                    "V priebehu rezania sa vyskytli neočakávané chyby";
                  break;
              }
            }

            return sErrorMessage;
          }

          if (sStructure === "Order") {
            if (sCutState === "9") {
              sErrorMessage = "Rezanie zak. úspešne dokončené";
            } else {
              switch (sCutState) {
                case "0":
                  sErrorMessage = "Chyba pri preučtovaní na voľnu zásobu";
                  break;
                case "1":
                  sErrorMessage = "Chyba pri vytvorení odvodu.";
                  break;
                /*                 case "2":
                  sErrorMessage =
                    "Chyba pri kroku 3: Potvrdenie príjmu dodávky.";
                  break;
                case "3":
                  sErrorMessage =
                    "Chyba pri kroku 4: Vytvorenie a potvrdenie skladového príkazu.";
                  break; */
                default:
                  sErrorMessage = "Na zákazakách sa vykytli chyby";
              }
            }
            return sErrorMessage;
          }

          switch (nextStep) {
            case "1":
              sErrorMessage = "Chyba pri kroku 1: Materiál a šarža balenie.";
              break;
            case "2":
              if (isMetalized) {
                sErrorMessage = "Chyba pri kroku 2: PackID zabalený na paletu.";
              } else {
                sErrorMessage = "Chyba pri kroku 2: Klasifikácia zapísaná.";
              }
              break;
            case "3" && isMetalized:
              sErrorMessage = "Chyba pri kroku 3: Klasifikácia zapísaná.";
              break;
            case "4" && isMetalized:
              sErrorMessage = "Chyba pri kroku 3: Klasifikácia zapísaná.";
            case "9":
              sErrorMessage = "Odvod úspešné dokončený"; // všetky kroky prebehli
              break;
            default:
              sErrorMessage = "Rezanie kotúčika úspešne dokončené.";
          }

          return sErrorMessage;
        },

        enrichWithCutStateText(array, isMetalized = false) {
          return array.map((entry) => {
            const cutState = entry.CutState;
            const text = this.setCutStateText(cutState, isMetalized);
            return {
              ...entry,
              CutStateText: text,
            };
          });
        },
        onStornoPress: function (oEvent) {
          const oSource = oEvent.getSource();
          const oContext = oSource.getBindingContext("logModel");
          const oData = oContext.getObject();

          if (oData.IsCuttingCancelled) {
            that._oMessageHandler.addMessage(
              `Rezanie ${oData.CutID} už bolo stornované`,
              "E",
            );

            return;
          }

          const param = {
            CutID: oData.CutID,
            ConfirmationGroup: oData.ConfirmationGroup,
            ConfirmationCount: oData.ConfirmationCount,
          };

          const that = this;

          sap.m.MessageBox.confirm(`Stornovať rezanie ${oData.CutID}?`, {
            onClose: async (sAction) => {
              if (sAction === "OK") {
                try {
                  this._oComponent.setBusy(true);

                  const response = await that._oComponent.execAction(
                    "stornoProductionOrderConfirm",
                    param,
                  );

                  const { Items, Orders, Head } = response;

                  if (Head.Error) {
                    for (const msg of Head.Message) {
                      that._oMessageHandler.addMessage(msg, "E");
                    }
                  }

                  if (Items.some((item) => item.Error === true)) {
                    for (const item of Items) {
                      if (item.Error === true && Array.isArray(item.Message)) {
                        for (const msg of item.Message) {
                          that._oMessageHandler.addMessage(msg, "E");
                        }
                      }
                    }
                  }

                  if (Orders.some((order) => order.Error === true)) {
                    for (const order of Orders) {
                      if (
                        order.Error === true &&
                        Array.isArray(order.Message)
                      ) {
                        for (const msg of order.Message) {
                          that._oMessageHandler.addMessage(msg, "E");
                        }
                      }
                    }
                  }

                  for (const order of Orders) {
                    if (!order.Error) {
                      const msg = that._fnGetText("successCreateConf", [
                        order.ConfirmationGroup,
                        order.ConfirmationCount,
                        order.ManufacturingOrder,
                      ]);
                      that._oMessageHandler.addMessage(msg, "I");
                    } else {
                      const msg = that._fnGetText("failCreateConf", [
                        order.ConfirmationGroup,
                        order.ConfirmationCount,
                        order.ManufacturingOrder,
                      ]);
                      that._oMessageHandler.addMessage(msg, "I");
                    }
                  }
                  await that.onloadLogs();
                } catch (oError) {
                  const sError = oError.message;
                  that._oMessageHandler.addMessage(
                    that._fnGetText("errResponse", [sError]),
                    "E",
                  );
                } finally {
                  this._oComponent.setBusy(false);
                  that._oMessageHandler.show();
                }
              }
            },
          });
        },
        onRefresh: function () {
          const oView = this._oView;
          const oCutPanel = oView.byId("HeadPanel");
          const oOrderPanel = oView.byId("OrderPanel");
          const oItemPanel = oView.byId("ItemPanel");

          ["dateFrom", "dateTo", "zakazka", "material"].forEach((id) => {
            const oControl = oView.byId(id);
            if (!oControl) return;

            // DatePicker a TimePicker majú setDateValue/setTimeValue
            if (oControl.setDateValue) {
              oControl.setDateValue(null);
            } else if (oControl.setValue) {
              // bežné Inputy majú setValue
              oControl.setValue("");
            }

            oCutPanel.setExpanded(false);
            oOrderPanel.setExpanded(false);
            oItemPanel.setExpanded(false);
          });

          const oLogModel = this._oView.getModel("logModel");
          oLogModel.setData({
            SelectedCuts: [],
            FilteredZakazky: [],
            FilteredKotuce: [],
          });
        },
        onFinishPress: function (oEvent) {
          const oSource = oEvent.getSource();
          const oContext = oSource.getBindingContext("logModel");
          const oData = oContext.getObject();

          if (oData.CutState === "9") {
            sap.m.MessageBox.information(
              `Rezanie ${oData.CutID} už bolo dokončené`,
              {
                title: "Informácia",
                actions: [sap.m.MessageBox.Action.OK],
                onClose: function () {},
              },
            );

            return;
          }

          if (oData.IsCuttingCancelled) {
            sap.m.MessageBox.information(
              `Rezanie ${oData.CutID} bolo stornované`,
              {
                title: "Informácia",
                actions: [sap.m.MessageBox.Action.OK],
                onClose: function () {},
              },
            );

            return;
          }

          const param = {
            CutID: oData.CutID,
          };

          const that = this;

          sap.m.MessageBox.confirm(`Dokončiť rezanie ${oData.CutID}?`, {
            onClose: async (sAction) => {
              if (sAction === "OK") {
                this._oComponent.setBusy(true);
                try {
                  const response = await that._oComponent
                    .getBaseModel()
                    .execAction("createProdOrderConfirm", param);

                  const { Items, Orders, Head } = response;

                  if (Head.Error) {
                    for (const msg of Head.Message) {
                      that._oMessageHandler.addMessage(msg, "E");
                    }
                  }

                  if (Items.some((item) => item.Error === true)) {
                    for (const item of Items) {
                      if (item.Error === true && Array.isArray(item.Message)) {
                        for (const msg of item.Message) {
                          that._oMessageHandler.addMessage(msg, "E");
                        }
                      }
                    }
                  }

                  if (Orders.some((order) => order.Error === true)) {
                    for (const order of Orders) {
                      if (
                        order.Error === true &&
                        Array.isArray(order.Message)
                      ) {
                        for (const msg of order.Message) {
                          that._oMessageHandler.addMessage(msg, "E");
                        }
                      }
                    }
                  }

                  for (const order of Orders) {
                    if (!order.Error) {
                      const msg = that._fnGetText("successCreateConf", [
                        order.ConfirmationGroup,
                        order.ConfirmationCount,
                        order.ManufacturingOrder,
                      ]);
                      that._oMessageHandler.addMessage(msg, "I");
                    } else {
                      const msg = that._fnGetText("failCreateConf", [
                        order.ConfirmationGroup,
                        order.ConfirmationCount,
                        order.ManufacturingOrder,
                      ]);
                      that._oMessageHandler.addMessage(msg, "I");
                    }
                  }
                  await that.onloadLogs();
                } catch (oError) {
                  const sError = oError.message;
                  that._oMessageHandler.addMessage(
                    that._fnGetText("errResponse", [sError]),
                    "E",
                  );
                } finally {
                  that._oComponent.setBusy(false);
                }
              }
            },
          });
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
