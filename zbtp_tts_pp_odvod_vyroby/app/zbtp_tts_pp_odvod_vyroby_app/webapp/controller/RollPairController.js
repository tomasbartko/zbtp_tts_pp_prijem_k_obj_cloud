sap.ui.define(
  ["sap/ui/core/mvc/Controller", "sap/m/MessageToast"],
  function (Controller, MessageToast) {
    "use strict";

    return Controller.extend(
      "zbtpttsppodvodvyrobyapp.controller.CutsInformationsContoller",
      {
        // =========================================================================================================================
        // Logy rezania
        // =========================================================================================================================
        constructor: function (oCallerController) {
          this._oView = oCallerController.getView();
          this._oMessageHandler = oCallerController._oMessageHandler;
          this._fnGetText = oCallerController.getText.bind(oCallerController);
          this._sFragment =
            "zbtpttsppodvodvyrobyapp.view.fragments.RollPairPopup";
          this._oComponent = oCallerController.getOwnerComponent();
        },
        // =========================================================================================================================
        // Zobrazenia vyskakovaciaho
        // =========================================================================================================================
        onloadLogs: function () {
          const oView = this._oView;
          const sOrder = oView.byId("OrderID");

          const oFunctionModel = this._oView.getModel("functionModel");
          const oBindingCtx = oFunctionModel.bindContext(
            "/getItemsToPair(...)"
          );

          oBindingCtx.setParameter("ManufacturingOrder", sOrder);

          return oBindingCtx
            .execute()
            .then(() => {
              const oResult = oBindingCtx.getBoundContext().getObject();

              if (
                !oResult ||
                !Array.isArray(oResult.value) ||
                oResult.value.Rezania === 0
              ) {
                MessageToast.show(
                  "Všetky polotovarové kotúče sú poparované a zabalené"
                );
                return;
              }

              const kotuceRezania = oResult.value || [];

              let count = 0;
              for (const kotuc of kotuceRezania) {
                kotuc.Count = ++count;
                kotuc.PairWIth = "";
              }

              const oLogModel = this._oView.getModel("rollPairModel");
              oLogModel.setProperty("/KotuceRezania", kotuceRezania || []);
            })
            .catch((oError) => {
              this._oMessageHandler.addMessage(
                this._fnGetText("errChargLoad"),
                "E"
              );
              return Promise.reject(oError);
            });

          //Vytvorenie head, a zak
        },

        show: function () {
          const oView = this._oView;

          //this._oComponent.setBusy(true);

          this._oPromise = new $.Deferred();
          /* 
          this.onloadLogs()
            .then(() => { */
          if (!this._oDialog) {
            this._oDialog = sap.ui.xmlfragment(
              this._oView.getId(),
              this._sFragment,
              this
            );
            this._oView.addDependent(this._oDialog);
          }
          this._oComponent.setBusy(false);
          this._oDialog.open();
          this._oPromise.resolve();
          /*      })
             .catch((oError) => {
              this._oMessageHandler.addMessage(
                this._fnGetText("errChargLoad"),
                "E"
              );
              this._oComponent.setBusy(false);
              this._oPromise.reject();
            }); */
          return this._oPromise;
        },

        onItemSelect: function (oEvent) {
          const oView = this._oView;
          /*     const oSelectedItem = oEvent.getParameter("listItem");
          if (!oSelectedItem) return;

          const oContext = oSelectedItem.getBindingContext("rollPairModel");
          const oSelectedHeader = oContext.getObject();

          if (oSelectedHeader.length > 2) {
            // napr. max 3 výbery
            oTable.removeSelectionInterval(2, aSelectedItems.length - 1);
            MessageToast.show("Môžete vybrať maximálne 2 záznamy.");
          }

          if ((oSelectedHeader.length = 1)) {
            MessageToast.show("Môžete vybrať minimálne 2 záznamy.");
          } */

          const oTable = oView.byId("RollPairTable");
          const aSelectedItems = oTable.getSelectedItems();

          if (aSelectedItems.length > 2) {
            // Zruší výber nad 2. položku
            const oJustSelectedItem = oEvent.getParameter("listItem");
            oTable.setSelectedItem(oJustSelectedItem, false); // zruší posledný výber
            MessageToast.show("Môžete vybrať maximálne 2 kotúče.");
            return;
          }

          if (aSelectedItems.length === 1) {
            MessageToast.show("Môžete vybrať minimálne 2 kotúče.");
          }
        },

        onStornoPress: function (oEvent) {
          const oSource = oEvent.getSource();
          const oContext = oSource.getBindingContext("logModel");
          const oData = oContext.getObject();

          sap.m.MessageBox.confirm(`Stornovať ${oData.FieldName}?`, {
            onClose: (sAction) => {
              if (sAction === "OK") {
                sap.m.MessageToast.show(
                  `Záznam ${oData.FieldName} bol stornovaný.`
                );
                // Tu môžeš pridať ďalšiu logiku na stornovanie, napr. volanie API
              }
            },
          });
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
          var oDraggedItem = oEvent.getSource();
          var sDraggedBindingContextPath = oDraggedItem
            .getBindingContext("rollPairModel")
            .getPath();

          // Uložíme path do dataTransfer pre použitie pri drop
          oEvent
            .getParameter("dragSession")
            .setComplexData("draggedItemPath", sDraggedBindingContextPath);
        },

        onDropToA: function (oEvent) {
          const oView = this._oView;

          const oModel = oView.getModel("rollPairModel");
          const aKotuceRezania = oModel.getProperty("/KotuceRezania");
          const aPacks = oModel.getProperty("/Packs");

          if (!aPacks) {
            sap.m.MessageToast.show("Potrebné vytvoriť Pack.");
            return;
          }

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

            // Kontrola, či pack má menej než 2 položky
            if (aPacks[droppedIndex].Items.length >= 2) {
              sap.m.MessageToast.show(
                "Pack môže obsahovať maximálne 2 položky."
              );
              return; // Zastav zmenu
            }

            // Pridaj položku do packu
            aPacks[droppedIndex].Items.push(dragItem);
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
              1
            )[0];
            aKotuceRezania.push(removedItem);
          } else {
            // Iné presuny - zakáž
            sap.m.MessageToast.show("Presun nie je povolený.");
            return;
          }

          // Ulož model
          oModel.setProperty("/KotuceRezania", aKotuceRezania);
          oModel.setProperty("/Packs", aPacks);
        },

        onCreatePack: async function (oEvent) {
          const oView = this._oView;
          this._oComponent.setBusy(true);

          //vytvorenie PACKID
          const oRollPairModel = getModel("rollPairModel");
          const aPack = oRollPairModel.getProperty("/Packs");

          const aItems = [];
          for (const pack of aPack) {
            for (item of pack.Items) {
              item.PackID = pack.PackID;
              aItems.push(item);
            }
          }

          const oHead = {
            Warehouse: oShiftLog.Machine.EWMWarehouse,
            PackagingMaterial: "PACK-OBAL",
            StorageBin: oShiftLog.Machine.EWMStorageBinOUT,
          };

          const mParams = {
            Head: oHead,
            Items: aItems,
          };

          try {
            const oResult = await this._oComponent
              .getBaseModel()
              .execFunction("createPackID", mParams);
          } catch (oError) {}

          //Zabalenie

          //HU do HU
        },
        onValueHelpMachine: function (oEvent) {
          const oView = this._oView;
          const oInput = oEvent.getSource();

          if (!this._oMachineDialog) {
            this._oMachineDialog = new sap.m.SelectDialog({
              title: "Vyber stroj",
              items: {
                path: "masterModel>/ShiftLogData/Machines",
                template: new sap.m.StandardListItem({
                  title: "{masterModel>ENGID}",
                  info: "{masterModel>RZTYP}",
                  description: "{masterModel>SAP_Description}",
                  /*        customData: [
                    new sap.ui.core.CustomData({
                      key: "StorageLocation",
                      value: "{masterModel>StorageLocation}",
                    }),
                  ], */
                }),
              },
              confirm: (oEvt) => {
                const oSelectedItem = oEvt.getParameter("selectedItem");
                if (oSelectedItem) {
                  oInput.setValue(oSelectedItem.getTitle());

                  const oContext =
                    oSelectedItem.getBindingContext("masterModel");

                  if (oContext) {
                    const oMachine = oContext.getObject();

                    this._oView
                      .getModel("rollPairModel")
                      .setProperty("/Machine", oMachine);
                  }
                  /* 
                  this._oView
                    .getModel("masterModel")
                    .setProperty("/ShiftLog/Machine", oSelectedItem.getTitle());
                  this._oView
                    .getModel("masterModel")
                    .setProperty("/ShiftLog/CutType", oSelectedItem.getInfo());

                  const sStorageLocation = oSelectedItem
                    .getCustomData()
                    .find((cd) => cd.getKey() === "StorageLocation")
                    ?.getValue();

                  this._oView //StorageLocation
                    .getModel("masterModel")
                    .setProperty("/ShiftLog/StorageLocation", sStorageLocation); */
                }
              },
              cancel: function () {},
            });
            this._oMachineDialog.setModel(
              oView.getModel("masterModel"),
              "masterModel"
            );
          }

          this._oMachineDialog.open();
        },

        onCloseDialog: function (oEvent) {
          sap.m.MessageBox.confirm("Určite zavrieť? Dáta sa stratia.", {
            actions: [
              sap.m.MessageBox.Action.OK,
              sap.m.MessageBox.Action.CANCEL,
            ],
            onClose: function (sAction) {
              if (sAction === sap.m.MessageBox.Action.OK) {
                // vymazanie modelu
                this._oView.getModel("rollPairModel").setData({});
                // zatvorenie dialógu
                this._oDialog.close();
                this._oPromise.reject();
              }
              // ak CANCEL, neurobíme nič, dialóg ostane otvorený
            }.bind(this),
          });
        },

        exit: function () {
          if (this._oDialog) {
            this._oView.removeDependent(this._oDialog);
            this._oDialog.destroy(true);
          }
          delete this._oDialog;
          delete this._oView;
        },
      }
    );
  }
);
