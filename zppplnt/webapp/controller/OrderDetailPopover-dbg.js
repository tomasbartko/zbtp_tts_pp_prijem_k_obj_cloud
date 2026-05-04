sap.ui.define([
	"sap/ui/base/Object",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageBox",
    "zpp/zppplnt/model/formatter",
    "zpp/zppplnt/controller/DisponibilityCheckDialog",
    "zpp/zppplnt/controller/OrderComponentsEditDialog",    
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], function (baseObject, JSONModel, MessageBox, formatter, DisponibilityCheckDialog, OrderComponentsEditDialog, Filter, FilterOperator) {
	"use strict";

    return baseObject.extend("zpp.zppplnt.controller.OrderDetailPopover", {

		constructor : function (oCallerController, sFragment) {
            this.formatter = formatter;
			this._oCallerController = oCallerController;
            this._sFragment = sFragment;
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
            var oOrderData;

            if (oItem.getBindingContext("view")) {                    
                oOrderData = oItem.getBindingContext("view").getObject().Order; 
            } else if (oItem.getBindingContext("Data")) {
                oOrderData = oItem.getBindingContext("Data").getObject();
            } 

            this.iPopoverOffsetX = oEvent.getParameter("popoverOffsetX");
            if (this.iPopoverOffsetX === undefined) {
                this.iPopoverOffsetX = 0;
            }

            var popoverReady = new $.Deferred();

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

            popoverReady.then(()=> {
                
                this._oPopover.getModel("popover").setData( {
                    editable: false,
                    changed: false,                            
                    originalOrderData: oOrderData,
                    orderData: this.getOwnerComponent().getPltModel().copyPlanTableOrderObject(oOrderData),
                    fields:{
                        GstrsTs: { editable: true },
                        GltrsTs: { editable: true },
                        GstrpTs: { editable: true },
                        GltrpTs: { editable: true }
                    } 
                });

                this.getOwnerComponent().getPltModel().getMaterialClassification(oOrderData.Matnr).then(oResult => {
                    this._oPopover.getModel("popover").setProperty("/materialClassification", oResult.results);
                }).always(()=> {
                    this._oPopover.setModal(false);
                    this._oPopover.setOffsetX(this.iPopoverOffsetX).openBy(oItem);
                });       
            });

        },          

        _updatePopoverData: function(oOrderData) {            

            this._oPopover.getModel("popover").setProperty( "/originalOrderData", oOrderData);
            this._oPopover.getModel("popover").setProperty( "/orderData", this.getOwnerComponent().getPltModel().copyPlanTableOrderObject(oOrderData));

            let prom =  this.getOwnerComponent().getPltModel().getMaterialClassification(oOrderData.Matnr).then(oResult => {
                this._oPopover.getModel("popover").setProperty("/materialClassification", oResult.results);
            });
            return prom;
        },

        _findOrderAndUpdatePopoverData: function(sOrderId) {
            //search order in dispatched orders
            let dispatched = this.getModel("Data").getProperty("/Orders/Dispatched");                                
            let newObjectData = dispatched.find(o => o.Aufnr === sOrderId);
            if (!newObjectData) {
                //search order in not dispatched orders
                let notDispatched = this.getModel("Data").getProperty("/Orders/NotDispatched");                                    
                newObjectData = notDispatched.find(o => o.Aufnr === sOrderId)
            }

            //if found then update popover
            if (newObjectData) {
                this._updatePopoverData(newObjectData);
            }
        },
        
        onOrderChangePress: function(oEvent) {
            this._oPopover.getModel("popover").setProperty("/editable", true);
        },

        onOrderConvertPlannedPress: function(oEvent) {
            var oOrder = this._oPopover.getModel("popover").getProperty("/orderData");
            let pltModel = this.getOwnerComponent().getPltModel();
            
            var _openDialog = (oDialog, aTaskList) => {
                this._oPlordConvertInputDialog = oDialog;
                let oPopModel = this._oPopover.getModel("popover");
                let oConversion = {
                    TaskList: aTaskList.map((o,i)=> {o.Key=i; return o} ),
                    TotalQuantity: oOrder.Psmng,
                    TargetQuantity: oOrder.Psmng,
                    Amein: oOrder.Amein                 
                }
                
                let oTask = oConversion.TaskList.find(o => o.Plnty === oOrder.Plnty && o.Plnnr === oOrder.Plnnr && o.Plnal === oOrder.Plnal);
                oConversion.SelectedTaskKey = oTask ? oTask.Key : null;

                oPopModel.setProperty("/conversion", oConversion);
                this._oPlordConvertInputDialog.setModel(oPopModel, "popover");
                this._oPlordConvertInputDialog.open();                          
            }
    
            this._oPopover.setModal(true);

            this.getOwnerComponent().getPltModel().getTaskListForPlannedOrder(oOrder).then(oResult => {
                this.getCallerController().loadPlordConvertInputDialogFragment(this).then((oDialog) => {
                    _openDialog(oDialog, oResult.results);
                });     
            });

        },

        onPlordConversionConfirm: function() {
            var oOrder = this._oPopover.getModel("popover").getProperty("/orderData");
            var oConversion = this._oPopover.getModel("popover").getProperty("/conversion");
            let pltModel = this.getOwnerComponent().getPltModel();

            let oNewOrder = {
                IAction: "CONV_PLORD",
                Plnum: oOrder.Plnum
            };

            if (Number(oConversion.TargetQuantity) < 0) {
                return;
            }

            if (Number(oConversion.TargetQuantity).toFixed(3) !== Number(oConversion.TotalQuantity).toFixed(3) ) {
                oNewOrder.Psmng = oConversion.TargetQuantity;
            }

            if (oConversion.SelectedTaskKey) {
                let oTask = oConversion.TaskList[oConversion.SelectedTaskKey];
                oNewOrder.Plnnr = oTask.Plnnr;
                oNewOrder.Plnal = oTask.Plnal;
                oNewOrder.Plnty = oTask.Plnty;
            }

            this.getOwnerComponent().setBusy(true);                

            pltModel.createPlanTableOrder({}, oNewOrder).done(result => {

                sap.m.MessageBox.success(
                    "Výr.zák. "+result.Aufnr + " je založená", {
                        title: "Info",
                        actions: [sap.m.MessageBox.Action.OK],
                        onClose: function () {
                        }
                    });

                this.getOwnerComponent().refreshOrders([
                    {Aufnr: oOrder.Aufnr, Plnum: oOrder.Plnum, PltObjectType: "2"}, 
                    {Aufnr: result.Aufnr, PltObjectType: "1"}
                ]);

                this._oPlordConvertInputDialog.close();
                setTimeout(()=>{
                    this._oPopover.setModal(false);
                    this._oPopover.close();
                },100);                
                

            }).fail(err => {

                sap.m.MessageBox.error(
                    pltModel.getError(err), {
                        title: "Chyba",
                        actions: [sap.m.MessageBox.Action.OK],
                        onClose: function () {
                        }
                    });

            }).always(() => {
                this.getOwnerComponent().setBusy(false);
            });                     

        },  

        onPlordConversionClose: function() {
            this._oPlordConvertInputDialog.close();
            setTimeout(()=>{this._oPopover.setModal(false)},100);
        },        

        onOrderClosePress: function(oEvent) {
            if (this._oPopover) {
                this._oPopover.close();
            }
            if (this._oDialog) {
                this._oDialog.close();
            }
        },          

        onOrderSavePress: function() {
            var oOriginalOrder = this._oPopover.getModel("popover").getProperty("/originalOrderData");
            var oOrder = this._oPopover.getModel("popover").getProperty("/orderData");

            var oWorkcenterOriginal = this.getModel("Data").getProperty("/WorkCenters").find(w => w.Arbpl === oOriginalOrder.Arbpl);   
            var oWorkcenter = this.getModel("Data").getProperty("/WorkCenters").find(w => w.Arbpl === oOrder.Arbpl);           
            
            var nIndexToRemove =  oWorkcenterOriginal.Orders.findIndex((item) => item === oOriginalOrder);	
            if (nIndexToRemove >= 0) {
                oWorkcenterOriginal.Orders.splice(nIndexToRemove, 1);
            }  
            oWorkcenter.Orders.push(oOrder);	


            var duration = oOriginalOrder.GltrsTs.getTime() - oOriginalOrder.GstrsTs.getTime();
            oOrder.GltrsTs = new Date(oOrder.GstrsTs.getTime() + duration);

            this.getOwnerComponent().addPendingChange("1", 
                oOriginalOrder, 
                oOrder);                

            this.getOwnerComponent().alignWorkCenterOrders(oWorkcenter, this.getModel("component").getProperty("/alignMode"), oOrder);
            this.getModel("Data").refresh(true);
            this.getOwnerComponent().assignOrdersToTimeTable();
        },

        onOrderDispatchPress: function(oEvent) {
            
            this._oPopover.getModel("popover").setProperty("/orderData/Kapfx", true);

            var oOriginalOrder = this._oPopover.getModel("popover").getProperty("/originalOrderData");
            var oOrder = this._oPopover.getModel("popover").getProperty("/orderData");
            var aOrderPool = this.getModel("Data").getProperty("/Orders/NotDispatched");
            var nIndexToRemove =  aOrderPool.findIndex((item) => item === oOriginalOrder);	
            if (nIndexToRemove >= 0) {
                aOrderPool.splice(nIndexToRemove, 1);
            }  	                

            var oWorkcenter = this.getModel("Data").getProperty("/WorkCenters").find(w => w.Arbpl === oOrder.Arbpl);                
            oWorkcenter.Orders.push(oOrder);	

            this.getOwnerComponent().addPendingChange("1", 
                oOriginalOrder, 
                oOrder);                

            this.getOwnerComponent().alignWorkCenterOrders(oWorkcenter, this.getModel("component").getProperty("/alignMode"), oOrder);
            this.getModel("Data").refresh(true);
            this.getOwnerComponent().assignOrdersToTimeTable();

            this._oPopover.setModal(true);
            this._findOrderAndUpdatePopoverData(oOrder.Aufnr);
        },

        onOrderDeallocatePress: function(oEvent) {

            this._oPopover.getModel("popover").setProperty("/orderData/Kapfx", false);

            var oOriginalOrder = this._oPopover.getModel("popover").getProperty("/originalOrderData");
            var oOrder = this._oPopover.getModel("popover").getProperty("/orderData");
            var aOrderPool = this.getModel("Data").getProperty("/Orders/NotDispatched");
            var oWorkcenter = this.getModel("Data").getProperty("/WorkCenters").find(w => w.Arbpl === oOrder.Arbpl);   

            var nIndexToRemove =  oWorkcenter.Orders.findIndex((item) => item === oOriginalOrder);	
            if (nIndexToRemove >= 0) {
                oWorkcenter.Orders.splice(nIndexToRemove, 1);
            }  	                
                                    
            aOrderPool.push(oOrder);	

            this.getOwnerComponent().addPendingChange("1", 
                oOriginalOrder, 
                oOrder);                

            this.getOwnerComponent().alignWorkCenterOrders(oWorkcenter, this.getModel("component").getProperty("/alignMode"), oOrder);
            this.getModel("Data").refresh(true);
            this.getOwnerComponent().assignOrdersToTimeTable();                
            this.onOrderClosePress();
        },
        
        onOrderChanged: function(oEvent) {
            this._oPopover.getModel("popover").setProperty("/changed", true);

            let sPath = oEvent.getSource().getBindingInfo("value").binding.getPath();
            if (sPath.indexOf("GstrsTs") !== -1) {
                this._oPopover.getModel("popover").setProperty("/fields/GltrsTs/editable", false);
                this._oPopover.getModel("popover").setProperty("/fields/GstrpTs/editable", false);
                this._oPopover.getModel("popover").setProperty("/fields/GltrpTs/editable", false);
            }
            if (sPath.indexOf("GltrsTs") !== -1) {
                this._oPopover.getModel("popover").setProperty("/fields/GstrsTs/editable", false);
                this._oPopover.getModel("popover").setProperty("/fields/GstrpTs/editable", false);
                this._oPopover.getModel("popover").setProperty("/fields/GltrpTs/editable", false);                    
            }
            if (sPath.indexOf("GstrpTs") !== -1) {
                this._oPopover.getModel("popover").setProperty("/fields/GltrsTs/editable", false);
                this._oPopover.getModel("popover").setProperty("/fields/GstrsTs/editable", false);
                this._oPopover.getModel("popover").setProperty("/fields/GltrpTs/editable", false);                    
            }
            if (sPath.indexOf("GltrpTs") !== -1) {
                this._oPopover.getModel("popover").setProperty("/fields/GltrsTs/editable", false);
                this._oPopover.getModel("popover").setProperty("/fields/GstrpTs/editable", false);
                this._oPopover.getModel("popover").setProperty("/fields/GstrsTs/editable", false);                    
            }

        },

        onWorkCenterChange: function() {
            this._oPopover.getModel("popover").setProperty("/changed", true);
        },

        onOrderTagsEditPress: function() {

            var _openDialog = (oDialog) => {
                this._oTagsInputDialog = oDialog;
                let oPopModel = this._oPopover.getModel("popover");
                this._oTagsInputDialog.open();
                this.getView().byId("idInputSampleNumber").setValue(oPopModel.getProperty("/orderData/SampleNumber")); 
                this.getView().byId("idCheckIsSample").setSelected(oPopModel.getProperty("/orderData/IsSample")); 
                this.getView().byId("idCheckIsImportant").setSelected(oPopModel.getProperty("/orderData/IsImportant"));                             
            }

            this._oPopover.setModal(true);
            setTimeout(()=>{
                this.getCallerController().loadTagInputDialogFragment(this).then(_openDialog);                
            },100);
        },

        onOrderTagsConfirm: function() {
            let oPopModel = this._oPopover.getModel("popover");
            //send to SAP
            let nSample = this.getView().byId("idInputSampleNumber").getValue(); 
            let bSample = this.getView().byId("idCheckIsSample").getSelected(); 
            let bImportant = this.getView().byId("idCheckIsImportant").getSelected(); 
            let oOrder = oPopModel.getProperty("/orderData");

            this.getOwnerComponent().getPltModel().callFunction("SetUserOrderFlags", {
                method: "POST",
                urlParameters: {
                    Aufnr: oOrder.Typkz === '1' ? oOrder.Aufnr : '',
                    Plnum: oOrder.Typkz === '2' ? oOrder.Plnum : '',
                    IsImportant: bImportant,
                    IsSample: bSample,
                    SampleNumber: nSample
                }
            }).done((oResult) => {

            }).fail((oError) => {
                MessageBox.error("Chyba pri zápise!", {details: oError});
            });

            oPopModel.setProperty("/orderData/IsSample", bSample);
            oPopModel.setProperty("/orderData/IsImportant", bImportant);
            oPopModel.setProperty("/orderData/SampleNumber", nSample);

            oPopModel.setProperty("/originalOrderData/IsSample", bSample);
            oPopModel.setProperty("/originalOrderData/IsImportant", bImportant);
            oPopModel.setProperty("/originalOrderData/SampleNumber", nSample);

            this.getView().getModel("Data").refresh(true);                
            if (this.getView().getModel("view")) {
                this.getView().getModel("view").refresh(true);         
            }

            this._oTagsInputDialog.close();
            setTimeout(()=>{this._oPopover.setModal(false)},100);
        },

        onOrderTagsClose: function() {
            this._oTagsInputDialog.close();
            setTimeout(()=>{this._oPopover.setModal(false)},100);
        },

        onOrderDisponibilityPress: async function() {
            let oPopModel = this._oPopover.getModel("popover");
            let oOrder = oPopModel.getProperty("/orderData");

            this._oPopover.setModal(true);

            try {
                let matAvailResult = await this.getOwnerComponent().getPltModel().getComponentsAvailability({
                    Matnr: oOrder.Matnr, 
                    Werks: oOrder.Werks, 
                    Datuv: oOrder.GstrsTs, 
                    Menge: oOrder.Psmng,
                    Prreg: oOrder.PltObjectType === "1" ? "ZO" : "ZP"
                });

                const disponibilityDialog = new DisponibilityCheckDialog(this.getView());        
                await disponibilityDialog.show({components: matAvailResult.results.filter(r => r.Flag !== 'N')});      
            } catch (err) {
                if (err) {
                    sap.m.MessageBox.error(
                        this.getOwnerComponent().getPltModel().getError(err), {
                            details: err
                        });
                    }                
            }
            
            setTimeout(()=>{this._oPopover.setModal(false)},100);              
        },

        onPlannedOrderDeletePress: async function(oEvent) {
            let oPopModel = this._oPopover.getModel("popover");
            let oOrder = oPopModel.getProperty("/orderData");

            this._oPopover.setModal(true);

            sap.m.MessageBox.confirm("Vymazať PlZak "+ oOrder.Plnum + "?", {

                onClose: async (oAction) => {
                    if (oAction === sap.m.MessageBox.Action.OK) {

                        try {
                            
                            await this.getOwnerComponent().getPltModel().deletePlannedOrder({
                                Plnum: oOrder.Plnum
                            });
            
                            this.getOwnerComponent().refreshOrders([
                                {Aufnr: oOrder.Aufnr, Plnum: oOrder.Plnum, PltObjectType: "2"}
                            ]);                
            
                            setTimeout(()=>{
                                this._oPopover.setModal(false);
                                this._oPopover.close();
                                sap.m.MessageToast.show("PlZak " + oOrder.Plnum + " bola vymazaná!");
                            },100);              
                
                        } catch (err) {
                            if (err) {
                                sap.m.MessageBox.error(
                                    this.getOwnerComponent().getPltModel().getError(err), {
                                        details: err
                                    });
                                }                
                        }

                    }
                }

            });
            
        },

        onOrderReleasePress: async function(oEvent) {
            let oPopModel = this._oPopover.getModel("popover");
            let oOrder = oPopModel.getProperty("/orderData");
            const pltModel = this.getOwnerComponent().getPltModel();

            this._oPopover.setModal(true);

            MessageBox.confirm("Uvoľniť zákazku č."+ oOrder.Aufnr + "?", {
                title: "Uvoľnenie zákazky",
				onClose: async (sAction) => {
                    if (sAction === sap.m.MessageBox.Action.OK) {
                        try {
                            
                            let oNewActivity = {
                                IActivity: "RELEASE",
                                IParam1: "X",
                                PlanTableOrderSet: [{
                                    Aufnr: oOrder.Aufnr
                                }],
                                PlanTableActivityReturnSet: []
                            }
                
                            this._oPopover.setBusy(true);
                               
                            let result = await pltModel.createPlanTableActivity({}, oNewActivity)
  
                            await this.getOwnerComponent().refreshOrders([
                                {Aufnr: oOrder.Aufnr, PltObjectType: "1"}
                            ]);    

                            //nezmenit na nemodalne a nezatvorit
                            setTimeout(()=>{
                                //this._oPopover.setModal(false);
                                //this._oPopover.close();
                                if (result.PlanTableActivityReturnSet && result.PlanTableActivityReturnSet.results[0]) {
                                    sap.m.MessageToast.show(result.PlanTableActivityReturnSet.results[0].Message);
                                } 

                                //refresh popover data after release
                                this._findOrderAndUpdatePopoverData(oOrder.Aufnr);

                            },100);       
                
                        } catch (err) {
                            if (err) {
                                sap.m.MessageBox.error(
                                    pltModel.getError(err), {
                                        details: err
                                    });
                                }                
                        } finally {
                            this._oPopover.setBusy(false);
                        }                        
                   
                    }
                }
            });
        },
        
        onOrderPrintPress: async function(oEvent) {
            let oPopModel = this._oPopover.getModel("popover");
            let oOrder = oPopModel.getProperty("/orderData");
            const pltModel = this.getOwnerComponent().getPltModel();

            this._oPopover.setModal(true);

            const action_original = this.getCallerController().getResourceBundle().getText("print_original");
            const action_duplicate = this.getCallerController().getResourceBundle().getText("print_duplicate");

            MessageBox.confirm("Tlač zákazky č."+ oOrder.Aufnr + "?", {
                title: "Tlač",
				actions: [ action_original, action_duplicate, MessageBox.Action.CLOSE],
				onClose: async (sAction) => {
                    if (sAction !== sap.m.MessageBox.Action.CLOSE) {
                        try {

                            this._oPopover.setBusy(true);
                               
                            let result = await pltModel.callFunction("/PrintOrderToPDF", {
                                method: "GET",
                                urlParameters: {
                                    Aufnr: oOrder.Aufnr,
                                    Drart: sAction === action_original ? "O" : "N" 
                                }
                            });
                            
                            this._downloadAttachment(result.PrintOrderToPDF);
  
                            sap.m.MessageToast.show("PDF bolo vygenerované, skontrolujte stiahnuté súbory");

                            //nezmenit na nemodalne
                            /*  
                            setTimeout(()=>{
                                this._oPopover.setModal(false);
                            },100);  
                            */

                            /*
                            let oNewActivity = {
                                IActivity: "PRINT_ORD",
                                IParam1: sAction === action_original ? "O" : "N",
                                PlanTableOrderSet: [{
                                    Aufnr: oOrder.Aufnr
                                }],
                                PlanTableActivityReturnSet: []
                            }
                
                            this._oPopover.setBusy(true);
                               
                            let result = await pltModel.createPlanTableActivity({}, oNewActivity)
  
                            setTimeout(()=>{
                                this._oPopover.setModal(false);
                                if (result.PlanTableActivityReturnSet && result.PlanTableActivityReturnSet.results[0]) {
                                    sap.m.MessageToast.show(result.PlanTableActivityReturnSet.results[0].Message);
                                }
                            },100);       
                            */
                        } catch (err) {
                            if (err) {
                                sap.m.MessageBox.error(
                                    pltModel.getError(err), {
                                        details: err
                                    });
                                }                
                        } finally {
                            this._oPopover.setBusy(false);
                        }                        
                   
                    }
				}
			});
        },

        onOrderEditComponents: async function(oEvent) {
            let oPopModel = this._oPopover.getModel("popover");
            let oOrder = oPopModel.getProperty("/orderData");

            this._oPopover.setModal(true);

            try {
                let compResults = await this.getOwnerComponent().getPltModel().getEntitySet("OrderComponentSet", {
                    filters: [new Filter("Aufnr", FilterOperator.EQ, oOrder.Aufnr)]
                })

                const componentsDialog = new OrderComponentsEditDialog(this.getView());        
                await componentsDialog.show({components: compResults.results});      
            } catch (err) {
                if (err) {
                    sap.m.MessageBox.error(
                        this.getOwnerComponent().getPltModel().getError(err), {
                            details: err
                        });
                    }                
            }
            
            setTimeout(()=>{this._oPopover.setModal(false)},100);         
        },
                    

        onSODeliveryDateEditPress: function(oEvent) {
            var _openDialog = (oDialog) => {
                this._oSODeliveryDateInputDialog = oDialog;
                let oPopModel = this._oPopover.getModel("popover");
                this._oSODeliveryDateInputDialog.setModel(oPopModel, "popover");
                this._oSODeliveryDateInputDialog.open();                     
            }

            this._oPopover.setModal(true);
            setTimeout(()=>{
                this.getCallerController().loadSODeliveryDateInputDialogFragment(this).then(_openDialog);                
            },100);
        },

        onSODeliveryDateConfirm: async function() {
            let oPopModel = this._oPopover.getModel("popover");

            let newEdatu = this.getView().byId("idInputSODeliveryDate").getDateValue(); 
            let oldEdatu = oPopModel.getProperty("/orderData/EdatuTs");

            if (!newEdatu) {
                return;
            }

            //30-Ak sales assistant nahrá zákazku na dátum, aký požaduje zákazník a my mu vieme tento dátum splniť, 
            //tak pole na zadávanie dátumu tento fakt neakceptuje. Stále vyžaduje, aby sme dátum prepísali na neskôr/skôr.  
            /*
            if (newEdatu && oldEdatu && newEdatu.getTime() === oldEdatu.getTime()) {
                return;
            }
            */

            newEdatu.setHours(12);

            const kdauf = oPopModel.getProperty("/orderData/Kdauf");
            const kdpos = oPopModel.getProperty("/orderData/Kdpos");

            try {
                //aktualizacia datumu
                let oResult = await this.getOwnerComponent().getPltModel().callFunction("SODeliveryDateUpdate", {
                    method: "POST",
                    urlParameters: {
                        Kdauf: kdauf,
                        Kdpos: kdpos,
                        Edatu: newEdatu
                    }
                });

                //validacia aktualizacie (nacitanie dokladu a polozky)
                let salesOrdersNew = await this.getOwnerComponent().getPltModel().getSalesOrders({
                    filters: [new Filter("Vbeln", "EQ", kdauf)]
                });

                let salesOrderItem = null;
                if (salesOrdersNew) {
                    salesOrderItem = salesOrdersNew.find(s => s.Posnr === kdpos );
                }

                //aktualizacia datumov v lokalnom modeli zakaziek
				let notDispatchedOrders = this.getModel("Data").getProperty("/Orders/NotDispatched/");
				let dispatchedOrders = this.getModel("Data").getProperty("/Orders/Dispatched/");
				let salesOrders = this.getModel("Data").getProperty("/SalesOrders");

                salesOrders.forEach(so => {
                    if (so.Vbeln === kdauf && so.Posnr === kdpos) {
                        so.Edatu = salesOrderItem.Edatu;
                        so.EdatuTs = salesOrderItem.EdatuTs;
                    }
                });

                dispatchedOrders.forEach(o => {
                    if (o.Kdauf === kdauf && o.Kdpos === kdpos) {
                        o.Edatu = salesOrderItem.Edatu;
                        o.EdatuTs = salesOrderItem.EdatuTs;
                    }
                });                

                notDispatchedOrders.forEach(o => {
                    if (o.Kdauf === kdauf && o.Kdpos === kdpos) {
                        o.Edatu = salesOrderItem.Edatu;
                        o.EdatuTs = salesOrderItem.EdatuTs;
                    }
                });   

                oPopModel.setProperty("/orderData/EdatuTs", salesOrderItem.EdatuTs);

                this.getModel("Data").refresh(true);

            } catch (oError) {
                MessageBox.error("Chyba pri zápise!", {details: oError});
            }

            this._oSODeliveryDateInputDialog.close();
            setTimeout(()=>{this._oPopover.setModal(false)},100);
        },

        onSODeliveryDateClose: function() {
            this._oSODeliveryDateInputDialog.close();
            setTimeout(()=>{this._oPopover.setModal(false)},100);
        },

        onOrderQuantityEditPress: function(oEvent) {
            var _openDialog = (oDialog) => {
                this._oOrderQuantityInputDialog = oDialog;
                let oPopModel = this._oPopover.getModel("popover");
                this._oOrderQuantityInputDialog.setModel(oPopModel, "popover");
                this._oOrderQuantityInputDialog.open();                     
            }

            this._oPopover.setModal(true);
            setTimeout(()=>{
                this.getCallerController().loadOrderQuantityInputDialogFragment(this).then(_openDialog);                
            },100);
        },

        onOrderQuantityConfirm: async function() {
            let oPopModel = this._oPopover.getModel("popover");

            let newQuantity = this.getView().byId("idInputOrderQuantity").getValue(); 
            let orderData = oPopModel.getProperty("/orderData");

            try {

                this._oOrderQuantityInputDialog.setBusy(true);

                //aktualizacia mnozstva
                let oResult = await this.getOwnerComponent().getPltModel().callFunction("ChangeOrderQuantity", {
                    method: "POST",
                    urlParameters: {
                        Aufnr: orderData.Plnum ? '' : orderData.Aufnr,
                        Plnum: orderData.Plnum,
                        Quantity: newQuantity
                    }
                });

                //naplanovanie zakazky, ak bola predtym naplanovana
                if (orderData.Kapfx === true) {
                    oResult = await this.getOwnerComponent().getPltModel().callFunction("DispatchOrder", {
                        method: "POST",
                        urlParameters: {
                            Aufnr: orderData.Plnum ? '' : orderData.Aufnr,
                            Plnum: orderData.Plnum
                        }
                    });
                }

                await this.getOwnerComponent().refreshOrders([
                    {Aufnr: orderData.Aufnr, Plnum: orderData.Plnum, PltObjectType: orderData.PltObjectType}
                ]);

                this._findOrderAndUpdatePopoverData(orderData.Aufnr);                

                sap.m.MessageToast.show("Množstvo zákazky bolo zmenené");

            } catch (oError) {
                MessageBox.error("Chyba pri zápise!", {details: oError});
            } finally {
                this._oOrderQuantityInputDialog.setBusy(false);
            }

            this._oOrderQuantityInputDialog.close();
            //setTimeout(()=>{this._oPopover.setModal(false)},100);            
        },

        onOrderQuantityClose: function() {
            this._oOrderQuantityInputDialog.close();
            //setTimeout(()=>{this._oPopover.setModal(false)},100);
        },


        _downloadAttachment: function (oPDF) {
            const _b64toBlob = (b64Data, contentType = '', sliceSize = 512) => {
                const byteCharacters = atob(b64Data);
                const byteArrays = [];

                for (let offset = 0; offset < byteCharacters.length; offset += sliceSize) {
                    const slice = byteCharacters.slice(offset, offset + sliceSize);

                    const byteNumbers = new Array(slice.length);
                    for (let i = 0; i < slice.length; i++) {
                        byteNumbers[i] = slice.charCodeAt(i);
                    }

                    const byteArray = new Uint8Array(byteNumbers);
                    byteArrays.push(byteArray);
                }

                const blob = new Blob(byteArrays, { type: contentType });
                return blob;
            }

            const blob = _b64toBlob(oPDF.Base64, "application/octet-stream");
            const url = URL.createObjectURL(blob);
            var a = document.createElement('A');
            a.href = url;
            a.download = oPDF.Name;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);                        
        },
	});

});