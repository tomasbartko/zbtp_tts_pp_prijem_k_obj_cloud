sap.ui.define(
  [
    "zbtpttsppparovaniekotucovapp/controller/BaseController",
    "zbtpttsppparovaniekotucovapp/controller/ShiftLogController",
    "zbtpttsppparovaniekotucovapp/controller/ItemsController",
    "zbtpttsppparovaniekotucovapp/controller/HandlingUnitController",
    "zbtpttsppparovaniekotucovapp/controller/TubeShellController",
    "zbtpttsppparovaniekotucovapp/controller/CutsInformationsController",
    "zbtpttsppparovaniekotucovapp/controller/RollPairController",
    "zbtpttsppparovaniekotucovapp/util/MessageHandler",
    "sap/ui/model/json/JSONModel",
    "zbtpttsppparovaniekotucovapp/util/Formatter",
  ],
  (
    BaseController,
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

    return BaseController.extend(
      "zbtpttsppparovaniekotucovapp.controller.Master",
      {
        formatter: Formatter,
        onInit() {
          const oView = this.getView();

          if (!this._oMessageHandler) {
            this._oMessageHandler = new MessageHandler(oView);
          }

          if (!this._oItemsController) {
            this._oItemsController = new ItemsController(this);
          }

          if (!this._oShiftLogController) {
            this._oShiftLogController = new ShiftLogController(this);
          }

          if (!this._oHandlingUnitController) {
            this._oHandlingUnitController = new HandlingUnitController(this);
          }

          if (!this._oRollPairController) {
            this._oRollPairController = new RollPairController(this);
          }

          if (!this._oTubeShellController) {
            this._oTubeShellController = new TubeShellController(this);
          }

          if (!this._oCutsInformationsController) {
            this._oCutsInformationsController = new CutsInformationsController(
              this,
            );
          }

          this.getOwnerComponent().loadInitData();

          this._fnEnterHandler = function (oEvent) {
            if (oEvent.key === "Enter") {
              this.onEnterProductionOrder();
            }
          }.bind(this);

          ["inputManufacturingOrder", "inputSemiManufacturingOrder"].forEach(
            (sId) => {
              oView
                .byId(sId)
                .attachBrowserEvent("keydown", this._fnEnterHandler);
            },
          );

          this._oShiftLogController.show();

          //document.addEventListener("click", this._onGlobalClick.bind(this));
        },
        // =========================================================================================================================
        // Výber obsluhy
        // =========================================================================================================================
        onClickChangeShiftLog() {
          this._oShiftLogController.show();
        },
        // =========================================================================================================================
        // Vstup výrobnej zákazky
        // =========================================================================================================================
        onEnterProductionOrder() {
          this._oMessageHandler.clearAllMessages();
          this._oRollPairController.onEnterManufacturingOrder();
        },
        // =========================================================================================================================
        // Výber dutinky
        // =========================================================================================================================
        onClickTubeShellSelect() {
          this._oTubeShellController.show();
        },
        // =========================================================================================================================
        // Operácie s položkami (kotúče)
        // - vytvorenie, zmena vstupných dát, kontrola, výmaz a pod.
        // =========================================================================================================================
        onloadLogs() {
          this._oRollPairController.onloadLogs();
        },
        onCreatePack(oEvent) {
          this._oRollPairController.onCreatePack(oEvent);
        },
        onCreateFictivePack() {
          this._oRollPairController.onCreateFictivePack();
        },
        onDragStart: function (oEvent) {
          this._oRollPairController.onDragStart(oEvent);
        },
        onDropToA: async function (oEvent) {
          await this._oRollPairController.onDropToA(oEvent);
        },
        onClickCreateItems() {
          this._oItemsController.createItems();
        },
        onChangeItemWeight(oEvent) {
          this._oItemsController.changeItemWeight(oEvent);
        },

        onChangeItemRollLength(oEvent) {
          this._oItemsController.changeItemRollLength(oEvent);
        },

        onCreatePair() {
          this._oItemsController.createPair();
        },

        async onPrintBatchLabel() {
          await this._oRollPairController.printBatchLabelMet();
        },
        async onMoveSelectedRolls() {
          await this._oRollPairController.onMoveSelectedRolls();
        },

        async onClickCreateProdOrdConf(oEvent) {
          const oView = this.getView();
          const sButtonId = oEvent.getSource().getId();
          oView.setBusy(true);

          this._oMessageHandler.clearAllMessages();
          const sSemiManufacturingOrder = oView
            .byId("inputSemiManufacturingOrder")
            .getValue();

          if (!sSemiManufacturingOrder) {
            this._oMessageHandler.addMessage(
              this._fnGetText("Vyplnte výrobnu zákazku"),
              "E",
            );
            return;
          }

          //kontroly spolu s vytvorením položiek na odvod na pozadí
          //ak chyba nevytvoria sa položky
          try {
            await this._oHandlingUnitController.refreshHandlingUnits(
              sSemiManufacturingOrder,
            );

            this._oRollPairController.createItems();

            //this._oRollPairController.computeWaste();

            //ak su chyby
            if (this._oMessageHandler.hasErrors()) {
              this._oMessageHandler.addMessage("Našli sa chyby", "E");
              this._oMessageHandler.show();
              return;
            }

            //vytvorenie šarží
            await this._oRollPairController.createBatchAndControlBatch();

            this._oMessageHandler.addMessage("Kontrola úspešne vykonaná", "I");
            this._oMessageHandler.show();

            //Ak je iba kontrola spustená
            if (!sButtonId.includes("btnProdOrdConf")) {
              return;
            }

            //Vytvorenie PackIDForItems
            await this._oHandlingUnitController.createPackIDForItems();

            // Preskladnenie material a šarži na in
            await this._oRollPairController.moveSemiProduct();
            if (this._oMessageHandler.hasErrors()) {
              return;
            }

            //spustenie odvodu
            await this._oRollPairController.createProdOrdConf();
          } catch (oError) {
            this._oMessageHandler.addMessage(this.getText(oError.message), "E");
          } finally {
            oView.setBusy(false);
          }
        },

        // =========================================================================================================================
        // Validácia decimal vstupných údajov
        // =========================================================================================================================
        onDecInputLiveChange: function (oEvent) {
          var oInput = oEvent.getSource();
          var sValue = oInput.getValue();

          // max 13 číslic pred desatinou, max 3 po desatinej, bez zbytočných núl na zač
          var regex = /^(0|([1-9]\d{0,12}))(\.\d{0,3})?$/;

          if (!regex.test(sValue)) {
            oInput.setValueState("Error");
            oInput.setValueStateText("Neplatný formát"); //i18n
          } else {
            oInput.setValueState("None");
          }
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
        onRefresh() {
          this._oRollPairController.onRefresh();
        },
        // =========================================================================================================================
        // Handling Unit - tlačidlá a akcie
        // =========================================================================================================================
        onButtonPress(oEvent) {
          this._oHandlingUnitController.show(oEvent);
        },

        onChangeHU(oEvent) {
          const sHU = oEvent.getSource().getSelectedKey();
          const oModel = this.getView().getModel("rollPairModel");
          const aPack = oModel.getProperty("/Packs") || [];
          const aPACKWithCapacity =
            this.getView()
              .getModel("handlingUnitModel")
              .getProperty("/PACKWithCapacity") || [];

          aPack.forEach((oPack) =>
            oPack.Items?.forEach((item) => (item.HandlingUnit = sHU)),
          );

          const aHUPacks = [];
          aHUPacks.push({
            PackID: "",
          });
          if (aPACKWithCapacity.length) {
            aHUPacks.push(
              ...aPACKWithCapacity.filter(
                (p) => p.ParentHandlingUnitNumber === sHU,
              ),
            );
          }

          this.getView()
            .getModel("handlingUnitModel")
            .setProperty("/HUPacks", aHUPacks);

          oModel.setProperty("/Packs", aPack);
        },

        onChangePACK(oEvent) {
          const sPack = oEvent.getSource().getSelectedKey();
          const oModel = this.getView().getModel("rollPairModel");
          const aPack = oModel.getProperty("/Packs") || [];

          aPack.forEach((oPack) =>
            oPack.Items?.forEach((item) => (item.PackID = sPack)),
          );

          oModel.setProperty("/Packs", aPack);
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
        onMOClick: function (oEvent) {
          /*         const oLink = oEvent.getSource();
        const oContext = oLink.getBindingContext("masterModel"); */
          this._oProductionOrderController.refreshProductionOrderData();
        },

        onClickShowCuts: function () {
          this._oCutsInformationsController.show();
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
      },
    );
  },
);
