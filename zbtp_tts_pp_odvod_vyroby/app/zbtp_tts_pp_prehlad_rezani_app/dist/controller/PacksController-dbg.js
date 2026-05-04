sap.ui.define(
  [
    "sap/ui/base/ManagedObject",
    "sap/ui/model/json/JSONModel",
    "sap/ui/layout/form/SimpleForm",
  ],
  function (ManagedObject, JSONModel, SimpleForm) {
    "use strict";

    return ManagedObject.extend(
      "zbtpttsppprehladrezaniapp.controller.PacksController",
      {
        constructor: function (oCallerController, oHUController) {
          this._oHUController = oHUController;
          this._oView = oCallerController.getView();
          this._oMessageHandler = oCallerController._oMessageHandler;
          this._fnGetText = oCallerController.getText.bind(oCallerController);
          this._sFragment =
            "zbtpttsppprehladrezaniapp.view.fragments.PacksPopup";
          this.baseModel = oCallerController.getOwnerComponent().getBaseModel();
          this.oComponent = oCallerController.getOwnerComponent();
        },

        // =========================================================================================================================
        // Zobrazenie vyskakovacieho okna s paletami
        // =========================================================================================================================
        show: function (oSelectedHU) {
          const oView = this._oView;

          const aSelectedItems = oView
            .getModel("logModel")
            .getProperty("/KotuceRezania");

          const aSelectedZak = oView
            .getModel("logModel")
            .getProperty("/FilteredZakazky");

          const aHU = oView
            .getModel("handlingUnitModel")
            .getProperty("/HandlingUnitOrder");

          const aHUItems = aSelectedItems.filter(
            (i) =>
              i.ManufacturingOrder === aHU[0].ManufacturingOrder &&
              Number(i.PackID),
          );

          // Do schemy

          for (const oItem of aHUItems) {
            const oZak = aSelectedZak.find(
              (z) => z.ManufacturingOrder === oItem.ManufacturingOrder,
            );

            oItem.Capacity = oZak?.FinalMaterialClassAtr?.ZREZ_PACK_KOTUC || 2;

            const aItemsPacks = aHUItems.filter(
              (i) => i.PackID === oItem.PackID,
            );

            oItem.RollCount = aItemsPacks?.length || 0;
            oItem.SumQuantity = aItemsPacks?.length
              ? aItemsPacks.reduce(
                  (sum, item) => sum + Number(item.Quantity),
                  0,
                )
              : 0;
          }

          aHUItems.sort((a, b) => {
            const huA = Number(a.HandlingUnit);
            const huB = Number(b.HandlingUnit);

            if (huA !== huB) {
              return huA - huB;
            }

            const packA = Number(a.PackID);
            const packB = Number(b.PackID);

            return packA - packB;
          });

          oView.getModel("handlingUnitModel").setProperty("/PacksVZ", aHUItems);

          if (!this._oDialog) {
            this._oDialog = sap.ui.xmlfragment(
              oView.getId(),
              this._sFragment,
              this,
            );
            oView.addDependent(this._oDialog);
          }

          this._oDialog.open();
        },

        onChangeHUonPack: function (oEvent) {
          const oView = this._oView;
          const sFragment =
            "zbtpttsppprehladrezaniapp.view.fragments.MovePackPopup";

          const oButton = oEvent.getSource(); // control ktorý vyvolal event
          const sId = oButton.getId();

          const oTable = oView.byId("packsTable"); // alebo this.getView().byId("packsTable")
          const oSelectedItem = oTable.getSelectedItem();

          if (!oSelectedItem) {
            sap.m.MessageToast.show("Nie je vybraný žiadny záznam.");
            return;
          }

          const oContext = oSelectedItem.getBindingContext("handlingUnitModel"); // např. "handlingUnitModel"

          // Z dát môžeme čítať properties
          const oData = oContext.getObject();

          oData.DiffVZ = sId.includes("VZ");
          oData.ManufacturingOrderNew = "";
          oData.HandlingUnitNew = "";

          oView
            .getModel("handlingUnitModel")
            .setProperty("/SelectedPack", oData);

          let aHUWithCapacityVZ = [];
          if (!oData.DiffVZ) {
            const aHUWithCapacity = oView
              .getModel("handlingUnitModel")
              .getProperty("/HUWithCapacity");

            aHUWithCapacityVZ = (
              Array.isArray(aHUWithCapacity) ? aHUWithCapacity : []
            )
              .filter(
                (h) => h && h.ManufacturingOrder === oData?.ManufacturingOrder,
              )
              .map((h) => h?.HandlingUnitExternalID)
              .filter(Boolean);
          }

          oView
            .getModel("handlingUnitModel")
            .setProperty("/HuWithCapacity", aHUWithCapacityVZ);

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
        },
        onManufacturingOrderChange: async function (oEvent) {
          const oView = this._oView;
          //{handlingUnitModel>/SelectedPack/ManufacturingNew}

          const sManufacturingOrder = oEvent.getParameter("value");

          if (
            sManufacturingOrder.length <= 6 ||
            isNaN(sManufacturingOrder) ||
            isNaN(parseFloat(sManufacturingOrder))
          ) {
            return;
          }

          // na základe zak. všetky palety
          try {
            this.oComponent.setBusy(true);
            // volanie akcie cez execAction ako pri ostatných
            const aResult = await this.oComponent
              .getBaseModel()
              .execFunction("getHandlingUnitsForProductionOrder", {
                ManufacturingOrder: sManufacturingOrder,
              });

            const aMapHU = aResult
              .filter((hu) => Number(hu.Capacity) > Number(hu.RollCount))
              .map((h) => h.HandlingUnitExternalID);

            oView
              .getModel("handlingUnitModel")
              .setProperty("/HuWithCapacity", aMapHU);
          } catch (oError) {
            const sError =
              oError?.message || oError?.Message || "Chyba pri načítaní paliet";
            this._oMessageHandler.addMessage(sError, "E");
          } finally {
            this.oComponent.setBusy(false);
          }
        },
        onConfirm: async function () {
          const oView = this._oView;

          this._oMessageHandler.clearAllMessages();

          const oSelectedPack = oView
            .getModel("handlingUnitModel")
            .getProperty("/SelectedPack");

          if (!oSelectedPack.HandlingUnitNew) {
            sap.m.MessageToast.show("Nie je vybraná žiadna paleta");
            return;
          }

          const aPacksVZ = oView
            .getModel("handlingUnitModel")
            .getProperty("/PacksVZ");

          const aFilterPackVZ = aPacksVZ.filter(
            (p) => p.PackID === oSelectedPack.PackID,
          );

          const copyPackVZ = aFilterPackVZ.map((p) => ({
            ...p,
            ManufacturingOrderNew: oSelectedPack.ManufacturingOrderNew,
            HandlingUnitNew: oSelectedPack.HandlingUnitNew,
          }));

          // odstránenie nepotrebných polí z kópie
          copyPackVZ.forEach((e) => {
            delete e.SAP_UUID;
            delete e.SAP_CreatedDateTime;
            delete e.SAP_CreatedByUser;
            delete e.SAP_CreatedByUser_Text;
            delete e.SAP_LastChangedDateTime;
            delete e.SAP_LastChangedByUser;
            delete e.SAP_LastChangedByUser_Text;
            delete e.to_ErrorCode;
            delete e.to_SAPSysAdminDataChangeUser;
            delete e.to_SAPSysAdminDataCreateUser;
            delete e.to__ErrorCode;
            delete e.ErrorCode_Text;
            delete e.CutStateText;
            delete e.Capacity;
            delete e.SumQuantity;
            delete e.RollCount;
          });

          try {
            oView.byId("packDialog").setBusy(true);

            let oResult;
            if (oSelectedPack.DiffVZ) {
              oResult = await this.oComponent
                .getBaseModel()
                .execAction("changeHUonRollMet", {
                  Items: copyPackVZ,
                });
              if (oResult.Error) {
                this._oMessageHandler.addMessage(oResult.Result, "E");
                return;
              }
            } else {
              oResult = await this.oComponent
                .getBaseModel()
                .execAction("changeHUonRoll", {
                  Items: copyPackVZ,
                });
              if (oResult.Error) {
                this._oMessageHandler.addMessage(oResult.Result, "E");
                return;
              }
            }
            this._oHUController.refreshHandlingUnits(
              aFilterPackVZ[0].ManufacturingOrder,
            );
            this._oMessageHandler.addMessage("Prebalenie úspešné", "S");

            aFilterPackVZ.forEach((element) => {
              if (oSelectedPack.DiffVZ) {
                element.ManufacturingOrder =
                  oSelectedPack.ManufacturingOrderNew;
                element.PackID = oResult.PackIDNew;
              }
              element.HandlingUnit = oSelectedPack.HandlingUnitNew;
            });

            this._oMovePackPopup.close();

            // Ak všetko ok prepíšem objekty
          } catch (oError) {
            const sError =
              oError?.message || oError?.Message || "Chyba pri načítaní paliet";
            this._oMessageHandler.addMessage(sError, "E");
          } finally {
            oView.byId("packDialog").setBusy(false);
          }
        },

        onFilterPacks: function () {
          const oView = this._oView;
          const oTable = oView.byId("packsTable");
          const oBinding = oTable.getBinding("items");

          const sHU = oView.byId("handlingUnitInput").getValue();
          const sPack = oView.byId("packIDInput").getValue();

          const aFilters = [];

          if (sHU) {
            aFilters.push(
              new sap.ui.model.Filter(
                "HandlingUnit",
                sap.ui.model.FilterOperator.Contains,
                sHU,
              ),
            );
          }
          if (sPack) {
            aFilters.push(
              new sap.ui.model.Filter(
                "PackID",
                sap.ui.model.FilterOperator.Contains,
                sPack,
              ),
            );
          }

          // AND = všetky podmienky musia platiť, OR = stačí jedna
          const oCombinedFilter = new sap.ui.model.Filter({
            filters: aFilters,
            and: true,
          });

          oBinding.filter(oCombinedFilter);
        },

        onCancel: function () {
          this._oMovePackPopup.close();
        },

        onCloseDialog: function (oEvent) {
          this._oDialog.close();
        },
      },
    );
  },
);
