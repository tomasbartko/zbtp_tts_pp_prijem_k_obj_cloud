sap.ui.define(
  [
    "zbtpttsppprehladrezaniapp/controller/BaseController",
    "zbtpttsppprehladrezaniapp/util/MessageHandler",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
    "zbtpttsppprehladrezaniapp/util/Formatter",
    "zbtpttsppprehladrezaniapp/controller/HandlingUnitController",
  ],
  (
    BaseController,
    MessageHandler,
    JSONModel,
    MessageToast,
    MessageBoxFormatter,
    Formatter,
    HandlingUnitController,
  ) => {
    "use strict";

    return BaseController.extend(
      "zbtpttsppprehladrezaniapp.controller.Master",
      {
        formatter: Formatter,
        onInit() {
          const oView = this.getView();

          if (!this._oMessageHandler) {
            this._oMessageHandler = new MessageHandler(oView);
          }

          if (!this._oHandlingUnitController) {
            this._oHandlingUnitController = new HandlingUnitController(this);
          }

          this._oComponent = this.getOwnerComponent();

          document.addEventListener("keydown", (oEvent) => {
            if (oEvent.key === "Enter") {
              // Zavolá funkciu onLoad, ak existuje

              this.onloadLogs();
            }
          });
        },
        // =========================================================================================================================
        // Refresh aplikácie
        // =========================================================================================================================
        onClickRefreshApp() {
          sap.m.MessageBox.show(this.getText("reloadApp"), {
            title: this.getText("confirmation"),
            actions: [this.getText("yes"), this.getText("no")],
            emphasizedAction: this.getText("yes"),
            onClose: function (oAction) {
              if (oAction === this.getText("yes")) {
                location.reload();
              }
            }.bind(this),
          });
        },
        // =========================================================================================================================
        // Handling Unit - tlačidlá a akcie
        // =========================================================================================================================
        onButtonPress(oEvent) {
          this._oHandlingUnitController.show(oEvent);
        },

        // =========================================================================================================================
        // Message Handler - zobrazenie správ a indikátorov
        // =========================================================================================================================
        onMessagePopoverPress: function () {
          this._oMessageHandler.show();
        },

        buttonIconFormatter: function () {
          return this._oMessageHandler.buttonIconFormatter();
        },

        buttonTypeFormatter: function () {
          return this._oMessageHandler.buttonTypeFormatter();
        },
        buttonCounterFormatter: function () {
          return this._oMessageHandler.getMessageCountAndTitle().count;
        },
        onloadLogs: async function (bError = true) {
          /*       const oView = this.getView();
          const sFragment =
            "zbtpttsppprehladrezaniapp.view.fragments.MovePackPopup";

          // Kontrola, či už fragment existuje
          if (!this._oMovePackPopup) {
            sap.ui.core.Fragment.load({
              id: oView.getId(),
              name: sFragment,
              type: "XML",
              controller: this,
            }).then(
              function (oPopover) {
                this._oMovePackPopup = oPopover;
                oView.addDependent(this._oMovePackPopup);

                this._oMovePackPopup.open();
              }.bind(this),
            );
          } else {
            this._oMovePackPopup.open();
          }
          return; */

          const oView = this.getView();
          if (bError) {
            this._oMessageHandler.clearAllMessages();
          }

          const oCutPanel = oView.byId("HeadPanel");

          // Získanie vstupných param.
          const oDateFrom = oView.byId("dateFrom").getDateValue();
          let oDateTo = oView.byId("dateTo").getDateValue();
          oDateTo = oDateTo ? oDateTo : oDateFrom;
          const sManufacturingOrder = oView.byId("zakazka").getValue();
          //const sMaterial = oView.byId("material").getValue();
          const sCutID = oView.byId("cutID").getValue();

          const chkS = oView.byId("checkS").getSelected();
          const chkM = oView.byId("checkM").getSelected();
          const chkB = oView.byId("checkB").getSelected();

          const sHU = oView.byId("HU").getValue();
          const sBatch = oView.byId("Batch").getValue();

          const aCutTypes = [];

          if (chkS) aCutTypes.push("S");
          if (chkM) aCutTypes.push("M");
          if (chkB) aCutTypes.push("B");

          const bDatesFilled = oDateFrom && oDateTo;
          //const bMaterial = !!sMaterial;
          const bOrder = !!sManufacturingOrder;

          const bCutID = !!sCutID;

          // Validácia povinných dátumov
          if (!(bDatesFilled || bOrder || bCutID || sHU || sBatch)) {
            this._oMessageHandler.addMessage(
              this.getText("Upresnite filter"),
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
            HU: sHU,
            Batch: sBatch,
          };

          oView.setBusy(true);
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
                this.getText(
                  "Pre zadané kritériá filtra neboli nájdené žiadne logy rezania",
                ),
                "E",
              );
              return;
            }

            let rezania, kotuceRezania, zakazky;

            /*if (sHU) {
              kotuceRezania = oResult.KotuceRezania.filter(
                (item) => item.HandlingUnit === sHU,
              );

              const aCutIDs = [
                ...new Set(kotuceRezania.map((item) => item.CutID)),
              ];

              rezania = oResult.Rezania.filter((rez) =>
                aCutIDs.includes(rez.CutID),
              );

              zakazky = oResult.Zakazky.filter((rez) =>
                aCutIDs.includes(rez.CutID),
              );
            } else {
              rezania = oResult.Rezania || [];
              kotuceRezania = oResult.KotuceRezania || [];
              zakazky = oResult.Zakazky || [];
            }

            if (sBatch) {
              kotuceRezania = oResult.KotuceRezania.filter(
                (item) => item.FinalBatch === sBatch,
              );

              const aCutIDs = [
                ...new Set(kotuceRezania.map((item) => item.CutID)),
              ];

              rezania = oResult.Rezania.filter((rez) =>
                aCutIDs.includes(rez.CutID),
              );

              zakazky = oResult.Zakazky.filter((rez) =>
                aCutIDs.includes(rez.CutID),
              );
            } else {
              rezania = oResult.Rezania || [];
              kotuceRezania = oResult.KotuceRezania || [];
              zakazky = oResult.Zakazky || [];
            } */

            rezania = oResult.Rezania || [];
            kotuceRezania = oResult.KotuceRezania || [];
            zakazky = oResult.Zakazky || [];

            const isMetalized = rezania[0].CutType === "M";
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

            enrichedKotuceRezania.sort(
              (a, b) => Number(a.ArmNumber) - Number(b.ArmNumber),
            );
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
              this.getText("Chyba pri načitávani rezaní: " + sMsg),
              "E",
            );
            return Promise.reject(oError);
          } finally {
            oView.setBusy(false);
          }
        },
        onHeaderSelect: function (oEvent) {
          this._oComponent.setBusy(true);
          const oView = this.getView();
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
          this._oMessageHandler.clearAllMessages();

          const oSource = oEvent.getSource();
          const oContext = oSource.getBindingContext("logModel");
          const oData = oContext.getObject();

          const param = {
            CutID: oData.CutID,
            ConfirmationGroup: oData.ConfirmationGroup,
            ConfirmationCount: oData.ConfirmationCount,
          };

          if (oData.CutState === "0") {
            sap.m.MessageBox.information(
              `Rezanie ${oData.CutID} už bolo stornované`,
              {
                title: "Informácia",
                actions: [sap.m.MessageBox.Action.OK],
                onClose: function () {},
              },
            );
            return;
          }

          sap.m.MessageBox.confirm(`Stornovať rezanie ${oData.CutID}?`, {
            onClose: async (sAction) => {
              if (sAction === "OK") {
                try {
                  this._oComponent.setBusy(true);

                  const response = await this._oComponent
                    .getBaseModel()
                    .execAction("stornoProductionOrderConfirm", param);

                  const { Items, Orders, Head } = response;

                  if (Head.Error) {
                    for (const msg of Head.Message) {
                      this._oMessageHandler.addMessage(msg, "E");
                    }
                  }

                  if (Items.some((item) => item.Error === true)) {
                    for (const item of Items) {
                      if (item.Error === true && Array.isArray(item.Message)) {
                        for (const msg of item.Message) {
                          this._oMessageHandler.addMessage(msg, "E");
                        }
                      }
                    }
                  }

                  const bOrdersErr = Orders.some(
                    (order) => order.Error === true,
                  );

                  if (bOrdersErr) {
                    for (const order of Orders) {
                      if (
                        order.Error === true &&
                        Array.isArray(order.Message)
                      ) {
                        for (const msg of order.Message) {
                          this._oMessageHandler.addMessage(msg, "E");
                        }
                      }
                    }
                  }

                  if (!Head.Error && !bOrdersErr) {
                    const msg = this.getText("successStorno", [Head.CutID]);
                    this._oMessageHandler.addMessage(msg, "I");
                  } else {
                    const msg = this.getText("failStorno", [Head.CutID]);
                    this._oMessageHandler.addMessage(msg, "E");
                  }
                  await this.onloadLogs(false);
                } catch (oError) {
                  const sError = oError.message;
                  this._oMessageHandler.addMessage(
                    this.getText("errResponse", [sError]),
                    "E",
                  );
                } finally {
                  this._oComponent.setBusy(false);
                  this._oMessageHandler.show();
                }
              }
            },
          });
        },
        onRefresh: function () {
          const oView = this.getView();
          const oCutPanel = oView.byId("HeadPanel");
          const oOrderPanel = oView.byId("OrderPanel");
          const oItemPanel = oView.byId("ItemPanel");

          ["dateFrom", "dateTo", "zakazka", "cutID"].forEach((id) => {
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

          const oLogModel = oView.getModel("logModel");
          oLogModel.setData({
            SelectedCuts: [],
            FilteredZakazky: [],
            FilteredKotuce: [],
          });
        },
        onFinishPress: function (oEvent) {
          this._oMessageHandler.clearAllMessages();

          const oSource = oEvent.getSource();
          const oContext = oSource.getBindingContext("logModel");
          const oData = oContext.getObject();

          if (oData.CutState === "9" || oData.CutState === "0") {
            const msg =
              oData.CutState === "9"
                ? `Rezanie ${oData.CutID} už bolo dokončené`
                : `Rezanie ${oData.CutID} bolo stornované!`;

            sap.m.MessageBox.information(msg, {
              title: "Informácia",
              actions: [sap.m.MessageBox.Action.OK],
              onClose: function () {},
            });

            return;
          }

          const param = {
            CutID: oData.CutID,
          };

          sap.m.MessageBox.confirm(`Dokončiť rezanie ${oData.CutID}?`, {
            onClose: async (sAction) => {
              if (sAction === "OK") {
                this._oComponent.setBusy(true);
                try {
                  const response = await this._oComponent
                    .getBaseModel()
                    .execAction("createProdOrderConfirm", param);

                  const { Items, Orders, Head } = response;

                  if (!Head) await this.onloadLogs(false);

                  if (Head.Error) {
                    for (const msg of Head.Message) {
                      this._oMessageHandler.addMessage(msg, "E");
                    }
                  }

                  if (Items.some((item) => item.Error === true)) {
                    for (const item of Items) {
                      if (item.Error === true && Array.isArray(item.Message)) {
                        for (const msg of item.Message) {
                          this._oMessageHandler.addMessage(msg, "E");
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
                          this._oMessageHandler.addMessage(msg, "E");
                        }
                      }
                    }
                  }

                  for (const order of Orders) {
                    if (!order.Error) {
                      const msg = this.getText("successCreateConf", [
                        order.ConfirmationGroup,
                        order.ConfirmationCount,
                        order.ManufacturingOrder,
                      ]);
                      this._oMessageHandler.addMessage(msg, "I");
                    } else {
                      const msg = this.getText("failCreateConf", [
                        order.ConfirmationGroup,
                        order.ConfirmationCount,
                        order.ManufacturingOrder,
                      ]);
                      this._oMessageHandler.addMessage(msg, "I");
                    }
                  }

                  await this.onloadLogs(false);
                } catch (oError) {
                  const sError = oError.message;
                  this._oMessageHandler.addMessage(
                    this.getText("errResponse", [sError]),
                    "E",
                  );
                } finally {
                  this._oComponent.setBusy(false);
                  this._oMessageHandler.show();
                }
              }
            },
          });
        },
        async onPrint() {
          const oView = this.getView();
          this._oMessageHandler.clearAllMessages();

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

          const mParams = {
            Batches: aBatches,
          };
          oView.setBusy(true);

          try {
            const result = await this._oComponent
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
            this._oMessageHandler.addMessage(oError.Message || oError.message);
          } finally {
            oView.setBusy(false);
          }
        },
        /* async closeProductionOrder() {
          const oView = this.getView();
          const oTable = oView.byId("ordersTable");
          const aSelectedItems = oTable.getSelectedItems();
          this._oMessageHandler.clearAllMessages();

          if (aSelectedItems.length === 0) {
            sap.m.MessageToast.show("Nebol vybraný žiadný záznam");
            return;
          }

          const aSelectedContexts = aSelectedItems.map(function (oItem) {
            return oItem.getBindingContext("logModel").getObject();
          });

          const sManufacturingOrder = aSelectedContexts[0].ManufacturingOrder;

          try {
            oView.setBusy(true);
            const result = await this._oComponent
              .getBaseModel()
              .execAction("closeProductionOrder", {
                ManufacturingOrder: sManufacturingOrder,
              });

            if (result.Error) {
              this._oMessageHandler.addMessage(`Chyba: ${result.Result}`, "E");
            } else {
              this._oMessageHandler.addMessage(
                `Uzatvorenie zak. ${sManufacturingOrder} prebehlo úspešne`,
                "S",
              );
            }
          } catch (oError) {
            this._oMessageHandler.addMessage(oError.Message || oError.message);
          } finally {
            oView.setBusy(false);
          }
        }, */
        async closeProductionOrder() {
          const oView = this.getView();
          const oTable = oView.byId("ordersTable");
          const aSelectedItems = oTable.getSelectedItems();
          this._oMessageHandler.clearAllMessages();

          if (aSelectedItems.length === 0) {
            sap.m.MessageToast.show("Nebola vybraná žiadna zákazka");
            return;
          }

          const aSelectedContexts = aSelectedItems.map(function (oItem) {
            return oItem.getBindingContext("logModel").getObject();
          });

          const sManufacturingOrder = aSelectedContexts[0].ManufacturingOrder;

          sap.m.MessageBox.confirm(
            `Naozaj chcete uzatvoriť výrobnú zákazku ${sManufacturingOrder}?`,
            {
              title: "Potvrdenie",
              actions: [
                sap.m.MessageBox.Action.OK,
                sap.m.MessageBox.Action.CANCEL,
              ],
              emphasizedAction: sap.m.MessageBox.Action.OK,

              onClose: async (oAction) => {
                if (oAction === sap.m.MessageBox.Action.OK) {
                  try {
                    oView.setBusy(true);

                    const result = await this._oComponent
                      .getBaseModel()
                      .execAction("closeProductionOrder", {
                        ManufacturingOrder: sManufacturingOrder,
                      });

                    if (result.Error) {
                      this._oMessageHandler.addMessage(result.Result, "E");
                    } else {
                      this._oMessageHandler.addMessage(
                        `Uzatvorenie zak. ${sManufacturingOrder} prebehlo úspešne`,
                        "S",
                      );
                    }
                  } catch (oError) {
                    this._oMessageHandler.addMessage(
                      oError.Message || oError.message,
                    );
                  } finally {
                    oView.setBusy(false);
                  }
                }
              },
            },
          );
        },
        onShowHU(oEvent) {
          this._oHandlingUnitController.show(oEvent);
        },
        async changeHUonRol(oData) {
          const oView = this.getView();
          try {
            oView.setBusy(true);
            const result = await this._oComponent
              .getBaseModel()
              .execAction("changeHUonRoll", {
                Items: [oData],
              });

            if (result.Error) {
              this._oMessageHandler.addMessage(`Chyba: ${result.Result}`, "E");
            } else {
              this._oMessageHandler.addMessage(
                `Prebalenie prebehlo úspešne`,
                "S",
              );

              let aKotuce = oView
                .getModel("logModel")
                .getProperty("/FilteredKotuce");

              if (oData.PackID) {
                aKotuce
                  .filter((item) => item.PackID === oData.PackID)
                  .forEach((item) => {
                    item.HandlingUnit = oData.HandlingUnitNew;
                  });
              } else {
                const oItem = aKotuce.find(
                  (item) => item.FinalBatch === oData.FinalBatch,
                );
                if (oItem) {
                  oItem.HandlingUnit = oData.HandlingUnitNew;
                }
              }

              oView
                .getModel("logModel")
                .setProperty("/FilteredKotuce", aKotuce);
            }
          } catch (oError) {
            this._oMessageHandler.addMessage(oError.Message || oError.message);
          } finally {
            oView.setBusy(false);
          }
        },

        onChangeHUonRoll() {
          const oView = this.getView();
          const oTable = oView.byId("itemsTable");
          const aSelectedItems = oTable.getSelectedItems();
          this._oMessageHandler.clearAllMessages();

          if (aSelectedItems.length === 0) {
            sap.m.MessageToast.show("Nebol vybraný žiadný záznam");
            return;
          }

          if (aSelectedItems.length > 1) {
            sap.m.MessageToast.show("Vyberte iba jeden záznam");
            return;
          }

          const aSelectedContexts = aSelectedItems.map(function (oItem) {
            return oItem.getBindingContext("logModel").getObject();
          });

          if (aSelectedContexts[0].CutType === "M") {
            sap.m.MessageToast.show(
              "Prebalenie je len možné no rezaní typu 'S'",
            );
            return;
          }

          oTable.removeSelections();

          const oText = new sap.m.Text({
            text: "Nová paleta:",
          });

          const oInput = new sap.m.Input({
            maxLength: 10,
            placeholder: "Zadaj paletu",
            type: sap.m.InputType.Number,
          });

          const oHBox = new sap.m.HBox({
            alignItems: "Center",
            items: [oText, oInput],
          }).addStyleClass("sapUiSmallMargin");

          // Dialog
          const oDialog = new sap.m.Dialog({
            title: "Zmena palety",
            contentWidth: "200px",
            content: [oHBox],
            beginButton: new sap.m.Button({
              text: "OK",
              type: "Emphasized",
              press: async () => {
                const sHUNew = oInput.getValue();

                if (sHU === aSelectedContexts[0].HandlingUnit) {
                  sap.m.MessageToast.show(
                    `Šarža sa už nachádza na palete ${sHU}`,
                  );
                  return;
                }

                const oEntryData = {
                  HandlingUnit: aSelectedContexts[0].HandlingUnit,
                  HandlingUnitNew: sHUNew,
                  FinalMaterial: aSelectedContexts[0].FinalMaterial,
                  FinalBatch: aSelectedContexts[0].FinalBatch,
                  PackID: aSelectedContexts[0].PackID,
                  ManufacturingOrder: aSelectedContexts[0].ManufacturingOrder,
                  CutID: aSelectedContexts[0].CutID,
                };

                await this.changeHUonRol(oEntryData);

                oDialog.close();
              },
            }),
            endButton: new sap.m.Button({
              text: "Zrušiť",
              press: function () {
                oDialog.close();
              },
            }),
            afterClose: function () {
              oDialog.destroy(); // cleanup
            },
          });

          oView.addDependent(oDialog);
          oDialog.open();
        },
        onExit() {
          this.byId("inputManufacturingOrder").detachBrowserEvent(
            "keydown",
            this._fnEnterHandler,
          );
        },
      },
    );
  },
);
