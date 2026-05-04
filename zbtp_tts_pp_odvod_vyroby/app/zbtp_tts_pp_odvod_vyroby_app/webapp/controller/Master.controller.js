sap.ui.define(
  [
    "zbtpttsppodvodvyrobyapp/controller/BaseController",
    "zbtpttsppodvodvyrobyapp/controller/ProductionOrderController",
    "zbtpttsppodvodvyrobyapp/controller/BatchController",
    "zbtpttsppodvodvyrobyapp/controller/ShiftLogController",
    "zbtpttsppodvodvyrobyapp/controller/ItemsController",
    "zbtpttsppodvodvyrobyapp/controller/HandlingUnitController",
    "zbtpttsppodvodvyrobyapp/controller/TubeShellController",
    "zbtpttsppodvodvyrobyapp/controller/CutsInformationsController",
    "zbtpttsppodvodvyrobyapp/controller/RollPairController",
    "zbtpttsppodvodvyrobyapp/util/MessageHandler",
    "sap/ui/model/json/JSONModel",
    "zbtpttsppodvodvyrobyapp/util/Formatter",
  ],
  (
    BaseController,
    ProductionOrderController,
    BatchController,
    ShiftLogController,
    ItemsController,
    HandlingUnitController,
    TubeShellController,
    CutsInformationsController,
    RollPairController,
    MessageHandler,
    JSONModel,
    Formatter,
  ) => {
    "use strict";

    return BaseController.extend("zbtpttsppodvodvyrobyapp.controller.Master", {
      formatter: Formatter,
      onInit() {
        const oView = this.getView();

        if (!this._oMessageHandler) {
          this._oMessageHandler = new MessageHandler(oView);
        }

        if (!this._oItemsController) {
          this._oItemsController = new ItemsController(this);
        }

        if (!this._oBatchController) {
          this._oBatchController = new BatchController(this);
        }

        if (!this._oShiftLogController) {
          this._oShiftLogController = new ShiftLogController(this);
        }

        if (!this._oHandlingUnitController) {
          this._oHandlingUnitController = new HandlingUnitController(this);
        }

        if (!this._oTubeShellController) {
          this._oTubeShellController = new TubeShellController(this);
        }

        if (!this._oProductionOrderController) {
          this._oProductionOrderController = new ProductionOrderController(
            this,
          );
        }

        if (!this._oCutsInformationsController) {
          this._oCutsInformationsController = new CutsInformationsController(
            this,
          );
        }

        if (!this._oRollPairController) {
          this._oRollPairController = new RollPairController(this);
        }

        this._fnEnterHandler = function (oEvent) {
          if (oEvent.key !== "Enter") return;

          /*   const sId = oEvent.target.id;
          if (sId.includes("itemTable")) {
            this.onEnterItemValue(oEvent);
          } else { */
          this.onEnterProductionOrder();
          //}
        }.bind(this);

        //this.check = false;

        ["inputManufacturingOrder", "inputSemiManufacturingOrder"].forEach(
          (sId) => {
            oView.byId(sId).attachBrowserEvent("keydown", this._fnEnterHandler);
          },
        );

        this.getOwnerComponent().loadInitData();

        this._oShiftLogController.show();
        //document.addEventListener("click", this._onGlobalClick.bind(this));
      },
      // =========================================================================================================================
      // Vstup výrobnej zákazky
      // =========================================================================================================================
      async onEnterProductionOrder() {
        this.getOwnerComponent().setBusy(true);
        this._oMessageHandler.clearAllMessages();
        await this._oProductionOrderController.onEnterProductionOrder();
        this.getOwnerComponent().setBusy(false);
      },
      // =========================================================================================================================
      // Výber obsluhy
      // =========================================================================================================================
      async onClickChangeShiftLog() {
        //const oView = this.getView();

        // const sShiftLog = oView.byId("txtShiftLog").getValue();

        /*  if (sShiftLog) {
          this._oMessageHandler.addMessage(
            this.getText(`Pre zmenu obsluhy kliknite na "Nové rezanie" `),
            "E"
          );
          return;
        } */

        this._oShiftLogController.show();
        //}
      },
      // =========================================================================================================================
      // Výber zakladného valca
      // =========================================================================================================================
      onClickBatchSelect(oEvent) {
        this._oMessageHandler.clearAllMessages();

        // Iba prehľad
        const oSource = oEvent.getSource();
        const sId = oSource.getId();
        const bEdit = !sId.includes("storageView");

        this._oBatchController.show(bEdit);
      },
      // =========================================================================================================================
      // Výber dutinky
      // =========================================================================================================================
      onClickTubeShellSelect() {
        this._oMessageHandler.clearAllMessages();
        this._oTubeShellController.show();
      },
      // =========================================================================================================================
      // Operácie s položkami (kotúče)
      // - vytvorenie, zmena vstupných dát, kontrola, výmaz a pod.
      // =========================================================================================================================
      async onClickCreateItems() {
        this._oMessageHandler.clearAllMessages();
        await this._oItemsController.createItems();
      },

      onOperationCodeChange(oEvent) {
        const oContext = oEvent.getSource().getBindingContext("masterModel");
        const iIndex = Number(oContext.getPath().split("/").pop());

        const oView = this.getView();
        const aItems = oView.getModel("masterModel").getProperty("/Items");

        aItems[iIndex].OperationCodeChangeByUser = true;

        this._oItemsController.refreshItemData(aItems);
        oView.getModel("masterModel").setProperty("/Items", aItems);
      },

      onRollSideChange(oEvent) {
        const sRollSide = oEvent.getParameter("selectedItem").getKey();
        if (!sRollSide) return;

        const oView = this.getView();
        const aItems = oView.getModel("masterModel").getProperty("/Items");
        aItems[0].RollSide = sRollSide;

        this._oItemsController.refreshItemData(aItems);
        oView.getModel("masterModel").setProperty("/Items", aItems);
        oView.getModel("masterModel").refresh(true);
      },

      onSelectSemiProduct() {
        const oView = this.getView();
        const aItems = oView.getModel("masterModel").getProperty("/Items");
        this._oItemsController.refreshItemData(aItems);
        oView.getModel("masterModel").setProperty("/Items", aItems);
      },

      onErrorCodeChange() {
        const oView = this.getView();
        const aItems = oView.getModel("masterModel").getProperty("/Items");
        const isMetalized = oView
          .getModel("masterModel")
          .getProperty("/IsMetalized");
        const sWasteMaterial = isMetalized ? "100001917" : "100000134";
        const sWasteProductType = "ROH";

        for (const item of aItems) {
          if (Number(item.ErrorCode) > 0) {
            item.OperationCode = "2";
            item.FinalMaterial = sWasteMaterial;
            item.FinalMaterialType = sWasteProductType;
          }
        }
        this._oItemsController.refreshItemData(aItems);
        oView.getModel("masterModel").setProperty("/Items", aItems);
      },

      // Zadanie hmotnosti pri metalíze
      onClickAssignWeight() {
        this._oItemsController.assingWeight();
      },

      async onManufactLiveChange(oEvent) {
        const oView = this.getView();
        const sManufacturingOrder = oEvent.getParameter("value");
        const aOrders = oView.getModel("masterModel").getProperty("/Orders");
        const aProductionOrder =
          oView.getModel("masterModel").getProperty("/ProductionOrder") || [];

        const oContext = oEvent.getSource().getBindingContext("masterModel");
        const oRow = oContext.getObject();

        if (sManufacturingOrder.length <= 6) {
          return;
        }

        const oExistOrder = aProductionOrder.find(
          (item) => item.ManufacturingOrder === sManufacturingOrder,
        );

        let oManufacturingOrder;

        if (!oExistOrder?.ManufacturingOrder) {
          const aManufacturingOrder =
            await this._oProductionOrderController.getProductionOrderData(
              sManufacturingOrder,
            );

          oManufacturingOrder = aManufacturingOrder.value[0];

          const oOrder = this.getOwnerComponent()
            .getBaseModel()
            .createOrder(oManufacturingOrder);

          aProductionOrder.push(oManufacturingOrder);
          aOrders.push(oOrder);

          oView
            .getModel("masterModel")
            .getProperty("/ProductionOrder", aProductionOrder);
          oView.getModel("masterModel").setProperty("/Orders", aOrders);
        } else {
          oManufacturingOrder = oExistOrder;
        }

        const aItems = oView.getModel("masterModel").getProperty("/Items");
        const modItem = aItems.find(
          (item) => item.ArmNumber === oRow.ArmNumber,
        );

        modItem.FinalMaterial = oManufacturingOrder.Material;
        modItem.FinalMaterialType = oManufacturingOrder.ProductType;
        modItem.ManufacturingOrder = oManufacturingOrder.ManufacturingOrder;
        modItem.ManufacturingOrderOperation =
          oManufacturingOrder.to_ProductionOrderOperation[0].ManufacturingOrderOperation;
        modItem.Plant = oManufacturingOrder.Plant;
        modItem.FinalBatch = "";
        modItem.ControlBatchID = "";
        modItem.CreateControlBatch = false;
        modItem.OperationCode =
          oManufacturingOrder.ProductType === "HALB" ? "4" : "1";
        modItem.RollWidth =
          oManufacturingOrder.FinalMaterialClassAtr.ZREZ_SIRKA ||
          oManufacturingOrder.FinalMaterialClassAtr.SIRKA;

        this._oItemsController.refreshItemData(aItems);

        oView.getModel("masterModel").setProperty("/Items", aItems);
      },

      onSelectCreateCB(oEvent) {
        const oView = this.getView();
        const oCheckBox = oEvent.getSource();

        const oInput = oEvent.getSource();
        const sID = oInput.getId();

        const oContext = oCheckBox.getBindingContext("masterModel");

        const oRowData = oContext.getObject();
        const aItems = oView.getModel("masterModel").getProperty("/Items");

        const oModItem = aItems.find(
          (item) => item.ArmNumber === oRowData.ArmNumber,
        );

        oModItem.OperationCode = "1";

        this._oItemsController.refreshItemData(aItems);
        oView.getModel("masterModel").setProperty("/Items", aItems);

        this.lastChangeID = sID;
      },

      onClickPrintLabels() {
        sap.m.MessageBox.show(
          this.getText("Vytlačiť štítky pre kotúče rezania?"),
          {
            title: this.getText("confirmation"),
            actions: [this.getText("yes"), this.getText("no")],
            emphasizedAction: this.getText("yes"),
            onClose: async function (oAction) {
              if (oAction === this.getText("yes")) {
                this._oProductionOrderController.printBatchLabelMet();
              }
            }.bind(this),
          },
        );
      },

      onRowPress(oEvent) {
        this._selectedRowID = this._oItemsController.onRowPress(oEvent);
      },
      onClickDeleteItem() {
        this._oItemsController.deleteItem();
      },
      onDragStart: function (oEvent) {
        this._oItemsController.onDragStart(oEvent);
      },
      onDropItem: function (oEvent) {
        this._oItemsController.onDropItem(oEvent);
      },
      //vytvorenie kontrolnej dávky
      onControlBatch: async function () {
        const oView = this.getView();
        const aItems = oView.getModel("masterModel").getProperty("/Items");
        this._oMessageHandler.clearAllMessages();

        /*       if (
          this._selectedRowID === undefined ||
          this._selectedRowID === null ||
          this._selectedRowID === ""
        ) {
          this._oMessageHandler.addMessage(
            this.getText("Nebol vybraný žiadný kotúčik"),
            "E"
          );
          return;
        } */

        //const oItem = aItems[this._selectedRowID];
        await this._oBatchController.createBatchAndControlBatchBTN(aItems);
      },

      onEnterItemValue: function (oEvent) {
        const oView = this.getView();
        const oInputValue = oEvent.target.value;
        const sId = oEvent.target.id;
        const aItems = oView.getModel("masterModel").getProperty("/Items");
        const match = sId.match(/-itemTable-(\d+)-inner$/);
        const iRowIndex = match ? parseInt(match[1], 10) : -1;

        if (iRowIndex < 0) return; // neplatný riadok

        if (sId.includes("itemQuantity")) {
          for (let i = iRowIndex + 1; i < aItems.length; i++) {
            aItems[i].Quantity = oInputValue;
          }
        } else if (sId.includes("itemLength")) {
          for (let i = iRowIndex + 1; i < aItems.length; i++) {
            aItems[i].RollLength = oInputValue;
          }
        } else {
          return;
        }

        oView.getModel("masterModel").setProperty("/Items", aItems);
      },

      copyToAll: function () {
        const oView = this.getView();
        const aItems = oView.getModel("masterModel").getProperty("/Items");

        const allowedColumns = [
          "itemLength",
          "itemRupture1",
          "itemRupture2",
          "itemCheckBox",
        ];
        const matchedColumn = allowedColumns.find((col) =>
          this.lastChangeID.includes(col),
        );

        if (!matchedColumn) {
          return;
        }

        const columnToPropertyMap = {
          itemLength: "RollLength",
          itemRupture1: "Rupture1",
          itemRupture2: "Rupture2",
          itemCheckBox: "CreateControlBatch",
        };

        const sValueToCopy = aItems[0][columnToPropertyMap[matchedColumn]];

        for (const item of aItems) {
          item[columnToPropertyMap[matchedColumn]] = sValueToCopy;
        }

        oView.getModel("masterModel").setProperty("/Items", aItems);
      },

      // =========================================================================================================================
      // Validácia decimal vstupných údajov
      // =========================================================================================================================
      onDecInputLiveChange: function (oEvent) {
        const oInput = oEvent.getSource();
        const sValue = oInput.getValue();

        const sID = oInput.getId();

        // max 13 číslic pred desatinou, max 3 po desatinej, bez zbytočných núl na zač
        const regex = /^(0|([1-9]\d{0,12}))(\.\d{0,3})?$/;

        if (!regex.test(sValue)) {
          oInput.setValueState("Error");
          oInput.setValueStateText("Neplatný formát"); //i18n
        } else {
          oInput.setValueState("None");
        }

        this.lastChangeID = sID;
      },

      onCheckInputLiveChange: function (oEvent) {
        const oInput = oEvent.getSource();
        const sID = oInput.getId();

        this.lastChangeID = sID;
      },
      // =========================================================================================================================
      // Vytvorenie spätného hlásenia - kontrola, vytvorenia PackID ak ide o metalízu a nakoniec vytvorenie spátného hlásenia     - TEST2                                                                                          */
      // =========================================================================================================================
      async onClickCreateProdOrdConf(oEvent) {
        const oView = this.getView();
        const sButtonId = oEvent.getSource().getId();
        oView.getModel("masterModel").refresh(true);
        const { Items, Orders } = oView.getModel("masterModel").getData();

        const oBatchInfo = oView
          .getModel("batchModel")
          .getProperty("/BatchInfo");

        this._oMessageHandler.clearAllMessages();
        //==================================
        // Zakladné kontroly
        if (!Orders.length)
          this._oMessageHandler.addMessage(this.getText("errOrderMiss"), "E");

        if (!Object.keys(oBatchInfo).length)
          this._oMessageHandler.addMessage(this.getText("errChargMiss"), "E");

        /*        if (!Object.keys(TubeShellInfo).length)
          this._oMessageHandler.addMessage(
            this.getText("errTubeShellMiss"),
            "E"
          ); */

        if (!Items.length)
          this._oMessageHandler.addMessage(this.getText("errItemMiss"), "E");

        if (this._oMessageHandler.hasErrors()) {
          this._oMessageHandler.addMessage("Našli sa chyby", "E");
          this._oMessageHandler.show();
          return;
        }
        //==================================

        oView.setBusy(true);

        try {
          //Refresh dát na kontrolu
          await this._oHandlingUnitController.refreshHandlingUnits(
            Orders[0].ManufacturingOrder,
          );
          await this._oBatchController.refreshBatchInfo(oBatchInfo);
          //await this._oTubeShellController.refreshTubeShellsInfo();

          await this._oItemsController.checkAll();

          await this._oBatchController.createBatchAndControlBatch();

          const aItems = this.getModel("masterModel").getProperty("/Items");

          /*   const hasError = aItems.some((item) =>
            Object.values(item.itemStyle).some((val) => val.includes("err"))
          ); */
          // Bez kontroly odpadu
          const hasError = aItems.some(
            (item) =>
              item.OperationCode !== "2" &&
              Object.values(item.itemStyle).some((val) => val.includes("err")),
          );

          //výpočet odpadu, rozpočíta odpad medzi zak.
          this._oItemsController.computeWaste();

          if (this._oMessageHandler.hasErrors() || hasError) {
            this._oMessageHandler.show();
            return;
          }

          //vymazať zbytočné posielať na backend
          aItems.forEach((item) => {
            delete item.itemStyle;
          });

          this.getModel("masterModel").setProperty("/Items", aItems);
          //ak všetko v poriadku -> vytvorenie šarží a kontrolných dávok

          this._oMessageHandler.addMessage("Kontrola úspešne vykonaná", "I");
          this._oMessageHandler.show();

          if (!sButtonId.includes("btnProdOrdConf")) {
            return;
          }

          // Predpríprave dutiniek - preskladnenie na IN zonu pracoviska
          await this._oTubeShellController.prepareTubeShell();

          // Ak sú nejake finaly
          const existPack = aItems.some((item) => item.PackID);
          const isMetalized =
            this.getModel("masterModel").getProperty("/IsMetalized");

          if (existPack && isMetalized) {
            await this._oHandlingUnitController.createPackIDForItems();
          }
          // Odvod z výroby
          const {
            Items: actualItems,
            Orders: actualOrders,
            Head: actualHead,
          } = await this._oProductionOrderController.createProdOrdConf();

          if (
            actualHead.Error &&
            actualHead.Message.some((m) => m.includes("blokovan"))
          ) {
            return;
          }

          this.refreshData();

          if (
            actualHead.CutState === "9" && //bez chyby
            ((!isMetalized && //velke rezanie + final alebo polotovar
              actualItems.some((item) => item.OperationCode !== "2")) ||
              (isMetalized &&
                actualItems.some(
                  (item) => item.OperationCode === "1" && item.PackID,
                ))) // //metaliza + existujú packy
          ) {
            this._oProductionOrderController.printBatchPopup(
              actualHead,
              actualItems,
              actualOrders,
              isMetalized,
            );
          }
        } catch (oError) {
          this._oMessageHandler.addMessage(this.getText(oError.message), "E");
          this.refreshData();
          //Refresh
        } finally {
          oView.setBusy(false);
        }
      },
      async refreshData() {
        const oView = this.getView();
        const newItems =
          await this._oProductionOrderController.refreshProductionOrderData();
        this._oItemsController.refreshItemData(newItems);
        oView.getModel("masterModel").setProperty("/Items", newItems);
      },
      // =========================================================================================================================
      // Refresh aplikácie
      // =========================================================================================================================
      onClickRefreshApp() {
        const oView = this.getView();
        const that = this;

        const oDialog = new sap.m.Dialog({
          title: this.getText("Vymazať dáta rezacej obrazovky?"),
          type: "Message",
          content: [
            new sap.m.VBox({
              items: [
                new sap.m.Text({
                  text: this.getText("Vymazať dáta rezacej obrazovky?"),
                }),
                new sap.m.HBox({
                  height: "0.5rem",
                }),
                new sap.m.CheckBox({
                  id: this.createId("chkKeepMainRoll"),
                  text: "Ponechať hlavný valec",
                  selected: true,
                }),
              ],
              fitContainer: true,
            }),
          ],
          buttons: [
            new sap.m.Button({
              text: this.getText("yes"),
              type: sap.m.ButtonType.Emphasized,
              press: function () {
                const oCheckBox = oView.byId("chkKeepMainRoll");
                const isChecked = oCheckBox.getSelected();
                if (isChecked) {
                  this.getOwnerComponent().refreshModel([
                    //"masterModel",
                    "handlingUnitModel",
                    "tubeShellModel",
                    "logModel",
                  ]);
                  oView.getModel("masterModel").setProperty("/Head", {});
                  oView.getModel("masterModel").setProperty("/Items", []);
                  oView.getModel("masterModel").setProperty("/Orders", []);
                  oView
                    .getModel("masterModel")
                    .setProperty("/SemiProductionOrder", []);
                  oView
                    .getModel("masterModel")
                    .setProperty("/ProductionOrder", []);
                  oView.byId("inputItemCount").setValue("");
                  oView.byId("inputSemiManufacturingOrder").setValue("");
                  oView.byId("inputManufacturingOrder").setValue("");
                  oView.byId("inputMaterialFinal").setValue("");
                } else {
                  location.reload();
                }
                oDialog.close();
              }.bind(this),
            }),
            new sap.m.Button({
              text: this.getText("no"),
              press: function () {
                oDialog.close();
              },
            }),
            new sap.m.Button({
              text: this.getText("Zrušiť"),
              press: function () {
                oDialog.close();
              },
            }),
          ],
          afterClose: function () {
            oDialog.destroy();
          },
        });
        oDialog.open();

        //"Chcete ponechať dáta aplikácie?"
      },

      /*       onClickRefreshApp() {
        const oCheckBox = new sap.m.CheckBox({
          text: "Nezobrazovať znova",
        });

        const oVBox = new sap.m.VBox({
          items: [
            new sap.m.Text({
              text: this.getText("Chcete ponechať dáta rezacej aplikácie?"),
            }),
            oCheckBox,
          ],
          renderType: "Bare",
          justifyContent: "Center",
          alignItems: "Start",
          width: "100%",
          layoutData: new sap.ui.layout.GridData({ span: "L12 M12 S12" }),
        });

        const oDialog = new sap.m.Dialog({
          title: this.getText("confirmation"),
          type: "Message",
          icon: "sap-icon://question-mark", // pridanie ikonky otázky
          content: [oVBox],
          beginButton: new sap.m.Button({
            text: this.getText("yes"),
            type: "Emphasized",
            press: () => {
              const bDoNotShowAgain = oCheckBox.getSelected();
              if (bDoNotShowAgain) {
                console.log("Používateľ nechce vidieť túto správu znova");
              }
              oDialog.close();
              location.reload();
            },
          }),
          endButton: new sap.m.Button({
            text: this.getText("no"),
            press: () => oDialog.close(),
          }),
          customButtons: [
            new sap.m.Button({
              text: this.getText("Zrušiť"),
              press: () => oDialog.close(),
            }),
          ],
          afterClose: () => oDialog.destroy(),
        });

        oDialog.open();

        //"Chcete ponechať dáta aplikácie?"
      }, */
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
      // =========================================================================================================================
      // Odkaz na štandardnú aplikáciu FIORI
      // =========================================================================================================================
      onMOClick: async function (oEvent) {
        const oLink = oEvent.getSource();
        const oContext = oLink.getBindingContext("masterModel");
        //this._oProductionOrderController.refreshProductionOrderData();

        /*  this._oProductionOrderController.printBatchPopup();

        return;

        const oComponent = this.getOwnerComponent();
        const items = [
          {
            Batch: "meditabar aliquid enotabamque, ut, si ma",
            InternationalArticleNumber:
              "Iam undique silvae et solitudo ipsumque ",
            ItemVolumeUnit: "meditabar aliquid enotabamque, ut, si ma",
            ManufactureDate: "2004-06-06",
            Material: "Ad retia sedebam: erat in proximo non ve",
            MaterialGrossWeight: "Proinde cum venabere, licebit, auctore m",
            MaterialName: "Mirum est ut animus agitatione motuque c",
            MaterialNetWeight: "Mirum est ut animus agitatione motuque c",
            MaterialVolume: "Ad retia sedebam: erat in proximo non ve",
            MaterialWeightUnit: "Experieris non Dianam magis montibus qua",
            ShelfLifeExpirationDate: "2004-06-06",
          },
          {
            Batch: "Experieris non Dianam magis montibus qua",
            InternationalArticleNumber:
              "Mirum est ut animus agitatione motuque c",
            ItemVolumeUnit: "Experieris non Dianam magis montibus qua",
            ManufactureDate: "2004-06-06",
            Material: "Proinde cum venabere, licebit, auctore m",
            MaterialGrossWeight: "Ad retia sedebam: erat in proximo non ve",
            MaterialName: "Iam undique silvae et solitudo ipsumque ",
            MaterialNetWeight: "Iam undique silvae et solitudo ipsumque ",
            MaterialVolume: "Proinde cum venabere, licebit, auctore m",
            MaterialWeightUnit: "meditabar aliquid enotabamque, ut, si ma",
            ShelfLifeExpirationDate: "2004-06-06",
          },
          {
            Batch: "meditabar aliquid enotabamque, ut, si ma",
            InternationalArticleNumber:
              "Iam undique silvae et solitudo ipsumque ",
            ItemVolumeUnit: "meditabar aliquid enotabamque, ut, si ma",
            ManufactureDate: "2004-06-06",
            Material: "Ad retia sedebam: erat in proximo non ve",
            MaterialGrossWeight: "Proinde cum venabere, licebit, auctore m",
            MaterialName: "Mirum est ut animus agitatione motuque c",
            MaterialNetWeight: "Mirum est ut animus agitatione motuque c",
            MaterialVolume: "Ad retia sedebam: erat in proximo non ve",
            MaterialWeightUnit: "Experieris non Dianam magis montibus qua",
            ShelfLifeExpirationDate: "2004-06-06",
          },
        ];
        const xmlData = oComponent.getBaseModel().getXmlPrintDataGR(items);

        const mParams = {
          FormName: "GR_LABEL_SK",
          TemplateName: "gr_label_sk",
          DocumentName: "GR_LABEL",
          Qname: "test",
          XmlData: xmlData,
        };

        const oResult = await oComponent
          .getBaseModel()
          .execAction("print", mParams);

        return;
 */
        const sOrder = oContext.getProperty("ManufacturingOrder");
        const sUrl = `https://my434721.s4hana.cloud.sap/sap/bc/ui2/flp/#ProductionOrder-display?ProductionOrder=${sOrder}`;
        window.open(sUrl, "_blank");

        //launchpad
        /*      const oCrossAppNav = sap.ushell.Container.getService(
          "CrossApplicationNavigation"
        );
        oCrossAppNav.toExternal({
          target: {
            semanticObject: "ProductionOrder",
            action: "display",
          },
          params: {
            ManufacturingOrder: [sOrder],
          },
        }); */
      },

      onHUSelectBeforeOpen: function (oEvent) {
        var oSelect = oEvent.getSource();

        // Zisti binding context riadku, ku ktorému Select patrí
        var oContext = oSelect.getBindingContext("masterModel");
        if (!oContext) {
          return; // žiadny kontext
        }

        var sMO = oContext.getProperty("ManufacturingOrder");

        // Filtrovanie HU podľa Manufacturing Order
        var oBinding = oSelect.getBinding("items");
        if (sMO) {
          var aFilters = [
            new sap.ui.model.Filter(
              "ManufacturingOrder",
              sap.ui.model.FilterOperator.EQ,
              sMO,
            ),
          ];
          oBinding.filter(aFilters);
        } else {
          oBinding.filter([]);
        }
      },

      onClickShowCuts: function () {
        this._oCutsInformationsController.show();
      },
      onClickRollPairApp: function () {
        this._oRollPairController.show();
      },
      // =========================================================================================================================
      // 🔚 Životný cyklus View - onExit
      // Odregistruje vlastnú udalosť z inputu pre výrobný príkaz (enter listener), aby sa predišlo memory leakom
      // =========================================================================================================================
      onExit() {
        this.byId("inputManufacturingOrder").detachBrowserEvent(
          "keydown",
          this._fnEnterHandler,
        );
      },
    });
  },
);
