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
      "zbtpttsppodvodvyrobyapp.controller.ItemsController",
      {
        constructor: function (oView) {
          this._oView = oView;
          this._sFragment = "zbtpttsppodvodvyrobyapp.view.fragments.itemsTab";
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

        /* onClickCreateItems() {
        const oView = this.getView();
        const iItemCount = parseInt(
          oView.byId("inputItemCount").getValue(),
          10
        );

        const oMasterModel = oView.getModel("masterModel");

        const oManufacturingOrder = oMasterModel.getProperty(
          "/ManufacturingOrder"
        );
        const sEntryMaterial = oView.byId("inputEntryMaterial").getValue();
        const sEntryBatch = oView.byId("inputEntryBatch").getValue();
        const sStorageLocation =
          oMasterModel.getProperty("/BatchInfo").StorageLocation;

        const aItems = oMasterModel.getProperty("/Items") || [];

        if (!oManufacturingOrder) {
          sap.m.MessageToast.show("Zadaj všetky vstupné údaje");
          return;
        }
        if (isNaN(iItemCount) || iItemCount <= 0) {
          sap.m.MessageToast.show("Zadaj platné číslo väčšie ako 0");
          return;
        }

        for (let i = 0; i < iItemCount; i++) {
          aItems.push({
            ManufacturingOrder: oManufacturingOrder[0].ManufacturingOrder,
            ManufacturingOrderOperation:
              oManufacturingOrder[0].to_ProductionOrderOperation[0]
                .ManufacturingOrderOperation,
            EntryMaterial: sEntryMaterial,
            EntryBatch: sEntryBatch,
            FinalMaterial: oManufacturingOrder[0].Material,
            FinalBatch: "",
            ConfirmationYieldQuantity: "",
            ConfirmationGroup: "",
            ConfirmationCount: "",
            StorageLocation: sStorageLocation,
            Error: "",
            Message: "",
          });
        }

        oView.getModel("masterModel").setProperty("/Items", aItems);
      },
      onRowPress(oEvent) {
        const oSelectedItem = oEvent.getParameter("listItem");
        const oContext = oSelectedItem.getBindingContext("masterModel");
        const sPath = oContext.getPath();
        this._selectedRowID = parseInt(sPath.split("/").pop(), 10);
      },

      onClickDeleteItem() {
        const oView = this.getView();
        const aItems = oView.getModel("masterModel").getProperty("/Items");
        if (aItems.length === 0) return;

        if (this._selectedRowID !== null && this._selectedRowID !== undefined) {
          aItems.splice(this._selectedRowID, 1);
          oView.getModel("masterModel").setProperty("/Items", aItems);
        } else {
          sap.m.MessageToast.show("Prosím vyberte záznam zo zoznamu.");
        }
      },

      onClickCheckItem: async function () {
        const oView = this.getView();
        const oMasterModelData = oView.getModel("masterModel").getData();

        const oMessageManager = sap.ui.getCore().getMessageManager();
        oMessageManager.removeAllMessages(); // voliteľné, ak chceš vyčistiť predchádzajúce

        const aMessages = [];

        if (oMasterModelData.Items.length === 0) {
          aMessages.push(
            new sap.ui.core.message.Message({
              message: "Nie sú dostupné žiadne položky.",
              type: sap.ui.core.MessageType.Warning,
            })
          );
        }

        if (Object.keys(oMasterModelData.BatchInfo).length === 0) {
          aMessages.push(
            new sap.ui.core.message.Message({
              message: "Chýbajú informácie o základnom valci.",
              type: sap.ui.core.MessageType.Warning,
            })
          );
        }

        if (oMasterModelData.ManufacturingOrder.length === 0) {
          aMessages.push(
            new sap.ui.core.message.Message({
              message: "Nie je zadana žiadny zakázka.",
              type: sap.ui.core.MessageType.Warning,
            })
          );
        }

        aMessages.forEach((msg) => oMessageManager.addMessages(msg));

        this._oMessagePopover.openBy(this.byId("messageButton"));

        const oButton = this.byId("messageButton");

        if (aMessages.length > 0) {
          oButton.addStyleClass("messageButtonWarning");
        } else {
          oButton.removeStyleClass("messageButtonWarning");
        }

        return;

        if (aItems.length === 0) {
          sap.m.MessageToast.show("žiadne kotúče neboli pridané");
          return;
        }
        const materials = [];
        for (let i = 0; i < aItems.length; i++) {
          materials.push(aItems[i].FinalMaterial);
        }

        const oBindingContext = oView
          .getModel("actionModel")
          .bindContext("/createBatchesForMaterials(...)");

        oBindingContext.setParameter("Materials", materials);

        oBindingContext
          .execute()
          .then(function (oData) {
            const result = oBindingContext.getBoundContext().getObject();

            for (let i = 0; i < result.value.length; i++) {
              aItems[i].FinalBatch = result.value[i].FinalBatch;
            }

            oView.getModel("masterModel").setProperty("/Items", aItems);
          })
          .catch(function (oError) {
            sap.m.MessageToast.show("Chyba pri volaní akcie:", oError);
          });
      }, */
      }
    );
  }
);
