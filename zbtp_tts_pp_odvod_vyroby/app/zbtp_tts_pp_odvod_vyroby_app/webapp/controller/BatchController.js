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
      "zbtpttsppodvodvyrobyapp.controller.BatchController",
      {
        constructor: function (oView) {
          this._oView = oView;
          this._sFragment = "zbtpttsppodvodvyrobyapp.view.fragments.batchTab";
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
          const oView = this._oView;
          const sMaterial = oView.byId("inputMaterialFinal").getValue();

          if (!sMaterial) {
            sap.m.MessageToast.show("Zadaj zákazku");
            return;
          }

          this._oPromise = new $.Deferred();

          const manufacturingOrder = oView
            .getModel("masterModel")
            .getProperty("/ManufacturingOrder");

          const entryMaterial =
            manufacturingOrder?.[0]?.to_ProductionOrderComponent?.[0]?.Material;

          const oFunctionModel = oView.getModel("functionModel");
          const oBindingCtx = oFunctionModel.bindContext(
            "/getMaterialStock(...)"
          );

          oBindingCtx.setParameter("Material", entryMaterial);

          oBindingCtx
            .execute()
            .then(() => {
              const oResult = oBindingCtx.getBoundContext().getObject();
              const aBatches = oResult?.value?.[0]?.to_MatlStkInAcctMod || [];

              oView.getModel("masterModel").setProperty("/Batches", aBatches);

              if (!this._oDialog) {
                this._oDialog = sap.ui.xmlfragment(
                  oView.getId(),
                  this._sFragment,
                  this
                );
                oView.addDependent(this._oDialog);
              }

              this._oDialog.open();
              this._oPromise.resolve();
            })
            .catch((oError) => {
              MessageBox.error("Chyba pri načítaní šarží.");
              this._oPromise.reject();
            });

          return this._oPromise;
        },

        _initModel: function (oComponents) {
          this._oDialog.setModel(new JSONModel(oComponents), "orderComponents");
          this._oDialog.setModel(
            new JSONModel({
              components: oComponents.components.map((c) =>
                Object.assign({}, c)
              ),
            }),
            "orderComponentsInitial"
          );
        },

        onSelect(oEvent) {
          const oView = this._oView;
          const oSelectedItem = oEvent.getParameter("listItem");
          const oContext = oSelectedItem.getBindingContext("masterModel");
          const oSelectedData = oContext.getObject();

          oView
            .getModel("masterModel")
            .setProperty("/BatchInfo", oSelectedData);

          this._oDialog.close();
          this._oPromise.reject();
        },

        onClose: function (oEvent) {
          this._oDialog.close();
          this._oPromise.reject();
        },
      }
    );
  }
);
