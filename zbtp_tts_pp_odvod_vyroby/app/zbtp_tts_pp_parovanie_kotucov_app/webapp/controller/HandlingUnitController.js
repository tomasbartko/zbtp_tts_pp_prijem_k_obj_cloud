sap.ui.define(
  ["sap/ui/base/ManagedObject", "sap/ui/model/json/JSONModel"],
  function (ManagedObject, JSONModel) {
    "use strict";

    return ManagedObject.extend(
      "zbtpttsppparovaniekotucovapp.controller.HandlingUnitController",
      {
        constructor: function (oCallerController) {
          this._oView = oCallerController.getView();
          this._oMessageHandler = oCallerController._oMessageHandler;
          this._fnGetText = oCallerController.getText.bind(oCallerController);
          this._sFragment =
            "zbtpttsppparovaniekotucovapp.view.fragments.HandlingUnitPopup";
          this.baseModel = oCallerController.getOwnerComponent().getBaseModel();
          this.oComponent = oCallerController.getOwnerComponent();
        },

        // =========================================================================================================================
        // Zobrazenie vyskakovacieho okna s paletami
        // =========================================================================================================================
        show: function (oEvent) {
          const oView = this._oView;
          const oSemiProductionOrder = oView
            .getModel("masterModel")
            .getProperty("/SemiProductionOrder");

          if (!oSemiProductionOrder.ManufacturingOrder) {
            this._oMessageHandler.addMessage(
              this._fnGetText("errEmptyOrder"), // uprav ak treba
              "E",
            );
          }

          this.refreshHandlingUnits(oSemiProductionOrder.ManufacturingOrder)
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
            })
            .catch((oError) => {
              this._oMessageHandler.addMessage(
                this._fnGetText("errChargLoad"), // uprav ak treba
                "E",
              );
            });
        },

        // =========================================================================================================================
        // Refresh informácií o paletách
        // =========================================================================================================================
        refreshHandlingUnits: async function (sManufacturingOrder) {
          const oView = this._oView;
          const oMachine = oView
            .getModel("masterModel")
            .getProperty("/ShiftLog/Machine");

          const oSemiProductionOrder = oView
            .getModel("masterModel")
            .getProperty("/SemiProductionOrder");

          const nPackCapacity = Number(
            oSemiProductionOrder.FinalMaterialClassAtr.ZREZ_PACK_KOTUC,
          );

          //const oFunctionModel = oView.getModel("actionModel");
          /* 
          const oHUContext = oFunctionModel.bindContext(
            "/getHandlingUnitsForProductionOrderAct(...)",
          );

          oHUContext.setParameter("ManufacturingOrder", [sManufacturingOrder]); */

          const params = {
            ManufacturingOrders: [sManufacturingOrder],
          };

          try {
            this.oComponent.setBusy(true);
            const oResult = await this.oComponent
              .getBaseModel()
              .execAction("getHandlingUnitsForProductionOrderAct", params);

            let aHandlingUnit = oResult;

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
              if (Number(a.PalletOrder) < Number(b.PalletOrder)) return -1;
              if (Number(a.PalletOrder) > Number(b.PalletOrder)) return 1;
              return 0;
            });

            aHUWithCapacity.sort((a, b) => {
              const rollA = Number(a.RollCount) || 0;
              const rollB = Number(b.RollCount) || 0;

              // 1️⃣ RollCount – zostupne (najväčší prvý)
              if (rollA > rollB) return -1;
              if (rollA < rollB) return 1;

              // 2️⃣ PalletOrder – vzostupne
              const palletA = Number(a.PalletOrder) || 0;
              const palletB = Number(b.PalletOrder) || 0;

              if (palletA < palletB) return -1;
              if (palletA > palletB) return 1;

              return 0;
            });

            const aPACKWithCapacity = [];

            for (const hu of aHUWithCapacity) {
              if (hu.PalletPacks.length) {
                for (const oPack of hu.PalletPacks) {
                  if (
                    oPack._HandlingUnitItem.length &&
                    oPack._HandlingUnitItem.length < nPackCapacity
                  )
                    aPACKWithCapacity.push({
                      PackID: oPack.HandlingUnitExternalID,
                      RollCount: oPack._HandlingUnitItem.length,
                      Capacity: nPackCapacity,
                      ParentHandlingUnitNumber: oPack.ParentHandlingUnitNumber,
                    });
                }
              }
            }

            oView
              .getModel("handlingUnitModel")
              .setProperty("/HandlingUnit", aHandlingUnit);

            oView
              .getModel("handlingUnitModel")
              .setProperty("/HUWithCapacity", aHUWithCapacity);

            oView
              .getModel("handlingUnitModel")
              .setProperty("/PACKWithCapacity", aPACKWithCapacity);

            /* oView.getModel("handlingUnitModel").setProperty("/HUPacks", []); */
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
        async onAddPallet() {
          const oView = this._oView;

          const {
            SemiProductionOrder: oProductionOrder,
            ShiftLog: oShiftLog,
            IsMetalized,
          } = oView.getModel("masterModel").getData();

          if (
            !oProductionOrder?.ManufacturingOrder ||
            !oProductionOrder?.Material
          ) {
            this._oMessageHandler.addMessage(
              this._fnGetText("Chýba zakázka"),
              "E",
            );
            return;
          }

          const oHandlingUnit = {
            HandlingUnitExternalID: "",
            Capacity: oProductionOrder.FinalMaterialClassAtr.ZREZ_PACK_NAPAL,
            Warehouse: oShiftLog.Machine.EWMWarehouse,
            PackagingMaterial: "PALETA",
            StorageBin: oShiftLog.Machine.EWMStorageBinOUT,
            ManufacturingOrder: oProductionOrder.ManufacturingOrder,
            Material: oProductionOrder.Material,
            SalesOrder: oProductionOrder.SalesOrder,
            SalesOrderItem: oProductionOrder.SalesOrderItem,
            Unit: "KS",
          };

          const oBindingContext = oView
            .getModel("actionModel")
            .bindContext("/createHandlingUnitForProdOrder(...)");

          oBindingContext.setParameter("Head", oHandlingUnit);

          this.oComponent.setBusy(true);
          try {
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

        // =========================================================================================================================
        // Vymazanie palety/paliet
        // =========================================================================================================================
        async onDeletePallet() {
          const oView = this._oView;
          this.oComponent.setBusy(true);
          const oTable = oView.byId("palletTable");
          const aSelectedContexts = oTable.getSelectedContexts();
          const aSelectedData = aSelectedContexts.map((oCtx) =>
            oCtx.getObject(),
          );

          if (aSelectedData.length === 0) {
            this.oComponent.setBusy(false);
            return;
          }

          const actionModel = oView.getModel("actionModel");

          try {
            const deletePromises = aSelectedData.map((data) => {
              const oBindingContext = actionModel.bindContext(
                "/deleteHandlingUnitForProdOrder(...)",
              );

              oBindingContext.setParameter(
                "HandlingUnitExternalID",
                data.HandlingUnitExternalID,
              );
              oBindingContext.setParameter("Warehouse", data.Warehouse);
              oBindingContext.setParameter(
                "ManufacturingOrder",
                data.ManufacturingOrder,
              );
              oBindingContext.setParameter("Material", data.Material);

              return oBindingContext
                .execute()
                .then(() => {
                  this.refreshHandlingUnits(data.ManufacturingOrder);
                })
                .catch((oError) => {
                  const sError = oError.message;
                  this._oMessageHandler.addMessage(
                    this._fnGetText("errResponse", [sError]),
                    "E",
                  );
                });
            });

            await Promise.all(deletePromises);
          } finally {
            this.oComponent.setBusy(false);
          }
        },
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
            sap.m.MessageToast.show("Vyber iba jednu paletu");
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

          await this.oComponent
            .getBaseModel()
            .execAction("updatePaleta", mParams);

          await this.refreshHandlingUnits(
            aSelectedContexts[0].ManufacturingOrder,
          );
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

          if (bReserve && oSelected.IsReserved) {
            sap.m.MessageToast.show(
              "Pred rezerváciou tejto palety je potrebné ju odrezervovať.",
            );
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
            await this.oComponent
              .getBaseModel()
              .execAction("reservationPalett", mParams);
            await this.refreshHandlingUnits(oSelected.ManufacturingOrder);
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
        async onAddPallets() {
          const oView = this._oView;

          const aHU = oView
            .getModel("handlingUnitModel")
            .getProperty("/HandlingUnit");

          const {
            SemiProductionOrder,
            ShiftLog: oShiftLog,
            IsMetalized,
          } = oView.getModel("masterModel").getData();

          const oProductionOrder = SemiProductionOrder;

          if (
            !oProductionOrder?.ManufacturingOrder ||
            !oProductionOrder?.Material
          ) {
            /*   this._oMessageHandler.addMessage(
              this._fnGetText("err_missing_order_data"),
              "E"
            ); */
            sap.m.MessageToast.show(this._fnGetText("err_missing_order_data"));
            return;
          }

          const oPalletComp = oProductionOrder.to_ProductionOrderComponent.find(
            (item) => item.MaterialGroup === "702",
          );

          if (!oPalletComp) {
            /*   this._oMessageHandler.addMessage(
              this._fnGetText("Paleta sa nenachádza v komponent liste"),
              "E"
            ); */
            sap.m.MessageToast.show(
              this._fnGetText("Paleta sa nenachádza v komponent liste"),
            );
            return;
          }
          const iCount = Number(oPalletComp.RequiredQuantity) - aHU.length;

          if (iCount < 0) {
            sap.m.MessageToast.show(
              this._fnGetText("Už bol vytvorený maximalny počet paliet"),
            );
            return;
          }

          const promises = [];

          for (let i = 0; i < iCount; i++) {
            const oHandlingUnit = {
              HandlingUnitExternalID: "",
              Capacity: IsMetalized
                ? oProductionOrder.FinalMaterialClassAtr.ZREZ_PACK_NAPAL
                : oProductionOrder.FinalMaterialClassAtr.KAPACITA_PALETY,
              Warehouse: oShiftLog.Machine.EWMWarehouse,
              PackagingMaterial: "PALETA",
              StorageBin: oShiftLog.Machine.EWMStorageBinOUT, // zmeni
              ManufacturingOrder: oProductionOrder.ManufacturingOrder,
              Material: oProductionOrder.Material,
              SalesOrder: oProductionOrder.SalesOrder,
              SalesOrderItem: oProductionOrder.SalesOrderItem,
              Unit: "KS",
            };

            const oBindingContext = oView
              .getModel("actionModel")
              .bindContext("/createHandlingUnitForProdOrder(...)");

            oBindingContext.setParameter("Head", oHandlingUnit);

            const p = oBindingContext
              .execute()
              .then(() =>
                this.refreshHandlingUnits(oHandlingUnit.ManufacturingOrder),
              )
              .catch((oError) => {
                const sError = oError.message;
                this._oMessageHandler.addMessage(
                  this._fnGetText("errResponse", [sError]),
                  "E",
                );
              });

            promises.push(p);
          }
          this.oComponent.setBusy(true);

          await Promise.all(promises);

          this.oComponent.setBusy(false);
        },
        onPacksPO: function (oEvent) {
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
