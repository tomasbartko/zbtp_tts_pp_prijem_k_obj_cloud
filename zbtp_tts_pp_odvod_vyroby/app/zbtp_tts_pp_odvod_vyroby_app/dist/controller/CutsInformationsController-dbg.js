sap.ui.define(
  ["sap/ui/core/mvc/Controller", "sap/m/MessageToast", "sap/m/MessageBox"],
  function (Controller, MessageToast, MessageBox) {
    "use strict";

    return Controller.extend(
      "zbtpttsppodvodvyrobyapp.controller.CutsInformationsContoller",
      {
        // =========================================================================================================================
        // Logy rezania
        // =========================================================================================================================
        constructor: function (oCallerController) {
          this._oView = oCallerController.getView();
          this._oMessageHandler = oCallerController._oMessageHandler;
          this._fnGetText = oCallerController.getText.bind(oCallerController);
          this._sFragment =
            "zbtpttsppodvodvyrobyapp.view.fragments.CutsInformationsPopup";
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

        onloadLogs: async function (bError = true) {
          const oView = this._oView;
          if (bError) {
            this._oMessageHandler.clearAllMessages();
          }

          const oCutPanel = oView.byId("HeadPanel");

          // Získanie vstupných param.
          const oDateFrom = oView.byId("dateFrom").getDateValue();
          let oDateTo = oView.byId("dateTo").getDateValue();
          const sManufacturingOrder = oView.byId("zakazka").getValue();
          //const sMaterial = oView.byId("material").getValue();
          const sCutID = oView.byId("cutID").getValue();

          const chkS = oView.byId("checkS").getSelected();
          const chkM = oView.byId("checkM").getSelected();
          const chkB = oView.byId("checkB").getSelected();

          const aCutTypes = [];

          if (chkS) aCutTypes.push("S");
          if (chkM) aCutTypes.push("M");
          if (chkB) aCutTypes.push("B");

          oDateTo = oDateTo ? oDateTo : oDateFrom;

          const bDatesFilled = oDateFrom && oDateTo;
          //const bMaterial = !!sMaterial;
          const bOrder = !!sManufacturingOrder;

          const bCutID = !!sCutID;

          // Validácia povinných dátumov
          if (!(bDatesFilled || bOrder || bCutID)) {
            this._oMessageHandler.addMessage(
              this._fnGetText("Vyplnte obdobie, zákazku alebo číslo rezania"),
              "E",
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
            //Material: sMaterial,
            ManufacturingOrder: sManufacturingOrder,
            CutID: sCutID,
            CutType: aCutTypes.join(","),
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
              this._oMessageHandler.addMessage(
                this._fnGetText(
                  "Za zadané obdobie neboli nájdene žiadne logy rezania",
                ),
                "W",
              );
              return;
            }

            const rezania = oResult.Rezania || [];
            const kotuceRezania = oResult.KotuceRezania || [];
            const zakazky = oResult.Zakazky || [];

            const isMetalized = rezania.CutType === "M";
            // obohatenie všetkých polí o CutStateText
            const enrichedRezania = this.enrichWithCutStateText(
              rezania,
              "Head",
              isMetalized,
            );
            const enrichedKotuceRezania = this.enrichWithCutStateText(
              kotuceRezania,
              "Item",
              isMetalized,
            );
            const enrichedZakazky = this.enrichWithCutStateText(
              zakazky,
              "Order",
              isMetalized,
            );

            enrichedRezania.sort((a, b) => Number(b.CutID) - Number(a.CutID));

            const oLogModel = oView.getModel("logModel");
            oLogModel.setProperty("/Rezania", enrichedRezania || []);
            oLogModel.setProperty(
              "/KotuceRezania",
              enrichedKotuceRezania || [],
            );
            oLogModel.setProperty("/Zakazky", enrichedZakazky || []);

            oLogModel.setProperty("/SelectedCuts", enrichedRezania); // reset selected

            oView.byId("headTable").setVisible(true);
            oCutPanel.setExpanded(true);
            oView.byId("ordersTable").setVisible(false);
            oView.byId("itemsTable").setVisible(false);
          } catch (oError) {
            const sMsg = oError.Message || oError.message;
            this._oMessageHandler.addMessage(
              this._fnGetText("Chyba pri načitávani rezaní: " + sMsg),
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
          const oLogModel = oView.getModel("logModel");

          const aHeaderCuts = oLogModel.getProperty("/Rezania");

          const oPrevSelectedHeader = oLogModel.getProperty("/SelectedCuts");

          const oOrdersTable = oView.byId("ordersTable");
          const oItemsTable = oView.byId("itemsTable");
          // Toggle – ak klikáš na tú istú zákazku, resetni filter a skry tabuľky
          if (
            oPrevSelectedHeader &&
            oPrevSelectedHeader.length === 1 &&
            oPrevSelectedHeader[0].CutID === oSelectedHeader.CutID &&
            oOrdersTable.getVisible() && // <-- pridaj túto podmienku
            oItemsTable.getVisible()
          ) {
            oLogModel.setProperty("/SelectedCuts", aHeaderCuts);
            oLogModel.setProperty("/FilteredZakazky", []);
            oLogModel.setProperty("/FilteredKotuce", []);

            oView.byId("ordersTable").setVisible(false);
            oView.byId("itemsTable").setVisible(false);
            oList.removeSelections(true);
            this._oComponent.setBusy(false);
            return;
          }

          // Nastav novú zákazku
          oLogModel.setProperty("/SelectedCuts", [oSelectedHeader]);

          // Zobraz tabuľky Zakázky a Kotúče
          oView.byId("ordersTable").setVisible(true);
          oView.byId("itemsTable").setVisible(true);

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
          //potrebné modifikovať na urovniach HEad, Orders, Items
          let sErrorMessage;

          if (sStructure === "Head") {
            if (sCutState === "9") {
              sErrorMessage = "Dokončené";
            } else {
              switch (sCutState) {
                case "1":
                  sErrorMessage = "Chyba pri zmene dĺžky návinu vstup. kotúča";
                  break;
                case "2":
                  sErrorMessage = "Chyba pri zmene č. zhodu vstup. kotúča";
                  break;
                default:
                  sErrorMessage = "V priebehu rezania sa vyskytli chyby";
                  break;
              }
            }

            return sErrorMessage;
          }

          if (sStructure === "Order") {
            if (sCutState === "9") {
              sErrorMessage = "Dokončené";
            } else {
              switch (sCutState) {
                case "0":
                  sErrorMessage = "Chyba pri preučtovaní na voľnu zásobu";
                  break;
                case "1":
                  sErrorMessage = "Chyba pri vytvorení odvodu.";
                  break;
                default:
                  sErrorMessage = "Na zákazakách sa vykytli chyby";
              }
            }
            return sErrorMessage;
          }

          if (sStructure === "Item") {
            if (sCutState === "9") {
              sErrorMessage = "Dokončené";
            } else {
              switch (sCutState) {
                case "1":
                  sErrorMessage = "Chyba krok 1: Šarža sa nezabalila na paletu";
                  break;
                case "2":
                  if (isMetalized) {
                    sErrorMessage =
                      "Chyba kroku 2: Šarža sa nezabalila na PACK";
                  } else {
                    sErrorMessage = "Chyba kroku 2: Nezapisaná klasifikácia";
                  }
                  break;
                case "3":
                  if (isMetalized) {
                    sErrorMessage = "Chyba kroku 3: Nezapisaná klasifikácia";
                  }
              }
            }
          }

          return sErrorMessage;
        },
        enrichWithCutStateText(array, sStructure, isMetalized = false) {
          return array.map((entry) => {
            const cutState = entry.CutState;
            const text = this.setCutStateText(
              cutState,
              sStructure,
              isMetalized,
            );
            return {
              ...entry,
              CutStateText: text,
            };
          });
        },
        onStornoPress: function (oEvent) {
          this._oComponent.setBusy(true);

          const oSource = oEvent.getSource();
          const oContext = oSource.getBindingContext("logModel");
          const oData = oContext.getObject();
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
                  const response = await that._oComponent.execAction(
                    "stornoProdOrderConfirm",
                    param,
                  );

                  if (response.value.Error) {
                    sap.m.MessageToast.show(
                      `Chyba rezanie ${oData.CutID} sa nepodarilo stornovať: ${response.value.Result}.`,
                    );
                    return;
                  }
                  sap.m.MessageToast.show(
                    `Rezanie ${oData.CutID} bolo stornované.`,
                  );
                } catch (oError) {
                } finally {
                  sap.m.MessageToast.show(
                    `Chyba rezanie ${oData.CutID}: ${oError?.value}.`,
                  );
                  that._oComponent.setBusy(false);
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
                  this.onloadLogs();
                } catch (oError) {
                  const sError = oError.message;
                  that._oMessageHandler.addMessage(
                    that._fnGetText("errResponse", [sError]),
                    "E",
                  );
                } finally {
                  sap.m.MessageToast.show(
                    `Chyba rezanie ${oData.CutID}: ${oError?.value}.`,
                  );
                  that._oComponent.setBusy(false);
                }
              }
            },
          });
        },
        onPrintPACKLabel: async function (oEvent) {
          if (!this._oPackSelectDialog) {
            this._oPackSelectDialog = sap.ui.xmlfragment(
              this._oView.getId(),
              "zbtpttsppodvodvyrobyapp.view.fragments.PackSelectDialog",
              this,
            );
            this._oView.addDependent(this._oPackSelectDialog);
          }

          this._oPackSelectDialog.open();
        },
        onConfirmPackDialog: function () {
          const oTable = sap.ui
            .getCore()
            .byId(this._oView.getId() + "--packSelectTable");
          const aSelectedItems = oTable.getSelectedItems();

          if (!aSelectedItems.length) {
            sap.m.MessageToast.show("Vyberte aspoň jeden PACK na tlač.");
            return;
          }

          const aSelectedPacks = aSelectedItems.map((item) =>
            item.getBindingContext("rollPairModel").getObject(),
          );

          this._oPackSelectDialog.close();

          // Tu môžeš volať API alebo funkciu, ktorá vytlačí etikety
          this._printPackLabels(aSelectedPacks);
        },

        onCancelPackDialog: function () {
          this._oPackSelectDialog.close();
        },
        async onPrint() {
          const oView = this._oView;

          const oDialog = oView.byId("detailsDialog");

          // Získať referenciu na tabuľku
          const oTable = oView.byId("itemsTable");

          // 1️⃣ Získať vybrané riadky (ColumnListItem objekty)
          const aSelectedItems = oTable.getSelectedItems();

          // 2️⃣ Získať dáta vybraných riadkov z modelu
          const aSelectedData = aSelectedItems.map(function (oItem) {
            return oItem.getBindingContext("logModel").getObject();
          });

          if (!aSelectedData.length) {
            this._oMessageHandler.addMessage(
              "Nebol vybraný žiadný kotúčik",
              "E",
            );
            this._oMessageHandler.show();
            return;
          }

          const aBatches = aSelectedData
            .filter((item) => item.OperationCode !== "2")
            .map((item) => item.FinalBatch);

          if (!aBatches.length) {
            this._oMessageHandler.addMessage(
              "Nebol vybraný žiadný finálny alebo polotovarový kotúčik",
              "E",
            );
            return;
          }

          const oComponent = this._oComponent;

          const mParams = {
            Batches: aBatches,
          };
          oDialog.setBusy(true);

          try {
            const result = await oComponent
              .getBaseModel()
              .execAction("printService", mParams);

            const aErr = result.filter((res) => res.Error);

            if (aErr.length) {
              for (const oErr of aErr) {
                this._oMessageHandler.addMessage(oErr.Message, "E");
              }
            } else {
              this._oMessageHandler.addMessage("Tlač prebehla úspešne", "S");
            }
          } catch (oError) {
            this._oMessageHandler.addMessage(
              oError.Message || oError.message,
              "E",
            );
          } finally {
            oDialog.setBusy(false);
          }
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
