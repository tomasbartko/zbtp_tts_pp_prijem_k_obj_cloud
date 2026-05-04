sap.ui.define([
	"sap/ui/base/Object",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageBox",
    "zpp/zppplnt/model/formatter",
    "zpp/zppplnt/controller/DisponibilityCheckDialog",
], function (baseObject, JSONModel, MessageBox, formatter, DisponibilityCheckDialog) {
	"use strict";

    return baseObject.extend("zpp.zppplnt.controller.SalesOrderDetailPopover", {

		constructor : function (oCallerController, sFragment) {
            this.formatter = formatter;
			this._oCallerController = oCallerController;
            if (!sFragment) {
                this._sFragment = "zpp.zppplnt.view.SalesOrderDetailPopover";
            } else {
                this._sFragment = sFragment;
            }
		},
        

		exit : function () {
            if (this._oDialog) {
                this.getView().removeDependent(this._oDialog);
                this._oDialog.destroy(true);
            }
            if (this._oPopover) {
                this.getView().removeDependent(this._oPopover);
                this._oPopover.destroy(true);
            }
            delete this._oDialog;            
            delete this._oPopover;            
			delete this._oCallerController;
		},

        getPopover: function() {
            return this._oPopover;
        },        

        getDialog: function() {
            return this._oDialog;
        },

        getView: function() {
            return this._oCallerController.getView();
        },

        getCallerController: function() {
            return this._oCallerController;
        },

        getOwnerComponent: function() {
            return this._oCallerController.getOwnerComponent();
        },
        
        
        getModel: function(oModel) {
            return this._oCallerController.getModel(oModel);
        },
        
        getPltModel: function() {
            return this.getOwnerComponent().getPltModel();
        },

        openPopover: function(oItem, oEvent) {
            var oOrderData = oItem.getBindingContext("Data").getObject();

            this.iPopoverOffsetX = oEvent.getParameter("popoverOffsetX");
            if (this.iPopoverOffsetX === undefined) {
                this.iPopoverOffsetX = 0;
            }

            var popoverReady = new $.Deferred();
            this.getOwnerComponent().setBusy(true); 

            if (!this._oPopover) {
                sap.ui.core.Fragment.load({
                    id: this.getView().getId(),
                    name: this._sFragment,
                    type: "XML",
                    controller: this
                }).then(function(oPopover){                    
                    this._oPopover = oPopover;
                    this._oPopover.setModel(new JSONModel(), "popover");
                    this.getView().addDependent(this._oPopover);
                    popoverReady.resolve();
                }.bind(this));
            } else {
                popoverReady.resolve();
            }

            console.log(this.getModel("Data"));

            popoverReady.then(async ()=> {
                try {
                    const mrpDoc = await this.readMRP(oOrderData);

                    this._oPopover.getModel("popover").setData( {
                        orderData: oOrderData,
                        MRPDocuments: mrpDoc    
                    });
                    //this._oPopover.setModal(false);
                    this.getOwnerComponent().setBusy(false); 
                    this._oPopover.open()//.setOffsetX(this.iPopoverOffsetX).openBy(oItem);
                } catch (oErr) {
                    MessageBox.error("Chyba načítania MRP dokumentov", {details: oErr});
                }
            });

        },       
        
        readMRP: async function(oOrderData) {
            try {
                const mrpDocFinalResult = await this.getPltModel().getMRPDocumentsForSalesOrder(oOrderData);                
                const mrpDocSecondaryResult = await this.getPltModel().getMRPDocumentsForSalesOrder(oOrderData, "630");

                mrpDocFinalResult.results = mrpDocFinalResult.results.filter(r => r.Plumi === "+" || r.Plumi === "-" );
                mrpDocSecondaryResult.results = mrpDocSecondaryResult.results.filter(r => r.Plumi === "+" || r.Plumi === "-" );

                const result = {
                        final: {
                            items: mrpDocFinalResult.results,
                            finalVisible: mrpDocFinalResult.results.length > 0,
                            secondaryVisible: false
                        },
                        secondary: {
                            items: mrpDocSecondaryResult.results,
                            finalVisible: false,
                            secondaryVisible: mrpDocSecondaryResult.results.length > 0
                        }            
                    };
                return result;
            } catch (err) {
                throw err;
            }
        },
        
        onPopoverSalesOrderStartPress: function(oEvent) {
            /*
            let oSO = this._oSalesOrderPopover.getModel("popover").getProperty("/orderData");     
            let pltModel = this.getOwnerComponent().getPltModel();
            
            let oNewOrder = {
                Kdauf: oSO.Vbeln,
                Kdpos: oSO.Posnr
            };
            pltModel.createPlanTableOrder({}, oNewOrder).done(result => {

                this._oSalesOrderPopover.close();
                sap.m.MessageBox.success(
                    "Pl.zák. "+result.Plnum + " je založená", {
                        title: "Info",
                        actions: [sap.m.MessageBox.Action.OK],
                        onClose: function () {
                        }
                    });

                this.getOwnerComponent().refreshOrders([{Plnum: result.Plnum, Typkz: "2"}]);

            }).fail(err => {

                sap.m.MessageBox.error(
                    pltModel.getError(err), {
                        title: "Chyba",
                        actions: [sap.m.MessageBox.Action.OK],
                        onClose: function () {
                        }
                    });

            });
            */
        },
        

        onClosePress: function(oEvent) {
            this._oPopover.close();
        },
        
        onStartFinalPress: function() {
            var oOrder = this._oPopover.getModel("popover").getProperty("/orderData");
            var oMrpFinalItems = this._oPopover.getModel("popover").getProperty("/MRPDocuments/final/items");
            let pltModel = this.getOwnerComponent().getPltModel();
                
            let openedQuantity = 0;
            let targetQuantity = 0;
            oMrpFinalItems.forEach(it => {
                if (it.Delkz === "VC") {
                    openedQuantity += Number(it.Mng01);
                }
                if (it.Delkz === "FE") {
                    openedQuantity -= Number(it.Mng01);
                }
            });
            openedQuantity = openedQuantity.toFixed(3);                        
            targetQuantity = Number(openedQuantity) <= 0 ? 0 : openedQuantity;

            let dateFinish = new Date(oOrder.Edatu);

            var _openDialog = (oDialog, aTaskList) => {
                this._oProdordCreateInputDialog = oDialog;
                const oPopModel = this._oPopover.getModel("popover");
                const oConversion = {
                    IAction: "CR_FINAL",
                    Kdauf: oOrder.Vbeln,
                    Kdpos: oOrder.Posnr,
                    TaskList: aTaskList.map((o,i)=> {o.Key=i; return o} ),
                    TotalQuantity: openedQuantity, 
                    TargetQuantity: targetQuantity, 
                    Amein: oOrder.Vrkme,
                    GltrsTs: dateFinish,
                    Matnr: oOrder.Matnr,
                    Werks: "1000",                  
                    SelectedTaskKey: null
                }

                oConversion.MessageStripText = "Bude založená výrobná zákazka a párovacia zákazka";

                oPopModel.setProperty("/conversion", oConversion);
                this._oProdordCreateInputDialog.setModel(oPopModel, "popover");
                this._oProdordCreateInputDialog.open();                          
            }
        
            //this._oPopover.setModal(true);
    
            pltModel.getTaskListForMaterial(oOrder.Matnr, "1000").then(oResult => {
                this.getCallerController().loadProdordCreateInputDialogFragment(this).then((oDialog) => {
                    _openDialog(oDialog, oResult.results);
                });     
            });

        },

        onStartSecondaryPress: function() {
            var oOrder = this._oPopover.getModel("popover").getProperty("/orderData");
            var oMrpFinalItems = this._oPopover.getModel("popover").getProperty("/MRPDocuments/final/items");
            var oMrpSecondaryItems = this._oPopover.getModel("popover").getProperty("/MRPDocuments/secondary/items");
            let pltModel = this.getOwnerComponent().getPltModel();
                
            let openedQuantity = 0;
            let targetQuantity = 0;
            let matnr = null;
            oMrpFinalItems.forEach(it => {
                if (it.Delkz === "VC") {
                    openedQuantity += Number(it.Mng01) * 1.2; //+20%
                }
            });            
            oMrpSecondaryItems.forEach(it => {
                if (it.Delkz === "FE") {
                    openedQuantity -= Number(it.Mng01);
                }
            });
            openedQuantity = openedQuantity.toFixed(3);                        
            targetQuantity = Number(openedQuantity) <= 0 ? 0 : openedQuantity;

            let dateFinish = new Date(oOrder.Edatu);
            dateFinish.setDate(dateFinish.getDate()-7);

            var _openDialog = (oDialog, aTaskList) => {
                this._oProdordCreateInputDialog = oDialog;
                const oPopModel = this._oPopover.getModel("popover");
                const oConversion = {
                    IAction: "CR_SB",
                    Kdauf: oOrder.Vbeln,
                    Kdpos: oOrder.Posnr,
                    TaskList: aTaskList.map((o,i)=> {o.Key=i; return o} ),
                    TotalQuantity: openedQuantity, 
                    TargetQuantity: targetQuantity, 
                    Amein: oOrder.Vrkme,
                    GltrsTs: dateFinish,
                    Matnr: oMrpSecondaryItems[0].IMatnr,
                    Werks: "1000",
                    SelectedTaskKey: null
                }

                oConversion.MessageStripText = "Bude založená výrobná zákazka pre MET";

                oPopModel.setProperty("/conversion", oConversion);
                this._oProdordCreateInputDialog.setModel(oPopModel, "popover");
                this._oProdordCreateInputDialog.open();                          
            }
        
            //this._oPopover.setModal(true);
    
            pltModel.getTaskListForMaterial(oMrpSecondaryItems[0].IMatnr, "1000").then(oResult => {
                this.getCallerController().loadProdordCreateInputDialogFragment(this).then((oDialog) => {
                    _openDialog(oDialog, oResult.results);
                });     
            });
        },

        onProdordCreateConfirm: function() {
            const oPopModel = this._oPopover.getModel("popover");
            const oConversion = oPopModel.getProperty("/conversion");            
            const pltModel = this.getOwnerComponent().getPltModel();
            const oDate = new Date();
            oDate.setHours(0);
            oDate.setMinutes(0);
            oDate.setSeconds(0);
            oDate.setMilliseconds(0);

            if (oConversion.IAction === "CR_FINAL") {

                if (oConversion.TargetQuantity <= 0) {
                    MessageBox.error("Zadajte kladné množstvo!");
                    return;
                }
                if (oConversion.GltrsTs < oDate ) {
                    MessageBox.error("Termín ukončenia je v minulosti!");
                    return;
                }                

                this._createFinalOrder();       

            } else if (oConversion.IAction === "CR_SB") {

                if (oConversion.TargetQuantity <= 0) {
                    MessageBox.error("Zadajte kladné množstvo!");
                    return;
                }
                if (oConversion.GltrsTs < oDate ) {
                    MessageBox.error("Termín ukončenia je v minulosti!");
                    return;
                }                

                this._createSecondaryOrder(); 

            }

        },

        _createFinalOrder: async function() {
            const oPopModel = this._oPopover.getModel("popover");
            const oConversion = oPopModel.getProperty("/conversion");            
            const oOrderData = this._oPopover.getModel("popover").getProperty("/orderData");            
            const pltModel = this.getOwnerComponent().getPltModel();

            let oNewOrder = {
                IAction: oConversion.IAction,
                Kdauf: oConversion.Kdauf,
                Kdpos: oConversion.Kdpos,
                Psmng: oConversion.TargetQuantity,
                GltrsTs: oConversion.GltrsTs                
            };

            if (oConversion.SelectedTaskKey) {
                let oTask = oConversion.TaskList[oConversion.SelectedTaskKey];
                oNewOrder.Plnnr = oTask.Plnnr;
                oNewOrder.Plnal = oTask.Plnal;
                oNewOrder.Plnty = oTask.Plnty;
            }        
            
            let oNewActivity = {
                IActivity: oConversion.IAction,
                PlanTableOrderSet: [oNewOrder],
                PlanTableActivityReturnSet: []
            }

            this._oProdordCreateInputDialog.setBusy(true);

            try {                
                let matAvailResult = await pltModel.getComponentsAvailability({
                        Matnr: oConversion.Matnr, 
                        Werks: oConversion.Werks, 
                        Datuv: oConversion.GltrsTs, 
                        Menge: oConversion.TargetQuantity,
                        Prreg: "ZO"
                    });

                if (matAvailResult.results.find(r => r.Flag === "X")) {
                    //dialog a pockat na potvrdenie
                    const disponibilityDialog = new DisponibilityCheckDialog(this.getView());        
                    await disponibilityDialog.show({components: matAvailResult.results.filter(r => r.Flag !== 'N')});                    
                }

                
                let result = await pltModel.createPlanTableActivity({}, oNewActivity)
                  
                if (result.PlanTableActivityReturnSet && result.PlanTableActivityReturnSet.results[0]) {
                    sap.m.MessageBox.success(result.PlanTableActivityReturnSet.results[0].Message);
                } 
                                              

                const mrpDoc = await this.readMRP(oOrderData);
                this._oPopover.getModel("popover").setProperty("/MRPDocuments", mrpDoc);                
                this.onProdordCreateClose();
            }            
            catch(err) {
                if (err) {
                    sap.m.MessageBox.error(
                        pltModel.getError(err), {
                            details: err
                        });
                    }
            };

            this._oProdordCreateInputDialog.setBusy(false);            

        },

        _createSecondaryOrder: async function() {
            const oPopModel = this._oPopover.getModel("popover");
            const oConversion = oPopModel.getProperty("/conversion");            
            const oOrderData = this._oPopover.getModel("popover").getProperty("/orderData");            
            const pltModel = this.getOwnerComponent().getPltModel();

            let oNewOrder = {
                IAction: oConversion.IAction,
                Kdauf: oConversion.Kdauf,
                Kdpos: oConversion.Kdpos,
                Matnr: oConversion.Matnr,
                Werks: oConversion.Werks,
                Psmng: oConversion.TargetQuantity,
                GltrsTs: oConversion.GltrsTs                
            };

            if (oConversion.SelectedTaskKey) {
                let oTask = oConversion.TaskList[oConversion.SelectedTaskKey];
                oNewOrder.Plnnr = oTask.Plnnr;
                oNewOrder.Plnal = oTask.Plnal;
                oNewOrder.Plnty = oTask.Plnty;
            }        
            
            let oNewActivity = {
                IActivity: oConversion.IAction,
                PlanTableOrderSet: [oNewOrder],
                PlanTableActivityReturnSet: []
            }

            this._oProdordCreateInputDialog.setBusy(true);

            try {
                let matAvailResult = await pltModel.getComponentsAvailability({
                    Matnr: oConversion.Matnr, 
                    Werks: oConversion.Werks, 
                    Datuv: oConversion.GltrsTs, 
                    Menge: oConversion.TargetQuantity, 
                    Prreg: "ZO"
                });

                if (matAvailResult.results.find(r => r.Flag === "X")) {
                    //dialog a pockat na potvrdenie
                    const disponibilityDialog = new DisponibilityCheckDialog(this.getView());        
                    await disponibilityDialog.show({components: matAvailResult.results.filter(r => r.Flag !== 'N')});                    
                }                
                
                let result = await pltModel.createPlanTableActivity({}, oNewActivity)
                
                if (result.PlanTableActivityReturnSet && result.PlanTableActivityReturnSet.results[0]) {
                    sap.m.MessageBox.success(result.PlanTableActivityReturnSet.results[0].Message);
                }                

                if (result.PlanTableOrderSet && result.PlanTableOrderSet.results) {

                    let aObjects = result.PlanTableOrderSet.results.map(o => {
                        if (o.Plnum) {
                            return {
                                Aufnr: o.Plnum, 
                                Plnum: o.Plnum, 
                                PltObjectType: "2"
                            }
                        } else {
                            return {
                                Aufnr: o.Aufnr, 
                                PltObjectType: "1"
                            }                            
                        }


                    });
                    await this.getOwnerComponent().refreshOrders(aObjects);                    
                }

                const mrpDoc = await this.readMRP(oOrderData);
                this._oPopover.getModel("popover").setProperty("/MRPDocuments", mrpDoc);                

                this.onProdordCreateClose();
            }            
            catch(err) {
                if (err) {
                    sap.m.MessageBox.error(
                        pltModel.getError(err), {
                            details: err
                        });
                    }
            };

            this._oProdordCreateInputDialog.setBusy(false);            

        },        

        onProdordCreateClose: function() {
            this._oProdordCreateInputDialog.close();
            //setTimeout(()=>{this._oPopover.setModal(false)},100);
        },

        onProdordCreateDisponibilityCheck: function() {
            
        }

	});

});