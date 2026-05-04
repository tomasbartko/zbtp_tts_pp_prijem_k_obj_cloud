sap.ui.define(
  ["sap/ui/base/ManagedObject", "sap/ui/model/json/JSONModel"],
  function (ManagedObject, JSONModel) {
    "use strict";

    return ManagedObject.extend(
      "zbtpttsppodvodvyrobyapp.controller.ProductionOrderController",
      {
        constructor: function (oCallerController) {
          this._oView = oCallerController.getView();
          this._oMessageHandler = oCallerController._oMessageHandler;
          this._fnGetText = oCallerController.getText.bind(oCallerController);
          this._oHandlingUnitController =
            oCallerController._oHandlingUnitController;
          this._oComponent = oCallerController.getOwnerComponent();
          this._oBaseModel = this._oComponent.getBaseModel();
          this._oBatchController = oCallerController._oBatchController;
          this._oTubeShellController = oCallerController._oTubeShellController;
          this._onClickRefreshApp = oCallerController.onClickRefreshApp;
        },

        // =========================================================================================================================
        // Načítanie zákazky, pri metal + polotovarovej zákazky
        // =========================================================================================================================
        async onEnterProductionOrder() {
          this._oMessageHandler.clearAllMessages();
          const oView = this._oView;

          // Kontrola na obslohu
          const sShiftLog = oView.byId("txtShiftLog").getText();
          if (!sShiftLog) {
            this._oMessageHandler.addMessage(
              this._fnGetText("Zadaj obsluhu"),
              "E",
            );
            return;
          }

          // Fin.
          const sManufacturingOrder = oView
            .byId("inputManufacturingOrder")
            .getValue();

          if (
            sManufacturingOrder.length <= 6 ||
            isNaN(sManufacturingOrder) ||
            isNaN(parseFloat(sManufacturingOrder))
          ) {
            this._oMessageHandler.addMessage(
              this._fnGetText("err_wrong_value"),
              "E",
            );
            return;
          }

          const isMetalized = oView
            .getModel("masterModel")
            .getProperty("/IsMetalized");

          // Načitanie existujúcich zákazok, ak je met. tak vždy obmena oboch zak.
          let aProductionOrders =
            oView.getModel("masterModel").getProperty("/ProductionOrder") || [];

          // Polo pri met.
          const aItems =
            oView.getModel("masterModel").getProperty("/Items") || [];

          let sSemiManufacturingOrder;
          if (isMetalized) {
            sSemiManufacturingOrder = oView
              .byId("inputSemiManufacturingOrder")
              .getValue();

            if (
              sSemiManufacturingOrder.length <= 6 ||
              isNaN(sSemiManufacturingOrder) ||
              isNaN(parseFloat(sSemiManufacturingOrder))
            ) {
              this._oMessageHandler.addMessage(
                this._fnGetText("errEntrySemiOrderMiss"),
                "E",
              );
              return;
            }

            if (
              aProductionOrders.length &&
              (!aProductionOrders.some(
                (m) => m.ManufacturingOrder === sSemiManufacturingOrder,
              ) ||
                !aProductionOrders.some(
                  (m) => m.ManufacturingOrder === sManufacturingOrder,
                ))
            ) {
              this._oMessageHandler.addMessage(
                this._fnGetText(
                  "Pri metalizovanom rezaní nie je možné za behu meniť zákazky, zadajte nové rezanie",
                ),
                "E",
              );
              return;
            }

            /*      if (aItems.length) {
              this._oMessageHandler.addMessage(
                this._fnGetText(
                  "Pri metalizovanom rezaní nie je možné za behu meniť zákazky",
                ),
                "E",
              );
              return;
            } */
          }

          if (aItems.length) {
            const aMapOrders = [
              ...new Set(aItems.map((item) => item.ManufacturingOrder)),
            ];
            const aOrdersWithItems = aProductionOrders.filter((order) =>
              aMapOrders.includes(order.ManufacturingOrder),
            );

            aProductionOrders = aOrdersWithItems;
          } else {
            aProductionOrders = [];
          }

          const aPromises = [];

          // Prvé volanie je vždy
          aPromises.push(this.getProductionOrderData(sManufacturingOrder));

          // Druhé volanie len ak je definované
          if (isMetalized) {
            aPromises.push(
              this.getProductionOrderData(sSemiManufacturingOrder),
            );
          }
          try {
            const aResults = await Promise.all(aPromises);

            const aOrders = aResults.flatMap((r) => r.value);

            const aErrOrder = aOrders.filter((order) => order.Error);

            if (aErrOrder.length) {
              aErrOrder.forEach((order) => {
                this._oMessageHandler.addMessage(order.Result, "E");
              });
              return;
            }

            // Výsledok prvého volania
            const oProductionOrder = aOrders[0];

            // Pri viacnasobnom spustení, ak už existuje tak len prepiš
            const index = aProductionOrders.findIndex(
              (order) =>
                order.ManufacturingOrder ===
                oProductionOrder.ManufacturingOrder,
            );

            if (index !== -1) {
              //  existuje — prepíš na rovnakom indexe
              aProductionOrders[index] = oProductionOrder;
            } else {
              //  neexistuje — pridaj
              aProductionOrders.push(oProductionOrder);
            }

            const tempOrders = [];

            // Ak met. tak potrebujem obe na kontrolu
            if (isMetalized) {
              tempOrders.push(...aOrders);
            } else {
              tempOrders.push(...aProductionOrders);
            }

            const { Error } =
              await this.checkProductionOrderComponent(tempOrders);

            if (Error) {
              return;
            }

            const masterModel = oView.getModel("masterModel");

            if (
              (isMetalized &&
                oProductionOrder.ManufacturingOrderType === "CREZ") ||
              (!isMetalized &&
                oProductionOrder.ManufacturingOrderType !== "CREZ")
            ) {
              this._oMessageHandler.addMessage(
                this._fnGetText("errWrongOrder", [sManufacturingOrder]),
                "E",
              );
              return;
            }

            //================================
            // Vždy prvá zak. Podla komponent listu
            /*  const oCompPalett =
              aProductionOrders[0].to_ProductionOrderComponent.find(
                (item) => item.MaterialGroup === "702"
              );

            aProductionOrders[0].Packaging = oCompPalett?.MaterialGroup
              ? true
              : false; */

            for (const order of aProductionOrders) {
              // nájdi komponent s MaterialGroup = "702"
              const oCompPalett = order.to_ProductionOrderComponent.find(
                (item) => item.MaterialGroup === "702",
              );

              // nastav Packaging podľa toho, či existuje komponent
              order.Packaging = !!oCompPalett;
            }

            oView
              .byId("inputMaterialFinal")
              .setValue(aProductionOrders[0].Material);

            await this._oHandlingUnitController.refreshHandlingUnits(
              aProductionOrders[0].ManufacturingOrder,
            );

            // Ak bolo druhé volanie, spracuj aj jeho výsledok
            if (aOrders.length > 1) {
              const oSemiProductionOrder = aOrders[1];

              if (
                !oSemiProductionOrder.IsSemiProductionOrder ||
                oProductionOrder.ManufacturingOrderType === "CREZ"
              ) {
                this._oMessageHandler.addMessage(
                  this._fnGetText("errWrongSemiOrder", [
                    sSemiManufacturingOrder,
                  ]),
                  "E",
                );
                return;
              }

              /*           const oCompPalett =
                oSemiProductionOrder.to_ProductionOrderComponent.find(
                  (item) => item.MaterialGroup === "702",
                );
 */ // Vždy false
              oSemiProductionOrder.Packaging = false;

              // Pri viacnasobnom spustení
              const index = aProductionOrders.findIndex(
                (order) =>
                  order.ManufacturingOrder ===
                  oSemiProductionOrder.ManufacturingOrder,
              );

              if (index !== -1) {
                // 🔁 existuje — prepíš na rovnakom indexe
                aProductionOrders[index] = oSemiProductionOrder;
              } else {
                // ➕ neexistuje — pridaj
                aProductionOrders.push(oSemiProductionOrder);
              }

              masterModel.setProperty(
                "/SemiProductionOrder",
                oSemiProductionOrder,
              );
            }

            masterModel.setProperty("/ProductionOrder", aProductionOrders);
          } catch (oError) {
            this._oMessageHandler.addMessage(
              this._fnGetText("errResponse", [oError.message]),
              "E",
            );
          } finally {
            this._oComponent.setBusy(false);
          }
        },

        // =========================================================================================================================
        // Načítanie jednej zákazky
        // =========================================================================================================================

        getProductionOrderData(sManufacturingOrder) {
          const oView = this._oView;

          //const aOrder = oView.getModel("masterModel").getProperty("/Orders");
          /*      if (
            aOrder.some(
              (item) => item.ManufacturingOrder === sManufacturingOrder
            )
          )
            return; */

          const oFunctionModel = oView.getModel("functionModel");
          const oBindingCtx = oFunctionModel.bindContext(
            "/getProductionOrder(...)",
          );
          oBindingCtx.setParameter("ManufacturingOrder", sManufacturingOrder);

          return oBindingCtx.execute().then(() => {
            return oBindingCtx.getBoundContext().getObject();
          });
        },
        async checkProductionOrderComponent(aProductionOrder) {
          //Prvá časť - existencia dutinky
          const oView = this._oView;
          const oBatchInfo = oView
            .getModel("batchModel")
            .getProperty("/BatchInfo");

          const isMetalized = oView
            .getModel("masterModel")
            .getProperty("/IsMetalized");

          const aMsg = [];
          let sDutinkaFinal, sEntryRollFinal, bRetroGrad;

          sEntryRollFinal = oBatchInfo?.Material ? oBatchInfo.Material : "";

          for (const order of aProductionOrder) {
            const comps = order.to_ProductionOrderComponent;

            if (isMetalized || (!isMetalized && order.ProductType === "FERT")) {
              // Dutinka
              const oDutinka = comps.find(
                (c) =>
                  (["DUTI", "DUTINKA"].includes(c.TRIEDIACI_POJEM) ||
                    c.Desc.includes("DUTI")) &&
                  !c.MatlCompIsMarkedForDeletion,
              );
              if (!oDutinka?.Material) {
                /*        aMsg.push(
                  `Dutinka sa nenachádza v komponentoch zák. ${order.ManufacturingOrder}`
                ); */
                this._oMessageHandler.addMessage(
                  this._fnGetText(
                    `Dutinka sa nenachádza v komponentoch zák. ${order.ManufacturingOrder}`,
                  ),
                  "W",
                );
              } else if (!sDutinkaFinal) {
                sDutinkaFinal = oDutinka.Material;
                bRetroGrad = oDutinka.MatlCompIsMarkedForBackflush;
              } else if (sDutinkaFinal !== oDutinka.Material) {
                aMsg.push(`Zákazky majú rozdielné dutinky v komponent liste`);
              }
            }

            // Vstupný materiál
            const sEntryRoll =
              comps.find(
                (c) =>
                  c.ProductType === "HALB" &&
                  !["DUTINKA", "DUTI"].includes(c.TRIEDIACI_POJEM) &&
                  !c.Desc.includes("DUTI") &&
                  !c.MatlCompIsMarkedForDeletion,
              )?.Material ??
              comps.find((c) => c.TRIEDIACI_POJEM === "HALB")?.Material;

            if (!sEntryRoll) {
              aMsg.push(
                `Hlavný válec sa nenachádza v komponent zák. ${order.ManufacturingOrder}`,
              );
            } else if (!sEntryRollFinal) {
              sEntryRollFinal = sEntryRoll;
            } else if (sEntryRollFinal !== sEntryRoll) {
              aMsg.push(
                `Zákazky majú rozdielný vstupný materiál v komponent liste`,
              );
            }

            // Preč chcu mať fixné materialy
            /*    const oCompWaste = order.to_ProductionOrderComponent.find((item) =>
              item.TRIEDIACI_POJEM.includes("ODP")
            );

            if (!oCompWaste) {
              aMsg.push(
                `Zákazka ${order.ManufacturingOrder} nemá odpad v komponent liste`
              );
            } */

            if (
              oBatchInfo &&
              Object.keys(oBatchInfo).length > 0 &&
              (oBatchInfo.SalesOrder !== order.SDDocument ||
                oBatchInfo.SalesOrderItem !== order.SDDocumentItem)
            ) {
              aMsg.push(
                `Zákazka ${order.ManufacturingOrder} majú rozdielnú predajnú zákazku ako vybraný vstupný valec`,
              );
            }
          }

          aMsg.forEach((msg) =>
            this._oMessageHandler.addMessage(this._fnGetText(msg), "E"),
          );

          // Zobrazím iba pri prvom raze
          if (
            (isMetalized && aProductionOrder.length === 2) ||
            (!isMetalized && aProductionOrder.length === 1)
          ) {
            // Ak retrograd hľadám zásobu
            if (bRetroGrad) {
              await this._oTubeShellController.showTubeShell(sDutinkaFinal);
            } else {
              oView
                .getModel("tubeShellModel")
                .setProperty("/TubeShellInfo/Batch", "Neretrográdny odber");
            }
          }

          return {
            Error: aMsg.length > 0 || this._oMessageHandler.hasErrors(),
          };
        },
        // =========================================================================================================================
        // Refresh dát po skončení hlásenia
        // =========================================================================================================================
        async refreshProductionOrderData() {
          //dorobiť
          const oView = this._oView;

          //Potrebne urobiť refresh -> zakladný válec - všetky valce/iba jeden, head ->  refresh modelu , orders -> zobrať uložené a znova načítať
          const aOrders = oView.getModel("masterModel").getProperty("/Orders");
          const aItems = oView.getModel("masterModel").getProperty("/Items");
          const oNewHead = oView.getModel("masterModel").getProperty("/Head");

          // Head refresh
          oNewHead.Waste = 0.0;
          oNewHead.VarCutLengthIndic = false;
          //volanie refresh orders
          const aRefreshProductionOrders = []; //cela štruktúra
          const aRefreshOrders = []; // štuktúra v rámci modelu BO

          // Order refresh
          for (const oOrder of aOrders) {
            const oRefreshOrder = await this._oBaseModel.execFunction(
              "getProductionOrder",
              { ManufacturingOrder: oOrder.ManufacturingOrder },
            );

            const aErrOrder = oRefreshOrder.filter((order) => order.Error);

            if (aErrOrder.length) {
              aErrOrder.forEach((order) => {
                this._oMessageHandler.addMessage(order.Result, "E");
              });
            }

            aRefreshProductionOrders.push(...oRefreshOrder);
            aRefreshOrders.push(this._oBaseModel.createOrder(oRefreshOrder[0]));
          }

          // Zjednotiť nejako
          /*  const oCompPalett =
            aRefreshProductionOrders[0].to_ProductionOrderComponent.find(
              (item) => item.MaterialGroup === "702"
            );

          aRefreshOrders[0].Packaging = oCompPalett?.MaterialGroup
            ? true
            : false;
 */
          /*   for (const order of aRefreshProductionOrders) {
            // nájdi komponent s MaterialGroup = "702"
            const oCompPalett = order.to_ProductionOrderComponent.find(
              (item) => item.MaterialGroup === "702",
            );

            // nastav Packaging podľa toho, či existuje komponent
            order.Packaging = !!oCompPalett;
          } */
          // Batch refresh
          await this._oBatchController.refreshBatchInfo(
            aRefreshProductionOrders[0].ProductType,
          );

          //==============
          // HU refresh

          const aHU = oView
            .getModel("handlingUnitModel")
            .getProperty("/HandlingUnit");

          const aProdWHU = [...new Set(aHU.map((h) => h.ManufacturingOrder))];

          await Promise.all(
            aProdWHU.map(async (ManufacturingOrder) => {
              await this._oHandlingUnitController.refreshHandlingUnits(
                ManufacturingOrder,
              );
            }),
          );

          // Premazanie na konci
          /*   const uniquePack = [
            ...new Set(aItems.map((item) => item.PackID).filter(Boolean)),
          ];

          for (const packId of uniquePack) {
            const oInput = sap.ui.getCore().byId("assignWeightInput_" + packId);
            if (oInput) {
              oInput.setValue("");
            }
          } */

          oView
            .getModel("masterModel")
            .setProperty("/ProductionOrder", aRefreshProductionOrders);

          oView.getModel("masterModel").setProperty("/Orders", aRefreshOrders);

          this._oBaseModel.refreshItem(oNewHead, aItems, aOrders);

          //oView.getModel("masterModel").setProperty("/Items", aItems);

          return aItems;
        },
        // =========================================================================================================================
        // Vytvorenie spatného hlásenia
        // =========================================================================================================================
        async createProdOrdConf() {
          //zmeniť
          const oView = this._oView;

          const oHead = oView.getModel("masterModel").getProperty("/Head");
          const aItems = oView.getModel("masterModel").getProperty("/Items");
          const aOrders = oView.getModel("masterModel").getProperty("/Orders");

          const aDropItem = aItems.filter((item) => item.DropDuringCurrentCut);

          const aOrderWithItems = aOrders.filter((o) =>
            aItems.some((i) => i.ManufacturingOrder === o.ManufacturingOrder),
          );

          aDropItem.forEach((e) => {
            e.RollHardnessMax = e.RollHardnessMax || 0;
            e.RollHardnessMin = e.RollHardnessMin || 0;
            e.RollHardnessX = e.RollHardnessX || 0;
            e.RollHardnessDelta = e.RollHardnessDelta || 0;
            e.RollHardnessDelta = e.RollHardnessDelta || 0;
            e.RollHardnessDelta = e.RollHardnessDelta || 0;
            e.Rupture1 = e.Rupture1 || 0.0;
            e.Rupture2 = e.Rupture2 || 0.0;
          });

          const mParams = {
            Head: oHead,
            Items: aDropItem,
            Orders: aOrderWithItems,
          };

          const resultCreateProdOrdConf = await this._oComponent
            .getBaseModel()
            .execAction("createProdOrderConfirm", mParams);

          const { Items, Orders, Head } = resultCreateProdOrdConf;

          if (Head.Error) {
            for (const msg of Head.Message) {
              this._oMessageHandler.addMessage(msg, "E");

              if (msg.includes("blokovan")) {
                return { Items, Orders, Head };
              }
            }
          }

          if (Items.some((item) => item.Error === true)) {
            for (const item of Items) {
              if (item.Error === true && Array.isArray(item.Message)) {
                for (const msg of item.Message) {
                  this._oMessageHandler.addMessage(msg, "E");
                }
              }
            }
          }

          if (Orders.some((order) => order.Error === true)) {
            for (const order of Orders) {
              if (order.Error === true && Array.isArray(order.Message)) {
                for (const msg of order.Message) {
                  this._oMessageHandler.addMessage(msg, "E");
                }
              }
            }
          }

          for (const order of Orders) {
            const hasItemError = Items.some(
              (item) =>
                item.ManufacturingOrder === order.ManufacturingOrder &&
                item.Error === true,
            );
            const isError = order.Error === true || hasItemError;

            if (!isError) {
              const msg = this._fnGetText("successCreateConf", [
                order.ConfirmationGroup,
                order.ConfirmationCount,
                order.CutID,
                order.ManufacturingOrder,
              ]);
              this._oMessageHandler.addMessage(msg, "I");
            } else {
              const msg = this._fnGetText("failCreateConf", [
                order.ConfirmationGroup,
                order.ConfirmationCount,
                order.CutID,
                order.ManufacturingOrder,
              ]);
              this._oMessageHandler.addMessage(msg, "I");
            }
          }

          if (Head.Error) {
            this._oMessageHandler.addMessage(
              "Potrebné pustiť dobeh, niektoré akcie sa nedokončili správne",
              "W",
            );
          }

          this._oMessageHandler.show();

          return { Items, Orders, Head };
        },
        // =========================================================================================================================
        // Úspešne vytvorené hlásenia
        // =========================================================================================================================
        successConfirm() {
          const oView = this._oView;

          sap.m.MessageBox.show(this._fnGetText("successReloadApp"), {
            title: this._fnGetText("confirmation"),
            actions: [this._fnGetText("yes"), this._fnGetText("no")],
            emphasizedAction: this._fnGetText("yes"),
            onClose: function (oAction) {
              if (oAction === this._fnGetText("yes")) {
                //dorobiŤ
                const model = oView.getModel("masterModel");
                model.setProperty("/Items", []);
                model.setProperty("/Orders", []);
                model.setProperty("/Head", {});
                model.setProperty("/ProductionOrder", []);
              } else {
                oView.setModel(
                  new JSONModel(this.oDataMasterModel),
                  "masterModel",
                );
              }
            }.bind(this),
          });
        },
        printBatchPopup(oHead, aItems, aOrders, isMetalized) {
          const sTxt = isMetalized
            ? "Vytlačiť etikety pre Packy rezania?"
            : "Vytlačiť etikety pre kotúče rezania?";

          sap.m.MessageBox.show(this._fnGetText(sTxt), {
            title: this._fnGetText("confirmation"),
            actions: [this._fnGetText("yes"), this._fnGetText("no")],
            emphasizedAction: this._fnGetText("yes"),
            onClose: function (oAction) {
              if (oAction === this._fnGetText("yes")) {
                isMetalized
                  ? this.printPacksLabel(aItems)
                  : this.printBatchLabel(aItems);
              }
            }.bind(this),
          });
        },
        async printBatchLabel(aItems) {
          const oView = this._oView;

          const aDroptItems = aItems.filter(
            (item) => item.DropDuringCurrentCut && item.OperationCode !== "2",
          );

          const aBatches = aDroptItems.map((item) => item.FinalBatch);

          if (!aBatches.length) return;

          const oComponent = this._oComponent;

          const mParams = {
            Batches: aBatches,
          };
          //oView.setBusy(true);

          try {
            const result = await oComponent
              .getBaseModel()
              .execAction("printService", mParams);

            const aErr = result?.length
              ? result.filter((res) => res.Error)
              : [];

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
            //oView.setBusy(false);
          }
        },
        async printBatchLabelMet() {
          const oView = this._oView;

          const oHead = oView.getModel("masterModel").getProperty("/Head");
          const aProductionOrder = oView
            .getModel("masterModel")
            .getProperty("/ProductionOrder");

          const aItems = oView.getModel("masterModel").getProperty("/Items");

          const aOperators = oView
            .getModel("masterModel")
            .getProperty("/ShiftLogData/Operators");

          const sOperatorName = aOperators.find(
            (op) => Number(op.OPRID) === Number(oHead.Operator),
          )?.SAP_Description;

          const aDroptItems = aItems.filter(
            (item) => item.DropDuringCurrentCut && item.OperationCode !== "2",
          );

          const aModItems = aDroptItems.map((item) => {
            // najskôr nájdi súvisiaci ProductionOrder
            const oProd = aProductionOrder.find(
              (order) => order.ManufacturingOrder === item.ManufacturingOrder,
            );

            // potom vráť objekt
            return {
              ArmNumber: item.ArmNumber,
              ManufacturingOrder: item.ManufacturingOrder,
              RollLength: item.RollLength || "",
              FinalBatch: item.FinalBatch || "",
              FinalMaterial: item.FinalMaterial,
              EntryBatch: item.EntryBatch,
              DropNumber: oHead.DropNumber,
              RollSide: item.RollSide || "",
              // CustomerShortText: item.CustomerShortText || "",
              MaterialName: oProd?.ProductDescription || "",
              WorkCenter: oHead.Machine,
              Quantity: String(item.Quantity || ""),
              RollWidth_S: String(item.RollWidth_S || ""),
              ShiftChange: oHead.ShiftChange,
              RangeWorkers: oHead.RangeWorkers,
              Operator: oHead.Operator,
              OperatorName: sOperatorName,
              MassThickness: item.MassThickness,
            };
          });

          if (!aModItems.length) return;

          const oComponent = this._oComponent;

          const mParams = {
            MetData: aModItems,
          };
          oView.setBusy(true);

          try {
            const result = await oComponent
              .getBaseModel()
              .execAction("printService", mParams);

            const aErr = result?.length
              ? result.filter((res) => res.Error)
              : [];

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

        async printPacksLabel(aItems) {
          const oView = this._oView;

          const aDroptItems = aItems.filter(
            (item) => item.DropDuringCurrentCut,
          );

          const aPackIDs = aDroptItems
            .filter((item) => item.OperationCode === "1" && item.PackID)
            .map((item) => item.PackID);

          if (!aPackIDs.length) return;

          const aUniquePackIDs = [...new Set(aPackIDs)];

          const oComponent = this._oComponent;

          const mParams = {
            HUs: aUniquePackIDs,
          };
          //oView.setBusy(true);

          try {
            const result = await oComponent
              .getBaseModel()
              .execAction("printService", mParams);

            const aErr = result?.length
              ? result.filter((res) => res.Error)
              : [];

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
            //oView.setBusy(false);
          }
        },
      },
    );
  },
);
