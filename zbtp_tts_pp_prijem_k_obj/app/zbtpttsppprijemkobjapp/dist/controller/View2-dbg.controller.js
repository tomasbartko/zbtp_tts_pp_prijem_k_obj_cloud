sap.ui.define(
  ["sap/ui/core/mvc/Controller", "sap/m/MessageBox"],
  function (Controller, MessageBox) {
    "use strict";

    return Controller.extend("zbtpttsppprijemkobjapp.controller.View2", {
      oRouter: null,
      matdocDialog: null,
      busyDialog: null,
      finishType: 1,
      enter: false,

      onInit: function () {
        this.matdocDialog = sap.ui.xmlfragment(
          "zbtpttsppprijemkobjapp.fragments.matdocDialog",
          this
        );
        this.getView().addDependent(this.matdocDialog);
        this.oMainModel = this.getOwnerComponent().getModel();
        this.busyDialog = new sap.m.BusyDialog({
          text: "",
        });

        //change input field to type search for better manipulation and hide automatic field completion
        // this.oInputBrutto = this.getView().byId("lenumEdt");
        // this.oInputBrutto.onAfterRendering = function () {
        //   jQuery("#" + this.getId() + "-inner").attr("type", "search");
        // };
        this.oInputlgplaEdt = this.getView().byId("lgplaEdt");
        this.oInputlgplaEdt.onAfterRendering = function () {
          jQuery("#" + this.getId() + "-inner").attr("type", "search");
        };
        this.oInputlgnumEdt = this.getView().byId("lgnumEdt");
        this.oInputlgnumEdt.onAfterRendering = function () {
          jQuery("#" + this.getId() + "-inner").attr("type", "search");
        };
        this.oInputlgtypEdt = this.getView().byId("lgtypEdt");
        this.oInputlgtypEdt.onAfterRendering = function () {
          jQuery("#" + this.getId() + "-inner").attr("type", "search");
        };
        this.oInputmenge_c = this.getView().byId("menge_c");
        this.oInputmenge_c.onAfterRendering = function () {
          jQuery("#" + this.getId() + "-inner").attr("type", "search");
        };
        this.oInputmenge_a = this.getView().byId("menge_a");
        this.oInputmenge_a.onAfterRendering = function () {
          jQuery("#" + this.getId() + "-inner").attr("type", "search");
        };

        this.oInputmengeEdt = this.getView().byId("mengeEdt");
        this.oInputmengeEdt.onAfterRendering = function () {
          jQuery("#" + this.getId() + "-inner").attr("type", "search");
        };

        this.oRouter = sap.ui.core.UIComponent.getRouterFor(this);
        this.oRouter
          .getRoute("View2")
          .attachPatternMatched(this._onObjectMatched, this);
        this.oRouter.getRoute("View2").attachMatched(this.onRouteMatched, this);
        this.Kotuce = [];
        this.celkovaHmotnost = 0.0;

        //listener for keyboard - Enter
        document.addEventListener("keydown", (oEvent) => {
          if (oEvent.key === "Enter" && !this.enter) {
            this.onEnterPressed(oEvent);
          }
        });

        //focus logic
        const oView = this.getView();
        const aNonEditableFields = oView
          .findElements(true)
          .filter((oElement) => {
            return oElement instanceof sap.ui.core.Control;
          });

        // const oLenumEdt = oView.byId("lenumEdt");
        const oLgplaEdt = oView.byId("lgplaEdt");
        const oMengeEdt = oView.byId("mengeEdt");

        aNonEditableFields.forEach((oField) => {
          oField.attachBrowserEvent("click", function () {
            if (!oLgplaEdt.getValue()) {
              oLgplaEdt.focus();
              oLgplaEdt.setValueState(sap.ui.core.ValueState.Success);
              // oLenumEdt.setValueState(sap.ui.core.ValueState.None);
              oMengeEdt.setValueState(sap.ui.core.ValueState.None);
            } else {
              //if (!oMengeEdt.getValue()) {
              oMengeEdt.focus();
              oMengeEdt.setValueState(sap.ui.core.ValueState.Success);
              // oLenumEdt.setValueState(sap.ui.core.ValueState.None);
              oLgplaEdt.setValueState(sap.ui.core.ValueState.None);
            }
          });
        });

        jQuery.sap.delayedCall(500, this, function () {
          oLgplaEdt.getDomRef().click();
        });
      },
      _onObjectMatched: function (e) {
        //QR entity1mocne entity1le entity1 pipnuti "C"

        this.getView().getModel("entity1").refresh(true);
        var that = this;
        $(document).keydown(function (evt) {
          if (evt.keyCode == 67) {
            evt.preventDefault();
            var qrEdt = that.getView().byId("qrEdt");
            qrEdt.focus();
          }
        });
      },
      onRouteMatched: function (oEvent) {
        this.getView().byId("lgplaEdt").setValue("");
        // this.getView().byId("lenumEdt").setValue("");
        this.getView().byId("mengeEdt").setValue("");
        this.getView().byId("lgnumEdt").setValue("");
        this.getView().byId("lgtypEdt").setValue("");

        jQuery.sap.delayedCall(500, this, function () {
          const element = this.getView().byId("lgplaEdt").getDomRef();
          if (element) {
            element.click();
          }
        });

        // var oInput = this.byId("lgplaEdt");
        // if (oInput) {
        //   setTimeout(() => {
        //     oInput.focus();
        //   }, 100);
        // }
        // this.getView().getModel("entity1").refresh(true);
        // var olgplaEdt = this.getView().byId("lgplaEdt").getDomRef();
        // jQuery.sap.delayedCall(500, this, function () {
        //   olgplaEdt.click();
        // });
      },

      onAfterRendering: function (e) {
        // var olgplaEdt = this.getView().byId("lgplaEdt").getDomRef();
        // jQuery.sap.delayedCall(500, this, function () {
        //   olgplaEdt.click();
        // });
        var oInput = this.byId("lgplaEdt");
        if (oInput) {
          setTimeout(() => {
            oInput.focus();
          }, 50);
        }
        this.getView().getModel("entity1").refresh(true);
      },
      backHome: function (e) {
        var router = this.getOwnerComponent().getRouter();
        router.navTo("View1", {}, true);
      },

      //custom dialog + logic after click on a button
      showDialog: function (
        messageKey,
        resetValue = true,
        i18nBool = true,
        backView1 = false
      ) {
        let errorMessage = messageKey;

        if (i18nBool) {
          errorMessage = this.getOwnerComponent()
            .getModel("i18n")
            .getResourceBundle()
            .getText(messageKey);
        } else {
          errorMessage = messageKey;
        }

        var that = this;
        var element = this.getView().byId("mengeEdt").getDomRef();
        const oText = new sap.m.Text({ text: errorMessage }).addStyleClass(
          "errorMessageText"
        );
        var stext = "";

        var sSrc = "";
        var sColor = "";

        if (errorMessage.includes("nezhoduje")) {
          sSrc = "sap-icon://alert";
          sColor = "orange";
          stext = "Upozornenie";
        } else if (!errorMessage.includes("vytvoreny")) {
          sSrc = "sap-icon://error";
          sColor = "red";
          stext = "Chyba";
        } else {
          sSrc = "sap-icon://status-positive";
          sColor = "green";
          stext = "Úspech";
        }

        const oCenterBox = new sap.m.HBox({
          items: [oText],
        }).addStyleClass("centerBoxWithMargin");

        const oDialog = new sap.m.Dialog({
          customHeader: new sap.m.Toolbar({
            content: [
              new sap.ui.core.Icon({
                src: sSrc,
                color: sColor,
                size: "1.5rem",
              }),
              new sap.m.Title({
                text: stext,
                level: sap.ui.core.TitleLevel.H2,
              }).addStyleClass("errorMessageTitle"),
            ],
          }),
          content: oCenterBox,
          beginButton: new sap.m.Button({
            text: "Zavrieť",
            press: function () {
              that.enter = false;

              if (resetValue) {
                that.getView().byId("lgplaEdt").setValue("");
                // that.getView().byId("lenumEdt").setValue("");
                that.getView().byId("mengeEdt").setValue("");
                that.getView().byId("lgnumEdt").setValue("");
                that.getView().byId("lgtypEdt").setValue("");
              }
              if (backView1) {
                oDialog.close();
                that.oRouter.navTo("View1");
                return;
              }
              jQuery.sap.delayedCall(1000, this, function () {
                element.click();
              });
              oDialog.close();
            },
          }),
        });
        oDialog.open();
      },

      //open fragment
      onPressUkPr: function (e) {
        this.matdocDialog.open();
      },
      /*     onPressContinue: function (e) {
        var text = this.getOwnerComponent()
          .getModel("i18n")
          .getResourceBundle()
          .getText("mengeContinue");
        sap.m.MessageToast.show(text);
      }, */
      onPressFinish: function (e) {
        let oData = this.getView().getModel("entity1").getData();
        //reset value and come back to view1
        if (this.finishType == 2) {
          this.getView().byId("lgplaEdt").setValue("");
          // this.getView().byId("lenumEdt").setValue("");
          this.getView().byId("lgnumEdt").setValue("");
          this.getView().byId("lgtypEdt").setValue("");
          this.getView().byId("mengeEdt").setValue("");

          Object.keys(oData).forEach((atribute) => {
            oData[atribute] = "";
          });

          this.getView().getModel("entity1").refresh(true);

          var router = this.getOwnerComponent().getRouter();
          router.navTo("View1");
          return;
        }

        const inputMenge = this.getView()
          .byId("mengeEdt")
          .getValue()
          .replace(",", ".");

        if (oData.lgpla === "") {
          this.showDialog("noLgplaEdt", false);
          var element = this.getView().byId("lgplaEdt").getDomRef();
          jQuery.sap.delayedCall(1500, this, function () {
            element.click();
          });
          return;
        }

        if (inputMenge === "") {
          this.showDialog("nomengeEdt", false);
          var element = this.getView().byId("mengeEdt").getDomRef();
          jQuery.sap.delayedCall(1500, this, function () {
            element.click();
          });
          return;
        }

        // const oModel = new sap.ui.model.odata.v4.ODataModel({
        //   serviceUrl: "/odata/v4/srv/", //nazov služby
        //   synchronizationMode: "None",
        // });
        // var i = {};
        // var r = [];

        // var s = {};
        // s.Ebeln = oData.ebeln;
        // s.Ebelp = oData.ebelp;
        // s.Matnr = oData.matnr;
        // s.Lgnum = oData.lgnum;
        // s.Lgpla = oData.lgpla;
        // s.Lgtyp = oData.lgtyp;
        // s.Lgort = oData.lgort;
        // s.Meins = oData.meins;
        // s.Menge = inputMenge;
        // s.Vbeln = oData.vbeln;
        // s.Charg = oData.charg;
        // s.Werks = oData.werks;
        // s.EWMWarehouse = oData.eWMWarehouse;
        // s.EWMStorageBin = oData.wWMStorageBin;
        // r.push(s);

        // i.Ebeln = s.Ebeln;
        // i.Ebeln = oData.ebeln;
        // i.Ebelp = oData.ebelp;
        // i.Matnr = oData.matnr;
        // i.Lgnum = oData.lgnum;
        // i.Lgpla = oData.lgpla;
        // i.Lgtyp = oData.lgtyp;
        // i.Lgort = oData.lgort;
        // i.Meins = oData.meins;
        // i.Menge = inputMenge;
        // i.Vbeln = oData.vbeln;
        // i.Charg = oData.charg;
        // i.Werks = oData.werks;
        // i.EWMWarehouse = oData.eWMWarehouse;
        // i.EWMStorageBin = oData.wWMStorageBin;
        // i.MaterialDocument = "";
        // i.MaterialDocumentYear = "";
        // i.Preskl_05Set = r;

        //update menge
        //21.2.2025 - based on new requirements
        var sumMenge;
        if (oData.menge_a) {
          sumMenge = parseFloat(oData.menge_a) + parseFloat(inputMenge);
        } else {
          sumMenge = parseFloat(inputMenge);
        }
        var updateMenge = new Intl.NumberFormat("en-US", {
          minimumFractionDigits: 3,
          maximumFractionDigits: 3,
        }).format(sumMenge);

        var that = this;

        that.getView().setBusy(true);
        // console.log(i);

        // var oListBinding = this.oMainModel.bindList(
        //   "/Preskl_05HeaderSet",
        //   null,
        //   null,
        //   null,
        //   null
        // );

        // var oContext = oListBinding.create(i);
        // oContext
        //   .created()
        //   .then(() => {
        //     // var oData = oContext.getObject();
        //     that.oMainModel.deleteCreatedContext(oContext);
        //     let message;

        //     //     that.getView().setBusy(false);
        //     //     if (oData.MaterialDocument) {
        //     //       let matDoc = `${oData.MaterialDocument}/${oData.MaterialDocumentYear}`;
        //     message = `Materialový dokument bol vytvoreny`;

        //     if (that.finishType === 1) {
        //       //&& !e.Message
        //       that.showDialog(message, false, false, true);
        //     } else {
        //       that.getView().byId("menge_a").setValue(updateMenge);
        //       that.showDialog(message, true, false, false);
        //     }
        //     //     } else {
        //     //       message = oData?.Message
        //     //         ? oData?.Message
        //     //         : "Neporadilo sa vytvoriť materialový doklad";
        //     //       that.showDialog(message, true, false);
        //     //     }
        //   })
        //   .catch((e) => {
        //     const eMessage = e.Message || e.message || "Neznama chyba";
        //     that.getView().setBusy(false);
        //     that.showDialog(eMessage, false, false, false);
        //   });

        const olocalCAPMServiceModel = this.getView().getModel();
        const oBindingCtx = olocalCAPMServiceModel.bindContext(
          "/createDoc(...)",
          null,
          {
            deferred: true,
          }
        );

        oBindingCtx.setParameter("Ebeln", oData.ebeln);
        oBindingCtx.setParameter("Ebelp", oData.ebelp);
        oBindingCtx.setParameter("Matnr", oData.matnr);
        oBindingCtx.setParameter("Lgnum", oData.lgnum);
        oBindingCtx.setParameter("Lgpla", oData.lgpla);
        oBindingCtx.setParameter("Lgtyp", oData.lgtyp);
        // oBindingCtx.setParameter("Lgort", oData.lgort);
        oBindingCtx.setParameter("Meins", oData.meins);
        oBindingCtx.setParameter("Menge", inputMenge);
        oBindingCtx.setParameter("Total_Menge", oData.menge_c);
        oBindingCtx.setParameter("Actual_Menge", oData.menge_a);
        oBindingCtx.setParameter("Vbeln", oData.vbeln);
        oBindingCtx.setParameter("Charg", oData.charg);
        oBindingCtx.setParameter("Werks", oData.werks);
        // oBindingCtx.setParameter("EWMWarehouse", oData.eWMWarehouse);
        // oBindingCtx.setParameter("EWMStorageBin", oData.wWMStorageBin);

        oBindingCtx
          .execute()
          .then(() => {
            const oResult = oBindingCtx.getBoundContext().getObject();
            let oData = oResult?.value ?? oResult;

            // that.oMainModel.deleteCreatedContext(oContext);
            let message;

            that.getView().setBusy(false);
            //     if (oData.MaterialDocument) {
            //       let matDoc = `${oData.MaterialDocument}/${oData.MaterialDocumentYear}`;
            message = `Materialový dokument bol vytvoreny`;

            if (that.finishType === 1) {
              //&& !e.Message
              that.showDialog(message, false, false, true);
            } else {
              that.getView().byId("menge_a").setValue(updateMenge);
              that.showDialog(message, true, false, false);
            }
          })
          .catch((oError) => {
            const eMessage =
              oError.Message || oError.message || "Neznama chyba";
            that.getView().setBusy(false);
            that.showDialog(eMessage, false, false, false);
          });

        // return;

        // oModel.create("/Preskl_05HeaderSet", i, {
        //   success: function (e, t) {
        //     let message;

        //     that.getView().setBusy(false);
        //     if (e.Mblnr) {
        //       let matDoc = `${e.Mblnr}/${e.Mjahr}`;
        //       message = e.Message
        //         ? `Materialový dokument bol vytvoreny: ${matDoc},
        // ale program narazil na chybu: ${e.Message}`
        //         : `Prijaté, doklad : ${matDoc}`;

        //       if (that.finishType === 1) {
        //         //&& !e.Message
        //         that.showDialog(message, false, false, true);
        //       } else {
        //         that.getView().byId("menge_a").setValue(updateMenge);
        //         that.showDialog(message, true, false, false);
        //       }
        //     } else {
        //       message = e.Message
        //         ? e.Message
        //         : "Neporadilo sa vytvoriť materialový doklad";
        //       that.showDialog(message, true, false);
        //     }
        //   },
        //   error: function (e) {
        //     that.getView().setBusy(false);
        //     that.showDialog(e.Message, false, false, false);
        //   },
        // });
      },
      //zapis
      onPressmatdoc1: function (e) {
        this.finishType = 1;
        this.onPressFinish(e);
        this.matdocDialog.close();
      },
      //vrátiť bez zápisu
      onPressmatdoc2: function (e) {
        this.finishType = 2;
        this.matdocDialog.close();
        this.onPressFinish(e);
      },
      //pokračovať v príjme
      onPressmatdoc3: function (e) {
        this.matdocDialog.close();
        this.finishType = 3;
        this.onPressFinish(e);
      },
      //close fragment
      onPressmatdoc4: function (e) {
        this.matdocDialog.close();
        var element = this.getView().byId("mengeEdt").getDomRef();
        jQuery.sap.delayedCall(1000, this, function () {
          element.click();
        });
      },

      //if user press enter the same function as pressmatdoc3
      onEnterPressed: function (event) {
        if (!event.target.id.includes("mengeEdt")) {
          return;
        }
        //this.showDialog(event.key +', key code' + event.keyCode +'target.id'+ event.target.id, false, false);

        let oCurrentElement = document.activeElement;
        if (oCurrentElement.parentElement.id.includes("View1")) return;
        this.enter = true;

        this.finishType = 1;
        this.matdocDialog.close();
        this.onPressFinish();
      },
      /**
       * Similar to onAfterRendering, but this hook is invoked before the controller's View is re-rendered
       * (NOT before the first rendering! onInit() is used for that one!).
       * @memberOf zbtpttsppprijemzexteru.view.View2
       */
      //	onBeforeRendering: function() {
      //
      //	},

      /**
       * Called when the View has been rendered (so its HTML is part of the document). entity1st-rendering manipulations of the HTML could be done here.
       * This hook is the same one that SAPUI5 controls get after being rendered.
       * @memberOf zbtpttsppprijemzexteru.view.View2
       */
      /* onAfterRendering: function () {

			}, */
      qrEdtchange: function (e) {
        var oData = this.getView().getModel("entity1").getData();
        var t = e.getParameters("Value");

        // if (e.getSource().getId().includes("lenum")) {
        //   lenum = true;

        //   try {
        //     var i = t.split(";").length - 1;
        //   } catch (error) {
        //     t = this.getView().byId("lenumEdt").getValue();
        //   }
        if (e.getSource().getId().includes("lgpla")) {
          try {
            var i = t.split(";").length - 1;
          } catch (error) {
            t = this.getView().byId("lgplaEdt").getValue();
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

        i = t.split(";").length - 1;
        //LENUM:3000000506;;
        // if (
        //   t.substring(0, 2) === "LE" &&
        //   t.length >= 17 &&
        //   e.getSource().getId().includes("lenum")
        // ) {
        //   var lenum = t.split("LENUM:")[1].split(";")[0];

        //   if (lenum) {
        //     oData.lenum = lenum;
        //   }
        //   //this.sapgetdata(lenum);

        //   if (oData.ebeln != "" && oData.lenum != "" && oData.menge != "") {
        //     var Input = this.getView().byId("mengeEdt");
        //     jQuery.sap.delayedCall(500, this, function () {
        //       Input.click();
        //     });
        //   }
        //   var f2 = new Array();

        //   var B = new sap.ui.model.Filter({
        //     path: "Lenum",
        //     operator: sap.ui.model.FilterOperator.EQ,
        //     value1: lenum,
        //   });
        //   f2.push(B);
        //   //Doplnenie materialu na kontrolu voči materialu na skladovej jednotke
        //   let C = new sap.ui.model.Filter({
        //     path: "Message",
        //     operator: sap.ui.model.FilterOperator.EQ,
        //     value1: oData.matnr,
        //   });
        //   f2.push(C);

        //   var that = this;
        //   this.getView().setBusy(true);
        //   this.getView()
        //     .getModel()
        //     .read("/Preskl_05HeaderSet()", {
        //       filters: f2,
        //       success: function (data) {
        //         that.getView().setBusy(false);

        //         if (data.results[0].Mtype == "E") {
        //           that.showDialog(data.results[0].Message, false, false);
        //           return;
        //         }

        //         oData.lgnum = data.results[0].Lgnum;
        //         oData.lgtyp = data.results[0].Lgtyp;
        //         oData.lgpla = data.results[0].Lgpla;
        //         oData.lgort = data.results[0].Werks;
        //         that.getView().getModel("entity1").refresh(true);

        //         if (data.results[0].Message?.includes("nezhoduje"))
        //           that.showDialog(data.results[0].Message, false, false);

        //         // that.getView().byId("input-vahaBrutto").setValue(e.results[0].Netto);
        //       },
        //       error: function (e) {
        //         that.getView().setBusy(false);
        //         that.showDialog(e.message, false, false);
        //       },
        //     });
        if (
          t.substring(0, 2) === "LG" &&
          t.length >= 17 &&
          t.includes(";;") &&
          e.getSource().getId().includes("lgplaEdt")
        ) {
          if (t.includes("LGNUM:")) {
            var lgnum = t.split("LGNUM:")[1].split(";")[0];
          }
          if (t.includes("LGTYP:")) {
            var lgtyp = t.split("LGTYP:")[1].split(";")[0];
          }
          if (t.includes("LGORT:")) {
            var lgort = t.split("LGORT:")[1].split(";")[0];
          }
          if (t.includes("LGPLA:")) {
            var lgpla = t.split("LGPLA:")[1].split(";")[0];
          }

          if (lgpla) {
            oData.lgnum = lgnum;
            oData.lgtyp = lgtyp;
            oData.lgpla = lgpla;
            oData.lgort = lgort;
          }

          if (oData.ebeln != "" && oData.menge != "") {
            var Input = this.getView().byId("mengeEdt");
            jQuery.sap.delayedCall(500, this, function () {
              Input.click();
            });
          }
        } else {
          if (e.getSource().getId().includes("lgpla")) {
            this.showDialog("nesQR", false);
            this.getView().byId("lgplaEdt").setValue("");
          }
        }
        this.getView().getModel("entity1").refresh(true);

        var element = this.getView().byId("mengeEdt").getDomRef();
        jQuery.sap.delayedCall(1500, this, function () {
          element.click();
        });
      },
      // onScanSuccess: function (oEvent) {
      //   var bIsCanceled = oEvent.getParameter("cancelled");
      //   if (bIsCanceled === false) {
      //     var sBarcode = oEvent.getParameter("text");
      //     // this._qrGetObject(sBarcode);
      //     this.getView().byId("lenumEdt").setValue(sBarcode);
      //   }

      //   this.getView().byId("lenumEdt").fireLiveChange();
      // },
      // onScanFail: function (e) {
      //   sap.m.MessageToast.show("Scan Error");
      // },
      onScanSuccess1: function (oEvent) {
        var bIsCanceled = oEvent.getParameter("cancelled");
        if (bIsCanceled === false) {
          var sBarcode = oEvent.getParameter("text");
          // this._qrGetObject(sBarcode);
          this.getView().byId("lgplaEdt").setValue(sBarcode);
        }

        this.getView().byId("lgplaEdt").fireLiveChange();
      },
      onScanFail1: function (e) {
        sap.m.MessageToast.show("Scan Error");
      },

      /**
       * Called when the Controller is destroyed. Use this one to free resources and finalize activities.
       * @memberOf zbtpttsppprijemzexteru.view.View2
       */
      onExit: function () {
        sap.ui
          .getCore()
          .setModel("entity1", this.getView().getModel("entity1"));
      },
    });
  }
);
