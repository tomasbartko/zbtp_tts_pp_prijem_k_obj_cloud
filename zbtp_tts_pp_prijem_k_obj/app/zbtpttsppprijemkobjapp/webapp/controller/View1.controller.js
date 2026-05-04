sap.ui.define(
  [
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "../tools/toolQR",
    "../tools/toolScanner",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/m/Dialog",
  ],
  /**
   * @param {typeof sap.ui.core.mvc.Controller} Controller
   */
  function (
    Controller,
    JSONModel,
    toolQR,
    toolScanner,
    MessageToast,
    MessageBox,
    Filter,
    FilterOperator,
    Dialog
  ) {
    "use strict";

    return Controller.extend("zbtpttsppprijemkobjapp.controller.View1", {
      mainLocalModel: {
        kostl: "",
        matnr: "",
        maktx: "",
        meins: "",
        lenum: "",
        lgtyp: "",
        lgpla: "",
        menge: 0,
        lgort: "",
        ebeln: "",
        ebelp: "",
        lgort: "",
        menge_c: "",
        menge_a: "",
        werks: "",
        vbeln: "",
        charg: "",
        help: "",
      },

      items: new Array(),
      busyDialog: null,

      onInit: function () {
        const oModel = new JSONModel(this.mainLocalModel);
        this.getView().setModel(oModel, "entity1");
        this.oMainModel = this.getOwnerComponent().getModel();

        this.busyDialog = new sap.m.BusyDialog({
          text: "",
        });

        this.oInputebeln = this.getView().byId("ebelnEdt");
        this.oInputebelp = this.getView().byId("ebelpCmb");
        this.oInputvbeln = this.getView().byId("vbelnEdt");
        this.oInputmatnrEdt = this.getView().byId("matnrEdt");
        this.oInputmatnrtxtEdt = this.getView().byId("matnrtxtEdt");
        this.oInputchargEdt = this.getView().byId("chargEdt");

        this.oInputebeln.onAfterRendering = function () {
          jQuery("#" + this.getId() + "-inner").attr("type", "search");
        };
        this.oInputebelp.onAfterRendering = function () {
          jQuery("#" + this.getId() + "-inner").attr("type", "search");
        };
        this.oInputvbeln.onAfterRendering = function () {
          jQuery("#" + this.getId() + "-inner").attr("type", "search");
        };
        this.oInputmatnrEdt.onAfterRendering = function () {
          jQuery("#" + this.getId() + "-inner").attr("type", "search");
        };
        this.oInputmatnrtxtEdt.onAfterRendering = function () {
          jQuery("#" + this.getId() + "-inner").attr("type", "search");
        };
        this.oInputchargEdt.onAfterRendering = function () {
          jQuery("#" + this.getId() + "-inner").attr("type", "search");
        };

        this.oRouter = sap.ui.core.UIComponent.getRouterFor(this);
        /*         this.oRouter
            .getRoute("View1")
            .attachPatternMatched(this._onObjectMatched, this); */
        this.oRouter.getRoute("View1").attachMatched(this.onRouteMatched, this);

        const oView = this.getView();
        const aNonEditableFields = oView
          .findElements(true)
          .filter((oElement) => {
            return oElement instanceof sap.ui.core.Control;
          });

        const oEbelnEdt = oView.byId("ebelnEdt");
        const oVbelnEdt = oView.byId("vbelnEdt");
        const oChargEdt = oView.byId("chargEdt");
        const oEbelpCmb = oView.byId("ebelpCmb");

        aNonEditableFields.forEach((oField) => {
          oField.attachBrowserEvent("click", function () {
            var fieldId = oField.getId();
            if (oEbelnEdt.getValue() && oVbelnEdt.getValue()) {
              //&& oChargEdt.getValue()
              switch (true) {
                case fieldId.includes("vbelnEdt"):
                  oVbelnEdt.setValueState(sap.ui.core.ValueState.Success);
                  oEbelnEdt.setValueState(sap.ui.core.ValueState.None);
                  oChargEdt.setValueState(sap.ui.core.ValueState.None);
                  oEbelpCmb.setValueState(sap.ui.core.ValueState.None);
                  break;
                case fieldId.includes("ebelnEdt"):
                  oEbelnEdt.setValueState(sap.ui.core.ValueState.Success);
                  oVbelnEdt.setValueState(sap.ui.core.ValueState.None);
                  oChargEdt.setValueState(sap.ui.core.ValueState.None);
                  oEbelpCmb.setValueState(sap.ui.core.ValueState.None);
                  break;
                case fieldId.includes("chargEdt"):
                  oChargEdt.setValueState(sap.ui.core.ValueState.Success);
                  oVbelnEdt.setValueState(sap.ui.core.ValueState.None);
                  oEbelnEdt.setValueState(sap.ui.core.ValueState.None);
                  oEbelpCmb.setValueState(sap.ui.core.ValueState.None);
                  break;
                case fieldId.includes("ebelpCmb"):
                  oEbelpCmb.setValueState(sap.ui.core.ValueState.Success);
                  oChargEdt.setValueState(sap.ui.core.ValueState.None);
                  oVbelnEdt.setValueState(sap.ui.core.ValueState.None);
                  oEbelnEdt.setValueState(sap.ui.core.ValueState.None);
                  break;
                default: //application-zbtpttsppprijemkobj-display-component---View1--ebelpCmb-inner
                  if (
                    document.activeElement.id.includes("ebelnEdt") ||
                    document.activeElement.id.includes("vbelnEdt") ||
                    document.activeElement.id.includes("chargEdt") ||
                    document.activeElement.id.includes("ebelpCmb")
                  ) {
                  } else {
                    oEbelpCmb.setValueState(sap.ui.core.ValueState.None);
                    oChargEdt.setValueState(sap.ui.core.ValueState.None);
                    oVbelnEdt.setValueState(sap.ui.core.ValueState.None);
                    oEbelnEdt.setValueState(sap.ui.core.ValueState.None);
                  }
                  break;
              }
            } else {
              if (fieldId.includes("--app--") || fieldId.includes("--shell")) {
                return;
              } else if (!oEbelnEdt.getValue()) {
                oEbelnEdt.focus();
                oEbelnEdt.setValueState(sap.ui.core.ValueState.Success);
                oVbelnEdt.setValueState(sap.ui.core.ValueState.None);
                oChargEdt.setValueState(sap.ui.core.ValueState.None);
                oEbelpCmb.setValueState(sap.ui.core.ValueState.None);
              } else if (!oEbelpCmb.getValue()) {
                oEbelpCmb.focus();
                oEbelpCmb.setValueState(sap.ui.core.ValueState.Success);
                oVbelnEdt.setValueState(sap.ui.core.ValueState.None);
                oChargEdt.setValueState(sap.ui.core.ValueState.None);
                oEbelnEdt.setValueState(sap.ui.core.ValueState.None);
              } else if (
                oEbelnEdt.getValue() &&
                oEbelpCmb.getValue() &&
                !oVbelnEdt.getValue()
              ) {
                oVbelnEdt.focus();
                oVbelnEdt.setValueState(sap.ui.core.ValueState.Success);
                oEbelnEdt.setValueState(sap.ui.core.ValueState.None);
                oChargEdt.setValueState(sap.ui.core.ValueState.None);
                oEbelpCmb.setValueState(sap.ui.core.ValueState.None);
              } /* else if (oEbelnEdt.getValue() && oEbelpCmb.getValue() && oVbelnEdt.getValue() && !oChargEdt.getValue()) {
                                  oChargEdt.focus();
                                  oChargEdt.setValueState(sap.ui.core.ValueState.Success);
                                  oEbelnEdt.setValueState(sap.ui.core.ValueState.None);
                                  oVbelnEdt.setValueState(sap.ui.core.ValueState.None);
                                  oEbelpCmb.setValueState(sap.ui.core.ValueState.None);
                              } */
            }
          });
        });
        jQuery.sap.delayedCall(500, this, function () {
          this.getView().byId("ebelnEdt").focus();
          oEbelnEdt.setValueState(sap.ui.core.ValueState.Success);
        });
      },

      onRouteMatched: function (oEvent) {
        const oHistory = sap.ui.core.routing.History.getInstance();
        const sPreviousHash = oHistory.getPreviousHash();
        const that = this;

        if (sPreviousHash?.includes("View2")) {
          this.delete(false, true);
        } else {
          jQuery.sap.delayedCall(500, this, function () {
            const element = that.getView().byId("ebelnEdt").getDomRef();
            if (element) {
              element.click();
            }
          });
        }
      },

      onScanFail: function (oEvent) {
        sap.m.MessageToast.show("Scan Error");
      },

      onScanSuccess: function (oEvent) {
        const bIsCanceled = oEvent.getParameter("cancelled");
        if (bIsCanceled === false) {
          var sBarcode = oEvent.getParameter("text");
          this.getView().byId("ebelnEdt").setValue(sBarcode);
        }
        this.getView().byId("ebelnEdt").fireLiveChange();
      },

      showDialog: function (messageKey, resetValue = true, i18nBool = true) {
        let errorMessage = messageKey;

        if (i18nBool) {
          errorMessage = this.getOwnerComponent()
            .getModel("i18n")
            .getResourceBundle()
            .getText(messageKey);
        } else {
          errorMessage = messageKey;
        }
        const element = this.getView().byId("matnrEdt").getDomRef();
        const oText = new sap.m.Text({
          text: errorMessage,
        }).addStyleClass("errorMessageText");

        const oCenterBox = new sap.m.HBox({
          items: [oText],
        }).addStyleClass("centerBoxWithMargin");

        const oDialog = new sap.m.Dialog({
          customHeader: new sap.m.Toolbar({
            content: [
              new sap.ui.core.Icon({
                src: "sap-icon://error",
                color: "red",
                size: "1.5rem",
              }),
              new sap.m.Title({
                text: "Chyba",
                level: sap.ui.core.TitleLevel.H2,
              }).addStyleClass("errorMessageTitle"),
            ],
          }),
          content: oCenterBox,
          beginButton: new sap.m.Button({
            text: "Zavrieť",
            press: function () {
              jQuery.sap.delayedCall(1000, this, function () {
                element.click();
              });
              oDialog.close();
            },
          }),
        });
        oDialog.open();
      },

      qrEdtchange: function (e) {
        if (this.getView().byId("ebelnEdt").getValue() === "") {
          return;
        }
        var oData = this.getView().getModel("entity1").getData();
        var t = e.getParameters("Value").value;

        /* if (e.getSource().getId().includes("lenum")) {
            lenum = true;
  
            try {
              var i = t.split(";").length - 1;
            } catch (error) {
              t = this.getView().byId("lenumEdt").getValue();
            }
          } else if (e.getSource().getId().includes("lgnum")) {
            try {
              var i = t.split(";").length - 1;
            } catch (error) {
              t = this.getView().byId("lgnumEdt").getValue();
            }
          } else if (e.getSource().getId().includes("ebeln")) {
            try {
              var i = t.split(";").length - 1;
            } catch (error) {
              t = this.getView().byId("ebelnEdt").getValue();
            }
          } else {
            try {
              var i = t.split(";").length - 1;
            } catch (error) {
              t = this.getView().byId("help-area").getValue();
            }
          }
  
          i = t.split(";").length - 1; */

        if (t.substring(0, 2) === "BS" && t.length >= 17 && t.includes(";;")) {
          var ebeln = t.split("BSTNR:")[1].split(";")[0];
          var ebelp = t.split("BSTPO:")[1].split(";")[0];

          if (ebeln) {
            oData.ebeln = ebeln;
            oData.ebelp = ebelp;
            this.getView().byId("ebelpCmb").setValue(ebelp);
          }
          this.sapgetdata(ebeln, ebelp);

          if (oData.ebeln != "" && oData.lenum != "" && oData.menge != "") {
            var Input = this.getView().byId("potvrdBtn");
            jQuery.sap.delayedCall(500, this, function () {
              Input.focus();
            });
          }
        } else {
          this.showDialog("nesQR", false);
          this.getView().byId("ebelnEdt").setValue("");
        }
        this.getView().getModel("entity1").refresh(true);
        //this.getView().byId("ebelnEdt").focus();
      },

      sapgetdata: function (ebeln, ebelp) {
        //var oModel = this.getView().getModel();
        var oDataM = this.getView().getModel("entity1").getData();
        var that = this;

        this.getView().setBusy(true);

        //   const oModel = new sap.ui.model.odata.v4.ODataModel({
        //     serviceUrl: "/odata/v4/srv/",  //nazov služby
        //     synchronizationMode: "None"
        // });

        // var aFilters = [];
        // var oEbelpFilter = new Filter({
        //   path: "ebelp",
        //   operator: FilterOperator.EQ,
        //   value1: ebelp,
        // });

        // var oEbelnFilter = new Filter({
        //   path: "ebeln",
        //   operator: FilterOperator.EQ,
        //   value1: ebeln,
        // });

        // var oCombinedFilter = new Filter({
        //   filters: [oEbelnFilter, oEbelpFilter],
        //   and: true,
        // });

        // aFilters.push(oCombinedFilter);
        // const oListBinding = this.oMainModel.bindList(
        //   "/PRESKL_05SET_GET_ENTITY",
        //   null,
        //   null,
        //   aFilters
        // );

        const olocalCAPMServiceModel = this.getView().getModel();
        const oBindingCtx = olocalCAPMServiceModel.bindContext(
          "/getData(...)",
          null,
          {
            deferred: true,
          }
        );

        oBindingCtx.setParameter("Ebeln", ebeln);
        oBindingCtx.setParameter("Ebelp", ebelp);

        oBindingCtx
          .execute()
          .then(() => {
            const oResult = oBindingCtx.getBoundContext().getObject();
            let oData = oResult?.value ?? oResult;

            oDataM.matnr = oData.matnr;
            oDataM.werks = oData.werks;
            oDataM.meins = oData.meins;
            (oDataM.menge_c = parseFloat(oData.mengeC).toFixed(3)),
            (oDataM.menge_a = parseFloat(oData.mengeA).toFixed(3)),
            (oDataM.maktx = oData.maktx);

            this.getView().setBusy(false);

            var InputEbeln = that.getView().byId("ebelnEdt");
            var InputVbeln = that.getView().byId("vbelnEdt");
            var InputCharg = that.getView().byId("chargEdt");
            if (!InputVbeln.getValue()) {
              jQuery.sap.delayedCall(300, this, function () {
                InputVbeln.focus();
                InputVbeln.setValueState(sap.ui.core.ValueState.Success);
                InputEbeln.setValueState(sap.ui.core.ValueState.None);
              });
            } else {
              jQuery.sap.delayedCall(300, this, function () {
                InputCharg.focus();
                InputCharg.setValueState(sap.ui.core.ValueState.Success);
                InputEbeln.setValueState(sap.ui.core.ValueState.None);
              });
            }

            that.getView().getModel("entity1").refresh(true);
          })
          .catch((oError) => {
            that.getView().setBusy(false);
            that.showDialog(oError, false, false);
            that.getView().byId("ebelnEdt").setValue("");
            that.getView().byId("ebelpCmb").setValue("");
          });

        // oListBinding
        //   .requestContexts()
        //   .then((aContexts) => {
        //     var isError = false;

        //     aContexts.forEach(function (oCtx) {
        //       const oData = oCtx.getObject();

        //       if (oData.matnr === "") {
        //         isError = true;
        //       }
        //     });

        //     that.getView().setBusy(false);

        //     var InputEbeln = that.getView().byId("ebelnEdt");
        //     var InputVbeln = that.getView().byId("vbelnEdt");
        //     var InputCharg = that.getView().byId("chargEdt");
        //     if (isError === true) {
        //       that.showDialog("noMatnr", false);
        //     } else if (!InputVbeln.getValue()) {
        //       jQuery.sap.delayedCall(300, this, function () {
        //         InputVbeln.focus();
        //         InputVbeln.setValueState(sap.ui.core.ValueState.Success);
        //         InputEbeln.setValueState(sap.ui.core.ValueState.None);
        //       });
        //     } else {
        //       jQuery.sap.delayedCall(300, this, function () {
        //         InputCharg.focus();
        //         InputCharg.setValueState(sap.ui.core.ValueState.Success);
        //         InputEbeln.setValueState(sap.ui.core.ValueState.None);
        //       });
        //     }

        //     that.getView().getModel("entity1").refresh(true);
        //   })
        //   .catch(function (oError) {
        //     that.getView().setBusy(false);
        //     that.showDialog(oError, false, false);
        //     that.getView().byId("ebelnEdt").setValue("");
        //     that.getView().byId("ebelpCmb").setValue("");
        //   });
      },

      onPressPotvrd: function (e) {
        var fields = [
          { id: "ebelnEdt", messageKey: "noebelnEdt" },
          { id: "vbelnEdt", messageKey: "novbelnEdt" },
          //{ id: "chargEdt", messageKey: "nochargEdt" } 17.2.2025 - nechcu kontrolu na šaržu
        ];

        for (var i = 0; i < fields.length; i++) {
          var field = this.getView().byId(fields[i].id);
          if (field.getValue() === "") {
            this.showDialog(fields[i].messageKey, false);
            var element = this.getView().byId("ebelnEdt").getDomRef();
            jQuery.sap.delayedCall(1500, this, function () {
              element.click();
            });
            return;
          }
        }

        var router = this.getOwnerComponent().getRouter();
        router.navTo("View2");
      },

      onEbelpChange: function (e) {
        var oData = this.getView().getModel("entity1").getData();
        var ebelp = e
          .getSource()
          .getSelectedItem()
          .getBindingContext("items")
          .getProperty("ebelp");
        for (var index = 0; index < this.items.length; index++) {
          if (this.items[index].ebelp === ebelp) {
            oData = this.items[index];
            this.getView().getModel("entity1").setData(oData);
          }
        }
      },

      delete: function (all, ins) {
        if (ins) {
          this.getView().byId("ebelnEdt").setValue("");
          //this.getView().byId("vbelnEdt").setValue("");
          this.getView().byId("ebelpCmb").setValue("");
          this.getView().byId("matnrEdt").setValue("");
          this.getView().byId("matnrtxtEdt").setValue("");
        }
        if (all) {
          this.getView().byId("vbelnEdt").setValue("");
          this.getView().byId("chargEdt").setValue("");
        }
        var that = this;
        jQuery.sap.delayedCall(1000, this, function () {
          var element = that.getView().byId("ebelnEdt").getDomRef();
          if (element) {
            element.click();
          }
        });
      },

      onPressVymaz: function (e) {
        this.delete(true, true);
      },
    });
  }
);
