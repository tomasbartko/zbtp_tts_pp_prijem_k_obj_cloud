sap.ui.define(
  ["sap/ui/core/mvc/Controller", "sap/ui/core/Fragment"],
  (Controller, Fragment) => {
    "use strict";

    return Controller.extend("testallapp.controller.View1", {
      onInit() {
        this.entryMat = [];
      },

      onOrderChange(oEvent) {
        const sNewValue = oEvent.getParameter("value");

        if (sNewValue.length >= 6) {
          const oView = this.getView();
          const oODataModel = oView.getModel();

          oODataModel
            .bindList("/ProductionOrder", null, null, null, {
              $filter: `ManufacturingOrder eq '${sNewValue}'`,
            })
            .requestContexts(0, 1000)
            .then(function (aContexts) {
              aContexts.forEach(function (oCtx) {
                const productionOrder = oCtx.getObject();

                let oJsonModel = oView.getModel("prodOrder");
                if (!oJsonModel) {
                  oJsonModel = new sap.ui.model.json.JSONModel({ rows: [] });
                  oView.setModel(oJsonModel, "prodOrder");
                }
                /*  const aMaterials =
                  productionOrder.to_ProductionOrderComponent.map((obj) => {
                    return { Material: obj.Material };
                  }); */

                /* const oModel = new sap.ui.model.json.JSONModel({
                  Materials: aMaterials,
                  SelectedMaterial: aMaterials[0]?.Material || "",
                });

                oView.setModel(oModel, "viewModel"); */
                oView.byId("inputMaterial").setValue(productionOrder.Material);

                oJsonModel.setProperty("/productionOrder", productionOrder);
              });
            })
            .catch(function (oError) {
              sap.m.MessageToast.show(oError.message);
            });
        }
      },

      onValueHelpCharg() {
        const oView = this.getView();
        const oODataModel = oView.getModel();
        let oJsonModel = oView.getModel("prodOrder");
        if (oJsonModel) {
          const that = this;
          const manufacturingOrder = oView.byId("inputZakazka").getValue();
          //zmeniť na cyklus
          const prodOrder = oJsonModel.getProperty("/productionOrder");
          const entryMat = prodOrder.to_ProductionOrderComponent[0].Material;

          oODataModel
            .bindList("/MaterialStock", null, null, null, {
              $filter: `Material eq '${entryMat}'`,
            })
            .requestContexts(0, 1000)
            .then(function (aContexts) {
              aContexts.forEach(function (oCtx) {
                const result = oCtx.getObject();
                /*    const resultBatches = result.to_MatlStkInAcctMod;
                let batches = [];
                for (let i = 0; i < resultBatches.length; i++) {
                  const batch = {
                    ...resultBatches[i],
                    SDZak: prodOrder.SalesOrder,
                    SDZakItem: prodOrder.SalesOrderItem,
                  };
                  batches.push(batch);
                } */
                /*  const batches = {
                  ...result.to_MatlStkInAcctMod,
                  SDZak: prodOrder.SalesOrder,
                  SDZakItem: prodOrder.SalesOrderItem,
                }; */

                //SDZak: productionOrder.SalesOrder,
                //SDZakItem: productionOrder.SalesOrderItem,
                const oBatchModel = new sap.ui.model.json.JSONModel();
                oBatchModel.setData({
                  OrderID: manufacturingOrder,
                  batches: result.to_MatlStkInAcctMod,
                });
                if (!that._oBatchDialog) {
                  Fragment.load({
                    id: oView.getId(),
                    name: "testallapp.fragments.selectBatch",
                    controller: that,
                  }).then((oDialog) => {
                    that._oBatchDialog = oDialog;
                    oView.addDependent(oDialog);

                    oDialog.setModel(oBatchModel, "batchModel");

                    that._oBatchDialog.open();
                  });
                } else {
                  that._oBatchDialog.open();
                }
              });
            })
            .catch(function (oError) {
              sap.m.MessageToast.show(oError.message);
            });
        } else {
          sap.m.MessageToast.show("Zadaj zákazku");
        }
      },

      onCloseBatchDialog: function () {
        this._oBatchDialog.close();
      },

      onBatchSelected: function (oEvent) {
        const oView = this.getView();
        const oSelectedItem = oEvent.getParameter("listItem");
        const oContext = oSelectedItem.getBindingContext("batchModel");
        const oSelectedData = oContext.getObject();

        // Príklad: prístup k šarži a zásobe
        const sBatch = oSelectedData.Batch;
        oView.byId("inpBatch").setValue(sBatch);
        oView.byId("inputMatVal").setValue(oSelectedData.Material);
        this.storageLocation = oSelectedData.StorageLocation;

        this._oBatchDialog.close();
      },

      onCreateRec() {
        const oView = this.getView();
        const sValue = oView.byId("inputPocKot").getValue();
        const iCount = parseInt(sValue, 10);

        const oModelProdOrder = oView.getModel("prodOrder");
        const entryMat = oView.byId("inputMatVal").getValue();
        const entryBatch = oView.byId("inpBatch").getValue();

        if (!oModelProdOrder) {
          sap.m.MessageToast.show("Zadaj všetky vstupné údaje");
          return;
        }
        if (isNaN(iCount) || iCount <= 0) {
          sap.m.MessageToast.show("Zadaj platné číslo väčšie ako 0");
          return;
        }
        const productionOrder = oModelProdOrder.getProperty("/productionOrder");

        let oModelConf = oView.getModel("confModel");
        if (!oModelConf) {
          oModelConf = new sap.ui.model.json.JSONModel({ rows: [] });
          oView.setModel(oModelConf, "confModel");
        }
        let aRows = oModelConf.getProperty("/rows")
          ? oModelConf.getProperty("/rows")
          : [];

        for (let i = 0; i < iCount; i++) {
          aRows.push({
            ManufacturingOrder: productionOrder.ManufacturingOrder,
            ManufacturingOrderOperation:
              productionOrder.to_ProductionOrderOperation[0]
                .ManufacturingOrderOperation,
            EntryMat: entryMat,
            EntryBatch: entryBatch,
            OutMat: productionOrder.Material,
            OutBatch: "",
            Quantity: "",
            StorageLocation: this.storageLocation,
            /*       ItemCount: productionOrder.to_ProductionOrderItem.length,
            TotalQuantity: productionOrder.TotalQuantity,
            ProductionUnit: productionOrder.ProductionUnit, */
          });
        }
        const zakRows = [];
        zakRows.push(aRows[0]);
        oModelConf.setProperty("/rows", aRows);

        let zakModel = oView.getModel("zakModel");
        if (!zakModel) {
          zakModel = new sap.ui.model.json.JSONModel({ rows: [] });
          oView.setModel(zakModel, "zakModel");
        }
        zakModel.setProperty("/rows", zakRows);
      },

      onCreateOrdConf() {
        const oView = this.getView();
        const oModel = oView.getModel();
        const confItems = oView.getModel("confModel").getProperty("/rows");
        const prodOrder = oView.byId("inputZakazka").getValue();

        const prodOrderConfirm = {
          ManufacturingOrder: prodOrder,
          Items: confItems,
        };

        let oListBinding = oModel.bindList(
          "/ProdOrderConfirm",
          null,
          null,
          null,
          null
        );
        let oContext = oListBinding.create(prodOrderConfirm);

        oContext
          .created()
          .then(function () {
            const oData = oContext.getObject();
            if (oData.Items.Error) {
              sap.m.MessageToast.show(Error);
            }
          })
          .catch((e) => {
            console.log(e);
          });
      },
      onRowPress: function (oEvent) {
        const oSelectedItem = oEvent.getParameter("listItem");
        const oContext = oSelectedItem.getBindingContext("confModel");
        const sPath = oContext.getPath();
        this._selectedRowID = parseInt(sPath.split("/").pop(), 10);
      },
      onVymazKot() {
        const oView = this.getView();
        const confModel = oView.getModel("confModel");
        if (!confModel) return;
        const data = confModel.getProperty("/rows");

        if (this._selectedRowID !== null && this._selectedRowID !== undefined) {
          data.splice(this._selectedRowID, 1);
          confModel.setProperty("/rows", data);
        } else {
          sap.m.MessageToast.show("Prosím vyberte záznam zo zoznamu.");
        }
      },

      onCheck: async function () {
        const oView = this.getView();
        const oModel = oView.getModel(); // predpokladáme OData V4 model
        const oModelConf = oView.getModel("confModel");
        if (!oModelConf) {
          sap.m.MessageToast.show("žiadne kotúče neboli pridané");
          return;
        }
        let aRows = oModelConf.getProperty("/rows");
        let Materials = [];
        for (let i = 0; i < aRows.length; i++) {
          Materials.push(aRows[i].OutMat);
        }

        const oBindingContext = oModel.bindContext(
          "/getBatchesForMaterials(...)"
        );
        console.log(Materials);

        oBindingContext.setParameter("Materials", Materials);

        // spusti action z CAP
        oBindingContext
          .execute()
          .then(function (oData) {
            const result = oBindingContext.getBoundContext().getObject();
            //sap.m.MessageToast.show("Výsledok akcie:", result); 

            console.log(result);
            for (let i = 0; i < result.value.length; i++) {
              aRows[i].OutBatch = result.value[i].OutBatch;
            }

            oModelConf.setProperty("/rows", aRows);
          })
          .catch(function (oError) {
            sap.m.MessageToast.show("Chyba pri volaní akcie:", oError);
          });
      },
    });
  }
);
