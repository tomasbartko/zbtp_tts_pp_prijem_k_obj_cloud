sap.ui.define(
  ["sap/ui/base/ManagedObject", "sap/ui/model/json/JSONModel"],
  function (ManagedObject, JSONModel) {
    "use strict";

    return ManagedObject.extend(
      "zbtpttsppparovaniekotucovapp.controller.ItemsController",
      {
        constructor: function (oCallerController) {
          this._oView = oCallerController.getView();
          this._oMessageHandler = oCallerController._oMessageHandler;
          this._fnGetText = oCallerController.getText.bind(oCallerController);
          this._sFragment =
            "zbtpttsppparovaniekotucovapp.view.fragments.ItemsTab";
          this._oComponent = oCallerController.getOwnerComponent();
          this._oBaseModel = this._oComponent.getBaseModel();
          this._oRollPairController = oCallerController._oRollPairController;
        },

        // =========================================================================================================================
        // Vytvorenie položiek a hlavičky
        // =========================================================================================================================
        createItems() {
          const oView = this._oView;
          this._oMessageHandler.clearAllMessages();

          const oMasterModelData = oView.getModel("masterModel").getData();
          const {
            ProductionOrder,
            ShiftLog,
            Items,
            Orders,
            SemiProductionOrder,
            IsMetalized,
          } = oMasterModelData;

          const oMachine = oView
            .getModel("masterModel")
            .getProperty("/ShiftLog/Machine");

          const aHUWithCapacity = oView
            .getModel("handlingUnitModel")
            .getProperty("/HUWithCapacity");

          const oTubeShellInfo = oView
            .getModel("tubeShellModel")
            .getProperty("/TubeShellInfo");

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

          const aPack = oView.getModel("rollPairModel").getProperty("/Packs");

          let iArmNumber = 0;
          const newItems = [];
          const aLocalHU = aHUWithCapacity.map((item) => ({ ...item }));
          const aEmptyHU = aLocalHU.filter(
            (hu) =>
              Number(hu.Capacity) > Number(hu.RollCount) &&
              hu.StorageBin === oMachine.EWMStorageBinOUT && //má rovnaký BIN
              hu.CuttingWorkstation === oMachine.ENGID, //rovnaké pracovisko // rezervacia existuje
          );

          if (aPack && aPack.length > 0) {
            for (const oPack of aPack) {
              if (oPack.Items.length === 2) {
                for (const item of oPack.Items) {
                  newItems.push(item);
                }
              } else {
                this._oMessageHandler.addMessage(
                  this._fnGetText(`Nie všetky PACKy obsahujú dva kotúče`),
                  "E",
                );
                return;
              }

              if (!aEmptyHU.length) {
                this._oMessageHandler.addMessage(
                  "Žiadna paleta nie je voľná, rezervuj/pridaj novú paletu",
                  "E",
                );
              } else {
                for (const item of oPack.Items) {
                  if (item.HandlingUnit) {
                    continue;
                  }

                  // Nájdem prazdnu HU
                  const aHu = aEmptyHU.filter(
                    (hu) =>
                      Number(hu.RollCount) < Number(hu.Capacity) &&
                      hu.StorageBin === oMachine.EWMStorageBinOUT &&
                      hu.CuttingWorkstation === oMachine.ENGID,
                  );

                  if (!aHu.length) {
                    this._oMessageHandler.addMessage(
                      "Žiadna voľná paleta nie je dostupná, rezervuj/pridaj novú paletu",
                      "E",
                    );
                    break;
                  }

                  let bAssigned = false;

                  for (const hu of aHu) {
                    // Ak už som zapísal HU do nejakej položky
                    const itemWHUAll = aPack.flatMap((oPack) =>
                      oPack.Items.filter(
                        (x) => x.HandlingUnit === hu.HandlingUnitExternalID,
                      ),
                    );

                    //Pripočítam roll count ak už bola HU zapísana niekde
                    hu.RollCount = itemWHUAll.length
                      ? String(Number(hu.RollCount) + Number(itemWHU.length))
                      : hu.RollCount;

                    // kontrola či existuje hu
                    if (Number(hu.RollCount) < Number(hu.Capacity)) {
                      item.HandlingUnit = hu.HandlingUnitExternalID;
                      item.EWMStorageBinOUT = hu.StorageBin;
                      item.EWMStorageTypeOUT = hu.StorageType;
                      item.EWMWarehouse = hu.Warehouse;

                      // zvýšiť RollCount o 1, už netreba lebo sa nachádza na položke takže už tam sa ráta
                      //hu.RollCount = String(Number(hu.RollCount) + 1);
                      bAssigned = true;
                      break;
                    }
                  }

                  if (!bAssigned) {
                    this._oMessageHandler.addMessage(
                      "Žiadna paleta nie je voľná, rezervuj/pridaj novú paletu",
                      "E",
                    );
                  }
                }
              }

              const maxRozdiel =
                ProductionOrder?.FinalMaterialClassAtr?.ZREZ_PACK_DLZKAK_ROZ;

              if (maxRozdiel) {
                const maxLen = Math.max(
                  ...oPack.Items.map((i) => Number(i.RollLenght)),
                );
                const minLen = Math.min(
                  ...oPack.Items.map((i) => Number(i.RollLenght)),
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

        changeItemWeight(oEvent) {
          const oView = this._oView;
          const aPacks = oView.getModel("rollPairModel").getProperty("/Packs");
          //"/Packs/Items"

          const oButton = oEvent.getSource();
          const oRow = oButton.getParent();
          const oContext = oRow.getBindingContext("rollPairModel");

          const sPath = oContext.getPath();

          // Rozdelenie cesty na časti
          const pathParts = sPath.split("/").filter(Boolean); // ["Packs", "0", "Items", "0"]

          // Extrakcia indexov packu a položky
          const packIndex = parseInt(pathParts[1], 10); // 0
          const itemIndex = parseInt(pathParts[3], 10); // 0

          const oChangeItem = aPacks[packIndex].Items[itemIndex];
          //const oItem = oContext.getObject();

          if (this._oAssignWeightDialog) {
            this._oAssignWeightDialog.destroy();
          }

          //if (!this._oAssignWeightDialog) {
          this._oAssignWeightDialog = new sap.m.Dialog({
            title: "Zadanie hmotnosti Odpadu",
            type: "Message",
            content: [
              new sap.m.Input("assignWeightInput", {
                type: "Number",
                placeholder: "Zadajte hmotnosť odpadu",
              }),
            ],
            beginButton: new sap.m.Button({
              text: "Potvrdiť",
              press: async function () {
                const input = sap.ui.getCore().byId("assignWeightInput");
                const fValue = Number(input.getValue());

                if (fValue && fValue <= oChangeItem.Quantity) {
                  oChangeItem.Waste = fValue;

                  oChangeItem.Quantity -= fValue;
                } else {
                  sap.m.MessageToast.show(
                    "Hmotnosť odpadu presahuje hmotnosť kotúča",
                  );
                  return;
                }
                oChangeItem.Quantity = Number(oChangeItem.Quantity.toFixed(3));

                //'rollPairModel>/Packs'
                oView.getModel("rollPairModel").setProperty("/Packs", aPacks);

                this._oAssignWeightDialog.close();
              }.bind(this),
            }),
            endButton: new sap.m.Button({
              text: "Zrušiť",
              press: function () {
                this._oAssignWeightDialog.close();
              }.bind(this),
            }),
          });

          oView.addDependent(this._oAssignWeightDialog);
          //}

          this._oAssignWeightDialog.open();
        },

        changeItemRollLength(oEvent) {
          const oView = this._oView;
          const aPacks = oView.getModel("rollPairModel").getProperty("/Packs");
          //"/Packs/Items"

          const oButton = oEvent.getSource();
          const oRow = oButton.getParent();
          const oContext = oRow.getBindingContext("rollPairModel");

          const sPath = oContext.getPath();

          // Rozdelenie cesty na časti
          const pathParts = sPath.split("/").filter(Boolean); // ["Packs", "0", "Items", "0"]

          // Extrakcia indexov packu a položky
          const packIndex = parseInt(pathParts[1], 10); // 0
          const itemIndex = parseInt(pathParts[3], 10); // 0

          const oChangeItem = aPacks[packIndex].Items[itemIndex];

          if (this._oAssignLengthDialog) {
            this._oAssignLengthDialog.destroy();
          }

          //if (!this._oAssignLengthDialog) {
          this._oAssignLengthDialog = new sap.m.Dialog({
            title: "Zadanie dĺžky Kotúča",
            type: "Message",
            content: [
              new sap.m.Input("assignLengthInput", {
                type: "Number",
                placeholder: "Zadajte dĺžku kotúča",
              }),
            ],
            beginButton: new sap.m.Button({
              text: "Potvrdiť",
              press: async function () {
                const input = sap.ui.getCore().byId("assignLengthInput");
                const fValue = Number(input.getValue());

                if (fValue && fValue <= oChangeItem.RollLength) {
                  oChangeItem.RollLength = fValue;
                } else {
                  sap.m.MessageToast.show(
                    "Dĺžka kotuča presahuje celkovú dĺžku kotúča",
                  );
                  return;
                }

                oView.getModel("rollPairModel").setProperty("/Packs", aPacks);

                this._oAssignLengthDialog.close();
              }.bind(this),
            }),
            endButton: new sap.m.Button({
              text: "Zrušiť",
              press: function () {
                this._oAssignLengthDialog.close();
              }.bind(this),
            }),
          });

          oView.addDependent(this._oAssignLengthDialog);
          //}

          this._oAssignLengthDialog.open();
        },

        /*  createPair() {
          const oView = this._oView;
          const aItems = oView
            .getModel("rollPairModel")
            .getProperty("/KotuceRezania");

          const aPacks = [];
          const percentTolerance = 1; // 1%

          let iCount = 1;
          for (const firstItem of aItems.filter(
            (item) => item.RollSide === "S"
          )) {
            const secondIndex = aItems.findIndex((secondItem) => {
              if (
                secondItem.RollSide === "S" &&
                secondItem.EntryBatch !== firstItem.EntryBatch
              ) {
                const weightDiffPercent =
                  (Math.abs(
                    secondItem.Quantity -
                      firstItem.Quantity
                  ) /
                    firstItem.Quantity) *
                  100;

                const lengthDiffPercent =
                  (Math.abs(secondItem.RollLength - firstItem.RollLength) /
                    firstItem.RollLength) *
                  100;

                return (
                  weightDiffPercent <= percentTolerance &&
                  lengthDiffPercent <= percentTolerance
                );
              }
              return false;
            });

            if (secondIndex !== -1) {
              const secondItem = aItems[secondIndex];

              const oNewPack = {
                HeadPackID: iCount++,
                Items: [firstItem, secondItem],
              };

              aPacks.push(oNewPack);

              // Odstrániť secondItem z aItems, aby sa nepoužil znova
              aItems.splice(secondIndex, 1);
            }
          }

          for (const firstItem of aItems.filter(
            (item) => item.RollSide === "L"
          )) {
            const secondIndex = aItems.findIndex((secondItem) => {
              if (secondItem.RollSide === "P") {
                const weightDiffPercent =
                  (Math.abs(
                    secondItem.Quantity -
                      firstItem.Quantity
                  ) /
                    firstItem.Quantity) *
                  100;

                const lengthDiffPercent =
                  (Math.abs(secondItem.RollLength - firstItem.RollLength) /
                    firstItem.RollLength) *
                  100;

                return (
                  weightDiffPercent <= percentTolerance &&
                  lengthDiffPercent <= percentTolerance
                );
              }
              return false;
            });

            if (secondIndex !== -1) {
              const secondItem = aItems[secondIndex];

              const oNewPack = {
                HeadPackID: iCount++,
                Items: [firstItem, secondItem],
              };

              aPacks.push(oNewPack);

              // Odstrániť secondItem z aItems, aby sa nepoužil znova
              aItems.splice(secondIndex, 1);
            }
          }


          oView.getModel("rollPairModel").setProperty("/Packs", aPacks);
        }, */

        createPair() {
          const oView = this._oView;
          const oModel = oView.getModel("rollPairModel");
          const aKotuceRezania = oModel.getProperty("/KotuceRezania") || [];
          let aPacks = oModel.getProperty("/Packs") || [];

          const oPackTable = oView.byId("PackRollTreeTable");

          // 🔹 1️⃣ Vrátiť predchádzajúce packy naspäť do KotuceRezania
          if (aPacks.length && aPacks[0].Items.length) {
            aPacks.forEach((pack) => {
              pack.Items.forEach((item) => {
                item.PackID = "";
                aKotuceRezania.push(item);
              });
            });
            aPacks[0].Items = [];
          }

          const oProductionOrder = oView
            .getModel("masterModel")
            .getProperty("/ProductionOrder");
          const maxLengthDiff = Number(
            oProductionOrder?.FinalMaterialClassAtr?.ZREZ_PACK_DLZKAK_ROZ,
          );
          const itemsPerPack =
            Number(oProductionOrder?.FinalMaterialClassAtr?.ZREZ_PACK_KOTUC) ||
            2;

          if (!aKotuceRezania.length) {
            sap.m.MessageToast.show("Žiadne kotúče na návrh packu.");
            return;
          }

          // 🧩 Rozdelenie podľa strán
          const kotuceL = aKotuceRezania.filter((i) => i.RollSide === "L");
          const kotuceP = aKotuceRezania.filter((i) => i.RollSide === "P");
          const kotuceS = aKotuceRezania.filter((i) => i.RollSide === "S");

          const countLP = kotuceL.length + kotuceP.length;
          const primaryType = kotuceS.length > countLP ? "S" : "L/P";

          let packItemsS = [];
          let packItemsLP = [];

          if (kotuceS.length >= itemsPerPack) {
            const sortedS = kotuceS.sort((a, b) => a.RollLength - b.RollLength);

            for (let i = 0; i < sortedS.length; i++) {
              const anchor = sortedS[i];

              // nájdi všetky kotúče, ktoré sú v maxLengthDiff od anchor
              const group = sortedS.filter(
                (r) =>
                  Math.abs(r.RollLength - anchor.RollLength) <= maxLengthDiff,
              );

              if (group.length >= itemsPerPack) {
                packItemsS = group.slice(0, itemsPerPack);
                break;
              }
            }
          }

          // 4
          const halfCount = Math.floor(itemsPerPack / 2);
          if (kotuceL.length >= halfCount && kotuceP.length >= halfCount) {
            const sortedL = [...kotuceL].sort(
              (a, b) => a.RollLength - b.RollLength,
            );
            const sortedP = [...kotuceP].sort(
              (a, b) => a.RollLength - b.RollLength,
            );

            const usedP = new Set(); // aby sme nepoužili P dvakrát

            for (let i = 0; i < sortedL.length; i++) {
              const anchor = sortedL[i];

              if (halfCount === 1) {
                const pIndex = sortedP.findIndex(
                  (p, idx) =>
                    !usedP.has(idx) &&
                    Math.abs(p.RollLength - anchor.RollLength) <= maxLengthDiff,
                );

                if (pIndex !== -1) {
                  packItemsLP.push(anchor); // pridaj L
                  packItemsLP.push(sortedP[pIndex]); // pridaj P
                  break;
                }
              } else {
                // nájdi všetky L v limite maxLengthDiff
                const groupL = sortedL.filter(
                  (r) =>
                    Math.abs(r.RollLength - anchor.RollLength) <= maxLengthDiff,
                );

                if (groupL.length >= halfCount) {
                  const packItemsL = groupL.slice(0, halfCount);

                  // pre každé L hľadaj prvé P, ktoré spĺňa podmienku
                  for (const itemL of packItemsL) {
                    const pIndex = sortedP.findIndex(
                      (p, idx) =>
                        !usedP.has(idx) &&
                        Math.abs(p.RollLength - itemL.RollLength) <=
                          maxLengthDiff,
                    );

                    if (pIndex !== -1) {
                      packItemsLP.push(itemL); // pridaj L
                      packItemsLP.push(sortedP[pIndex]); // pridaj P
                      usedP.add(pIndex);
                    }
                  }

                  // ak sme naplnili halfCount párov, môžeme skončiť
                  if (packItemsLP.length / 2 >= halfCount) break;
                }
              }
            }
          }

          // 💾 Výsledok
          if (!packItemsS.length && !packItemsLP.length) {
            sap.m.MessageToast.show("Žiadne vhodné kotúče pre pack.");
            return;
          }

          let packItems = [];

          if (primaryType === "S") {
            if (packItemsS.length) {
              packItems = packItemsS;
            } else if (packItemsLP.length) {
              packItems = packItemsLP;
            }
          } else {
            if (packItemsLP.length) {
              packItems = packItemsLP;
            } else if (packItemsS.length) {
              packItems = packItemsS;
            }
          }

          // 5️⃣ nastav PackID a odstráň z KotuceRezania
          packItems.forEach((item) => {
            item.PackID = "1";
            const idx = aKotuceRezania.findIndex(
              (k) => k.EntryBatch === item.EntryBatch,
            );
            if (idx !== -1) aKotuceRezania.splice(idx, 1);
          });

          aPacks[0].HeadPackID = 1;
          aPacks[0].Items = packItems;

          oModel.setProperty("/KotuceRezania", aKotuceRezania);
          oModel.setProperty("/Packs", aPacks);

          // rozbaľ PACK strom
          if (oPackTable) oPackTable.expandToLevel(2);
        },
        // =========================================================================================================================
        // Refresh dát v položkách - číslo ramena, Ľ/P strana, polotovar a pod.
        // =========================================================================================================================
        refreshItemData(aItems) {
          const oView = this._oView;
          const isMetalized = oView
            .getModel("masterModel")
            .getProperty("/IsMetalized");

          const sProductionOrder = oView
            .getModel("masterModel")
            .getProperty("/ProductionOrder");

          const sManufacturingOrder = sProductionOrder.ManufacturingOrder;
          const sMaterial = sProductionOrder.Material;

          if (isMetalized) {
            const sSemiManufacturingOrder = oView
              .byId("inputSemiManufacturingOrder")
              ?.getValue();

            const sSemiMaterial = oView
              .getModel("masterModel")
              .getProperty("/SemiProductionOrder").Material;
            const wasteIndex = [];

            aItems.forEach((item, index) => {
              if (item.OperationCode === "2") {
                item.RollSide = "";
                item.PackID = "";
                item.ManufacturingOrder = sManufacturingOrder;
                wasteIndex.push({ Item: item, Index: index });
              }
            });

            aItems = aItems.filter((item) => item.OperationCode !== "2");

            const total = aItems.length;
            const isOddTotal = total % 2 === 1;
            let iPackID = 1;
            let bBeginWith2 = false;
            let bBeginWith99 = false;

            for (let i = 0; i < total; i++) {
              const isLast = i === total - 1;
              const isOddPosition = (i + 1) % 2 === 1;
              const isFirst = i === 0;
              const isSecond = i === 1;
              if (isFirst && aItems[i].RollSide === "2") {
                bBeginWith2 = true;
              }

              if (isFirst && aItems[i].RollSide === "99") {
                bBeginWith99 = true;
              }

              aItems[i].RollSide =
                isFirst && aItems[i].RollSide === "2"
                  ? "2"
                  : bBeginWith2 && isSecond
                    ? "1"
                    : isOddPosition
                      ? "1"
                      : "2";

              //čitatelnejšie spraviŤ
              if (isLast) {
                aItems[i].RollSide =
                  isOddPosition && bBeginWith99
                    ? "99"
                    : isOddPosition
                      ? "1"
                      : "2";
              }
              /*   aItems[i].ManufacturingOrder = isLast
                ? isOddTotal
                  ? sSemiManufacturingOrder //posledné, nepárne
                  : sManufacturingOrder
                : aItems[i].ManufacturingOrder === sSemiManufacturingOrder
                ? sManufacturingOrder //nie je posledné a obsahuje polotovarovú zákazku
                : aItems[i].ManufacturingOrder; //nie je posledné  a neobsahuje polotovar

              aItems[i].SemiProduct = isLast
                ? isOddTotal
                  ? true
                  : false
                : aItems[i].SemiProduct === true
                ? false
                : aItems[i].SemiProduct;

              aItems[i].OperationCode = isLast
                ? isOddTotal
                  ? "4"
                  : "1"
                : aItems[i].SemiProduct === "4"
                ? "1"
                : aItems[i].SemiProduct; */

              const item = aItems[i];

              if (isLast) {
                const isSemi = isOddTotal;

                item.ManufacturingOrder = isSemi
                  ? sSemiManufacturingOrder
                  : sManufacturingOrder;
                //item.SemiProduct = isSemi;
                item.OperationCode = isSemi ? "4" : "1";
                item.FinalMaterial = isSemi
                  ? sSemiMaterial
                  : item.FinalMaterial;
              } else {
                if (item.ManufacturingOrder === sSemiManufacturingOrder) {
                  item.ManufacturingOrder = sManufacturingOrder;
                }

                /*    if (item.SemiProduct === true) {
                  item.SemiProduct = false;
                } */

                if (!item.OperationCode || item.OperationCode === "4") {
                  item.OperationCode = "1";
                }

                if (item.FinalMaterial === sSemiMaterial) {
                  item.FinalMaterial = sMaterial;
                }
              }

              aItems[i].PackID = isLast //je posledne
                ? isOddTotal // je nepárny
                  ? ""
                  : `${iPackID}` //je posledné takže netreba už zvyšovať
                : isOddPosition // nie je posledné pole a je nepárny  dám packID a nechám ho tak
                  ? `${iPackID}`
                  : `${iPackID++}`; // nie je posledné pole a je párny, takže pridam packID +

              /*  // ManufacturingOrder
              if (isLast) {
                aItems[i].ManufacturingOrder = isOddTotal
                  ? sSemiManufacturingOrder
                  : sManufacturingOrder;
              } else if (
                aItems[i].ManufacturingOrder === sSemiManufacturingOrder
              ) {
                aItems[i].ManufacturingOrder = sManufacturingOrder;
              }

              // SemiProduct
              if (isLast) {
                aItems[i].SemiProduct = isOddTotal;
              } else if (aItems[i].SemiProduct === true) {
                aItems[i].SemiProduct = false;
              }

              // PackID
              if (isLast) {
                aItems[i].PackID = isOddTotal ? "" : `${iPackID}`;
              } else {
                aItems[i].PackID = `${iPackID}`;
                if (!isOddPosition) {
                  iPackID++;
                }
              } */
            }

            wasteIndex
              .sort((a, b) => b.Index - a.Index)
              .forEach(({ Item, Index }) => {
                aItems.splice(Index, 0, Item);
              });
          }

          for (let i = 0; i < aItems.length; i++) {
            aItems[i].ArmNumber = `${i + 1}`;
          }
        },
        // =========================================================================================================================
        // Kliknutie na položku
        // =========================================================================================================================
        onRowPress(oEvent) {
          const oSelectedItem = oEvent.getParameter("listItem");
          const oContext = oSelectedItem.getBindingContext("masterModel");
          const sPath = oContext.getPath();
          this._selectedRowID = parseInt(sPath.split("/").pop(), 10);
        },
        // =========================================================================================================================
        // Výmaz položky
        // =========================================================================================================================
        deleteItem() {
          const oView = this._oView;
          const aItems = oView.getModel("masterModel").getProperty("/Items");
          if (aItems.length === 0) return;

          if (
            this._selectedRowID !== null &&
            this._selectedRowID !== undefined
          ) {
            aItems.splice(this._selectedRowID, 1);

            this.refreshItemData(aItems);

            oView.getModel("masterModel").setProperty("/Items", aItems);
          } else {
            this._oMessageHandler.addMessage(
              this._fnGetText("errChooseItem"),
              "E",
            );
          }
        },
        onDragStart(oEvent) {
          /*  const draggedItem = oEvent.getParameter("target");
        const dragSession = oEvent.getParameter("dragSession");

        // Napr. pridanie vlastného identifikátora do session
        dragSession.setComplexData(
          "draggedItemContext",
          draggedItem.getBindingContext("masterModel")
        ); */
        },
        // =========================================================================================================================
        // Zmena umiestnenia položky
        // =========================================================================================================================
        onDropItem(oEvent) {
          const oView = this._oView;
          const draggedItem = oEvent.getParameter("draggedControl");
          const droppedItem = oEvent.getParameter("droppedControl");

          const draggedCtx = draggedItem.getBindingContext("masterModel");
          const droppedCtx = droppedItem.getBindingContext("masterModel");

          const draggedIndex = draggedCtx.getPath().split("/").pop();
          const droppedIndex = droppedCtx.getPath().split("/").pop();

          const aItems = oView.getModel("masterModel").getProperty("/Items");

          // Presun z draggedIndex na droppedIndex
          const [moved] = aItems.splice(draggedIndex, 1);
          aItems.splice(droppedIndex, 0, moved);

          this.refreshItemData(aItems);

          oView.getModel("masterModel").setProperty("/Items", aItems);
        },
        // =========================================================================================================================
        // Kontrola všetkých vstupných údajov
        // =========================================================================================================================
        checkAll() {
          const oView = this._oView;
          const oMasterModelData = oView.getModel("masterModel").getData();
          const { Items, Orders } = oMasterModelData;
          let bErr = false;

          /* if (Items.length === 0) {
            this._oMessageHandler.addMessage(
              this._fnGetText("errItemMiss"),
              "E"
            );
            bErr = true;
          }
          if (Object.keys(BatchInfo).length === 0) {
            this._oMessageHandler.addMessage(
              this._fnGetText("errChargMiss"),
              "E"
            );
            bErr = true;
          }

          if (Orders.length === 0) {
            this._oMessageHandler.addMessage(
              this._fnGetText("errOrderMiss"),
              "E"
            );
            bErr = true;
          }
          if (bErr) {
            this._oMessageHandler.show();
            return true;
          } */

          const checkResult = this.checkItem(Items);

          oView.getModel("masterModel").setProperty("/Items", Items);

          return checkResult.Error;
        },
        // =========================================================================================================================
        // Kontrola jednotlivých položiek
        // =========================================================================================================================
        checkItem(aItems) {
          const oView = this._oView;
          const sErr = "err";
          const sSuccess = "success";

          const isMetalized = oView
            .getModel("masterModel")
            .getProperty("/IsMetalized");

          const aHandlingUnit = oView
            .getModel("handlingUnitModel")
            .getData().HandlingUnit;

          const aLocalHU = aHandlingUnit.map((item) => ({ ...item }));

          const oTubeShellInfo = oView
            .getModel("tubeShellModel")
            .getProperty("/TubeShellInfo");

          let iTubeShellCount = parseInt(
            oTubeShellInfo.MatlWrhsStkQtyInMatlBaseUnit,
            10,
          );

          if (aItems.length > iTubeShellCount) {
            //potrebné zmeniť dutinku
            this._oMessageHandler.addMessage(
              `Šarža ${oTubeShellInfo.Batch} dutinky nemá dostatočný počet kusov.\nZvoľte prosím inú šaržu.`,
              "E",
            );
          }

          const keysToCheckInitial = [
            "Quantity",
            "OperationCode",
            "RollLength",
            //"Rupture1",
            //"Rupture2",
            //"HandlingUnit",
            //"RollWidth",
          ];

          const ruptures = ["Rupture1", "Rupture2"];

          if (!isMetalized) {
            for (const [i, item] of aItems.entries()) {
              item.itemStyle = {};

              //kontrola na prázdne hodnoty
              for (const key of keysToCheckInitial) {
                if (!item[key]) {
                  item.itemStyle[key] = sErr;
                  const colName = this._fnGetText(key);
                  this._oMessageHandler.addMessage(
                    this._fnGetText("err_value_miss", [colName, i + 1]),
                    "E",
                  );
                } else {
                  item.itemStyle[key] = sSuccess;
                }
              }
              //HU kontrola export
              if (item.OperationCode === "1") {
                if (!item.HandlingUnit || item.HandlingUnit === "") {
                  const colName = this._fnGetText(key);
                  item.itemStyle["HandlingUnit"] = sErr;
                  (this._fnGetText("err_value_miss", [colName, i + 1]), "E");
                }
              }

              //kontrola ná dlžku návinu voči max. dlžke návinu
              item.itemStyle["ReelLength"] =
                item.ReelLength > item.T_ReelLength ? sErr : sSuccess;
              item.itemStyle["MassThickness"] =
                item.MassThickness < 0 ? sErr : sSuccess;

              // Kontrola na balenie (Packaging)
              if (item.Packaging === "X" || item.Packaging === "K") {
                if (item.OperationCode !== item.OperationCodeWaste) {
                  if (item.Sample === "S") {
                    // TODO: Volanie tab zpp_rez_001 a uloženie ls_paleta
                  }

                  if (
                    !item.HandlingUnit ||
                    item.Sample === "S" /* && ls_paleta.sample !== "X" */
                  ) {
                    // TODO: chýbajúca logika
                  } else {
                    // TODO: chýbajúca logika
                  }
                }
              }

              // Kontrola kapacity HandlingUnit
              const index = aLocalHU.findIndex(
                (unit) => unit.HandlingUnitExternalID === item.HandlingUnit,
              );

              if (index > -1) {
                const hu = aLocalHU[index];

                const capacity = parseInt(hu.Capacity, 10);
                const rollCount = parseInt(hu.RollCount, 10);

                if (rollCount < capacity) {
                  hu.RollCount = rollCount + 1; // reálne zvýšenie počtu
                  item.EWMStorageBinOUT = hu.StorageBin;
                  item.EWMStorageTypeOUT = hu.StorageType;
                  item.EWMWarehouse = hu.Warehouse;
                } else {
                  // Kapacita plná – označiť chybu a pridať správu
                  item.itemStyle["HandlingUnit"] = sErr;
                  this._oMessageHandler.addMessage(
                    this._fnGetText("err_full_capacity", [item.HandlingUnit]),
                    "E",
                  );
                }
              }

              // Kontrola prietrhov (len ak nie je rupture)
              /*      if (!item.IsRupture) {
              //zmeniť
              for (const key of ruptures) {
                const val = item[key];
                const lengthMax = item.T_LengthOfReel;
                const length = item.LengthOfReel;

                const isError =
                  val > lengthMax || val < 0 || (length > 0 && val > length);
                item.itemStyle[key] = isError ? sErr : sSuccess;
              }
            } */

              // Kontrola zhodnosti OperationCode a typu materiálu
              const mat = item.Material;
              const op = item.OperationCode;
              if (item.itemStyle.OperationCode === "success") {
                //zmeniť
                item.itemStyle["OperationCode"] =
                  (op === 1 && mat !== "FERT") || (op === 4 && mat !== "HALB")
                    ? sErr
                    : sSuccess;
              }

              //Kontrola dostatočný počet dutiniek
              /*   --iTubeShellCount;
            if (iTubeShellCount) {
              this._oMessageHandler.addMessage(
                this._fnGetText("Nedostatočný počet dutiniek"),
                "E"
              );
            } */
            }
          }

          //dorobiť funkcionalitu na pridanie handling unity ak bola chyba
          /*   let emptyHU;
          if (aItemsWithFullHU.length > 0)
            emptyHU = aLocalHU.filterIndex((HU) => {
              HU.Capacity < HU.RollCount;
            });

          for (const item of aItemsWithFullHU) {
            for (const empt of emptyHU){
              
            }
          } */

          if (isMetalized) {
            // Nájdeme HU, ktoré majú voľnú kapacitu
            const aEmptyHU = aLocalHU.filter(
              (hu) => hu.Capacity > hu.RollCount,
            );

            if (aEmptyHU.length > 0) {
              // Pre každý prázdny item priraď HU s voľnou kapacitou, okrem odpadu a polotovaru
              for (let item of aItems) {
                if (item.OperationCode === "2" || item.OperationCode === "4")
                  continue;
                if (!item.HandlingUnit || item.HandlingUnit === "") {
                  let found = false;
                  for (let hu of aEmptyHU) {
                    if (hu.RollCount < hu.Capacity) {
                      item.HandlingUnit = hu.HandlingUnitExternalID;
                      hu.RollCount += 1;
                      found = true;
                      break;
                    }
                  }

                  // Ak sa nenašlo žiadne voľné HU
                  if (!found) {
                    // napr. zobraz chybové hlásenie alebo loguj
                    this._oMessageHandler.addMessage(
                      "Žiadna paleta nie je voľná",
                      "E",
                    );
                  }
                }
              }
            } else {
              this._oMessageHandler.addMessage(
                "Žiadna paleta nie je voľná",
                "E",
              );
            }
          }

          const bError = this._oMessageHandler.hasErrors();

          return { Items: aItems, Error: bError };
        },
      },
    );
  },
);
