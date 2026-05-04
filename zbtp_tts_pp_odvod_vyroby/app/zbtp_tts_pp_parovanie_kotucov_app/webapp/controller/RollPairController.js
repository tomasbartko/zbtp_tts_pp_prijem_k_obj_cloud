sap.ui.define(
  ["sap/ui/core/mvc/Controller", "sap/m/MessageToast"],
  function (Controller, MessageToast) {
    "use strict";

    return Controller.extend(
      "zbtpttsppparovaniekotucovapp.controller.CutsInformationsContoller",
      {
        // =========================================================================================================================
        // Logy rezania
        // =========================================================================================================================
        constructor: function (oCallerController) {
          this._oView = oCallerController.getView();
          this._oMessageHandler = oCallerController._oMessageHandler;
          this._fnGetText = oCallerController.getText.bind(oCallerController);
          this._sFragment =
            "zbtpttsppparovaniekotucovapp.view.fragments.RollPairPopup";
          this._oComponent = oCallerController.getOwnerComponent();
          this._oHandlingUnitController =
            oCallerController._oHandlingUnitController;
        },
        // =========================================================================================================================
        // Načitanie dát zo zakázky -
        // =========================================================================================================================
        onEnterManufacturingOrder: async function () {
          const oView = this._oView;

          if (!oView.byId("txtShiftLog").getText()) {
            this._oMessageHandler.addMessage(
              this._fnGetText("Nebola zadaná obsluha"),
              "E",
            );
            return;
          }

          const sManufacturingOrder = oView
            .byId("inputManufacturingOrder")
            .getValue();

          if (!sManufacturingOrder) {
            this._oMessageHandler.addMessage(
              this._fnGetText("Nebolá zadaná párovacia zákazka"),
              "E",
            );
            return;
          }

          const sSemiManufacturingOrder = oView
            .byId("inputSemiManufacturingOrder")
            .getValue();
          if (!sSemiManufacturingOrder) {
            this._oMessageHandler.addMessage(
              this._fnGetText("Nebolá zadaná výrobná zakázka"),
              "E",
            );
            return;
          }

          let oProductionOrder, oSemiProductionOrder;
          oView.setBusy(true);

          try {
            const aResult = await this._oComponent
              .getBaseModel()
              .execFunction("getProductionOrder", {
                ManufacturingOrder: sManufacturingOrder,
              });

            if (aResult && Array.isArray(aResult) && aResult.length > 0) {
              oView
                .getModel("masterModel")
                .setProperty("/ProductionOrder", aResult[0]);
            }

            oProductionOrder = aResult[0];
          } catch (oError) {
            this._oMessageHandler.addMessage(
              this._fnGetText("Načitávanie zakázok: ", [oError.message]),
              "E",
            );
            oView.setBusy(false);
          }

          try {
            const aResult = await this._oComponent
              .getBaseModel()
              .execFunction("getProductionOrder", {
                ManufacturingOrder: sSemiManufacturingOrder,
              });

            if (aResult && Array.isArray(aResult) && aResult.length > 0) {
              oView
                .getModel("masterModel")
                .setProperty("/SemiProductionOrder", aResult[0]);

              oSemiProductionOrder = aResult[0];

              await this._oHandlingUnitController.refreshHandlingUnits(
                oSemiProductionOrder.ManufacturingOrder,
              );
            }
          } catch (oError) {
            this._oMessageHandler.addMessage(
              this._fnGetText("Načitávanie zákazok", [oError.message]),
              "E",
            );
            oView.setBusy(false);
          }

          const oEntryMaterial =
            oProductionOrder.to_ProductionOrderComponent.find(
              (comp) =>
                comp.ProductType === "HALB" &&
                comp.TRIEDIACI_POJEM !== "DUTINKA" &&
                comp.TRIEDIACI_POJEM !== "DUTI",
            ) ||
            oProductionOrder.to_ProductionOrderComponent.find(
              (comp) => comp.TRIEDIACI_POJEM === "HALB",
            );
          //===============================================================
          // Načítanie šarži materialu, ktorý vstupuje do párovania
          let aBatches;
          try {
            aBatches = await this._oComponent
              .getBaseModel()
              .execFunction("getMaterialStockRollPair", {
                Material: oEntryMaterial.Material,
              });
          } catch (oError) {
            this._oMessageHandler.addMessage(
              this._fnGetText("Načítávanie kotúčikov", [oError.message]),
              "E",
            );
            oView.setBusy(false);
          }

          if (!aBatches) aBatches = [];

          const { ShiftLog, BatchInfo } = oView
            .getModel("masterModel")
            .getData();

          const romanToNumber = {
            "I.": "1",
            "II.": "2",
            "III.": "3",
          };

          ShiftLog.ShiftChange = romanToNumber[ShiftLog.ShiftChange];

          const oHead = this._oComponent
            .getBaseModel()
            .createHead(ShiftLog, BatchInfo, oProductionOrder);

          const oModelOrder = this._oComponent
            .getBaseModel()
            .createOrder(oProductionOrder);

          const aItems = [];
          for (const oBatch of aBatches) {
            if (!oBatch.RollSide) continue;
            aItems.push(
              this._oComponent
                .getBaseModel()
                .createItemFromBatch(
                  oProductionOrder,
                  oBatch,
                  ShiftLog,
                  oSemiProductionOrder,
                ),
            );
          }

          aItems.sort((a, b) => {
            // najprv RollLength
            if (a.RollLength !== b.RollLength) {
              return a.RollLength - b.RollLength; // vzostupne
            }
            // potom Quantity
            return a.Quantity - b.Quantity; // vzostupne
          });

          oView.getModel("masterModel").setProperty("/Head", oHead);
          oView.getModel("masterModel").setProperty("/Orders", [oModelOrder]);

          // Model pre položky párovacej aplikácie -> položky na odvod sa vytvoria v
          oView.getModel("rollPairModel").setProperty("/KotuceRezania", aItems);

          oView.byId("RollPanel").setExpanded(true);
          oView.byId("PackPanel").setExpanded(true);

          oView.getModel("rollPairModel").setProperty("/Packs", []);
          this.onCreateFictivePack();
          oView.getModel("rollPairModel").refresh(true);
          oView.setBusy(false);
        },
        async refreshItems() {
          const oView = this._oView;

          const aItems = oView
            .getModel("rollPairModel")
            .getProperty("/KotuceRezania");

          const aPacks = oView.getModel("rollPairModel").getProperty("/Packs");

          const aPackItems = aPacks[0]?.Items;

          const sMaterial = aItems?.length
            ? aItems[0].EntryMaterial
            : aPackItems?.length
              ? aPackItems[0].EntryMaterial
              : "";

          if (!sMaterial) return;

          let aBatches;
          oView.setBusy(true);
          try {
            aBatches = await this._oComponent
              .getBaseModel()
              .execFunction("getMaterialStockRollPair", {
                Material: sMaterial,
              });
          } catch (oError) {
            this._oMessageHandler.addMessage(
              this._fnGetText("Refresh", [oError.message]),
              "E",
            );
            oView.setBusy(false);
          }

          for (const item of aItems) {
            const oBatch = aBatches.find(
              (batch) => batch.Batch === item.EntryBatch,
            );
            item.RollLength = oBatch.RollLength;
            item.Quantity = oBatch.EWMQuantity;
          }

          oView.getModel("rollPairModel").setProperty("/KotuceRezania", aItems);
          oView.setBusy(false);
        },

        createItems() {
          const oView = this._oView;
          this._oMessageHandler.clearAllMessages();

          const oMasterModelData = oView.getModel("masterModel").getData();
          const { ShiftLog, Orders, ProductionOrder } = oMasterModelData;

          const aHUWithCapacity = oView
            .getModel("handlingUnitModel")
            .getProperty("/HUWithCapacity");

          const oProductionOrder = oView
            .getModel("masterModel")
            .getProperty("/ProductionOrder");

          const romanToNumber = {
            "I.": "1",
            "II.": "2",
            "III.": "3",
          };

          ShiftLog.ShiftChange = romanToNumber[ShiftLog.ShiftChange];
          let Head = oMasterModelData.Head;

          if (Object.keys(Head).length === 0 || Orders.length === 0) {
            this._oMessageHandler.addMessage(
              this._fnGetText("Zadaj zákazku"),
              "E",
            );
            return;
          }
          const nMaxItemsInPack = Number(
            oProductionOrder.FinalMaterialClassAtr.ZREZ_PACK_KOTUC,
          );

          if (!nMaxItemsInPack) {
            this._oMessageHandler.addMessage(
              this._fnGetText(
                "V klasifikácií materiálu sa nenachádza max. počet kotúčikov v PACKu",
              ),
              "E",
            );
            return;
          }

          const aPack = oView.getModel("rollPairModel").getProperty("/Packs");

          const newItems = [];
          const aLocalHU = aHUWithCapacity.map((item) => ({ ...item }));
          const aEmptyHU = aLocalHU.filter(
            (hu) => Number(hu.Capacity) > Number(hu.RollCount),
          );
          const aPACKWithCapacity =
            oView
              .getModel("handlingUnitModel")
              .getProperty("/PACKWithCapacity") || [];

          if (aPack && aPack.length > 0) {
            for (const oPack of aPack) {
              if (nMaxItemsInPack === 2) {
                if (oPack.Items.length === nMaxItemsInPack) {
                  for (const item of oPack.Items) {
                    newItems.push(item);
                  }
                } else {
                  this._oMessageHandler.addMessage(
                    this._fnGetText(
                      `Nie všetky PACKy obsahujú ${nMaxItemsInPack} kotúče`,
                    ),
                    "E",
                  );
                }

                if (aEmptyHU.length > 0) {
                  const item = oPack.Items[0];

                  if (!item.HandlingUnit || item.HandlingUnit === "") {
                    this._oMessageHandler.addMessage(
                      `Nie je priradená žiadna paleta ku PACKu ${item.PackID}`,
                      "E",
                    );
                  } else {
                    // Skús nájsť priradenú paletu v aEmptyHU
                    const index = aEmptyHU.findIndex(
                      (hu) => hu.HandlingUnitExternalID === item.HandlingUnit,
                    );

                    if (index > -1) {
                      const hu = aEmptyHU[index];
                      const capacity = parseInt(hu.Capacity, 10);
                      const rollCount = parseInt(hu.RollCount, 10);

                      if (rollCount < capacity) {
                        for (const itm of oPack.Items) {
                          itm.EWMStorageBinOUT = hu.StorageBin;
                          itm.EWMStorageTypeOUT = hu.StorageType;
                          itm.EWMWarehouse = hu.Warehouse;
                        }
                      } else {
                        this._oMessageHandler.addMessage(
                          `Paleta ${item.HandlingUnit} je plná`,
                          "E",
                        );
                      }
                    } else {
                      // Paleta priradená k itemu nie je v zozname kapacitných paliet
                      this._oMessageHandler.addMessage(
                        `Paleta ${item.HandlingUnit} nie je voľná alebo neexistuje v zozname`,
                        "E",
                      );
                    }
                  }
                } else {
                  this._oMessageHandler.addMessage(
                    "Žiadna paleta nie je voľná",
                    "E",
                  );
                }
              } else {
                for (const item of oPack.Items) {
                  newItems.push(item);
                }

                const lItem = oPack.Items.filter((i) => i.RollSide === "L");
                const pItem = oPack.Items.filter((i) => i.RollSide === "P");
                const sItem = oPack.Items.filter((i) => i.RollSide === "S");

                // Kontrola na L+P S+S
                if (sItem.length && sItem.length % 2 === 1) {
                  this._oMessageHandler.addMessage(
                    `V PACKu sa nachádza neparný počet S kotúčikov (${sItem.length} ks)`,
                    "E",
                  );
                }

                if (lItem.length !== pItem.length) {
                  this._oMessageHandler.addMessage(
                    `V PACKu nie je rovnaký počet L a P kotúčikov (L: ${lItem.length} ks, P: ${pItem.length} ks)`,
                    "E",
                  );
                }

                //Ak sedí ideme na kapacitu vybraného packu a palety

                if (aEmptyHU.length > 0) {
                  const item = oPack.Items[0];

                  if (!item.HandlingUnit || item.HandlingUnit === "") {
                    this._oMessageHandler.addMessage(
                      `Nie je priradená žiadna paleta ${item.PackID}`,
                      "E",
                    );
                  } else {
                    // Skús nájsť priradenú paletu v aEmptyHU
                    const index = aEmptyHU.findIndex(
                      (hu) => hu.HandlingUnitExternalID === item.HandlingUnit,
                    );

                    if (index > -1) {
                      const hu = aEmptyHU[index];
                      const capacity = parseInt(hu.Capacity, 10);
                      const rollCount = parseInt(hu.RollCount, 10);

                      if (rollCount < capacity) {
                        for (const itm of oPack.Items) {
                          itm.EWMStorageBinOUT = hu.StorageBin;
                          itm.EWMStorageTypeOUT = hu.StorageType;
                          itm.EWMWarehouse = hu.Warehouse;
                        }

                        if (item.PackID) {
                          const oSelectPack = aPACKWithCapacity.find(
                            (p) => p.PackID === item.PackID,
                          );

                          if (oSelectPack) {
                            const sumRollCount =
                              oPack.Items.length + oSelectPack.RollCount;

                            if (sumRollCount > oSelectPack.Capacity) {
                              this._oMessageHandler.addMessage(
                                `Pack ${item.PackID} nemá dostatočnú kapacitu: voľných ${oSelectPack.Capacity - oSelectPack.RollCount} potrebných ${oPack.Items.length}`,
                                "E",
                              );
                            }
                          }
                        }
                      } else {
                        this._oMessageHandler.addMessage(
                          `Paleta ${item.HandlingUnit} je plná`,
                          "E",
                        );
                      }
                    } else {
                      // Paleta priradená k itemu nie je v zozname kapacitných paliet
                      this._oMessageHandler.addMessage(
                        `Paleta ${item.HandlingUnit} nie je voľná alebo neexistuje v zozname`,
                        "E",
                      );
                    }
                  }
                } else {
                  this._oMessageHandler.addMessage(
                    "Žiadna paleta nie je voľná",
                    "E",
                  );
                }
              }

              const maxRozdiel = Number(
                ProductionOrder?.FinalMaterialClassAtr?.ZREZ_PACK_DLZKAK_ROZ,
              );

              if (maxRozdiel) {
                const maxLen = Math.max(
                  ...oPack.Items.map((i) => Number(i.RollLength)),
                );
                const minLen = Math.min(
                  ...oPack.Items.map((i) => Number(i.RollLength)),
                );

                if (maxLen - minLen > maxRozdiel) {
                  this._oMessageHandler.addMessage(
                    `Chyba rozdiely medzi položkami presahujú max. rozdiel ${maxRozdiel}`,
                    "E",
                  );
                }
              }
            }
          }

          if (this._oMessageHandler.hasErrors()) {
            return;
          }

          oView.getModel("masterModel").setProperty("/Items", newItems);
        },

        onCreateFictivePack: function () {
          const oView = this._oView;
          const oModel = oView.getModel("rollPairModel");
          const aPacks = oModel.getProperty("/Packs") || [];
          const iCount = aPacks.length + 1;
          const oNewPack = {
            HeadPackID: iCount,
            Items: [],
          };

          aPacks.push(oNewPack); // pridáme nový pack do poľa

          oModel.setProperty("/Packs", aPacks); // aktualizujeme model
        },

        onDragStart: function (oEvent) {
          const oDraggedItem = oEvent.getSource();
          const sDraggedBindingContextPath = oDraggedItem
            .getBindingContext("rollPairModel")
            .getPath();

          // Uložíme path do dataTransfer pre použitie pri drop
          oEvent
            .getParameter("dragSession")
            .setComplexData("draggedItemPath", sDraggedBindingContextPath);
        },

        onDropToA: async function (oEvent) {
          const oView = this._oView;

          const aProductionOrder = oView
            .getModel("masterModel")
            .getProperty("/ProductionOrder");

          const nMaxItemInPack = Number(
            aProductionOrder.FinalMaterialClassAtr.ZREZ_PACK_KOTUC,
          );

          const oModel = oView.getModel("rollPairModel");
          const aKotuceRezania = oModel.getProperty("/KotuceRezania");
          const aPacks = oModel.getProperty("/Packs");

          const oDragged = oEvent.getParameter("draggedControl");
          const oDropped = oEvent.getParameter("droppedControl");

          const draggedCtx = oDragged.getBindingContext("rollPairModel");
          const droppedCtx = oDropped.getBindingContext("rollPairModel");

          const draggedPath = draggedCtx.getPath();
          const droppedPath = droppedCtx ? droppedCtx.getPath() : null;

          const draggedIndex = draggedCtx.getPath().split("/").pop();
          const droppedIndex = droppedCtx
            ? droppedCtx.getPath().split("/").pop()
            : null;

          //=======================================================
          const isDraggingFromKotuce = draggedPath.startsWith("/KotuceRezania");
          const isDroppingToPacks = droppedPath
            ? droppedPath.startsWith("/Packs")
            : false;

          const isDraggingFromPacks = draggedPath.startsWith("/Packs");
          const isDroppingToKotuce = droppedPath
            ? droppedPath.startsWith("/KotuceRezania")
            : true;

          if (isDraggingFromKotuce && isDroppingToPacks) {
            // ťaháme z KotuceRezania do Packs (pridanie do packu)
            const dragItem = aKotuceRezania[draggedIndex];

            const aPackItems = aPacks[0].Items || [];

            // Kontrola, či pack má menej než 2 položky
            if (aPackItems.length >= nMaxItemInPack) {
              sap.m.MessageToast.show(
                `Pack môže obsahovať maximálne ${nMaxItemInPack} kotúčikov.`,
              );
              return; // Zastav zmenu
            } else if (aPackItems.length < nMaxItemInPack) {
              const sItems = aPackItems.filter((item) => item.RollSide === "S");
              const lItems = aPackItems.filter((item) => item.RollSide === "L");
              const rItems = aPackItems.filter((item) => item.RollSide === "P");

              // Prvy nepozeram
              if (aPackItems.length >= 1) {
                // Ak už je nejaky S tak povolím iba S
                if (sItems.length && dragItem.RollSide !== "S") {
                  sap.m.MessageToast.show("Presun nie je povolený.");
                  return;
                }

                if (
                  dragItem.RollSide === "L" &&
                  lItems.length === nMaxItemInPack / 2
                ) {
                  sap.m.MessageToast.show("Plný počet ľavých kotúčikov.");
                  return;
                }

                if (
                  dragItem.RollSide === "R" &&
                  rItems.length === nMaxItemInPack / 2
                ) {
                  sap.m.MessageToast.show("Plný počet pravých kotúčikov.");
                  return;
                }
              }
            }

            //Nastav PackID, ktoré sa bude zamienať
            dragItem.PackID = String(Number(droppedIndex) + 1);

            // Pridaj položku do packu
            aPacks[0].Items.push(dragItem);

            const oTable = oView.byId("PackRollTreeTable");
            oTable.expandToLevel(2);
            // Vymaž položku z KotuceRezania
            aKotuceRezania.splice(draggedIndex, 1);
          } else if (isDraggingFromPacks && isDroppingToKotuce) {
            // ťaháme z Pack.Items naspäť do KotuceRezania (odstránenie z packu, vrátenie do KotuceRezania)

            // Najprv treba zistiť, z ktorého packu sa ťahá položka
            // draggedPath bude niečo ako /Packs(0)/Items(1)
            if (!draggedPath.includes("Items")) {
              sap.m.MessageToast.show("Presun nie je povolený.");
              return;
            }

            const pathParts = draggedPath.split("/").filter((p) => p !== "");
            // pathParts = ["Packs", "0", "Items", "0"]

            const packIdx = parseInt(pathParts[1], 10);

            const removedItem = aPacks[packIdx].Items.splice(
              draggedIndex,
              1,
            )[0];

            removedItem.PackID = "";
            removedItem.HandlingUnit = "";

            aKotuceRezania.push(removedItem);
          } else {
            // Iné presuny - zakáž
            sap.m.MessageToast.show("Presun nie je povolený.");
            return;
          }

          // Ulož model
          oModel.setProperty("/KotuceRezania", aKotuceRezania);
          oModel.setProperty("/Packs", aPacks);

          await this.refreshItems();
        },
        onMoveSelectedRolls: async function () {
          const oView = this._oView;
          const oModel = oView.getModel("rollPairModel");

          const oTable = oView.byId("RollPairTable"); // sap.m.Table
          const oPackTable = oView.byId("PackRollTreeTable"); // sap.ui.table.TreeTable

          const aPacks = oModel.getProperty("/Packs") || [];
          const aKotuceRezania = oModel.getProperty("/KotuceRezania") || [];

          // ---------- vybrať označenia správnym spôsobom ----------
          const aSelectedRolls = oTable
            ? oTable.getSelectedContexts("rollPairModel")
            : [];
          const aPackSelectedIndices = oPackTable
            ? oPackTable.getSelectedIndices()
            : [];

          // nič neoznačené
          if (
            (!aSelectedRolls || aSelectedRolls.length === 0) &&
            (!aPackSelectedIndices || aPackSelectedIndices.length === 0)
          ) {
            sap.m.MessageToast.show("Označ kotúč.");
            return;
          }

          // --------- 1) ak je označený riadok v PackRollTreeTable (vrátiť späť) ----------
          if (aPackSelectedIndices && aPackSelectedIndices.length === 1) {
            const iViewIndex = aPackSelectedIndices[0];
            const oCtx = oPackTable.getContextByIndex(iViewIndex);
            if (!oCtx) {
              // žiadny kontext (napr. header riadok) -> zrušiť
              this._clearSelections(oTable, oPackTable);
              return;
            }

            const sPath = oCtx.getPath(); // očakávané "/Packs/0/Items/1"
            if (!sPath || !sPath.includes("/Items/")) {
              // kliknuté na PACK root, nerobíme nič
              this._clearSelections(oTable, oPackTable);
              return;
            }

            const parts = sPath.split("/").filter((p) => p !== "");
            // ["Packs","0","Items","1"]
            const packIdx = parseInt(parts[1], 10);
            const itemIdx = parseInt(parts[3], 10);

            if (
              !aPacks[packIdx] ||
              !aPacks[packIdx].Items ||
              aPacks[packIdx].Items.length <= itemIdx
            ) {
              this._clearSelections(oTable, oPackTable);
              return;
            }

            const removedItem = aPacks[packIdx].Items.splice(itemIdx, 1)[0];
            if (removedItem) {
              removedItem.PackID = "";
              removedItem.HandlingUnit = "";
              aKotuceRezania.push(removedItem);

              oModel.setProperty("/Packs", aPacks);
              oModel.setProperty("/KotuceRezania", aKotuceRezania);
            }

            this._clearSelections(oTable, oPackTable);
            return;
          }

          // --------- 2) ak je označený riadok v RollPairTable (presun do PACK) ----------
          if (aSelectedRolls && aSelectedRolls.length === 1) {
            const draggedCtx = aSelectedRolls[0];
            const dragItem = draggedCtx.getObject();

            const aProductionOrder = oView
              .getModel("masterModel")
              .getProperty("/ProductionOrder");
            const nMaxItemInPack =
              (aProductionOrder &&
                aProductionOrder.FinalMaterialClassAtr &&
                Number(
                  aProductionOrder.FinalMaterialClassAtr.ZREZ_PACK_KOTUC,
                )) ||
              2;

            const oPack = aPacks[0];
            if (!oPack) {
              sap.m.MessageToast.show(
                "PACK neexistuje — nie je kam presunúť kotúč.",
              );
              this._clearSelections(oTable, oPackTable);
              return;
            }

            const aPackItems = oPack.Items || [];

            // kapacita
            if (aPackItems.length >= nMaxItemInPack) {
              sap.m.MessageToast.show(
                `Pack môže obsahovať maximálne ${nMaxItemInPack} kotúčikov.`,
              );
              this._clearSelections(oTable, oPackTable);
              return;
            }

            // logika strán
            if (aPackItems.length > 0) {
              const sItems = aPackItems.filter((i) => i.RollSide === "S");
              const lItems = aPackItems.filter((i) => i.RollSide === "L");
              const rItems = aPackItems.filter((i) => i.RollSide === "P");

              if (sItems.length && dragItem.RollSide !== "S") {
                sap.m.MessageToast.show(
                  "Presun nie je povolený — v packu sú stredové kotúče (S).",
                );
                this._clearSelections(oTable, oPackTable);
                return;
              }

              if (
                dragItem.RollSide === "S" &&
                (lItems.length || rItems.length)
              ) {
                sap.m.MessageToast.show(
                  "Presun nie je povolený — v packu sú ľavé/pravé kotúče.",
                );
                this._clearSelections(oTable, oPackTable);
                return;
              }

              if (
                lItems.length >= nMaxItemInPack / 2 &&
                dragItem.RollSide === "L"
              ) {
                sap.m.MessageToast.show("Plný počet ľavých kotúčikov.");
                this._clearSelections(oTable, oPackTable);
                return;
              }

              if (
                rItems.length >= nMaxItemInPack / 2 &&
                dragItem.RollSide === "P"
              ) {
                sap.m.MessageToast.show("Plný počet pravých kotúčikov.");
                this._clearSelections(oTable, oPackTable);
                return;
              }
            }

            // presun
            dragItem.PackID = oPack.PackID || "1";
            oPack.Items.push(dragItem);

            const dragIndex = aKotuceRezania.findIndex(
              (k) => k.EntryBatch === dragItem.EntryBatch,
            );
            if (dragIndex !== -1) aKotuceRezania.splice(dragIndex, 1);

            oModel.setProperty("/KotuceRezania", aKotuceRezania);
            oModel.setProperty("/Packs", aPacks);

            await this.refreshItems();

            if (oPackTable && oPackTable.expandToLevel)
              oPackTable.expandToLevel(2);
          }

          // --------- 3) odznačiť všetky výbery ----------
          this._clearSelections(oTable, oPackTable);
        },

        // pomocná funkcia na bezpečné odznačenie (podporuje sap.m.Table aj sap.ui.table.TreeTable)
        _clearSelections: function (oTable, oPackTable) {
          // pre sap.m.Table
          if (oTable) {
            if (typeof oTable.removeSelections === "function") {
              oTable.removeSelections(true);
            } else if (typeof oTable.clearSelection === "function") {
              oTable.clearSelection();
            }
          }

          // pre sap.ui.table.TreeTable / sap.ui.table.Table
          if (oPackTable) {
            if (typeof oPackTable.clearSelection === "function") {
              oPackTable.clearSelection();
            } else if (typeof oPackTable.removeSelections === "function") {
              // niekde môže existovať; voláme bezpečne
              oPackTable.removeSelections(true);
            }
          }
        },

        onMoveSelectedRollsBAK: function () {
          const oView = this._oView;
          const oModel = oView.getModel("rollPairModel");
          const oTable = oView.byId("RollPairTable");
          const oPackTable = oView.byId("PackRollTreeTable");

          if (!oTable) {
            sap.m.MessageToast.show("Tabuľka kotúčov nebola nájdená.");
            return;
          }

          const aSelectedContexts = oTable.getSelectedContexts("rollPairModel");
          if (!aSelectedContexts.length) {
            sap.m.MessageToast.show("Označ aspoň jeden kotúč.");
            return;
          }

          // 🚨 povolené je označiť len jeden riadok
          if (aSelectedContexts.length > 1) {
            sap.m.MessageToast.show("Môžeš presunúť len jeden kotúč naraz.");
            return;
          }

          // získať označený kotúč
          const draggedCtx = aSelectedContexts[0];
          const dragItem = draggedCtx.getObject();

          const aPacks = oModel.getProperty("/Packs") || [];
          const aKotuceRezania = oModel.getProperty("/KotuceRezania") || [];

          // 🔹 získať parametre objednávky (kvôli kapacite)
          const aProductionOrder = oView
            .getModel("masterModel")
            .getProperty("/ProductionOrder");
          const nMaxItemInPack =
            Number(aProductionOrder.FinalMaterialClassAtr.ZREZ_PACK_KOTUC) || 2;

          // =====================================================
          // 💡 ROVNAKÁ LOGIKA AKO V onDropToA
          // =====================================================
          const oPack = aPacks[0]; // vždy prvý PACK
          if (!oPack) {
            sap.m.MessageToast.show(
              "PACK neexistuje — nie je kam presunúť kotúč.",
            );
            return;
          }

          const aPackItems = oPack.Items || [];

          // 1️⃣ Kapacitná kontrola
          if (aPackItems.length >= nMaxItemInPack) {
            sap.m.MessageToast.show(
              `Pack môže obsahovať maximálne ${nMaxItemInPack} kotúčikov.`,
            );
            return;
          }

          // 2️⃣ Logika strán (len ak v packu už niečo je)
          if (aPackItems.length > 0) {
            const sItems = aPackItems.filter((i) => i.RollSide === "S");
            const lItems = aPackItems.filter((i) => i.RollSide === "L");
            const rItems = aPackItems.filter((i) => i.RollSide === "P");

            // Ak už je v packu S, povolíme iba ďalšie S
            if (sItems.length && dragItem.RollSide !== "S") {
              sap.m.MessageToast.show(
                "Presun nie je povolený — v packu sú stredové kotúče (S).",
              );
              return;
            }

            // Ak je nový S, ale pack obsahuje L/R, zakáž
            if (dragItem.RollSide === "S" && (lItems.length || rItems.length)) {
              sap.m.MessageToast.show(
                "Presun nie je povolený — v packu sú ľavé/pravé kotúče.",
              );
              return;
            }

            // Limit pre ľavé/pravé
            if (
              lItems.length >= nMaxItemInPack / 2 &&
              dragItem.RollSide === "L"
            ) {
              sap.m.MessageToast.show("Plný počet ľavých kotúčikov.");
              return;
            }

            if (
              rItems.length >= nMaxItemInPack / 2 &&
              dragItem.RollSide === "P"
            ) {
              sap.m.MessageToast.show("Plný počet pravých kotúčikov.");
              return;
            }
          }

          // 3️⃣ Ak všetko OK — presuň do PACKu
          dragItem.PackID = oPack.PackID || "1"; // vždy PACK 1
          oPack.Items.push(dragItem);

          // odstráň z KotuceRezania
          const dragIndex = aKotuceRezania.findIndex(
            (k) => k.EntryBatch === dragItem.EntryBatch,
          );
          if (dragIndex !== -1) {
            aKotuceRezania.splice(dragIndex, 1);
          }

          // obnov modely
          oModel.setProperty("/KotuceRezania", aKotuceRezania);
          oModel.setProperty("/Packs", aPacks);

          // rozbaľ PACK strom
          if (oPackTable) {
            oPackTable.expandToLevel(2);
          }
        },

        onRefresh: function () {
          const oView = this._oView;

          ["OrderID"].forEach((id) => {
            const oControl = oView.byId(id);
            if (!oControl) return;

            // DatePicker a TimePicker majú setDateValue/setTimeValue
            if (oControl.setDateValue) {
              oControl.setDateValue(null);
            } else if (oControl.setValue) {
              // bežné Inputy majú setValue
              oControl.setValue("");
            }
          });

          this._oMessageHandler.clearAllMessages();
          oView.byId("RollPanel").setExpanded(false);
          oView.byId("PackPanel").setExpanded(false);

          this._oComponent.refreshModel();
        },
        //vytvorenie šarží
        async createBatchAndControlBatch() {
          const oView = this._oView;

          const aItems = oView.getModel("masterModel").getProperty("/Items");
          const aPacks = oView.getModel("rollPairModel").getProperty("/Packs");

          const aItemsEmptyBatch = aItems.filter(
            (item) => item.FinalBatch === "" && item.OperationCode !== "2",
          );

          if (aItemsEmptyBatch.length === 0) return;

          const oBindingContext = oView
            .getModel("actionModel")
            .bindContext("/createBatchAndControlBatch(...)");

          for (const item of aItems) delete item.itemStyle;

          oBindingContext.setParameter("Items", aItemsEmptyBatch);
          const that = this;
          return oBindingContext
            .execute()
            .then(function (oData) {
              const result = oBindingContext.getBoundContext().getObject();
              const aItemsWBatch = result.value;

              if (aItemsWBatch.some((item) => item.Error === true)) {
                for (const item of aItemsWBatch) {
                  if (item.Error === true) {
                    that._oMessageHandler.addMessage(item.Message, "E");
                  }
                }
                that._oMessageHandler.show();
                return;
              }

              for (const newItem of aItemsWBatch) {
                const item = aItems.find(
                  (i) => i.EntryBatch === newItem.EntryBatch,
                ); // alebo EntryBatch, podľa unikátneho identifikátora
                if (item) item.FinalBatch = newItem.FinalBatch;

                for (const pack of aPacks) {
                  const packItem = pack.Items.find(
                    (i) => i.EntryBatch === newItem.EntryBatch,
                  );
                  if (packItem) packItem.FinalBatch = newItem.FinalBatch;
                }
              }

              oView.getModel("masterModel").setProperty("/Items", aItems);
              oView.getModel("rollPairModel").setProperty("/Packs", aPacks);

              that._oMessageHandler.addMessage(
                "Kontrola úspešne vykonaná",
                "I",
              );
              that._oMessageHandler.show();
            })
            .catch(function (oError) {
              const sError = oError.message;
              that._oMessageHandler.addMessage(
                that._fnGetText("errResponse", [sError]),
                "E",
              );
            });
        },
        computeWaste: function () {
          //ešte overiť
          const oView = this._oView;
          const oModel = oView.getModel("masterModel");
          const aOrders = oModel.getProperty("/Orders");
          const aItems = oModel.getProperty("/Items");

          const sumWasteQuantity = aItems.reduce(
            (total, { Waste = 0 }) => total + Waste,
            0,
          );

          if (sumWasteQuantity > 0 && aOrders.length) {
            const totalWaste = Number(sumWasteQuantity.toFixed(3));
            oModel.setProperty("/Orders/0/Waste", totalWaste);
          }
        },

        async moveSemiProduct() {
          const oView = this._oView;
          const oShiftLog = oView
            .getModel("masterModel")
            .getProperty("/ShiftLog");

          const Items = oView.getModel("masterModel").getProperty("/Items");

          const oMachine = oShiftLog.Machine;

          const aItemToMove = [];
          for (const item of Items) {
            //if (item.EWMStorageBinIN !== oMachine.EWMStorageBinIN) {
            const moveItem = {
              EWMWarehouse: item.EWMWarehouse,
              WarehouseProcessType: "S999",
              Product: item.Product || item.EntryMaterial,
              Batch: item.EntryBatch,
              TargetQuantityInAltvUnit: item.TargetQuantityInAltvUnit,
              AlternativeUnit: item.AlternativeUnit,
              EWMStockType: item.EWMStockType,
              EntitledToDisposeParty: item.EntitledToDisposeParty,
              EWMStockOwner: item.EWMStockOwner,
            };

            if (item.EWMStorageBinIN !== oMachine.EWMStorageBinIN) {
              moveItem.SourceStorageType = item.EWMStorageTypeIN;
              moveItem.SourceStorageBin = item.EWMStorageBinIN;
              moveItem.DestinationStorageType = oMachine.EWMStorageTypeIN;
              moveItem.DestinationStorageBin = oMachine.EWMStorageBinIN;
            }
            aItemToMove.push(moveItem);

            item.EWMStorageTypeIN = oMachine.EWMStorageTypeIN;
            item.EWMStorageBinIN = oMachine.EWMStorageBinIN;
            //}
          }
          if (!aItemToMove.length) return;

          try {
            const result = await this._oComponent
              .getBaseModel()
              .execAction("moveMaterialBatch", { Items: aItemToMove });

            const aItems = result?.Items || [];

            const aItemWithError = aItems.length
              ? aItems.filter((item) => item.Error)
              : [];

            if (aItemWithError.length) {
              for (const item of aItemWithError) {
                this._oMessageHandler.addMessage(
                  this._fnGetText("Chyba pri preskladnení: " + item.Message),
                  "E",
                );
              }
            }

            oView.getModel("masterModel").setProperty("/Items", Items);
          } catch (oError) {
            const sError = oError.message;
            this._oMessageHandler.addMessage(
              this._fnGetText("Preskladnenie kotučika", [sError]),
              "E",
            );
          }
        },
        // =========================================================================================================================
        // Vytvorenie spatného hlásenia
        // =========================================================================================================================
        async createProdOrdConf() {
          //zmeniť
          const oView = this._oView;
          this._oComponent.setBusy(true);

          const that = this;
          const { Head, Items, Orders } = oView
            .getModel("masterModel")
            .getData();

          const aOrderWithItems = Orders.filter((o) =>
            Items.some((i) => i.ManufacturingOrder === o.ManufacturingOrder),
          );

          const oBindingContext = oView
            .getModel("actionModel")
            .bindContext("/createProdOrderConfirm(...)");

          oBindingContext.setParameter("Head", Head);
          oBindingContext.setParameter("Items", Items);
          oBindingContext.setParameter("Orders", aOrderWithItems);

          oBindingContext
            .execute()
            .then(async function (oData) {
              const response = oBindingContext.getBoundContext().getObject();
              const { Items, Orders, Head } = response;

              if (Head.Error) {
                for (const msg of Head.Message) {
                  that._oMessageHandler.addMessage(msg, "E");
                }
              }

              if (Items.some((item) => item.Error === true)) {
                for (const item of Items) {
                  if (item.Error === true && Array.isArray(item.Message)) {
                    for (const msg of item.Message) {
                      that._oMessageHandler.addMessage(msg, "E");
                    }
                  }
                }
              }

              if (Orders.some((order) => order.Error === true)) {
                for (const order of Orders) {
                  if (order.Error === true && Array.isArray(order.Message)) {
                    for (const msg of order.Message) {
                      that._oMessageHandler.addMessage(msg, "E");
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
                  const msg = that._fnGetText("successCreateConf", [
                    order.ConfirmationGroup,
                    order.ConfirmationCount,
                    order.CutID,
                    order.ManufacturingOrder,
                  ]);
                  that._oMessageHandler.addMessage(msg, "I");
                } else {
                  const msg = that._fnGetText("failCreateConf", [
                    order.ConfirmationGroup,
                    order.ConfirmationCount,
                    order.CutID,
                    order.ManufacturingOrder,
                  ]);
                  that._oMessageHandler.addMessage(msg, "I");
                }
              }

              if (Head.Error) {
                this._oMessageHandler.addMessage(
                  "Potrebné pustiť dobeh, niektoré akcie sa nedokončili správne",
                  "W",
                );
              }

              if (Head.CutState === "9") {
                that.printBatchPopup(Items);
              }

              that.onEnterManufacturingOrder();
              //await that.refreshProductionOrderData();

              //oView.getModel("masterModel").setProperty("/Items", Items);
              //oView.getModel("masterModel").setProperty("/Orders", Orders);
            })
            .catch((oError) => {
              const sError = oError.message;
              that._oMessageHandler.addMessage(
                that._fnGetText("Odvod", [sError]),
                "E",
              );
            })
            .finally(() => {
              this._oComponent.setBusy(false);
              that._oMessageHandler.show();
            });
        },
        printBatchPopup(aItems) {
          const sTxt = "Vytlačiť etikety pre Packy rezania?";

          sap.m.MessageBox.show(this._fnGetText(sTxt), {
            title: this._fnGetText("confirmation"),
            actions: [this._fnGetText("yes"), this._fnGetText("no")],
            emphasizedAction: this._fnGetText("yes"),
            onClose: async function (oAction) {
              if (oAction === this._fnGetText("yes")) {
                await this.printPacksLabel(aItems);
              }
            }.bind(this),
          });
        },
        async printBatchLabel() {
          const oView = this._oView;
          //oView.setBusy(true);
          const aItems = oView.getModel("masterModel").getProperty("/Items");

          const aDroptItems = aItems.filter(
            (item) => item.DropDuringCurrentCut,
          );

          const oComponent = this._oComponent;
          /*    const items = [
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
          ]; */

          /*  for (const oDropItem of aDroptItems.filter(
            (item) => item.OperationCode !== "2"
          )) {
            const xmlData = oComponent
              .getBaseModel()
              .getXmlPrintDataGR([oDropItem]);

            const mParams = {
              FormName: "GR_LABEL_SK",
              TemplateName: "gr_label_sk",
              DocumentName: "GR_LABEL",
              Qname: "test",
              XmlData: xmlData,
              NumberOfCopies: 1,
            };

            await oComponent.getBaseModel().execAction("print", mParams);
          } */

          await Promise.all(
            aDroptItems
              .filter((item) => item.OperationCode !== "2")
              .map((oDropItem) => {
                const xmlData = oComponent
                  .getBaseModel()
                  .getXmlPrintDataGR([oDropItem]);

                const mParams = {
                  FormName: "GR_LABEL_SK",
                  TemplateName: "gr_label_sk",
                  DocumentName: "GR_LABEL",
                  Qname: "test",
                  XmlData: xmlData,
                  NumberOfCopies: 1,
                };

                return oComponent.getBaseModel().execAction("print", mParams);
              }),
          );
        },
        async printBatchLabelMet() {
          this._oMessageHandler.clearAllMessages();
          const oView = this._oView;

          const oHead = oView.getModel("masterModel").getProperty("/Head");
          const oProductionOrder = oView
            .getModel("masterModel")
            .getProperty("/ProductionOrder");

          const aPacks = oView.getModel("rollPairModel").getProperty("/Packs");

          const aItems = aPacks[0].Items;

          if (aItems.some((item) => !item.FinalBatch)) {
            this._oMessageHandler.addMessage(
              "Potrebné vykonať kontrolu a vytvoriť šarže pred tlačou",
              "E",
            );
            this._oMessageHandler.show();
            return;
          }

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
            return {
              ManufacturingOrder: item.ManufacturingOrder,
              RollLength: item.RollLength || "",
              FinalBatch: item.FinalBatch || "",
              FinalMaterial: item.FinalMaterial,
              EntryBatch: item.EntryBatch,
              DropNumber: oHead.DropNumber,
              RollSide: item.RollSide || "",
              // CustomerShortText: item.CustomerShortText || "",
              MaterialName: oProductionOrder?.ProductDescription || "",
              WorkCenter: oHead.Machine,
              Quantity: String(item.Quantity || ""),
              RollWidth_S: String(item.RollWidth_S || ""),
              ShiftChange: oHead.ShiftChange,
              RangeWorkers: oHead.RangeWorkers,
              Operator: oHead.Operator,
              OperatorName: sOperatorName,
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

          const aPackIDs = aDroptItems.map((item) => item.PackID);

          if (!aPackIDs.length) return;

          const aUniquePackIDs = [...new Set(aPackIDs)];

          const oComponent = this._oComponent;

          const mParams = {
            HUs: aUniquePackIDs,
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
      },
    );
  },
);
