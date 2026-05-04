sap.ui.define(
  [
    "sap/ui/base/ManagedObject",
    "sap/ui/model/json/JSONModel",
    "sap/ui/layout/form/SimpleForm",
    "zbtpttsppprehladrezaniapp/controller/PacksController",
  ],
  function (ManagedObject, JSONModel, SimpleForm, PacksController) {
    "use strict";

    return ManagedObject.extend(
      "zbtpttsppprehladrezaniapp.controller.HandlingUnitController",
      {
        constructor: function (oCallerController) {
          this._oView = oCallerController.getView();
          this._oMessageHandler = oCallerController._oMessageHandler;
          this._fnGetText = oCallerController.getText.bind(oCallerController);
          this._sFragment =
            "zbtpttsppprehladrezaniapp.view.fragments.HandlingUnitPopup";
          this.baseModel = oCallerController.getOwnerComponent().getBaseModel();
          this.oComponent = oCallerController.getOwnerComponent();

          if (!this._oPacksController) {
            this._oPacksController = new PacksController(
              oCallerController,
              this,
            );
          }
        },

        // =========================================================================================================================
        // Zobrazenie vyskakovacieho okna s paletami
        // =========================================================================================================================
        show: function (oEvent) {
          const oView = this._oView;
          const oTable = oView.byId("ordersTable");
          const aSelectedItems = oTable.getSelectedItems();

          if (aSelectedItems.length === 0) {
            sap.m.MessageToast.show("Nebol vybraný žiadný záznam");
            return;
          }

          const aSelectedContexts = aSelectedItems.map(function (oItem) {
            return oItem.getBindingContext("logModel").getObject();
          });

          oView
            .getModel("handlingUnitModel")
            .setProperty(
              "/SelectedOrder",
              aSelectedContexts[0].ManufacturingOrder,
            );

          this._oPromise = new $.Deferred();

          this.refreshHandlingUnits(aSelectedContexts[0].ManufacturingOrder)
            .then(() => {
              if (!this._oDialog) {
                this._oDialog = sap.ui.xmlfragment(
                  oView.getId(),
                  this._sFragment,
                  this,
                );
                oView.addDependent(this._oDialog);
              }

              this._oDialog.open();
              this._oPromise.resolve();
            })
            .catch((oError) => {
              this._oMessageHandler.addMessage(this._fnGetText("Dopln"), "E");
              this._oPromise.reject();
            });
          return this._oPromise;
        },

        async editHU(oData) {
          try {
            this.oComponent.setBusy(true);

            const oResult = await this.oComponent
              .getBaseModel()
              .execAction("editHU", { HUEdit: oData });

            if (oResult.Error) {
              sap.m.MessageToast.show(`Chyba: ${oResult.Result}`);
            }

            // refresh po všetkých mazaniach
            const sOrder = oData.ManufacturingOrder;
            await this.refreshHandlingUnits(sOrder);
          } catch (oError) {
            const sError =
              oError?.message ||
              oError?.Message ||
              "Neznáma chyba pri editácií data";
            this._oMessageHandler.addMessage(
              this._fnGetText("errResponse", [sError]),
              "E",
            );
          } finally {
            this.oComponent.setBusy(false);
          }
        },

        onHUEdit() {
          const oView = this._oView;
          const oTable = oView.byId("palletTable");
          const aSelectedContexts = oTable.getSelectedContexts();
          const aSelectedData = aSelectedContexts.map((oCtx) =>
            oCtx.getObject(),
          );

          if (aSelectedData.length === 0) {
            sap.m.MessageToast.show("Nebol vybraný žiadný záznam");
            return;
          }

          const oInput1 = new sap.m.Input({
            placeholder: aSelectedData[0].Capacity,
            type: sap.m.InputType.Number,
          });

          const oInput2 = new sap.m.Input({
            placeholder: aSelectedData[0].BruttoWeight,
            type: sap.m.InputType.Number,
          });

          const oForm = new SimpleForm({
            editable: true,
            layout: "ResponsiveGridLayout",
            labelSpanL: 4,
            labelSpanM: 4,
            columnsL: 1,
            columnsM: 1,
            content: [
              new sap.m.Label({ text: "Kapacita na palete:" }),
              oInput1,
              new sap.m.Label({ text: "Hmotnosť palety brutto:" }),
              oInput2,
            ],
          });

          // Dialog
          const oDialog = new sap.m.Dialog({
            title: "Úprava dát",
            contentWidth: "400px",
            content: oForm,
            beginButton: new sap.m.Button({
              text: "OK",
              type: "Emphasized",
              press: async () => {
                const sCapacity = oInput1.getValue();
                const sWeight = oInput2.getValue();

                const data = {
                  HandlingUnitExternalID:
                    aSelectedData[0].HandlingUnitExternalID,
                  Warehouse: aSelectedData[0].Warehouse,
                  ManufacturingOrder: aSelectedData[0].ManufacturingOrder,
                  Material: aSelectedData[0].Material,
                  Capacity: sCapacity,
                  BruttoWeight: Number(sWeight),
                  WeightUnit: aSelectedData[0].WeightUnit,
                };

                await this.editHU(data);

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

        // =========================================================================================================================
        // Refresh informácií o paletách
        // =========================================================================================================================
        /*  refreshHandlingUnits: function (sManufacturingOrder) {
          const oView = this._oView;
          const oMachine = oView
            .getModel("masterModel")
            .getProperty("/ShiftLog/Machine");
          const oFunctionModel = oView.getModel("functionModel");

          const oHUContext = oFunctionModel.bindContext(
            "/getHandlingUnitsForProductionOrder(...)"
          );

          oHUContext.setParameter("ManufacturingOrder", sManufacturingOrder);

          return oHUContext
            .execute()
            .then(() => {
              const oResult = oHUContext.getBoundContext().getObject();
              let aHandlingUnit = oResult.value;

              if (!Array.isArray(aHandlingUnit)) {
                aHandlingUnit = [aHandlingUnit];
              }

              const aHUWithCapacity = [];
              for (const hu of aHandlingUnit) {
                hu.Highlight = "Error";
                hu.StorageBin = hu.ApiData.StorageBin;
                hu.StorageType = hu.ApiData.StorageType;
                hu.Warehouse = hu.ApiData.Warehouse;
                hu.IsReserved =
                  hu.CuttingWorkstation &&
                  hu.StorageBin === oMachine.EWMStorageBinOUT
                    ? true
                    : false;

                if (
                  hu.CuttingWorkstation === oMachine.ENGID &&
                  hu.StorageBin === oMachine.EWMStorageBinOUT &&
                  Number(hu.Capacity) > Number(hu.RollCount)
                ) {
                  hu.Highlight = "Success";
                  aHUWithCapacity.push(hu);
                }
              }

              aHandlingUnit.sort((a, b) => {
                if (a.HandlingUnitExternalID < b.HandlingUnitExternalID)
                  return -1;
                if (a.HandlingUnitExternalID > b.HandlingUnitExternalID)
                  return 1;
                return 0;
              });

              oView
                .getModel("handlingUnitModel")
                .setProperty("/HandlingUnit", aHandlingUnit);

              // Nájde všetky HU s voľnou kapacitou (kapacita väčšia ako počet roliek)
    

              oView
                .getModel("handlingUnitModel")
                .setProperty("/HUWithCapacity", aHUWithCapacity);
            })
            .catch((oError) => {
              const sError = oError.message;
              this._oMessageHandler.addMessage(
                this._fnGetText("errResponse", [sError]),
                "E"
              );
            });
        }, */

        refreshHandlingUnits: async function (sManufacturingOrder) {
          const oView = this._oView;
          const oMachine = oView
            .getModel("masterModel")
            .getProperty("/ShiftLog/Machine");

          const aOrders =
            oView.getModel("masterModel").getProperty("/ProductionOrder") || [];

          const aStringOrder = aOrders
            .filter((order) => order.Packaging)
            .map((order) => order.ManufacturingOrder);

          aStringOrder.push(sManufacturingOrder);

          const aUniqOrder = [...new Set(aStringOrder)];

          const params = {
            ManufacturingOrders: aUniqOrder,
          };

          try {
            this.oComponent.setBusy(true);
            // volanie akcie cez execAction ako pri ostatných
            const oResult = await this.oComponent
              .getBaseModel()
              .execAction("getHandlingUnitsForProductionOrderAct", params);

            let aHandlingUnit = oResult;

            if (!Array.isArray(aHandlingUnit)) {
              return;
            }

            const aHUWithCapacity = [];

            for (const hu of aHandlingUnit) {
              hu.StorageBin = hu.ApiData?.StorageBin;
              hu.StorageType = hu.ApiData?.StorageType;
              hu.Warehouse = hu.ApiData?.Warehouse;

              hu.IsReserved =
                hu.CuttingWorkstation &&
                hu.StorageBin === oMachine.EWMStorageBinOUT
                  ? true
                  : false;

              if (Number(hu.Capacity) > Number(hu.RollCount)) {
                aHUWithCapacity.push(hu);
              }
            }

            // Výber pre jednotlivé okno
            const aHandlingUnitOrder = aHandlingUnit.filter(
              (hu) => hu.ManufacturingOrder === sManufacturingOrder,
            );

            // zoradenie podľa add
            aHandlingUnitOrder.sort((a, b) => {
              if (Number(a.PalletOrder) < Number(b.PalletOrder)) return -1;
              if (Number(a.PalletOrder) > Number(b.PalletOrder)) return 1;
              return 0;
            });

            const oHUModel = oView.getModel("handlingUnitModel");
            oHUModel.setProperty("/HandlingUnit", aHandlingUnit);
            oHUModel.setProperty("/HandlingUnitOrder", aHandlingUnitOrder);
            oHUModel.setProperty("/HUWithCapacity", aHUWithCapacity);

            //Ak existujú kotúčiky a využívajú palety, ktoré boli odrezervované tak ich treba vymazať
            const aItems = oView.getModel("masterModel").getProperty("/Items");
            if (aItems.length) {
              for (const item of aItems) {
                const oHU = aHUWithCapacity.find(
                  (hu) => hu.HandlingUnitExternalID === item.HandlingUnit,
                );

                if (!oHU || !oHU.IsReserved) {
                  item.HandlingUnit = "";
                }
              }
              oView.getModel("masterModel").getProperty("/Items", aItems);
            }
          } catch (oError) {
            const sError =
              oError?.message ||
              oError?.Message ||
              "Chyba pri načítaní handling units (HU)";
            this._oMessageHandler.addMessage(
              this._fnGetText("errResponse", [sError]),
              "E",
            );
          } finally {
            this.oComponent.setBusy(false);
          }
        },

        // =========================================================================================================================
        // Pridanie palety
        // =========================================================================================================================
        async onAddPallets() {
          const oView = this._oView;

          const aHU = oView
            .getModel("handlingUnitModel")
            .getProperty("/HandlingUnitOrder");

          const {
            ProductionOrder,
            ShiftLog: oShiftLog,
            IsMetalized,
          } = oView.getModel("masterModel").getData();

          const sSelectedOrder = oView
            .getModel("handlingUnitModel")
            .getProperty("/SelectedOrder");

          if (!sSelectedOrder) {
            sap.m.MessageToast.show(
              this._fnGetText("Zákazka bez balenia materiálu"),
            );
          }

          const { ENGID } = oView
            .getModel("masterModel")
            .getProperty("/ShiftLog/Machine");

          const oProductionOrder = ProductionOrder.find(
            (order) => order.ManufacturingOrder === sSelectedOrder,
          );

          if (
            !oProductionOrder?.ManufacturingOrder ||
            !oProductionOrder?.Material
          ) {
            sap.m.MessageToast.show(this._fnGetText("err_missing_order_data"));
            return;
          }

          const oPalletComp = oProductionOrder.to_ProductionOrderComponent.find(
            (item) => item.MaterialGroup === "702",
          );

          if (!oPalletComp) {
            sap.m.MessageToast.show(
              this._fnGetText("Paleta sa nenachádza v komponent liste"),
            );
            return;
          }
          const iCount = Number(oPalletComp.RequiredQuantity) - aHU.length;

          if (iCount <= 0) {
            sap.m.MessageToast.show(
              this._fnGetText("Už bol vytvorený maximalny počet paliet"),
            );
            return;
          }

          try {
            this.oComponent.setBusy(true);
            const oHandlingUnit = {
              Head: {
                HandlingUnitExternalID: "",
                Capacity: IsMetalized
                  ? oProductionOrder.FinalMaterialClassAtr.ZREZ_PACK_NAPAL
                  : oProductionOrder.FinalMaterialClassAtr.KAPACITA_PALETY,
                Warehouse: oShiftLog.Machine.EWMWarehouse,
                PackagingMaterial: "PALETA",
                StorageBin: oShiftLog.Machine.EWMStorageBinOUT,
                ManufacturingOrder: oProductionOrder.ManufacturingOrder,
                Material: oProductionOrder.Material,
                SalesOrder: oProductionOrder.SalesOrder,
                SalesOrderItem: oProductionOrder.SalesOrderItem,
                CuttingWorkstation: ENGID,
                Unit: "KS",
              },
            };

            const batchSize = 5;
            let promises = [];

            let nPalletOrder = aHU.length;

            for (let i = 0; i < iCount; i++) {
              oHandlingUnit.Head.PalletOrder = ++nPalletOrder;

              const execPromise = this.oComponent
                .getBaseModel()
                .execAction("createHandlingUnitForProdOrder", oHandlingUnit);
              promises.push(execPromise);

              if (promises.length === batchSize || i === iCount - 1) {
                // počkaj na dokončenie batchu
                await Promise.all(promises);
                promises = [];
              }
            }

            // refresh po všetkých volaniach
            await this.refreshHandlingUnits(
              oProductionOrder.ManufacturingOrder,
            );
          } catch (oError) {
            // centrálne spracovanie chyby
            const sError =
              oError.message ||
              oError.Message ||
              "Neznáma chyba pri batch vytváraní HU";
            this._oMessageHandler.addMessage(
              this._fnGetText("errResponse", [sError]),
              "E",
            );
          } finally {
            this.oComponent.setBusy(false);
          }
        },

        async onAddPallet() {
          const oView = this._oView;

          const { FilteredZakazky } = oView.getModel("logModel").getData();

          const sSelectedOrder = oView
            .getModel("handlingUnitModel")
            .getProperty("/SelectedOrder");

          const oProductionOrder = FilteredZakazky.find(
            (order) => order.ManufacturingOrder === sSelectedOrder,
          );

          if (!oProductionOrder) {
            sap.m.MessageToast.show(
              this._fnGetText("Zákazky bez balenia materiálu"),
            );
            return;
          }

          if (
            !oProductionOrder?.ManufacturingOrder ||
            !oProductionOrder?.Material
          ) {
            this._oMessageHandler.addMessage(
              this._fnGetText("err_missing_order_data"),
              "E",
            );
            return;
          }

          const aHU = oView
            .getModel("handlingUnitModel")
            .getProperty("/HandlingUnitOrder");

          const nextPalletOrder =
            aHU.reduce(
              (max, hu) => Math.max(max, Number(hu.PalletOrder) || 0),
              0,
            ) + 1;

          const oHandlingUnit = {
            HandlingUnitExternalID: "",
            Capacity: aHU[0].Capacity,
            Warehouse: aHU[0].Warehouse,
            PackagingMaterial: "PALETA",
            StorageBin: aHU[0].StorageBin, // zmeni
            ManufacturingOrder: oProductionOrder.ManufacturingOrder,
            Material: oProductionOrder.Material,
            SalesOrder: oProductionOrder.SalesOrder || "",
            SalesOrderItem: oProductionOrder.SalesOrderItem || "",
            CuttingWorkstation: "",
            PalletOrder: nextPalletOrder, // aHU.length + 1,
            Unit: "KS",
          };

          const oBindingContext = oView
            .getModel("actionModel")
            .bindContext("/createHandlingUnitForProdOrder(...)");

          oBindingContext.setParameter("Head", oHandlingUnit);

          try {
            this.oComponent.setBusy(true);
            await oBindingContext.execute();
            await this.refreshHandlingUnits(oHandlingUnit.ManufacturingOrder);
          } catch (oError) {
            const sError = oError.message;
            this._oMessageHandler.addMessage(
              this._fnGetText("errResponse", [sError]),
              "E",
            );
          } finally {
            this.oComponent.setBusy(false);
          }
        },

        // =========================================================================================================================
        // Vymazanie palety/paliet
        // =========================================================================================================================
        /*   async onDeletePallet() {
          const oView = this._oView;
          this.oComponent.setBusy(true);
          const oTable = oView.byId("palletTable");
          const aSelectedContexts = oTable.getSelectedContexts();
          const aSelectedData = aSelectedContexts.map((oCtx) =>
            oCtx.getObject()
          );

          if (aSelectedData.length === 0) {
            this.oComponent.setBusy(false);
            return;
          }

          const actionModel = oView.getModel("actionModel");

          try {
            const deletePromises = aSelectedData.map((data) => {
              const oBindingContext = actionModel.bindContext(
                "/deleteHandlingUnitForProdOrder(...)"
              );

              oBindingContext.setParameter(
                "HandlingUnitExternalID",
                data.HandlingUnitExternalID
              );
              oBindingContext.setParameter("Warehouse", data.Warehouse);

              oBindingContext.setParameter(
                "ManufacturingOrder",
                data.ManufacturingOrder
              );
              oBindingContext.setParameter("Material", data.Material);

              return oBindingContext
                .execute()
                .then(() => {
                  this.refreshHandlingUnits(data.ManufacturingOrder);
                  this.oComponent.setBusy(false);
                })
                .catch((oError) => {
                  const sError = oError.message;
                  this._oMessageHandler.addMessage(
                    this._fnGetText("errResponse", [sError]),
                    "E"
                  );
                });
            });

            await Promise.all(deletePromises);
          } finally {
            //this.oComponent.setBusy(false);
          }
        }, */
        async onDeletePallet() {
          const oView = this._oView;
          const oTable = oView.byId("palletTable");
          const aSelectedContexts = oTable.getSelectedContexts();
          const aSelectedData = aSelectedContexts.map((oCtx) =>
            oCtx.getObject(),
          );

          if (aSelectedData.length === 0) {
            return;
          }

          this.oComponent.setBusy(true);
          const batchSize = 5;
          let promises = [];

          try {
            for (const data of aSelectedData) {
              const deleteData = {
                HandlingUnitExternalID: data.HandlingUnitExternalID,
                Warehouse: data.Warehouse,
                ManufacturingOrder: data.ManufacturingOrder,
                Material: data.Material,
              };

              const execPromise = this.oComponent
                .getBaseModel()
                .execAction("deleteHandlingUnitForProdOrder", deleteData);

              promises.push(execPromise);

              // Po každom batche (5 požiadaviek) čakáme na dokončenie
              if (promises.length === batchSize) {
                await Promise.all(promises);
                promises = [];
              }
            }

            // spracuj zvyšné požiadavky
            if (promises.length > 0) {
              await Promise.all(promises);
            }

            // refresh po všetkých mazaniach
            const sOrder = aSelectedData[0].ManufacturingOrder;
            await this.refreshHandlingUnits(sOrder);
          } catch (oError) {
            const sError =
              oError?.message ||
              oError?.Message ||
              "Neznáma chyba pri spracovaní mazania HU";
            this._oMessageHandler.addMessage(
              this._fnGetText("errResponse", [sError]),
              "E",
            );
          } finally {
            this.oComponent.setBusy(false);
          }
        },
        // =========================================================================================================================
        // Vytvorenie PackID pre položky
        // =========================================================================================================================
        async createPackIDForItems() {
          const oView = this._oView;
          const Items = oView.getModel("masterModel").getProperty("/Items");
          const oActionModel = oView.getModel("actionModel");
          const oShiftLog = oView
            .getModel("masterModel")
            .getProperty("/ShiftLog");

          const oHUContext = oActionModel.bindContext(
            "/createPackIDForItems(...)",
          );

          const oHead = {
            Warehouse: oShiftLog.Machine.EWMWarehouse,
            PackagingMaterial: "PACK-OBAL",
            StorageBin: oShiftLog.Machine.EWMStorageBinOUT, // alebo oProductionOrder.ShiftLog?.Machine
          };

          oHUContext.setParameter("Head", oHead);
          oHUContext.setParameter("Items", Items);

          return oHUContext
            .execute()
            .then(() => {
              const oResult = oHUContext.getBoundContext().getObject();
              const aItems = oResult.value;
              if (Items.some((item) => item.Error === true)) {
                for (const item of Items) {
                  if (item.Error === true && Array.isArray(item.Message)) {
                    for (const msg of item.Message) {
                      this._oMessageHandler.addMessage(msg, "E");
                    }
                  }
                }
              }

              oView.getModel("masterModel").setProperty("/Items", aItems);
            })
            .catch((oError) => {
              const sError = oError.message;
              this._oMessageHandler.addMessage(
                this._fnGetText("errResponse", [sError]),
                "E",
              );
            });
        },
        // =========================================================================================================================
        // Tlač paletovej etikety
        // =========================================================================================================================
        onPrintLabel: async function () {
          const oView = this._oView;
          const oTable = oView.byId("palletTable");
          const aSelectedContexts = oTable.getSelectedContexts();
          const aSelectedData = aSelectedContexts.map((oCtx) =>
            oCtx.getObject(),
          );

          if (aSelectedData.length === 0) {
            return;
          }

          const aHandlingUnit = aSelectedData.map(
            (data) => data.HandlingUnitExternalID,
          );

          const oComponent = this.oComponent;

          const mParams = {
            HUs: aHandlingUnit,
          };
          oView.setBusy(true);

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
            oView.setBusy(false);
          }
        },
        /* onPrintLabelBAK: async function () {
          const oView = this._oView;
          //this.oComponent.setBusy(true);
          const oTable = oView.byId("palletTable");
          const aSelectedContexts = oTable.getSelectedContexts();
          const aSelectedData = aSelectedContexts.map((oCtx) =>
            oCtx.getObject()
          );

          if (aSelectedData.length === 0) {
            return;
          }

          const transformData = this.oComponent
            .getBaseModel()
            .mapHandlingUnitItemToParam(aSelectedData[0].ApiData);

          const xmlData = this.oComponent
            .getBaseModel()
            .getXmlPrintDataHU(transformData);

          const mParams = {
            FormName: "EWM_HU_LABEL_SK",
            TemplateName: "EWM_HU_LABEL_TEMP",
            DocumentName: "HU_FORM",
            Qname: "test",
            XmlData: xmlData,
            NumberOfCopies: 1,
          };

          this.oComponent.setBusy(true);
          const oResult = await this.oComponent
            .getBaseModel()
            .execAction("print", mParams);
          this.oComponent.setBusy(false);

          if (oResult) {
            this._oMessageHandler.addMessage(
              this._fnGetText("Požiadavka na tlač odoslaná"),
              "S"
            );
          }

          //this.oComponent.setBusy(false);
        }, */
        // =========================================================================================================================
        // Nastavenie príznaku separtna paleta
        // =========================================================================================================================
        onSepHU: async function () {
          const oTable = this._oView.byId("palletTable");

          // zoznam vybraných položiek (ColumnListItem)
          const aSelectedItems = oTable.getSelectedItems();

          if (aSelectedItems.length === 0) {
            sap.m.MessageToast.show("Nebol vybraný žiadný záznam");
            return;
          }

          if (aSelectedItems.length > 1) {
            sap.m.MessageToast.show("Výber iba jednu paletu");
            return;
          }

          const aSelectedContexts = aSelectedItems.map(function (oItem) {
            return oItem.getBindingContext("handlingUnitModel").getObject();
          });

          const palet = aSelectedContexts[0];
          if (Number(palet.RollCount)) {
            sap.m.MessageToast.show("Vyber prazdnú paletu");
            return;
          }

          const mParams = {
            HUData: {
              IsPalletPosted: aSelectedContexts[0].IsPalletPosted ? "" : "X",
              HandlingUnitExternalID: palet.HandlingUnitExternalID,
              ManufacturingOrder: palet.ManufacturingOrder,
              Material: palet.Material,
            },
          };
          this.oComponent.setBusy(true);

          await this.oComponent
            .getBaseModel()
            .execAction("updatePaleta", mParams);

          await this.refreshHandlingUnits(
            aSelectedContexts[0].ManufacturingOrder,
          );

          this.oComponent.setBusy(false);
        },

        // =========================================================================================================================
        // Rezervovanie/odrezervovanie palety
        // =========================================================================================================================
        onReservePallet: async function (oEvent) {
          const oView = this._oView;
          const oTable = oView.byId("palletTable");

          // zoznam vybraných položiek (ColumnListItem)
          const aSelectedItems = oTable.getSelectedItems();

          if (aSelectedItems.length !== 1) {
            sap.m.MessageToast.show(
              aSelectedItems.length === 0
                ? "Nebol vybraný žiadný záznam"
                : "Vyber iba jednu paletu",
            );
            return;
          }

          const oSelected = aSelectedItems[0]
            .getBindingContext("handlingUnitModel")
            .getObject();

          const { EWMStorageBinOUT, EWMStorageTypeOUT, ENGID } = oView
            .getModel("masterModel")
            .getProperty("/ShiftLog/Machine");

          const bReserve = oEvent.getSource().getId().includes("btnReserve");

          // Tlačidlo reservovať bola stlačené a paleta nie je rezervovaná a pracovisko je zadané
          if (
            bReserve &&
            !oSelected.IsReserved &&
            oSelected.CuttingWorkstation
          ) {
            sap.m.MessageToast.show(
              "Pred rezerváciou tejto palety je potrebné ju odrezervovať.",
            );
            oTable.removeSelections(true);
            return;
          }

          if (Number(oSelected.Capacity) <= Number(oSelected.RollCount)) {
            sap.m.MessageToast.show(
              "Paleta je plna nie je možné ju rezervovať.",
            );
            oTable.removeSelections(true);
            return;
          }

          const mParams = {
            Reserve: bReserve,
            HandlingUnitExternalID: oSelected.HandlingUnitExternalID,
            CuttingWorkstation: bReserve ? ENGID : "",
            ManufacturingOrder: oSelected.ManufacturingOrder,
            Material: oSelected.Material,
            Warehouse: oSelected.Warehouse,
            StorageBin: EWMStorageBinOUT,
            StorageType: EWMStorageTypeOUT,
          };

          const fnExecute = async () => {
            this.oComponent.setBusy(true);
            await this.oComponent
              .getBaseModel()
              .execAction("reservationPalett", mParams);
            await this.refreshHandlingUnits(oSelected.ManufacturingOrder);
            oTable.removeSelections(true);
            this.oComponent.setBusy(false);
          };

          if (!bReserve) {
            const sTxt = `Určite chcete odrezervovať paletu rezervovanú pracoviskom ${oSelected.CuttingWorkstation}?`;
            sap.m.MessageBox.confirm(this._fnGetText(sTxt), {
              title: this._fnGetText("confirmation"),
              onClose: (oAction) => {
                if (oAction === sap.m.MessageBox.Action.OK) {
                  fnExecute();
                }
              },
            });
          } else {
            fnExecute();
          }
        },
        onPacksPO: function (oEvent) {
          const oView = this._oView;

          const aSelectedCuts = oView
            .getModel("logModel")
            .getProperty("/SelectedCuts");

          const isMetalized = aSelectedCuts[0].CutType === "M";

          if (isMetalized) {
            this._oPacksController.show();
            return;
          }

          const oTable = oView.byId("palletTable");

          // zoznam vybraných položiek (ColumnListItem)
          const aSelectedItems = oTable.getSelectedItems();

          if (aSelectedItems.length !== 1) {
            sap.m.MessageToast.show(
              aSelectedItems.length === 0
                ? "Nebol vybraný žiadný záznam"
                : "Vyber iba jednu paletu",
            );
            return;
          }

          const oSelected = aSelectedItems[0]
            .getBindingContext("handlingUnitModel")
            .getObject();

          oSelected.HandlingUnitExternalID;
          const sHU = oSelected.HandlingUnitExternalID;
          const sWH = oSelected.Warehouse;

          const sUrl = `https://my425758.s4hana.cloud.sap/sap/bc/ui2/flp/#HandlingUnit-monitor?HandlingUnitExternalID=${sHU}&/HandlingUnit(HandlingUnitExternalID=%27${sHU}%27,Warehouse=%27${sWH}%27)`;
          window.open(sUrl, "_blank");
        },

        onCloseDialog: function (oEvent) {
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
