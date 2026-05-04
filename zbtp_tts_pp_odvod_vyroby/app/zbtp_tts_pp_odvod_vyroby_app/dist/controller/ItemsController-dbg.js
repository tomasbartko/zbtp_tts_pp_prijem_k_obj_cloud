sap.ui.define(
  ["sap/ui/base/ManagedObject", "sap/ui/model/json/JSONModel"],
  function (ManagedObject, JSONModel) {
    "use strict";

    return ManagedObject.extend(
      "zbtpttsppodvodvyrobyapp.controller.ItemsController",
      {
        constructor: function (oCallerController) {
          this.oCallerController = oCallerController;
          this._oView = oCallerController.getView();
          this._oMessageHandler = oCallerController._oMessageHandler;
          this._fnGetText = oCallerController.getText.bind(oCallerController);
          this._sFragment = "zbtpttsppodvodvyrobyapp.view.fragments.ItemsTab";
          this._oComponent = oCallerController.getOwnerComponent();
          this._oBaseModel = oCallerController
            .getOwnerComponent()
            .getBaseModel();
        },

        // =========================================================================================================================
        // Vytvorenie položiek a hlavičky
        // =========================================================================================================================
        async createItems() {
          const oView = this._oView;
          const iItemCount = parseInt(
            oView.byId("inputItemCount").getValue(),
            10,
          );

          const inputOrder = oView.byId("inputManufacturingOrder").getValue();

          const oMasterModelData = oView.getModel("masterModel").getData();
          const { ShiftLog, Items, Orders, SemiProductionOrder, IsMetalized } =
            oMasterModelData;

          const aProductionOrder = oView
            .getModel("masterModel")
            .getProperty("/ProductionOrder");

          const primaryOrder = aProductionOrder[0];

          let ProductionOrder = aProductionOrder.find(
            (order) => order.ManufacturingOrder === inputOrder,
          );

          // Ak ešte neexistuje
          if (!ProductionOrder) {
            if (IsMetalized) return;

            await this.oCallerController.onEnterProductionOrder();

            const aProductionOrder = oView
              .getModel("masterModel")
              .getProperty("/ProductionOrder");

            ProductionOrder = aProductionOrder.find(
              (order) => order.ManufacturingOrder === inputOrder,
            );
          }

          if (!ProductionOrder) return;

          /*           const oTubeShellInfo = oView
            .getModel("tubeShellModel")
            .getProperty("/TubeShellInfo"); */

          const romanToNumber = {
            "I.": "1",
            "II.": "2",
            "III.": "3",
          };

          ShiftLog.ShiftChange = romanToNumber[ShiftLog.ShiftChange];
          let Head = oMasterModelData.Head;

          const sShiftLog = oView.byId("txtShiftLog").getText();
          if (!sShiftLog) {
            this._oMessageHandler.addMessage(
              this._fnGetText("Zadaj obsluhu"),
              "E",
            );
            return;
          }

          const BatchInfo = oView
            .getModel("batchModel")
            .getProperty("/BatchInfo");

          if (Object.keys(ProductionOrder).length === 0) {
            this._oMessageHandler.addMessage(
              this._fnGetText("Zadaj vyrobnú zakázku"),
              "E",
            );
            return;
          }

          if (IsMetalized && Object.keys(SemiProductionOrder).length === 0) {
            this._oMessageHandler.addMessage(
              this._fnGetText("errSemiProdOrderMiss"),
              "E",
            );
            return;
          }

          if (isNaN(iItemCount) || iItemCount <= 0) {
            this._oMessageHandler.addMessage(
              this._fnGetText("errItemCount"),
              "E",
            );
            return;
          }

          if (Object.keys(BatchInfo).length === 0) {
            this._oMessageHandler.addMessage(
              this._fnGetText("Výber zakladný valec"),
              "E",
            );
            return;
          }

          /*     if (Object.keys(oTubeShellInfo).length === 0) {
            this._oMessageHandler.addMessage(
              this._fnGetText("Vyber dutinku"), //zmeniť na TubeShell
              "E"
            );
            return;
          } */

          // Oprava 18.2.2026 - širka ľavého okraja a odpad môžu byť už vyplnené dopredu
          if (Object.keys(Head).length < 5) {
            Head = this._oBaseModel.createHead(
              ShiftLog,
              BatchInfo,
              ProductionOrder,
              Head,
            );
          }

          const aOrdersToAdd = [
            {
              order: ProductionOrder,
            },
          ];
          //Ak metalíza
          if (IsMetalized && SemiProductionOrder) {
            aOrdersToAdd.push({
              order: SemiProductionOrder,
            });
          }

          aOrdersToAdd.forEach(({ order }) => {
            const bExists = Orders.some(
              (item) => item.ManufacturingOrder === order.ManufacturingOrder,
            );

            if (!bExists) {
              Orders.push(this._oBaseModel.createOrder(order));
            }
          });

          let iArmNumber = Items.length || 0;
          for (let i = 0; i < iItemCount; i++) {
            Items.push(
              this._oBaseModel.createItem(
                iArmNumber,
                ProductionOrder,
                BatchInfo,
                Head,
              ),
            );
          }

          // Nastavenie RollSide možnosti  ZREZ_SIRKA_STRED aj v ZREZ_SIRKA_OKRAJ
          const sirkaStred =
            ProductionOrder.FinalMaterialClassAtr?.ZREZ_SIRKA_STRED;

          const sirkaOkraj =
            ProductionOrder.FinalMaterialClassAtr?.ZREZ_SIRKA_OKRAJ;

          let rollSideOption = [{ key: "", text: "" }];

          if (!sirkaStred && !sirkaOkraj) {
            rollSideOption.push(
              { key: "L", text: "L" },
              { key: "P", text: "P" },
              { key: "S", text: "S" },
            );
          } else if (sirkaStred && sirkaOkraj) {
            rollSideOption.push(
              { key: "L", text: "L" },
              { key: "P", text: "P" },
            );
          } else if (sirkaStred) {
            rollSideOption.push({ key: "S", text: "S" });
          } else {
            rollSideOption.push(
              { key: "L", text: "L" },
              { key: "P", text: "P" },
            );
          }

          this.refreshItemData(Items);

          oView.getModel("masterModel").setProperty("/Head", Head);
          oView.getModel("masterModel").setProperty("/Orders", Orders);
          oView.getModel("masterModel").setProperty("/Items", Items);
          oView
            .getModel("masterModel")
            .setProperty("/RollSideOption", rollSideOption);
        },

        sortItems(aFinalItems, sMaxDifference) {
          const aItemsSorted = [...aFinalItems].sort(
            (a, b) => Number(a.ArmNumber) - Number(b.ArmNumber),
          );

          const result = [];
          const remaining = [...aItemsSorted];

          while (remaining.length > 0) {
            // začni novú sekvenciu
            let lastItem = remaining.shift();
            result.push(lastItem);

            let found;

            do {
              found = false;

              for (let i = 0; i < remaining.length; i++) {
                const currentItem = remaining[i];

                const lengthDiff = Math.abs(
                  Number(currentItem.Length) - Number(lastItem.Length),
                );

                const isNextArm =
                  Number(currentItem.ArmNumber) ===
                  Number(lastItem.ArmNumber) + 1;

                if (isNextArm && lengthDiff <= sMaxDifference) {
                  result.push(currentItem);
                  lastItem = currentItem;
                  remaining.splice(i, 1);
                  found = true;
                  break;
                }
              }
            } while (found);
          }

          return result;
        },

        // =========================================================================================================================
        // Refresh dát v položkách - číslo ramena, Ľ/P strana, polotovar a pod.
        // =========================================================================================================================
        refreshItemData(aItems) {
          const oView = this._oView;
          const isMetalized = oView
            .getModel("masterModel")
            .getProperty("/IsMetalized");

          const aProductionOrder = oView
            .getModel("masterModel")
            .getProperty("/ProductionOrder");

          const aHandlingUnit = oView
            .getModel("handlingUnitModel")
            .getProperty("/HandlingUnit");

          const oMachine = oView
            .getModel("masterModel")
            .getProperty("/ShiftLog/Machine");

          const oProductionOrder = aProductionOrder[0];

          const sManufacturingOrder = oProductionOrder.ManufacturingOrder;
          const sMaterial = oProductionOrder.Material;
          const sProductType = oProductionOrder.ProductType;

          const oSemiProductionOrder = isMetalized
            ? aProductionOrder.find((order) => order.ProductType === "HALB")
            : null;
          const sSemiManufacturingOrder = oSemiProductionOrder
            ? oSemiProductionOrder.ManufacturingOrder
            : "";

          //const { Batches, BatchInfo } = oView.getModel("batchModel").getData();

          /*     const sBatch = BatchInfo.Batch;

          const sSemiBatch = Batches.find(
            (item) =>
              !item.InventorySpecialStockType &&
              item.EWMStorageBin === BatchInfo.EWMStorageBin,
          )?.Batch; */

          const sSemiMaterial = oSemiProductionOrder?.Material;
          const sSemiProductType = oSemiProductionOrder?.ProductType;

          /*   const oCompWaste = oProductionOrder.to_ProductionOrderComponent.find(
            (item) =>
              item.TRIEDIACI_POJEM.includes("ODP")
          ); */

          const sWasteMaterial = isMetalized ? "100001917" : "100000134";
          const sWasteProductType = "ROH";
          const sMaxDifference = Number(
            oProductionOrder.FinalMaterialClassAtr.ZREZ_PACK_DLZKAK_ROZ,
          );

          if (isMetalized) {
            const nItemInPack = Number(
              oProductionOrder.FinalMaterialClassAtr.ZREZ_PACK_KOTUC,
            );

            if (!nItemInPack) {
              this._oMessageHandler.addMessage(
                this._fnGetText("V klasifikácií sa nenachádza veľkosť PACKu"),
                "E",
              );
              return;
            }

            aItems.forEach((item, index) => {
              if (item.OperationCode === "2") {
                item.FinalMaterial = sWasteMaterial;
                item.FinalMaterialType = sWasteProductType;
                item.ManufacturingOrder = sManufacturingOrder;
                item.ArmNumber = "";
              }

              // otvorené packy vymaz aj palety
              if (Number(item.PackID) > 1000) {
                item.HandlingUnit = "";
              }
              item.PackID = "";
            });

            let previousSide = aItems[0]?.RollSide;

            if (previousSide) {
              for (let i = 1; i < aItems.length; i++) {
                if (aItems[0].RollSide === "S") {
                  aItems[i].RollSide = "S";
                } else {
                  if (previousSide === "L") {
                    aItems[i].RollSide = "P";
                  } else {
                    aItems[i].RollSide = "L";
                  }
                }

                previousSide = aItems[i].RollSide;
              }

              if (aItems[0].RollSide !== "S") {
                let availableLeft = aItems.filter(
                  (i) =>
                    !i.PackID &&
                    i.OperationCode !== "2" &&
                    !i.SemiProduct &&
                    i.RollSide === "L",
                ).length;
                let availableRight = aItems.filter(
                  (i) =>
                    !i.PackID &&
                    i.OperationCode !== "2" &&
                    !i.SemiProduct &&
                    i.RollSide === "P",
                ).length;

                // kontrola či sa dá spraviť aspoň jeden pack
                if (
                  availableLeft < nItemInPack / 2 ||
                  availableRight < nItemInPack / 2
                ) {
                } else {
                  let iPackID = 1;
                  let packsRemaining = true;

                  while (packsRemaining) {
                    let currentPack = { PackID: iPackID, Left: [], Right: [] };
                    //let packFilled = false;

                    let aFinalItems = aItems.filter(
                      (i) =>
                        !i.PackID && i.OperationCode !== "2" && !i.SemiProduct,
                    );

                    // Zbavím sa takých čo nikdy nebudu mať pár
                    const aItemsSorted = aFinalItems.filter(
                      (item, index, arr) => {
                        const current = Number(item.RollLength);

                        return arr.some((other, otherIndex) => {
                          if (index === otherIndex) return false;

                          const otherLength = Number(other.RollLength);
                          return (
                            Math.abs(current - otherLength) <= sMaxDifference
                          );
                        });
                      },
                    );

                    /*        let aItemsSorted = aFinalItems.some((i) => !i.RollLength)
                      ? aFinalItems
                      : this.sortItems(aFinalItems, sMaxDifference); */

                    let remainingLeft = [],
                      remainingRight = [];
                    for (const item of aItemsSorted) {
                      // priraď položku podľa RollSide, len ak je miesto pre danú stranu
                      remainingLeft = aItems.filter(
                        (i) =>
                          !i.PackID &&
                          !i.SemiProduct &&
                          i.OperationCode !== "2" &&
                          i.RollSide === "L",
                      );

                      remainingRight = aItems.filter(
                        (i) =>
                          !i.PackID &&
                          !i.SemiProduct &&
                          i.OperationCode !== "2" &&
                          i.RollSide === "P",
                      );

                      // Najvačšie a nejmenšie z PACKU
                      const aRolllengths = [
                        ...currentPack.Left.map((i) => Number(i.RollLength)),
                        ...currentPack.Right.map((i) => Number(i.RollLength)),
                      ];
                      let isWithinLimit = true;
                      if (aRolllengths.length) {
                        const min = Math.min(...aRolllengths);
                        const max = Math.max(...aRolllengths);

                        const diffMin = Math.abs(min - item.RollLength);
                        const diffMax = Math.abs(max - item.RollLength);

                        isWithinLimit =
                          diffMin <= sMaxDifference &&
                          diffMax <= sMaxDifference;
                      }
                      // Ak je pack plný + nemám dosť ľavých a pravých
                      if (
                        currentPack.Left.length + currentPack.Right.length ===
                        nItemInPack
                      ) {
                        // Ostali
                        /*          if (
                          remainingLeft.length >= nItemInPack / 2 &&
                          remainingRight.length >= nItemInPack / 2
                        ) {
                          packFilled = true;
                          break;
                        }

                        packFilled = false; */
                        break;
                      }
                      if (
                        item.RollSide === "L" &&
                        currentPack.Left.length < nItemInPack / 2 &&
                        isWithinLimit
                      ) {
                        currentPack.Left.push(item);
                        item.PackID = iPackID;
                      } else if (
                        item.RollSide === "P" &&
                        currentPack.Right.length < nItemInPack / 2 &&
                        isWithinLimit
                      ) {
                        currentPack.Right.push(item);
                        item.PackID = iPackID;
                      }
                    }

                    if (
                      remainingLeft.length >= nItemInPack / 2 &&
                      remainingRight.length >= nItemInPack / 2
                    ) {
                      iPackID++;
                    } else {
                      packsRemaining = false;
                    }

                    /*   if (packFilled) {
                      iPackID++;
                    } else {
                      // už sa nedá vytvoriť ďalší úplný pack
                      packsRemaining = false;
                    } */
                  }
                }
              } else {
                let availableS = aItems.filter(
                  (i) =>
                    !i.PackID &&
                    !i.SemiProduct &&
                    i.OperationCode !== "2" &&
                    i.RollSide === "S",
                );

                if (availableS.length < nItemInPack) {
                  // nedá sa spraviť ani jeden pack
                } else {
                  let iPackID = 1;
                  let packsRemaining = true;

                  while (packsRemaining) {
                    let currentPack = { PackID: iPackID, Count: [] };
                    //let packFilled = false;

                    let aItemsFilter = aItems.filter(
                      (i) =>
                        !i.PackID &&
                        !i.SemiProduct &&
                        i.OperationCode !== "2" &&
                        i.RollSide === "S",
                    );
                    const aItemsSorted = aItemsFilter.filter(
                      (item, index, arr) => {
                        const current = Number(item.RollLength);

                        return arr.some((other, otherIndex) => {
                          if (index === otherIndex) return false;

                          const otherLength = Number(other.RollLength);
                          return (
                            Math.abs(current - otherLength) <= sMaxDifference
                          );
                        });
                      },
                    );
                    let remainingS = [];
                    for (const item of aItemsSorted) {
                      remainingS = aItems.filter(
                        (i) =>
                          !i.PackID &&
                          !i.SemiProduct &&
                          i.OperationCode !== "2" &&
                          i.RollSide === "S",
                      );

                      // Najvačšie a nejmenšie z PACKU
                      const aRolllengths = currentPack.Count.map((i) =>
                        Number(i.RollLength),
                      );
                      let isWithinLimit = true;
                      if (aRolllengths.length) {
                        const min = Math.min(...aRolllengths);
                        const max = Math.max(...aRolllengths);

                        const diffMin = Math.abs(min - item.RollLength);
                        const diffMax = Math.abs(max - item.RollLength);

                        isWithinLimit =
                          diffMin <= sMaxDifference &&
                          diffMax <= sMaxDifference;
                      }

                      if (currentPack.Count.length === nItemInPack) {
                        /*       if (remainingS.length >= nItemInPack) {
                          packFilled = true;
                          break;
                        }
                        packFilled = false; */
                        break;
                      }

                      if (
                        item.RollSide === "S" &&
                        currentPack.Count.length < nItemInPack &&
                        isWithinLimit
                      ) {
                        currentPack.Count.push(item);
                        item.PackID = iPackID;
                      }
                    }

                    if (remainingS.length >= nItemInPack) {
                      iPackID++;
                    } else {
                      packsRemaining = false;
                    }

                    /* if (packFilled) {
                      iPackID++;
                    } else {
                      packsRemaining = false;
                    } */
                  }
                }
              }
            }

            if (nItemInPack > 2) {
              // Mám vôbec polotovar?
              /*               const aSemiProduct = aItems.filter(
                (item) => !item.SemiProduct && item.OperationCode === "4",
              ); */

              const LSemi = aItems.filter(
                (item) =>
                  !item.PackID && item.RollSide === "L" && !item.SemiProduct,
              );

              const PSemi = aItems.filter(
                (item) =>
                  !item.PackID && item.RollSide === "P" && !item.SemiProduct,
              );

              const SSemi = aItems.filter(
                (item) =>
                  !item.PackID && item.RollSide === "S" && !item.SemiProduct,
              );

              // Rezervované packy
              const aReservedHU = aHandlingUnit
                .filter(
                  (hu) =>
                    hu.StorageBin === oMachine.EWMStorageBinOUT &&
                    hu.CuttingWorkstation === oMachine.ENGID,
                )
                .map((hu) => structuredClone(hu));

              // Ak nenájdem paletu
              const openPacks = [];
              if (aReservedHU.length) {
                for (const oHU of aReservedHU) {
                  const aHUPacks = oHU.PalletPacks || [];

                  // Prejdem packy na palete
                  for (const oPack of aHUPacks) {
                    if (oPack._HandlingUnitItem.length < nItemInPack) {
                      oPack.nItemInPack = oPack._HandlingUnitItem.length;
                      openPacks.push(oPack);
                    }
                  }
                }
              }

              if (SSemi.length > 1) {
                // Iterujeme po pároch (i += 2)
                for (let i = 0; i + 1 < SSemi.length; i += 2) {
                  const oFirst = SSemi[i];
                  const oSecond = SSemi[i + 1];

                  const refreshOpenPacks = openPacks.filter(
                    (o) => o.nItemInPack < nItemInPack,
                  );

                  if (refreshOpenPacks.length) {
                    const oPack = refreshOpenPacks[0];

                    oFirst.PackID = oPack.HandlingUnitExternalID;
                    oSecond.PackID = oPack.HandlingUnitExternalID;

                    oFirst.HandlingUnit =
                      oPack.ParentHandlingUnitNumber || oFirst.HandlingUnit;
                    oSecond.HandlingUnit =
                      oPack.ParentHandlingUnitNumber || oSecond.HandlingUnit;

                    oPack.nItemInPack += 2;
                  } else {
                    // Kvoli
                    const maxPackID = aItems
                      .map((item) => Number(item.PackID))
                      .filter((id) => id < 1000)
                      .reduce((max, id) => (id > max ? id : max), 0);

                    const newPackID = maxPackID + 1;

                    oFirst.PackID = newPackID;
                    oSecond.PackID = newPackID;

                    openPacks.push({
                      PackID: newPackID,
                      nItemInPack: 2,
                      HandlingUnitExternalID: newPackID,
                      ParentHandlingUnitNumber: "",
                    });
                  }
                }
              }

              if (LSemi.length >= 1 && PSemi.length >= 1) {
                const nPairs = Math.min(LSemi.length, PSemi.length);

                for (let i = 0; i < nPairs; i++) {
                  const oL = LSemi[i];
                  const oP = PSemi[i];

                  const refreshOpenPacks = openPacks.filter(
                    (o) => o.nItemInPack < nItemInPack,
                  );

                  if (refreshOpenPacks.length) {
                    const oPack = refreshOpenPacks[0];

                    oL.PackID = oPack.HandlingUnitExternalID;
                    oP.PackID = oPack.HandlingUnitExternalID;

                    oL.HandlingUnit =
                      oPack.ParentHandlingUnitNumber || oL.HandlingUnit;
                    oP.HandlingUnit =
                      oPack.ParentHandlingUnitNumber || oP.HandlingUnit;

                    oPack.nItemInPack += 2;
                  } else {
                    const maxPackID = aItems
                      .map((item) => Number(item.PackID))
                      .filter((id) => id < 1000)
                      .reduce((max, id) => (id > max ? id : max), 0);

                    const newPackID = maxPackID + 1;

                    oL.PackID = newPackID;
                    oP.PackID = newPackID;

                    openPacks.push({
                      PackID: newPackID,
                      nItemInPack: 2,
                      HandlingUnitExternalID: newPackID,
                      ParentHandlingUnitNumber: "",
                    });
                  }
                }
              }
            }

            for (const item of aItems.filter((item) => !item.SemiProduct)) {
              item.PackID = String(item.PackID || "");

              if (item.OperationCode === "2") continue;

              if (item.PackID) {
                if (item.OperationCode !== "1") {
                  item.FinalBatch = "";
                  item.ControlBatchID = "";
                }
                item.OperationCode = "1";
                item.ManufacturingOrder = sManufacturingOrder;
                item.FinalMaterial = sMaterial;
                item.FinalMaterialType = sProductType;
                //item.HandlingUnit = "";
                //item.Control;
              } else {
                if (item.OperationCode !== "4") {
                  item.FinalBatch = "";
                  item.ControlBatchID = "";
                }
                item.OperationCode = "4";
                item.ManufacturingOrder = sSemiManufacturingOrder;
                item.FinalMaterial = sSemiMaterial;
                item.FinalMaterialType = sSemiProductType;
                item.PackID = "";
                item.HandlingUnit = "";
              }
            }

            for (const item of aItems.filter((item) => item.SemiProduct)) {
              if (item.OperationCode !== "4") {
                item.FinalBatch = "";
                item.ControlBatchID = "";
              }
              item.OperationCode = "4";
              item.ManufacturingOrder = sSemiManufacturingOrder;
              item.FinalMaterial = sSemiMaterial;
              item.FinalMaterialType = sSemiProductType;
              item.PackID = "";
              item.HandlingUnit = "";
            }

            for (let i = 0; i < aItems.length; i++) {
              aItems[i].ArmNumber = `${i + 1}`;

              aItems[i].ManufacturingOrder =
                aItems[i].OperationCode === "4"
                  ? sSemiManufacturingOrder
                  : sManufacturingOrder;

              aItems[i].RollWidth =
                oProductionOrder.FinalMaterialClassAtr.ZREZ_SIRKA ||
                oProductionOrder.FinalMaterialClassAtr.SIRKA;
            }
            //}
          } else {
            aItems.forEach((item, index) => {
              if (item.OperationCode === "2") {
                item.FinalMaterial = sWasteMaterial;
                item.FinalMaterialType = sWasteProductType;
              } else {
                // Najsť podľa zak. material ak ide o final, polot.
                const oProdOrder = aProductionOrder.find(
                  (order) =>
                    order.ManufacturingOrder === item.ManufacturingOrder,
                );
                item.FinalMaterial = oProdOrder.Material;
                item.FinalMaterialType = oProdOrder.ProductType;
                item.RollWidth =
                  item.RollWidth ||
                  oProdOrder.FinalMaterialClassAtr.ZREZ_SIRKA ||
                  oProdOrder.FinalMaterialClassAtr.SIRKA ||
                  0.0;
              }
            });

            for (let i = 0; i < aItems.length; i++) {
              aItems[i].ArmNumber = `${i + 1}`;
            }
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

          return this._selectedRowID;
        },
        // =========================================================================================================================
        // Výmaz položky
        // =========================================================================================================================
        deleteItem() {
          const oView = this._oView;
          const oModel = oView.getModel("masterModel");
          const isMetalized = oModel.getProperty("/IsMetalized");
          const aItems = oModel.getProperty("/Items");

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
              this._fnGetText("Kotúčik nebol vybraný"),
              "E",
            );
          }

          if (isMetalized) return; //Ak modifikovali ručne zákazku a item sa vymazal

          let aOrders = oModel.getProperty("/Orders");

          if (!aOrders.length || aOrders.length === 1) return;

          //v prípade že zmizne item, kde definovali
          const oItemOrders = new Set(
            aItems.map((item) => item.ManufacturingOrder),
          );

          aOrders = aOrders.filter((order) =>
            oItemOrders.has(order.ManufacturingOrder),
          );

          oModel.setProperty("/Orders", aOrders);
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
        async checkAll() {
          const oView = this._oView;
          const { Items, Orders, Head } = oView
            .getModel("masterModel")
            .getData();

          // Zakladné kontroly
          if (!Orders.length)
            this._oMessageHandler.addMessage(
              this._fnGetText("errOrderMiss"),
              "E",
            );

          /*        if (!Object.keys(TubeShellInfo).length)
            this._oMessageHandler.addMessage(
              this._fnGetText("errTubeShellMiss"),
              "E"
            ); */

          if (!Items.length)
            this._oMessageHandler.addMessage(
              this._fnGetText("errItemMiss"),
              "E",
            );

          // Kontrola zvyškového množstva na vstupnom valci
          this.calculateLeftoverQuantity();

          // Kontrola zvyškový návin, nakoniec je potreba
          this.calculateLeftoverRollLength();

          // Kontrola celkove - prijate množstvo vs. množstvo v odvode
          this.checkOrderQuantity(Orders, Items);

          // Kontrola celkove - prijate množstvo vs. množstvo v odvode
          this.checkItemWidth(Head, Items);

          // Kontroly a výpočty atributov
          await this.autoFill(Items);
          //if (!this._oMessageHandler.hasErrors()) {
          // Kontrola položiek
          this.checkItem(Items, Orders);
          //}

          this.refreshItemData(Items);

          oView.getModel("masterModel").setProperty("/Items", Items);
        },
        // =========================================================================================================================
        // Kontrola jednotlivých položiek
        // =========================================================================================================================
        checkItem(aItems, aOrders) {
          const oView = this._oView;
          const sErr = "err";
          const sSuccess = "success";

          const isMetalized = oView
            .getModel("masterModel")
            .getProperty("/IsMetalized");

          const aHandlingUnit = oView
            .getModel("handlingUnitModel")
            .getProperty("/HandlingUnit");

          const { TubeShellInfo, TubeShells } = oView
            .getModel("tubeShellModel")
            .getData();

          const oBatchInfo = oView
            .getModel("batchModel")
            .getProperty("/BatchInfo");

          const oMachine = oView
            .getModel("masterModel")
            .getProperty("/ShiftLog/Machine");

          const aProductionOrder = oView
            .getModel("masterModel")
            .getProperty("/ProductionOrder");

          const aLocalHU = aHandlingUnit; //.map((item) => ({ ...item }));

          /*   let iTubeShellCount = parseInt(
            TubeShellInfo.MatlWrhsStkQtyInMatlBaseUnit,
            10
          ); */

          //===========================================================================================================
          //Dutinky ešte premyslieť
          /*   const iItemsCount = aItems.filter(
            (item) => item.OperationCode !== "2"
          ).length; */

          // Všetky kotúča majú mať dutinky aj pre odpad
          //const iItemsCount = aItems.length;

          //Prvé koliečko by takto šlo ale ďalšie už bude problém skontrolovať ak bude viacero dutiniek
          /*  if (iItemsCount > iTubeShellCount) {
            //potrebné zmeniť dutinku
            for (const item of aItems) {
              if (iTubeShellCount > 0) {
                --iTubeShellCount;
              } else {
                item.TubeShellBatch = "";
              }
            }

            //pre všetky, ktoré položky, ktoré nie sú odpad
            const aItemsWithOutTubeShell = aItems.filter(
              (item) => !item.TubeShellBatch // && item.OperationCode !== "2"
            );

            if (!aItemsWithOutTubeShell.length) {
              const freeTubeShell = TubeShells.find(
                (tubeShell) =>
                  tubeShell.MatlWrhsStkQtyInMatlBaseUnit > iItemsCount
              );
              for (const item of aItemsWithOutTubeShell) {
                item.TubeShellBatch = freeTubeShell.Batch;

                this._oMessageHandler.addMessage(
                  this._fnGetText(
                    `Šarža ${TubeShellInfo.Batch} dutinky nemá dostatočný počet kusov.\nBola zvolená iná šarža ${freeTubeShell.Batch} pre kotúč s č.ramena ${item.ArmNumber}`
                  ),
                  "W"
                );
              }
            }
          } */

          // automaticky vloži dutinku, neskor aj kontroly na skladove miesto a preskladnovanie
          /*    for (const item of aItems) {
            const freeTubeShell = TubeShells.find(
              (tubeShell) =>
                tubeShell.MatlWrhsStkQtyInMatlBaseUnit > 0 &&
                tubeShell.EWMStorageBin === oMachine.EWMStorageBinIN
            ); //       tubeShell.EntitledToDisposeParty

            if (freeTubeShell) {
              item.TubeShellBatch = freeTubeShell.Batch;
            }
          } */

          //===========================================================================================================
          //Automatické doplnenie HU

          // Ak sa nemá baliť iba nastavím všade
          const bPackaging = aOrders.some((order) => order.Packaging);

          /*    if (!bPackaging) {
            for (const item of aItems) {
              item.EWMStorageBinOUT = oMachine.EWMStorageBinOUT;
              item.EWMStorageTypeOUT = oMachine.EWMStorageTypeOUT;
              item.EWMWarehouse = oMachine.EWMWarehouse;
              item.HandlingUnit = "";
            }
          } else { */
          if (!isMetalized) {
            // Nájdeme HUs, ktoré majú voľnú kapacitu a nachádzaju sa na storageBin stroja
            const aEmptyHU = aLocalHU.filter(
              (hu) =>
                Number(hu.Capacity) > Number(hu.RollCount) && //ma volne miesto
                hu.StorageBin === oMachine.EWMStorageBinOUT && //má rovnaký BIN
                hu.CuttingWorkstation === oMachine.ENGID, //rovnaké pracovisko // rezervacia existuje
            );
            //const aItemWOHu = aItems.filter((item) => !item.HandlingUnit);

            //ak existuje a zaroveň v nejakej položke chyba
            /*       if (!aEmptyHU.length && aItemWOHu.length) {
              this._oMessageHandler.addMessage(
                "Žiadna paleta nie je voľná, rezervuj/pridaj novú paletu",
                "E"
              );
            } else { */

            // Pre každý prázdny item priraď HU s voľnou kapacitou, okrem odpadu a polotovaru
            for (let item of aItems) {
              // Odpad preč, bez operácie nebudem kontrolovať a nastavim prázdnu HU
              //item.HandlingUnit = "";
              if (item.OperationCode === "2" || item.OperationCode === "") {
                item.HandlingUnit = "";
                continue;
              }
              //polotovar pri metalizovanom rezaní preč - iba nastaviť binout
              //if (item.OperationCode === "4" && isMetalized) {
              // Nakoniec všetky polotovari majú isť iba na bin out
              if (item.OperationCode === "4") {
                //ešte poriešiť ak ide o polotovar, tak -> musím dať podľa stroja !!!
                item.EWMStorageBinOUT = oMachine.EWMStorageBinOUT;
                item.EWMStorageTypeOUT = oMachine.EWMStorageTypeOUT;
                item.EWMWarehouse = oMachine.EWMWarehouse;
                item.HandlingUnit = "";
                continue;
              }

              //ak už mám paletu a nejde o odpad ani polotovar
              if (item.HandlingUnit) continue;

              //ak sa nemá baliť material. na paletu tak len pridať OUT
              if (
                aOrders.some(
                  (order) =>
                    order.ManufacturingOrder === item.ManufacturingOrder &&
                    !order.Packaging,
                )
              ) {
                item.EWMStorageBinOUT = oMachine.EWMStorageBinOUT;
                item.EWMStorageTypeOUT = oMachine.EWMStorageTypeOUT;
                item.EWMWarehouse = oMachine.EWMWarehouse;
                item.HandlingUnit = "";
              }

              // Nájdem prazdnu HU, ktorá je priradená zak. položky
              const aHu = aEmptyHU.filter((hu) => {
                const maxRolls = Number(hu.Capacity);
                return (
                  Number(hu.RollCount) < maxRolls &&
                  hu.StorageBin === oMachine.EWMStorageBinOUT &&
                  hu.CuttingWorkstation === oMachine.ENGID &&
                  hu.ManufacturingOrder === item.ManufacturingOrder
                );
              });

              if (!aHu.length) {
                this._oMessageHandler.addMessage(
                  `Žiadna voľná paleta pre zak. ${item.ManufacturingOrder} nie je dostupná, rezervuj/pridaj novú paletu`,
                  "E",
                );
                continue;
              }

              aHu.sort((a, b) => {
                if (Number(a.PalletOrder) < Number(b.PalletOrder)) return -1;
                if (Number(a.PalletOrder) > Number(b.PalletOrder)) return 1;
                return 0;
              });

              let bAssigned = false;

              for (const hu of aHu) {
                // Ak už som zapísal HU do nejakej položky
                const itemWHU = aItems.filter(
                  (x) => x.HandlingUnit === hu.HandlingUnitExternalID,
                );

                //Pripočítam roll count ak už bola HU zapísana niekde
                /*           hu.RollCount = itemWHU.length
                    ? String(Number(hu.RollCount) + Number(itemWHU.length))
                    : hu.RollCount; */
                const rollCount = itemWHU.length
                  ? String(Number(hu.RollCount) + Number(itemWHU.length))
                  : hu.RollCount;

                // kontrola či existuje hu
                if (Number(rollCount) < Number(hu.Capacity)) {
                  item.HandlingUnit = hu.HandlingUnitExternalID;
                  item.EWMStorageBinOUT = hu.StorageBin;
                  item.EWMStorageTypeOUT = hu.StorageType;
                  item.EWMWarehouse = hu.Warehouse;

                  bAssigned = true;
                  break;
                }
              }

              if (!bAssigned) {
                this._oMessageHandler.addMessage(
                  `Žiadna paleta nie je voľná pre zak. ${item.ManufacturingOrder}, rezervuj/pridaj novú paletu`,
                  "E",
                );
              }
            }
            //}
            const itemHUs = new Set(aItems.map((i) => i.HandlingUnit));

            const aHU = aLocalHU.filter((hu) =>
              itemHUs.has(hu.HandlingUnitExternalID),
            );

            for (const hu of aHU) {
              // nájdi všetky položky, ktoré majú túto HU
              const itemsInHu = aItems.filter(
                (item) => item.HandlingUnit === hu.HandlingUnitExternalID,
              );

              const rollCount = Number(hu.RollCount) || 0;
              const usedCount = itemsInHu.length + rollCount;
              const capacity = Number(hu.Capacity) || 0;

              itemsInHu.forEach((item) => {
                item.EWMStorageBinOUT = hu.StorageBin;
                item.EWMStorageTypeOUT = hu.StorageType;
                item.EWMWarehouse = hu.Warehouse;
              });

              if (usedCount > capacity) {
                this._oMessageHandler.addMessage(
                  `Paleta ${hu.HandlingUnitExternalID} prekračuje kapacitu (${usedCount}/${capacity}).`,
                  "E",
                );
              }

              if (hu.CuttingWorkstation !== oMachine.ENGID) {
                this._oMessageHandler.addMessage(
                  `Paleta ${hu.HandlingUnitExternalID} nie je rezervovaná na pracovisku ${oMachine.ENGID}.`,
                  "E",
                );
              }
            }
          }

          // Namiesto počtu položiek počet PACKov na paletu
          // ZREZ_PACK_NAPAL

          if (isMetalized) {
            /*     const aEmptyHU = aLocalHU.filter(
              (hu) =>
                Number(hu.Capacity) > Number(hu.RollCount) && //ma volne miesto
                hu.StorageBin === oMachine.EWMStorageBinOUT && //má rovnaký BIN
                hu.CuttingWorkstation === oMachine.ENGID //rovnaké pracovisko // rezervacia existuje
            ); */
            // Prepovisovalo mi hodnoty v localHU
            const aEmptyHU = aLocalHU
              .map((hu) => ({ ...hu })) // plytká kópia HU
              .filter(
                (hu) =>
                  Number(hu.Capacity) > Number(hu.RollCount) &&
                  hu.StorageBin === oMachine.EWMStorageBinOUT &&
                  hu.CuttingWorkstation === oMachine.ENGID,
              );

            const aItemWOHu = aItems.filter(
              (item) =>
                !item.HandlingUnit && item.OperationCode === "1" && item.PackID,
            );

            // polotovar ide na out zonu
            for (const item of aItems) {
              if (item.OperationCode === "4") {
                //ešte poriešiť ak ide o polotovar, tak -> musím dať podľa stroja !!!
                item.EWMStorageBinOUT = oMachine.EWMStorageBinOUT;
                item.EWMStorageTypeOUT = oMachine.EWMStorageTypeOUT;
                item.EWMWarehouse = oMachine.EWMWarehouse;
              }
              item.HandlingUnit = "";
            }
            //ak už nie sú palety a zaroveň v nejakej položke čo má PACK paleta chýba
            if (!aEmptyHU.length && aItemWOHu.length) {
              this._oMessageHandler.addMessage(
                "Žiadna paleta nie je voľná, rezervuj/pridaj novú paletu",
                "E",
              );
            } else {
              // Najprv nájdeme všetky unikátne PACKID
              const packIDs = [
                ...new Set(aItems.map((item) => item.PackID).filter(Boolean)),
              ];

              for (const packID of packIDs) {
                // vyberieme všetky položky s daným PACKID
                const packItems = aItems.filter(
                  (item) =>
                    item.PackID === packID && item.OperationCode !== "2",
                );

                // nájdeme HU, ktorá má voľnú kapacitu
                const aHu = aEmptyHU.filter((hu) => {
                  // koľko PACKov už je priradených v HU
                  const assignedPacks = new Set(
                    aItems
                      .filter(
                        (x) =>
                          x.HandlingUnit === hu.HandlingUnitExternalID &&
                          x.PackID,
                      )
                      .map((x) => x.PackID),
                  ).size;

                  const currentHUCount =
                    assignedPacks + Number(hu.RollCount || 0);

                  return currentHUCount < Number(hu.Capacity);
                });

                if (!aHu.length) {
                  this._oMessageHandler.addMessage(
                    "Žiadna voľná paleta nie je dostupná, rezervuj/pridaj novú paletu",
                    "E",
                  );
                  break;
                }

                aHu.sort((a, b) => {
                  if (Number(a.PalletOrder) < Number(b.PalletOrder)) return -1;
                  if (Number(a.PalletOrder) > Number(b.PalletOrder)) return 1;
                  return 0;
                });

                // priradíme prvú voľnú HU k všetkým položkám v PACKu
                const hu = aHu[0];
                packItems.forEach((item) => {
                  item.HandlingUnit = hu.HandlingUnitExternalID;
                  item.EWMStorageBinOUT = hu.StorageBin;
                  item.EWMStorageTypeOUT = hu.StorageType;
                  item.EWMWarehouse = hu.Warehouse;
                });
              }
            }
          }

          if (isMetalized) {
            if (
              !this._oAssignWeightDialog &&
              aItems.some((item) => item.OprationCode === "1")
            ) {
              this._oMessageHandler.addMessage(
                "Vyplnte hmotnosti pre packy a zadajte potvrdiť",
                "E",
              );
            }
          }

          //const keysToCheckInitial = ["ManufacturingOrder", "OperationCode"];

          //const ruptures = ["Rupture1", "Rupture2"];

          //===========================================================================================================
          // Prechádzanie cez všetky položky a jednotlive kontroly
          for (const [i, item] of aItems.entries()) {
            item.itemStyle = item.itemStyle || {};

            const oProductionOrder = aProductionOrder.find(
              (o) => o.ManufacturingOrder === item.ManufacturingOrder,
            );

            const oFinalMaterialClassAtr =
              oProductionOrder?.FinalMaterialClassAtr || {};

            if (!item.DropDuringCurrentCut) {
              item.itemStyle = {};
              continue;
            }
            // Kontroly na prázdne alebo 0
            const keys = ["Quantity", "RollLength", "RollWidth"];
            for (const key of keys) {
              item.itemStyle[key] = sSuccess;
              if (!item[key] || item[key] <= 0) {
                item.itemStyle[key] = sErr;
                const keyName = this._fnGetText(key);
                this._oMessageHandler.addMessage(
                  this._fnGetText("err_value_miss", [keyName, i + 1]),
                  "E",
                );
              }
            }

            //odpad, čo ešte ďalšie musím kontrolovať
            if (item.OperationCode === "2") {
              item.HandlingUnit = "";
              continue;
            }

            //=================================
            //kontrola na prázdne hodnoty
            /*           for (const key of keysToCheckInitial) {
              if (!item[key]) {
                item.itemStyle[key] = sErr;
                const colName = this._fnGetText(key);
                this._oMessageHandler.addMessage(
                  this._fnGetText("err_value_miss", [colName, i + 1]),
                  "E"
                );
              } else {
                item.itemStyle[key] = sSuccess;
              }
            } */

            item.itemStyle["RollSide"] = sSuccess;
            if (isMetalized && !item.RollSide) {
              item.itemStyle["RollSide"] = sErr;
              this._oMessageHandler.addMessage(
                this._fnGetText("err_value_miss", ["Pozícia valca", i + 1]),
                "E",
              );
            }
            //=============================================
            // HU
            // 1. Kontrola na prázdnu HU + sample
            // Pri oboch final, a len pri veľkom rezaní balím aj polotovar
            if (bPackaging && item.OperationCode === "1") {
              if (!item.HandlingUnit) {
                const colName = this._fnGetText("HandlingUnit");
                item.itemStyle["HandlingUnit"] = sErr;
                this._oMessageHandler.addMessage(
                  this._fnGetText("err_value_miss", [colName, i + 1]),
                  "E",
                );
              } else {
                item.itemStyle["HandlingUnit"] = sSuccess;
              }

              //==================
              // Nepoužíva sa !!
              if (item.Sample) {
                const oHU = aHandlingUnit.find(
                  (hu) =>
                    hu.HandlingUnitExternalID === item.HandlingUnit &&
                    hu.isSample,
                );

                if (!oHU) {
                  item.itemStyle["HandlingUnit"] = sErr;
                  this._oMessageHandler.addMessage(
                    this._fnGetText(
                      `Paleta pre položku ${i + 1} nie je sample`,
                    ),
                    "E",
                  );
                }
              }
            }
            // Kontrola kapacity HU
            /*     const index = aLocalHU.findIndex(
              (unit) => unit.HandlingUnitExternalID === item.HandlingUnit
            );

            if (index > -1) {
              const hu = aLocalHU[index];

              const capacity = parseInt(hu.Capacity, 10);
              const rollCount = parseInt(hu.RollCount, 10);

              if (rollCount < capacity) {
                hu.RollCount = rollCount + 1; // reálne zvýšenie počtu
                item.itemStyle["HandlingUnit"] = sSuccess;
                //========================================
                // Netreba druhýkrát
                //item.EWMStorageBinOUT = hu.StorageBin;
                //item.EWMStorageTypeOUT = hu.StorageType;
                //item.EWMWarehouse = hu.Warehouse;
              } else {
                // Kapacita plná – označiť chybu a pridať správu
                item.itemStyle["HandlingUnit"] = sErr;
                this._oMessageHandler.addMessage(
                  this._fnGetText("err_full_capacity", [item.HandlingUnit]),
                  "E"
                );
              }
            } */
            //}

            //===============================================
            // Prietrhy
            item.itemStyle["Rupture1"] = sSuccess;
            const nRupture1 = Number(item.Rupture1);
            if (
              item.RollLength > 0 &&
              nRupture1 &&
              nRupture1 > item.RollLength
            ) {
              item.itemStyle["Rupture1"] = sErr;
              this._oMessageHandler.addMessage(
                this._fnGetText(`Prietrh 1 pre položku ${i + 1} je chybný`),
                "E",
              );
            }

            item.itemStyle["Rupture2"] = sSuccess;
            const nRupture2 = Number(item.Rupture2);
            if (
              item.RollLength > 0 &&
              nRupture2 &&
              nRupture2 > item.RollLength
            ) {
              item.itemStyle["Rupture2"] = sErr;
              this._oMessageHandler.addMessage(
                this._fnGetText(`Prietrh 2 pre položku ${i + 1} je chybný`),
                "E",
              );
            }

            //=================================================
            // Kontrola ná dlžku návinu voči max. dlžke návinu

            item.itemStyle["RollLength"] =
              item.itemStyle["RollLength"] === sErr
                ? item.itemStyle["RollLength"]
                : sSuccess;
            if (Number(item.RollLength) > Number(oBatchInfo.DLZKA_NAVINU)) {
              item.itemStyle["RollLength"] = sErr;

              this._oMessageHandler.addMessage(
                this._fnGetText(
                  `Dlžka návinu pre položku ${
                    i + 1
                  } je vyššia ako max. dĺžka návinu ${oBatchInfo.DLZKA_NAVINU}`,
                ),
                "E",
              );
            }

            if (isMetalized) {
              if (
                item.RollLength &&
                oFinalMaterialClassAtr.ZREZ_PACK_DLZKAK_MIN &&
                oFinalMaterialClassAtr.ZREZ_PACK_DLZKAK_MAX &&
                oFinalMaterialClassAtr.ZREZ_PACK_DLZKAK
              ) {
                const min = Number(oFinalMaterialClassAtr.ZREZ_PACK_DLZKAK_MIN);
                const max = Number(oFinalMaterialClassAtr.ZREZ_PACK_DLZKAK_MAX);
                //const mid = Number(oFinalMaterialClassAtr.ZREZ_PACK_DLZKAK);

                // Červená: ak je menšie než MIN
                if (item.RollLength < min) {
                  this._oMessageHandler.addMessage(
                    this._fnGetText(
                      `Č. položky ${item.ArmNumber}: dĺžka kotúča (${item.RollLength}) je menšia ako povolené minimum (${min}).`,
                    ),
                    "E",
                  );
                }

                if (item.RollLength > max) {
                  this._oMessageHandler.addMessage(
                    this._fnGetText(
                      `Č. položky ${item.ArmNumber}: dĺžka kotúča (${item.RollLength}) je väčšia ako povolené maximum (${max}).`,
                    ),
                    "E",
                  );
                }
              }
            }

            //==================================================
            // Hmotnostná hrubka musí byť vačšia ako 0
            /*      item.itemStyle["MassThickness"] =
              item.MassThickness < 0 ? sErr : sSuccess; */

            //===================================================
            // Kontrola zhodnosti OperationCode a typu materiálu

            item.itemStyle["OperationCode"];
            if (
              (item.OperationCode === "1" &&
                item.FinalMaterialType !== "FERT") ||
              (item.OperationCode === "4" && item.FinalMaterialType !== "HALB")
            ) {
              item.itemStyle["OperationCode"] = sErr;
              this._oMessageHandler.addMessage(
                this._fnGetText(
                  `Kod operácie pre položku ${i + 1} sa nezhoduje s materialom`,
                ),
                "E",
              );
            }
          }
        },
        calculateLeftoverQuantity() {
          const oView = this._oView;
          const { Items, Head } = oView.getModel("masterModel").getData();

          const BatchInfo = oView
            .getModel("batchModel")
            .getProperty("/BatchInfo");

          const nWasteQty = Head.Waste ? Number(Head.Waste) : 0;

          let nEntryBatchQty = Number(BatchInfo.MatlWrhsStkQtyInMatlBaseUnit);

          for (const item of Items) {
            if (!item.DropDuringCurrentCut) continue;
            nEntryBatchQty -= Number(item.Quantity);
          }

          Head.LeftoverQuantity =
            Math.round((nEntryBatchQty - nWasteQty) * 1000) / 1000;

          Head.EntryRollLeftQuantity = Number(nEntryBatchQty.toFixed(3));

          oView.getModel("masterModel").setProperty("/Head", Head);

          if (Head.LeftoverQuantity < 0) {
            this._oMessageHandler.addMessage(
              "Pozor, záporná zvyšková hmotnosť hlavného valca!",
              "E",
            );
          }
        },

        calculateLeftoverRollLength() {
          const oView = this._oView;
          const Items = oView.getModel("masterModel").getProperty("/Items");

          const BatchInfo = oView
            .getModel("batchModel")
            .getProperty("/BatchInfo");

          let nRollLength = Number(BatchInfo.DLZKA_NAVINU);

          const maxValue = Math.max(...Items.map((i) => Number(i.Quantity)));

          if (nRollLength < maxValue) {
            this._oMessageHandler.addMessage(
              `Pozor, záporná zvyšková dĺžka návinu ${nRollLength} !`,
              "E",
            );
          }
        },

        checkOrderQuantity(aOrders, aItems) {
          // ===============================================================
          // Kontrola množstva celkom/prijatých položiek
          const aItemsQuantity = aItems.filter(
            (item) => item.Quantity > 0 && item.DropDuringCurrentCut,
          );
          for (const order of aOrders) {
            // Pre polotovarej nie je max.
            if (order.IsSemiProductionOrder) continue;

            const orderItems = aItemsQuantity.filter(
              (item) => item.ManufacturingOrder === order.ManufacturingOrder,
            );
            const sumConfirmedYield = orderItems
              .reduce((sum, item) => sum + Number(item.Quantity || 0), 0)
              .toFixed(3);

            const remainingQty =
              Number(order.TotalQuantity) -
              Number(order.MfgOrderConfirmedYieldQty);

            if (remainingQty < Number(sumConfirmedYield)) {
              this._oMessageHandler.addMessage(
                this._fnGetText(
                  `Prekročená kapacita na zákazke ${order.ManufacturingOrder}: ` +
                    `súčet potvrdeného množstva (${sumConfirmedYield}) je väčší než zostatok (${remainingQty}).`,
                ),
                "W",
              );
            }
          }
        },
        assingWeight() {
          const oView = this._oView;
          const aItem = oView.getModel("masterModel").getProperty("/Items");

          if (!aItem || !aItem.length) return;

          const aPackSummary = Object.values(
            aItem
              .filter((i) => i.PackID && i.OperationCode === "1")
              .reduce((acc, i) => {
                if (!acc[i.PackID]) {
                  acc[i.PackID] = {
                    PackID: i.PackID,
                    Quantity: 0,
                  };
                }
                acc[i.PackID].Quantity += Number(i.Quantity || 0);
                return acc;
              }, {}),
          );
          // dialog vytvor len raz
          if (!this._oAssignWeightDialog) {
            this._oAssignWeightLayout = new sap.ui.layout.VerticalLayout(
              "assignWeightLayout",
            );

            this._oAssignWeightDialog = new sap.m.Dialog({
              title: "Zadanie Hmotnosti",
              type: "Message",
              content: [this._oAssignWeightLayout],
              beginButton: new sap.m.Button({
                text: "Potvrdiť",
                press: function () {
                  //Potrebné znova načítať lebo sa uloží prvá inštancia a už sa nemení
                  const aItems =
                    oView.getModel("masterModel").getProperty("/Items") || [];

                  const aHUWithCapacity = oView
                    .getModel("handlingUnitModel")
                    .getProperty("/HUWithCapacity");

                  for (const item of aItems.filter(
                    (i) => i.OperationCode === "1",
                  )) {
                    item.Quantity = 0.0;
                  }

                  //To iste
                  const uniquePack = [
                    ...new Set(
                      aItems.map((item) => item.PackID).filter(Boolean),
                    ),
                  ];

                  for (const packId of uniquePack) {
                    const oInput = sap.ui
                      .getCore()
                      .byId("assignWeightInput_" + packId);

                    let totalQuantity = oInput.getValue();
                    if (!totalQuantity) continue;

                    const oPack = aHUWithCapacity
                      .flatMap((hu) => hu.PalletPacks)
                      .find((p) => p.HandlingUnitExternalID === packId);

                    if (oPack) {
                      const packQuantity =
                        oPack._HandlingUnitItem?.reduce(
                          (sum, item) =>
                            sum + (Number(item.HandlingUnitQuantity) || 0),
                          0,
                        ) || 0;

                      if (packQuantity > 0) {
                        totalQuantity = Number(totalQuantity) - packQuantity;
                      }
                    }

                    const aFiltered = aItems.filter((i) => i.PackID === packId);

                    if (aFiltered.length) {
                      const fShare = Number(totalQuantity) / aFiltered.length;

                      for (const item of aFiltered.filter(
                        (i) => i.OperationCode === "1",
                      )) {
                        item.Quantity = Number(fShare.toFixed(3));
                      }
                    }

                    oInput.setValue("");
                  }

                  oView.getModel("masterModel").setProperty("/Items", aItems);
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
          }

          // 🔁 vždy prebuduj obsah podľa aktuálnych packov
          this._oAssignWeightLayout.destroyContent();

          const mPackSum = {};

          // rátaj len z relevantných položiek
          aItem
            .filter((i) => i.PackID && i.OperationCode === "1")
            .forEach((i) => {
              if (!mPackSum[i.PackID]) {
                mPackSum[i.PackID] = 0;
              }
              mPackSum[i.PackID] += Number(i.Quantity || 0);
            });

          aPackSummary.forEach((pack) => {
            this._oAssignWeightLayout.addContent(
              new sap.ui.layout.HorizontalLayout({
                content: [
                  new sap.m.HBox({
                    width: "100%",
                    justifyContent: "SpaceBetween",
                    alignItems: "Center",
                    items: [
                      new sap.m.Text({
                        text: `PackID ${pack.PackID}`,
                      }).addStyleClass("sapUiSmallMarginEnd"),
                      ,
                      new sap.m.Input({
                        id: "assignWeightInput_" + pack.PackID,
                        type: "Number",
                        placeholder: "Zadaj Hmotnosť",
                        textAlign: "Center",
                        value: `${pack.Quantity || ""}`,
                      }),
                    ],
                  }),
                ],
              }),
            );
          });

          this._oAssignWeightDialog.open();
        },

        /*   assingWeight() {
          const oView = this._oView;
          const aItem = oView.getModel("masterModel").getProperty("/Items");

          if (!aItem || !aItem.length) return;

          const uniquePack = [
            ...new Set(
              aItem.map((item) => item.PackID).filter((packId) => packId)
            ),
          ];

          if (!this._oAssignWeightDialog) {
            this._oAssignWeightDialog = new sap.m.Dialog({
              title: "Zadanie Hmotnosti",
              type: "Message",
              content: [
                new sap.ui.layout.VerticalLayout("assignWeightLayout", {
                  content: uniquePack.map((packId) => {
                    return new sap.ui.layout.HorizontalLayout({
                      content: [
                        new sap.m.HBox({
                          width: "100%",
                          justifyContent: "SpaceBetween",
                          alignItems: "Center",
                          items: [
                            new sap.m.Text({
                              text: `PackID ${packId} `,
                              layoutData: new sap.m.FlexItemData({
                                growFactor: 1,
                              }), // text zaberá voľný priestor
                            }),
                            new sap.m.Input({
                              id: "assignWeightInput_" + packId,
                              type: "Number",
                              placeholder: "Zadaj Hmotnosť",
                              class: "sapUiSmallMarginBegin",
                              textAlign: "Center",
                              layoutData: new sap.m.FlexItemData({
                                growFactor: 0,
                              }), // input pevný
                            }),
                          ],
                        }),
                      ],
                    });
                  }),
                }),
              ],
              beginButton: new sap.m.Button({
                text: "Potvrdiť",
                press: function () {
                  // reset
                  const aItems =
                    oView.getModel("masterModel").getProperty("/Items") || [];

                  for (const item of aItems.filter(
                    (i) => i.OperationCode === "1"
                  )) {
                    item.Quantity = 0.0;
                  }

                  for (const packId of uniquePack) {
                    const oInput = sap.ui
                      .getCore()
                      .byId("assignWeightInput_" + packId);

                    const sValue = oInput.getValue();
                    if (!sValue) continue;

                    const aFiltered = aItems.filter((i) => i.PackID === packId);

                    if (aFiltered.length) {
                      const fShare = Number(sValue) / aFiltered.length;

                      for (const item of aFiltered.filter(
                        (i) => i.OperationCode === "1"
                      )) {
                        item.Quantity = Number(fShare.toFixed(3));
                      }
                    }

                    oInput.setValue("");
                  }

                  oView.getModel("masterModel").setProperty("/Items", aItems);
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
          }

          this._oAssignWeightDialog.open();
        }, */

        async autoFill(Items) {
          // 2400 MET , 1000 VR
          //========================================================================= OK
          //  1.priprava sarzi rezervovanych pre dane rezpr a pouzite materialy
          // Táto časť vybavená na inom mieste
          //========================================================================= OK
          // 2.rezervácia šarže dutiniek pre stroj
          // custom tab. kde sú uložené rezervácie (ZPP_REZ_017), kontrola množstva, zmena šarže po prekročení množstva a pod.
          // Klasifikácia na dutinke -> čítanie a porovnávanie?  -> Vyberajú sirku dutniku, miesto dutinky a šaržu
          // čítanie šírky a prídanie do controller tubeShell -> vlastne už existuje
          //=========================================================================
          // 3.Delta thickness
          // Veľke rezanie- vybera prvy predchazdajúci záznam podľa mat. a šarže hlavného valca

          const oView = this._oView;
          const sErr = "err";
          const sSuccess = "success";

          /*           const oMachine = oView
            .getModel("masterModel")
            .getProperty("/ShiftLog/Machine");

          const nENGTYPE = Number(oMachine.ENG_TYPE || 0); */

          const oBatchInfo = oView
            .getModel("batchModel")
            .getProperty("/BatchInfo");

          //const oHead = oView.getModel("masterModel").getProperty("/Head");
          const aProductionOrder = oView
            .getModel("masterModel")
            .getProperty("/ProductionOrder");

          const oHead = oView.getModel("masterModel").getProperty("/Head");

          const isMetalized = oView
            .getModel("masterModel")
            .getProperty("/IsMetalized");

          /*     const oCompWaste =
            aProductionOrder[0].to_ProductionOrderComponent.find((item) =>
              item.TRIEDIACI_POJEM.includes("ODP")
            ); */

          /*           const sWasteMaterial = isMetalized ? "100001917" : "100000134";
          const sWasteProductType = "ROH"; */

          // načitánie deltathickness, asi sa vytvára v inom kroku
          //const fDeltaThickness = oBatchInfo.DeltaThickness;

          //if (isMetalized) {
          //načitava z BO položky, kedy to tam uklada?
          //}

          const fSirkaValca = parseFloat(oBatchInfo.SIRKA_S);
          const lv_konst = Number(
            (fSirkaValca > 2600
              ? (fSirkaValca - 420) / 15
              : (fSirkaValca - 420) / 7
            ).toFixed(3),
          );

          const aControllBatch = await this._oBaseModel.execFunction(
            "getControllBatchAttr",
            { EntryBatch: oBatchInfo.Batch },
          );

          let aControllBatchDT = aControllBatch.filter((item) =>
            item.InspectionSpecificationText.includes("Rozdiel hr"),
          );

          if (aControllBatchDT.length === 0) {
            aControllBatchDT = aControllBatch.filter((item) =>
              item.InspectionSpecificationText.includes("Thickness delta"),
            );
          }

          const oControllBatchMT = aControllBatch.find((item) =>
            item.InspectionSpecificationText.includes("Hmotnostn"),
          );

          const oControllBatchMIT = aControllBatch.find((item) =>
            item.InspectionSpecificationText.includes("Mikrometrick"),
          );

          const aControllBatchREZIST = aControllBatch.filter(
            (item) =>
              item.InspectionSpecificationText.includes("Rezist") &&
              item.InspSpecInformationField2 === "VISHAY",
          );

          if (oControllBatchMT && Object.keys(oControllBatchMT).length === 0) {
            this._oMessageHandler.addMessage(
              "Nenašla sa kontrolna dávka pre Hmotnostnú hrúbku",
              "W",
            );
          }

          if (
            oControllBatchMIT &&
            Object.keys(oControllBatchMIT).length === 0
          ) {
            this._oMessageHandler.addMessage(
              "Nenašla sa kontrolna dávka pre Mikrometrickú hrúbku",
              "W",
            );
          }

          let lv_cis_mer = 1;
          let lv_dist_mer = 210;
          let lv_kum_sirka = Number(oHead.LeftMarginWidth);

          for (const item of Items) {
            item.itemStyle = item.itemStyle || {};
            //Kontrola kotučikov, ozn. na rezanie
            if (!item.DropDuringCurrentCut) {
              item.itemStyle = {};
              continue;
            }

            const oProductionOrder = aProductionOrder.find(
              (order) => order.ManufacturingOrder === item.ManufacturingOrder,
            );

            const oFinalMaterialClassAtr =
              oProductionOrder?.FinalMaterialClassAtr;

            //ProductDescription

            let lv_kum_sirka_new = lv_kum_sirka + Number(item.RollWidth);

            let errDT = false;

            let lv_poc_mer = 0;
            let lv_dt_suma = 0;
            const max_cis_mer = 16; //nENGTYPE === 8 ? 10 : 16;

            //27.1.2026 doplnené iba pri gera delta thickness
            if (
              aControllBatchDT.length > 0 //&&
              //oBatchInfo.ProductDescription.includes("GERA")
            ) {
              const oControllBatchDT = aControllBatchDT[0];

              const aValues = aControllBatchDT.flatMap(
                (batch) => batch.to_InspResultValue,
              );

              while (
                lv_dist_mer < lv_kum_sirka_new &&
                lv_cis_mer < max_cis_mer
              ) {
                if (lv_dist_mer >= lv_kum_sirka) {
                  const oValue = aValues[lv_cis_mer - 1];

                  if (oValue?.InspResultFrmtdMeasuredValue) {
                    const measured = Number(
                      oValue.InspResultFrmtdMeasuredValue,
                    );

                    lv_poc_mer++;
                    lv_dt_suma += measured;
                  }
                }

                lv_cis_mer++;
                lv_dist_mer += lv_konst;
              }

              //==========================================================
              // Po skončení cyklu – update lv_kum_sirka

              lv_kum_sirka = lv_kum_sirka_new;

              //==========================================================
              // Hraničné meranie (aby sa zarátalo aj v oboch kotúčoch)
              if (lv_dist_mer === lv_kum_sirka_new) {
                const oValue = aValues[lv_cis_mer - 1];
                if (oValue?.InspResultFrmtdMeasuredValue) {
                  const measured = Number(oValue.InspResultFrmtdMeasuredValue);
                  const lower = Number(oValue.InspSpecFrmtdLowerLimit);
                  const upper = Number(oValue.InspSpecFrmtdUpperLimit);

                  if (!isNaN(lower) && measured < lower) errDT = true;
                  if (!isNaN(upper) && measured > upper) errDT = true;

                  lv_poc_mer++;
                  lv_dt_suma += measured;
                }
              }

              //==========================================================
              // Výpočet priemerov
              if (lv_poc_mer > 0) {
                item.DeltaThickness = lv_dt_suma / lv_poc_mer;
                item.DeltaThickness =
                  Math.round(item.DeltaThickness * 1000) / 1000;
              } else if (oBatchInfo.ProductDescription.includes("GERA")) {
                this._oMessageHandler.addMessage(
                  "V kontrolnej dávke pre atribút DeltaThickness chybajú namerané hodnoty",
                  "E",
                );
              }

              /* if (lv_poc_mer3 > 0) {
                item.MicrometrHrub = lv_mikro_suma / lv_poc_mer3;
              } */

              //==========================================================
              // Záverečné overenie tolerancií pre výsledný priemer
              //const boundaryValue = aValues[0]; // posledné použité meranie
              if (
                oControllBatchDT?.InspSpecFrmtdLowerLimit ||
                oControllBatchDT?.InspSpecFrmtdUpperLimit
              ) {
                const lower = Number(oControllBatchDT.InspSpecFrmtdLowerLimit);
                const upper = Number(oControllBatchDT.InspSpecFrmtdUpperLimit);

                if (!isNaN(lower) && item.DeltaThickness < lower) errDT = true;
                if (!isNaN(upper) && item.DeltaThickness > upper) errDT = true;
              }

              //==========================================================
              // Výsledok a správy

              if (errDT && oBatchInfo.ProductDescription.includes("GERA")) {
                this._oMessageHandler.addMessage(
                  "Niektoré z nameraných hodnôt DeltaThickness sú mimo povolený rozsah",
                  item.OperationCode === "2" ||
                    (item.OperationCode === "4" && !isMetalized)
                    ? "W"
                    : "E",
                );
              }
            }

            item.OperationCode =
              item.FinalMaterialType === "FERT"
                ? "1"
                : item.FinalMaterialType === "HALB"
                  ? "4"
                  : item.OperationCode;

            // Zakazdým zobraziť // HMHRVSADE hmotnostna hrubka bude zobrazena a pocitana vsade
            //if (oFinalMaterialClassAtr.HMOTNOSTNA_HRUBKA_M !== "NIE") {
            if (item.RollLength && item.RollWidth && item.Quantity)
              item.MassThickness = this._oBaseModel.calculateMassThickness(
                item.RollLength,
                item.RollWidth,
                item.Quantity,
                oFinalMaterialClassAtr.HUSTOTA_15_PERCENT || 0,
              );
            //}

            //kontrolná horná a dolná hranica a kontrola či hrubka vyhovuje
            //kontrola či existuju hranice ><
            //item.MassThickness

            let errMT;

            if (oControllBatchMT && Object.keys(oControllBatchMT).length > 0) {
              if (
                Number(item.MassThickness) >
                  Number(oControllBatchMT.InspSpecFrmtdUpperLimit) ||
                Number(item.MassThickness) <
                  Number(oControllBatchMT.InspSpecFrmtdLowerLimit)
              ) {
                errMT = true;
                this._oMessageHandler.addMessage(
                  `Hodnota Hmotnostná hrúbka pre položku ${item.ArmNumber} je mimo povoleného rozsahu`,
                  item.OperationCode === "2" ||
                    (item.OperationCode === "4" && !isMetalized)
                    ? "W"
                    : "E",
                );
              }
            }

            //MicrometricThickness
            item.MicrometricThickness = Number(
              ((item.DeltaThickness || 0) + item.MassThickness).toFixed(3),
            );

            let errMIT;
            if (
              oControllBatchMIT &&
              Object.keys(oControllBatchMIT).length > 0
            ) {
              if (
                Number(item.MicrometricThickness) >
                  Number(oControllBatchMIT.InspSpecFrmtdUpperLimit) ||
                Number(item.MicrometricThickness) <
                  Number(oControllBatchMIT.InspSpecFrmtdLowerLimit)
              ) {
                errMIT = true;
                this._oMessageHandler.addMessage(
                  `Hodnota Mirkometrická hrúbka pre položku ${item.ArmNumber} je mimo povoleného rozsahu`,
                  item.OperationCode === "2" ||
                    (item.OperationCode === "4" && !isMetalized)
                    ? "W"
                    : "E",
                );
              }
            }
            /*             item.itemStyle["MicrometricThickness"] =
              errMIT && item.OperationCode !== "2" ? sErr : sSuccess; */

            item.ZOBRAZIT_BALANC =
              oFinalMaterialClassAtr.ZOBRAZIT_BALANC === "ANO" ? true : false;

            if (item.ZOBRAZIT_BALANC) {
              //načítanie balanc a kontroly voči hrubke ??
              if (item.MassThickness === oFinalMaterialClassAtr.BALANC_NULA) {
                item.Balanc = "0";
              }

              if (item.MassThickness >= oFinalMaterialClassAtr.BALANC_MINUS) {
                item.Balanc = "-";
              }

              if (item.MassThickness <= oFinalMaterialClassAtr.BALANC_PLUS) {
                item.Balanc = "+";
              }

              if (
                item.MassThickness > oFinalMaterialClassAtr.BALANC_MINUS2 ||
                item.MassThickness < oFinalMaterialClassAtr.BALANC_PLUS2
              ) {
                item.Balanc = "!";
              }
            }

            item.ZOBRAZENIE_KVALITY =
              oFinalMaterialClassAtr.ZOBRAZENIE_KVALITY === "ANO"
                ? true
                : false;

            if (item.ZOBRAZENIE_KVALITY) {
              //=======================================
              // RollHardnessDelta + max, min
              item.itemStyle["RollHardnessMax"] =
                item.RollHardnessMax || item.OperationCode === "2"
                  ? sSuccess
                  : sErr;
              item.itemStyle["RollHardnessMin"] =
                item.RollHardnessMin || item.OperationCode === "2"
                  ? sSuccess
                  : sErr;
              item.itemStyle["RollHardnessX"] =
                item.RollHardnessX || item.OperationCode === "2"
                  ? sSuccess
                  : sErr;
            }

            item.RollHardnessDelta =
              (item.RollHardnessMax || 0) - (item.RollHardnessMin || 0);

            const min =
              item.RollHardnessMin !== "" ? Number(item.RollHardnessMin) : null;
            const max =
              item.RollHardnessMax !== "" ? Number(item.RollHardnessMax) : null;
            const x =
              item.RollHardnessX !== "" ? Number(item.RollHardnessX) : null;

            if (
              min != null &&
              max != null &&
              x != null &&
              (min > max || (x != null && (x > max || x < min)))
            ) {
              this._oMessageHandler.addMessage(
                this._fnGetText(
                  `Narezaný kotúč č. ramena ${item.ArmNumber} má nesprávne hodnoty tvrdosti, skontroluj`,
                ),
                "W",
              );
            }

            item.itemStyle["MicrometricThickness"] =
              errMIT && item.OperationCode === "1" ? sErr : sSuccess;
            item.itemStyle["MassThickness"] =
              errMT && item.OperationCode === "1" ? sErr : sSuccess;
            item.itemStyle["DeltaThickness"] =
              oBatchInfo.ProductDescription.includes("GERA") &&
              errDT &&
              item.OperationCode === "1"
                ? sErr
                : sSuccess;
            //Kontrola na povolené materiály
            if (errMIT || errMT || errDT) {
              const blockedMaterials = [
                "400005060",
                "400007725",
                "400007984",
                "400007985",
                "400008996",
                "400009003",
                "400009532",
                "400012304",
                "400013444",
                "400014446",
                "400015154",
                "400015446",
                "400017020",
                "400018084",
                "400018087",
                "400018821",
              ];

              if (blockedMaterials.includes(item.FinalMaterial)) {
                //Zmena kodoperácie
                if (item.OperationCode === "1" && item.Quantity > 0) {
                  item.OperationCode = "4";
                  this._oMessageHandler.addMessage(
                    this._fnGetText(
                      `Narezaný kotúč č. položky ${item.ArmNumber} mimo špecifikácie preklasifikovaný na polotovar.`,
                    ),
                    "W",
                  );
                }
              }

              if (
                item.RollLength &&
                oFinalMaterialClassAtr.ZREZ_PACK_DLZKAK_MIN &&
                oFinalMaterialClassAtr.ZREZ_PACK_DLZKAK_MAX &&
                oFinalMaterialClassAtr.ZREZ_PACK_DLZKAK
              ) {
                const min = Number(oFinalMaterialClassAtr.ZREZ_PACK_DLZKAK_MIN);
                const max = Number(oFinalMaterialClassAtr.ZREZ_PACK_DLZKAK_MAX);
                const mid = Number(oFinalMaterialClassAtr.ZREZ_PACK_DLZKAK);

                // Červená: ak je menšie než MIN
                if (item.RollLength <= min) {
                  this._oMessageHandler.addMessage(
                    this._fnGetText(
                      `Č. položky ${item.ArmNumber}: dĺžka kotúča (${item.RollLength}) je menšia ako povolené minimum (${min}).`,
                    ),
                    "W",
                  );
                }

                // Žltá: ak je medzi MIN a MID (vrátane)
                if (item.RollLength >= min && item.RollLength <= mid) {
                  this._oMessageHandler.addMessage(
                    this._fnGetText(
                      `Č. položky ${item.ArmNumber}: dĺžka kotúča (${item.RollLength}) je medzi minimom (${min}) a odporúčanou hodnotou (${mid}).`,
                    ),
                    "W",
                  );
                }
              }
            }

            //==========================================================
            // Kontrola rezistivity a zaradenie kotučikov do odpadu pri nevyhovujúcich výsledkoch
            if (
              aControllBatchREZIST.length &&
              isMetalized &&
              !item.CreateControlBatch
            ) {
              const pArm = `P${Number(item.ArmNumber)}`;

              const aItemControllREZIST = aControllBatchREZIST.filter((item) =>
                item.InspectionSpecificationText.includes(pArm),
              );

              if (
                aItemControllREZIST.some((oControlBatch) =>
                  oControlBatch.to_InspResultValue.some(
                    (v) => v.InspectionValuationResult !== "A",
                  ),
                )
              ) {
                item.OperationCode = "2";

                this._oMessageHandler.addMessage(
                  this._fnGetText(
                    `Narezaný kotúč č. ramena ${item.ArmNumber} mimo špecifikácie preklasifikovaný na odpad.`,
                  ),
                  "W",
                );
              }
            }
          }
        },

        checkItemWidth: function (Head, aItems) {
          const oView = this._oView;
          const oBatchInfo = oView
            .getModel("batchModel")
            .getProperty("/BatchInfo");

          const oHead = oView.getModel("masterModel").getProperty("/Head");

          if (oHead.NoPostPerform) {
            return;
          }

          let nSumItemsWidts = 0;
          for (const item of aItems) {
            nSumItemsWidts += Number(item.RollWidth);
          }

          const nLeftMarginWidth = Number(Head.LeftMarginWidth);
          const oInputLeftEdge = oView.byId("inputLeftEdge");

          oInputLeftEdge.setValueState(sap.ui.core.ValueState.None);
          // Kontrola na vyplnenie šírky ľavého okraja pri VR
          if (
            nLeftMarginWidth == null ||
            isNaN(nLeftMarginWidth) ||
            nLeftMarginWidth < 0
          ) {
            this._oMessageHandler.addMessage(
              "Šírka ľavého okraja nebola vyplnená",
              "E",
            );
            oInputLeftEdge.setValueState(sap.ui.core.ValueState.Error);
            return;
          }

          const nTotalWidth = nSumItemsWidts + nLeftMarginWidth;

          if (oBatchInfo.SIRKA_S < nTotalWidth) {
            this._oMessageHandler.addMessage(
              this._fnGetText(
                `POZOR, súčet šírky narezaných kotúčov ${nTotalWidth} prekračuje šírku zákl. valca !`,
              ),
              "E",
            );

            return { Error: true };
          }
        },
        //==================================================================
        // Nepoužíva sa, rozpočet na základe šírky kotúčov
        computeOdpad: function () {
          const { Head, Items, Orders } = oView
            .getModel("masterModel")
            .getData();
          let iRollWidthSum, iRollWeightSum, bFind;
          const aQuotients = [];

          for (const item of Items) {
            if (!item.DropDuringCurrentCut) continue;

            iRollWidthSum += item.RollWidth;
            bFind = false;

            for (const quotient of aQuotients) {
              if (quotient.ManufacturingOrder === item.ManufacturingOrder) {
                quotient.RollWidth += item.RollWidth;
                bFind = true;
              }
            }

            if (!bFind) {
              aQuotients.push(item);
            }
          }

          iRollWeightSum += Head.Waste; //potvrdit ešte

          for (const oOrder of Orders) {
            for (const quotient of aQuotients) {
              if (oOrder.ManufacturingOrder === quotient.ManufacturingOrder) {
                oOrder.Waste = Number(
                  (
                    iRollWeightSum *
                    (quotient.RollWidth / iRollWidthSum)
                  ).toFixed(3),
                );
              }
            }
          }
        },

        //==================================================================
        // Rozpočet odpadu na zučastnené zákazky na základe hmotnosti kotúčov
        computeWaste: function () {
          //ešte overiť
          const oView = this._oView;
          const { Head, Items, Orders } = oView
            .getModel("masterModel")
            .getData();

          if (Head.NoPostPerform) {
            Head.Waste = 0.0;
          }

          if (!Head.Waste) {
            for (const order of Orders) {
              order.Waste = 0.0;
            }
            return;
          }

          let totalWaste = Number(Head.Waste);
          let totalWeight = 0;
          let sumShareWaste = 0;

          // 1. Napočítaj hmotnosti kotúčov pre aktuálne rezanie
          for (const order of Orders) {
            //KG?
            order.WeightUnit = order.ProductionUnit; //doplniť z modelu
            order.Weight = 0;

            const aOrderItems = Items.filter(
              (item) =>
                item.ManufacturingOrder === order.ManufacturingOrder && //nezaleží nad druhu operácie ešte?
                item.DropDuringCurrentCut,
            );

            for (const item of aOrderItems) {
              order.Weight += Number(item.Quantity) || 0;
            }

            // floating point v js
            order.Weight = Math.round(order.Weight * 1000) / 1000;

            // pripočítaj hmotnosti predchádzajúcich zhodov (T_HMOTNOSTRRD v ABAP)
            totalWeight += Number(order.Weight) || 0;

            //ak je rezanie roznych dlzok, napočítaj hmotnosti kotúčov predošlých zhodov
            totalWeight += Number(order.WeightStrrd) || 0;
          }

          // 2. Rozpočítaj odpad
          for (const order of Orders) {
            const share =
              (order.Weight + Number(order.WeightStrrd)) / totalWeight;
            order.Waste = Number((totalWaste * share).toFixed(3));
            order.WasteUnit = order.ProductionUnit;

            sumShareWaste += Number(order.Waste);

            sumShareWaste = Number(sumShareWaste.toFixed(3));
          }

          //halierove vyrovnanie?
          const correction = totalWaste - sumShareWaste;

          const oOrderWithtWaste = Orders.find((order) => order.Waste > 0);
          if (oOrderWithtWaste) {
            oOrderWithtWaste.Waste += correction;
            oOrderWithtWaste.Waste = Number(oOrderWithtWaste.Waste.toFixed(3));
          }

          //oView.getModel("masterModel").setProperty("/Head", Head);
          oView.getModel("masterModel").setProperty("/Orders", Orders);
        },
      },
    );
  },
);
