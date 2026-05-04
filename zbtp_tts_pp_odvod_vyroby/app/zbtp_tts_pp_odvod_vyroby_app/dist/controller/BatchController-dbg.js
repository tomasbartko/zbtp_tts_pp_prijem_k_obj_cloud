sap.ui.define(
  [
    "sap/ui/base/ManagedObject",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageBox",
    "zbtpttsppodvodvyrobyapp/util/Formatter",
  ],
  function (ManagedObject, JSONModel, MessageBox, Formatter) {
    "use strict";

    return ManagedObject.extend(
      "zbtpttsppodvodvyrobyapp.controller.BatchController",
      {
        formatter: Formatter,
        // =========================================================================================================================
        // Zakladný valec
        // =========================================================================================================================
        constructor: function (oCallerController) {
          this._oView = oCallerController.getView();
          this._oMessageHandler = oCallerController._oMessageHandler;
          this._fnGetText = oCallerController.getText.bind(oCallerController);
          this._sFragment =
            "zbtpttsppodvodvyrobyapp.view.fragments.BatchTabPopup";
          this.oComponent = oCallerController.getOwnerComponent();
        },
        // =========================================================================================================================
        // Zobrazenia vyskakovaciaho okna so zásobami šarží
        // =========================================================================================================================
        show: function (bEdit) {
          // Iba prehľad
          this._bEdit = bEdit;
          const oView = this._oView;
          const sMaterial = oView.byId("inputMaterialFinal").getValue();

          if (!sMaterial) {
            this._oMessageHandler.addMessage(
              this._fnGetText("errEmptyOrder"),
              "E",
            );
            this._oMessageHandler.show();
            return;
          }
          this.oComponent.setBusy(true);

          this._oPromise = new $.Deferred();

          const oProductionOrder = oView
            .getModel("masterModel")
            .getProperty("/ProductionOrder")[0];

          const oEntryMaterial =
            oProductionOrder.to_ProductionOrderComponent.find(
              (comp) =>
                comp.ProductType === "HALB" &&
                comp.TRIEDIACI_POJEM !== "DUTINKA" &&
                comp.TRIEDIACI_POJEM !== "DUTI" &&
                !comp.Desc.includes("DUTI") &&
                !comp.MatlCompIsMarkedForDeletion,
            ) ||
            oProductionOrder.to_ProductionOrderComponent.find(
              (comp) =>
                comp.TRIEDIACI_POJEM === "HALB" &&
                !comp.MatlCompIsMarkedForDeletion,
            );

          this.loadBatches(oEntryMaterial, oProductionOrder.ProductType)
            .then(() => {
              if (!this._oDialog) {
                this._oDialog = sap.ui.xmlfragment(
                  this._oView.getId(),
                  this._sFragment,
                  this,
                );
                this._oView.addDependent(this._oDialog);
              }
              this.oComponent.setBusy(false);
              this._oDialog.open();
              this._oPromise.resolve();
            })
            .catch((oError) => {
              this._oMessageHandler.addMessage(
                oError.Message || oError.message,
                "E",
              );
              this.oComponent.setBusy(false);
              this._oPromise.reject();
            });
          return this._oPromise;
        },
        // =========================================================================================================================
        // Načitanie šarží
        // =========================================================================================================================
        loadBatches: function (oEntryMaterial, productionType) {
          const IsMetalized = this._oView
            .getModel("masterModel")
            .getProperty("/IsMetalized");

          const oFunctionModel = this._oView.getModel("functionModel");
          const oBindingCtx = oFunctionModel.bindContext(
            "/getMaterialStock(...)",
          );

          oBindingCtx.setParameter("Material", oEntryMaterial.Material);
          oBindingCtx.setParameter("IsMetalized", IsMetalized);

          return oBindingCtx
            .execute()
            .then(() => {
              const oResult = oBindingCtx.getBoundContext().getObject();
              const aBatches = oResult?.value || [];
              const sMachine = this._oView
                .getModel("masterModel")
                .getProperty("/ShiftLog/Machine/EWMStorageBinIN");

              aBatches.forEach((item) => {
                const qty = item.MatlWrhsStkQtyInMatlBaseUnit || "";
                const unit = item.MaterialBaseUnit || "";
                item.QtyWithUnit = qty && unit ? `${qty} ${unit}` : "0 KG";

                item.Highlight = "Error";
                item.CISLO_ZHODU = item.CISLO_ZHODU || "A";

                //Kontrola šarží -> rovnaká predajná / všetky bez predajnej zak.
                let salesMatch = true;
                oEntryMaterial.SalesOrder = oEntryMaterial.SalesOrder || "";
                //ak polotovar tak nemá nikdy
                //if (productionType !== "HALB") {
                salesMatch = oEntryMaterial.SalesOrder
                  ? item.SDDocument === oEntryMaterial.SalesOrder &&
                    item.SDDocumentItem === oEntryMaterial.SalesOrderItem
                  : !item.SDDocument &&
                    (item.SDDocumentItem === "0" || !item.SDDocumentItem);
                //}
                const binMatch = item.EWMStorageBin === sMachine; //stroj

                if (salesMatch && binMatch && item.IsControllBatchCompl) {
                  item.Highlight = "Success";
                }
              });
              if (aBatches.length) {
                aBatches.sort(
                  (a, b) =>
                    (b.Highlight === "Success") - (a.Highlight === "Success") ||
                    Number(a.Batch) - Number(b.Batch),
                );
              }
              this._oView
                .getModel("batchModel")
                .setProperty("/Batches", aBatches);
            })
            .catch((oError) => {
              this._oMessageHandler.addMessage(
                oError.Message || oError.message,
                "E",
              );
            });
        },
        // =========================================================================================================================
        // Refresh informácií o hlavnom valci
        // =========================================================================================================================
        /*        refreshBatchInfo: function () {
          const oView = this._oView;
          let oBatchInfo = oView
            .getModel("batchModel")
            .getProperty("BatchInfo");

          this.loadBatches(oBatchInfo.Material);

          const aBatches = oView.getModel("batchModel").getProperty("Batches");

          const oUpdBatchInfo = aBatches.find(
            (item) => item.Batch === oBatchInfo.Batch
          );

          oBatchInfo = oUpdBatchInfo;
          //doplniť class update
          oView.getModel("batchModel").setProperty("BatchInfo", oBatchInfo);
        }, */
        // =========================================================================================================================
        // Výber hlavného valca
        // =========================================================================================================================
        onSelect(oEvent) {
          // Iba prehľad
          //if (!this._bEdit) return;

          const oView = this._oView;
          const oTable = oView.byId("batchesTable");

          const oSelectedItem = oEvent.getParameter("listItem");
          const oContext = oSelectedItem.getBindingContext("batchModel");
          const oSelectedData = oContext.getObject();
          if (oSelectedData.Highlight === "Error") {
            MessageBox.warning(this._fnGetText("errSelectRoll"), {
              title: "Upozornenie",
              actions: [MessageBox.Action.OK],
              onClose: function () {
                // prípadná callback logika
              },
            });
            return;
          }

          oView.getModel("batchModel").setProperty("/BatchInfo", oSelectedData);

          const { Items, Head } = oView.getModel("masterModel").getData(); //ak už existuje hlavičky a položky, potrebne zmeniť aj tam  //možno doladiť s kontrolou
          if (Head && Object.keys(Head).length > 0) {
            Head.EntryMaterial = oSelectedData.Material;
            Head.EntryBatch = oSelectedData.Batch;

            oView.getModel("masterModel").setProperty("Head", Head);
          }

          if (Items && Items.length > 0) {
            for (const item of Items) {
              item.EntryMaterial = oSelectedData.Material;
              item.EntryBatch = oSelectedData.Batch;
              item.StorageLocation = oSelectedData.StorageLocation;
              item.SemiProductCharg = oSelectedData.Batch;
              item.RollWidth_S = oSelectedData.SIRKA_S || oSelectedData.SIRKA;
              item.RollLength_S = oSelectedData.DLZKA_NAVINU;
            }
            oView.getModel("masterModel").setProperty("Items", Items);
          }

          oTable.removeSelections();
          this._oDialog.close();
          this._oPromise.reject();
        },
        refreshBatchInfo: async function (productType) {
          const oView = this._oView;

          const oBatchInfo = oView
            .getModel("batchModel")
            .getProperty("/BatchInfo");

          await this.loadBatches(oBatchInfo, productType);
          const aBatches = this._oView
            .getModel("batchModel")
            .getProperty("/Batches");

          let oSelectedBatch = aBatches.find(
            (b) =>
              b.Batch === oBatchInfo.Batch &&
              b.SpecialStockIdfgSalesOrder ===
                oBatchInfo.SpecialStockIdfgSalesOrder &&
              b.SpecialStockIdfgSalesOrderItem ===
                oBatchInfo.SpecialStockIdfgSalesOrderItem,
          );

          if (!oSelectedBatch?.Batch) {
            oSelectedBatch = {};
            this._oMessageHandler.addMessage(
              "Potrebné vybrať nový vstupný kotúč",
              "W",
            );
            this.show(true);
          }

          oView
            .getModel("batchModel")
            .setProperty("/BatchInfo", oSelectedBatch);
        },

        // =========================================================================================================================
        // Vytvorenie šarží pre položky spolu s vytvorením kontrolých dávok
        // =========================================================================================================================
        async createBatchAndControlBatch() {
          const oView = this._oView;

          const aItems = oView.getModel("masterModel").getProperty("/Items");
          let aItemsEmptyBatch = [];

          aItems.forEach((item) => {
            // ktoré nie sú odpad, buď bez šarže alebo bez kontrolnej dávky s priznakom kontrolná dávka ma byť vytvorená
            if (
              item.OperationCode !== "2" &&
              (item.FinalBatch === "" ||
                (item.CreateControlBatch && !item.ControlBatchID))
            ) {
              // vytvorenie hlbokého klonu
              const oClone = structuredClone(item);

              // odstránenie vlastnosti, ktorú nechceme preniesť
              delete oClone.itemStyle;

              // doplnenie defaultov
              oClone.Quantity = oClone.Quantity || 0.0;
              oClone.RollLength = oClone.RollLength || 0.0;
              oClone.RollHardnessMax = oClone.RollHardnessMax || 0.0;
              oClone.RollHardnessMin = oClone.RollHardnessMin || 0.0;
              oClone.RollHardnessX = oClone.RollHardnessX || 0.0;
              oClone.RollHardnessDelta = oClone.RollHardnessDelta || 0.0;
              oClone.Rupture1 = oClone.Rupture1 || 0.0;
              oClone.Rupture2 = oClone.Rupture2 || 0.0;

              aItemsEmptyBatch.push(oClone);
            }
          });
          if (aItemsEmptyBatch.length === 0) return;

          const oBindingContext = oView
            .getModel("actionModel")
            .bindContext("/createBatchAndControlBatch(...)");

          oBindingContext.setParameter("Items", aItemsEmptyBatch);
          const that = this;
          this.oComponent.setBusy(true);
          return oBindingContext
            .execute()
            .then(function (oData) {
              const result = oBindingContext.getBoundContext().getObject();
              aItemsEmptyBatch = result.value;

              if (aItemsEmptyBatch.some((item) => item.Error === true)) {
                for (const item of aItemsEmptyBatch) {
                  if (item.Error === true) {
                    that._oMessageHandler.addMessage(item.Message, "E");
                  }
                }
                that._oMessageHandler.show();
                return;
              }

              aItemsEmptyBatch.forEach((item) => {
                const oldItem = aItems.find(
                  (old) => Number(old.ArmNumber) === Number(item.ArmNumber),
                );
                if (oldItem) {
                  oldItem.FinalBatch = item.FinalBatch; // prenesieš späť batch
                  oldItem.ControlBatchID = item.ControlBatchID;
                }
              });

              oView.getModel("masterModel").setProperty("/Items", aItems);
            })
            .catch(function (oError) {
              const sError = oError.message;
              that._oMessageHandler.addMessage(
                that._fnGetText("errResponse", [sError]),
                "E",
              );
            })
            .finally(() => {
              this.oComponent.setBusy(false);
            });
        },
        async createBatchAndControlBatchBTN(entryItems) {
          const oView = this._oView;

          const aItems = entryItems.filter(
            (item) => item.CreateControlBatch && !item.ControlBatchID,
          );

          if (!aItems.length) return;

          for (const oItem of aItems) {
            delete oItem.itemStyle;

            oItem.RollLength = oItem.RollLength || 0.0;
            oItem.Quantity = oItem.Quantity || 0.0;
            oItem.RollHardnessMax = oItem.RollHardnessMax || 0.0;
            oItem.RollHardnessMin = oItem.RollHardnessMin || 0.0;
            oItem.RollHardnessX = oItem.RollHardnessX || 0.0;
            oItem.RollHardnessDelta = oItem.RollHardnessDelta || 0.0;
            oItem.Rupture1 = oItem.Rupture1 || 0.0;
            oItem.Rupture2 = oItem.Rupture2 || 0.0;
          }

          const oBindingContext = oView
            .getModel("actionModel")
            .bindContext("/createBatchAndControlBatch(...)");

          oBindingContext.setParameter("Items", aItems);
          const that = this;

          return oBindingContext
            .execute()
            .then(function (oData) {
              const result = oBindingContext.getBoundContext().getObject();
              const aItemsEmptyBatch = result.value;

              if (aItemsEmptyBatch.some((item) => item.Error === true)) {
                for (const item of aItemsEmptyBatch) {
                  if (item.Error === true) {
                    that._oMessageHandler.addMessage(item.Message, "E");
                  }
                }
                that._oMessageHandler.show();
                return;
              }

              aItemsEmptyBatch.sort(
                (a, b) => Number(a.ArmNumber) - Number(b.ArmNumber),
              );
              const refreshItem = oView
                .getModel("masterModel")
                .getProperty("/Items");

              const updatedItems = refreshItem.map((item) => {
                const newItem = aItemsEmptyBatch.find(
                  (i) => i.ArmNumber === item.ArmNumber,
                );
                return newItem || item;
              });

              oView.getModel("masterModel").setProperty("/Items", updatedItems);
            })
            .catch(function (oError) {
              const sError = oError.message;
              that._oMessageHandler.addMessage(
                that._fnGetText("errResponse", [sError]),
                "E",
              );
            });
        },

        onClose: function (oEvent) {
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
