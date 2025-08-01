sap.ui.define(
  [
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/Fragment",
    "sap/m/MessageBox",
    "zbtpttsppodvodvyrobyapp/controller/BatchController",
    "zbtpttsppodvodvyrobyapp/controller/OperatorController",
    //"zbtpttsppodvodvyrobyapp/controller/ItemsController",
    "sap/ui/model/json/JSONModel",
  ],
  (
    Controller,
    Fragment,
    MessageBox,
    BatchController,
    OperatorController,
    JSONModel
    //ItemsController
  ) => {
    "use strict";

    return Controller.extend("zbtpttsppodvodvyrobyapp.controller.Master", {
      onInit() {
        const oView = this.getView();

        /*      if (!this._oBatchController) {
          this._oFragmentController = new ItemsController(this.getView(), this);
        } */

        if (!this._oBatchController) {
          this._oBatchController = new BatchController(this.getView(), this);
        }

        if (!this._oOperatorController) {
          this._oOperatorController = new OperatorController(
            this.getView(),
            this
          );
        }

        this._oMessagePopover = new sap.m.MessagePopover();

        this._oMessagePopover.setModel(
          sap.ui.getCore().getMessageManager().getMessageModel()
        );
        this._oMessagePopover.bindAggregation(
          "items",
          "/",
          new sap.m.MessagePopoverItem({
            type: "{type}",
            title: "{message}",
            description: "{description}",
            subtitle: "{target}",
          })
        );

        oView.setModel(
          sap.ui.getCore().getMessageManager().getMessageModel(),
          "message"
        );

        this.byId("messageButton").addDependent(this._oMessagePopover);

        const oDataMasterModel = {
          ManufacturingOrder: [],
          Batches: [],
          BatchInfo: {},
          Head: {},
          Items: [],
          Operator: {
            Machine: "",
            ShiftChange: "",
            RangeWorkers: "",
            OperatorID: "",
          },
        };

        oView.setModel(new JSONModel(oDataMasterModel), "masterModel");

        this._fnEnterHandler = function (oEvent) {
          if (oEvent.key === "Enter") {
            this.onEnterManufacturingOrder();
          }
        }.bind(this);

        oView
          .byId("inputManufacturingOrder")
          .attachBrowserEvent("keydown", this._fnEnterHandler);
      },

      onMessagePopoverPress: function (oEvent) {
        this._oMessagePopover.toggle(oEvent.getSource());
      },

      onEnterManufacturingOrder() {
        const oView = this.getView();
        const sManufacturingOrder = oView
          .byId("inputManufacturingOrder")
          .getValue();

        if (sManufacturingOrder.length >= 6) {
          const oFunctionModel = oView.getModel("functionModel");
          const oBindingCtx = oFunctionModel.bindContext(
            "/getManufacturingOrder(...)"
          );

          oBindingCtx.setParameter("ManufacturingOrder", sManufacturingOrder);

          oBindingCtx
            .execute()
            .then(() => {
              const oResult = oBindingCtx.getBoundContext().getObject();
              oView
                .byId("inputMaterialFinal")
                .setValue(oResult.value[0].Material);
              console.log(oResult.value[0]);

              const masterModel = oView.getModel("masterModel");
              masterModel.setProperty("/ManufacturingOrder", oResult.value);
            })
            .catch((oError) => {
              //doplniť
              console.log("Chyba akcie:", oError);
            });
        }
      },
      onClickBatchSelect() {
        this._oBatchController.show();
      },

      onClickChangeOperator() {
        this._oOperatorController.show();
      },

      onClickCreateItems() {
        const oView = this.getView();
        const iItemCount = parseInt(
          oView.byId("inputItemCount").getValue(),
          10
        );

        const oMasterModel = oView.getModel("masterModel");

        const oManufacturingOrder = oMasterModel.getProperty(
          "/ManufacturingOrder"
        );
        const oBatchInfo = oMasterModel.getProperty("/BatchInfo");

        const oOperator = oMasterModel.getProperty("/Operator");

        const aItems = oMasterModel.getProperty("/Items") || [];

        if (!oManufacturingOrder) {
          sap.m.MessageToast.show("Zadaj všetky vstupné údaje");
          return;
        }
        if (isNaN(iItemCount) || iItemCount <= 0) {
          sap.m.MessageToast.show("Zadaj platné číslo väčšie ako 0");
          return;
        }

        const oHead = {
          REZID: "",
          RZTYP: "",
          REZST: "",
          ManufacturingOrder: oManufacturingOrder[0].ManufacturingOrder,
          ManufacturingOrderOperation:
            oManufacturingOrder[0].to_ProductionOrderOperation[0]
              .ManufacturingOrderOperation,
          Plant: oManufacturingOrder[0].Plant,
          EntryMaterial: oBatchInfo.EntryMaterial,
          EntryBatch: oBatchInfo.sEntryBatch,
          OperatorID: oOperator.OperatorID,
          CisZmeny: oOperator.ShiftChange,
          OkruhPrac: oOperator.RangeWorkers,
          REZPR: oOperator.Machine,
          Error: "",
          Message: "",
        };

        for (let i = 0; i < iItemCount; i++) {
          aItems.push({
            REZID: "",
            CISRAM: "",
            ManufacturingOrder: oManufacturingOrder[0].ManufacturingOrder,
            ManufacturingOrderOperation:
              oManufacturingOrder[0].to_ProductionOrderOperation[0]
                .ManufacturingOrderOperation,
            EntryMaterial: oBatchInfo.EntryMaterial,
            EntryBatch: oBatchInfo.EntryBatch,
            FinalMaterial: oManufacturingOrder[0].Material,
            FinalBatch: "",
            ConfirmationYieldQuantity: "",
            ConfirmationGroup: "",
            ConfirmationCount: "",
            StorageLocation: oBatchInfo.StorageLocation,
            OperatorID: oOperator.OperatorID,
            CisZmeny: oOperator.ShiftChange,
            OkruhPrac: oOperator.RangeWorkers,
            REZPR: oOperator.Machine,
            Error: "",
            Message: "",
          });
        }
        oView.getModel("masterModel").setProperty("/Head", oHead);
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

        //vlastnu funkciu pre toto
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
          return;
        } else {
          oButton.removeStyleClass("messageButtonWarning");
        }

        /* 
        const materials = [];
        for (let i = 0; i < aItems.length; i++) {
          materials.push(aItems[i].FinalMaterial);
        } */

        /*   const oBindingContext = oView
          .getModel("actionModel")
          .bindContext("/createLog(...)"); */

        //oBindingContext.setParameter("Materials", materials);

        let aItems = oView.getModel("masterModel").getProperty("/Items");
        let oHead = oView.getModel("masterModel").getProperty("/Head");

        const oBindingContext = oView
          .getModel("actionModel")
          .bindContext("/createLog(...)");

        oBindingContext.setParameter("Items", aItems);
        oBindingContext.setParameter("Head", oHead);

        oBindingContext
          .execute()
          .then(function (oData) {
            const result = oBindingContext.getBoundContext().getObject();
            oHead = result.value.Head;
            aItems = result.value.Items;

            /*   for (let i = 0; i < result.value.length; i++) {
              aItems[i].FinalBatch = result.value[i].FinalBatch;
            } */
            oView.getModel("masterModel").setProperty("/Head", oHead);
            oView.getModel("masterModel").setProperty("/Items", aItems);
          })
          .catch(function (oError) {
            sap.m.MessageToast.show("Chyba pri volaní akcie:", oError);
          });
      },

      onClickCreateProdOrdConf() {
        const oView = this.getView();
        let sREZID = oView.getModel("masterModel").getProperty("/Head").REZID;

        const oBindingContext = oView
          .getModel("actionModel")
          .bindContext("/createProdOrderConfirm(...)");

        oBindingContext.setParameter("REZID", sREZID);

        oBindingContext
          .execute()
          .then(function (oData) {
            const response = oBindingContext.getBoundContext().getObject();
            if (response.Items.error) {
              sap.m.MessageToast.show(Error);
            }
          })
          .catch((e) => {
            //dorobiŤ
            console.log(e);
          });
      },

      onExit() {
        this.byId("inputManufacturingOrder").detachBrowserEvent(
          "keydown",
          this._fnEnterHandler
        );
      },
    });
  }
);
