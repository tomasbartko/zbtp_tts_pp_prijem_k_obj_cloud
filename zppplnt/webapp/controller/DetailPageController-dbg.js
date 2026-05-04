/*global history */
sap.ui.define([
        "zpp/zppplnt/controller/BaseController",
		"sap/ui/core/routing/History",
        "zpp/zppplnt/controller/MessageDialog",
        "zpp/zppplnt/controller/StrategyDialog",
        "zpp/zppplnt/controller/ChangesDialog",
        "zpp/zppplnt/model/formatter",
        "sap/ui/model/json/JSONModel",
        "sap/m/MessageBox",
        "sap/m/MessageToast",
        "zpp/zppplnt/controller/OrderDetailPopover",
        "zpp/zppplnt/controller/VirtualBlockDetailPopover",
        "zpp/zppplnt/controller/MissingOrdersDialog"
	], function (BaseController, History, MessageDialog, StrategyDialog, ChangesDialog, formatter, JSONModel, MessageBox, MessageToast, OrderDetailPopover, VirtualBlockDetailPopover, MissingOrdersDialog) {
		"use strict";

		return BaseController.extend("zpp.zppplnt.controller.DetailPageController", {
			/*
			 * Spolocne operacie pre vsetky controllery 
			 */			

            formatter: formatter,

            _getOrderDetailPopover: function(oItem, oEvent) {
                var sFragmentName;
                var oOrderData;

                if (oItem.getBindingContext("view")) {                    
                    oOrderData = oItem.getBindingContext("view").getObject().Order; 
                } else if (oItem.getBindingContext("Data")) {
                    oOrderData = oItem.getBindingContext("Data").getObject();
                }                 

                if (oOrderData.PltObjectType === "3") {
                    sFragmentName = "zpp.zppplnt.view.MaintenanceOrderDetailPopover1";
                    if (!this._oPopoverMaintenanceOrderDetail) {
                        this._oPopoverMaintenanceOrderDetail = new OrderDetailPopover(this, sFragmentName);                                                
                    }
                    this._oPopoverMaintenanceOrderDetail.openPopover(oItem, oEvent);                         
                } else if (oOrderData.PltObjectType === "4") {
                    sFragmentName = "zpp.zppplnt.view.VirtualBlockDetailPopover1";
                    if (!this._oPopoverVirtualBlockDetail) {
                        this._oPopoverVirtualBlockDetail = new VirtualBlockDetailPopover(this, sFragmentName);   
                    }
                    this._oPopoverVirtualBlockDetail.openPopover(oItem, oEvent);                 
                } else {
                    sFragmentName = "zpp.zppplnt.view.OrderDetailPopover1";
                    if (!this._oPopoverOrderDetail) {
                        this._oPopoverOrderDetail = new OrderDetailPopover(this, sFragmentName);                                                
                    }
                    this._oPopoverOrderDetail.openPopover(oItem, oEvent);                    
                }                
            },

            loadTagInputDialogFragment: function(oController) {
                return new Promise((resolve, reject) => {
                    if (!this._oTagsInputDialog) {
                        sap.ui.core.Fragment.load({
                            id: this.getView().getId(),
                            name: "zpp.zppplnt.view.OrderTagsInputDialog",
                            type: "XML",
                            controller: oController
                        }).then((oDialog) => {
                            this._oTagsInputDialog = oDialog;
                            this.getView().addDependent(this._oTagsInputDialog);
                            resolve(this._oTagsInputDialog);
                        });    
                    } else {
                        resolve(this._oTagsInputDialog);
                    }                  
                });
            },

            loadPlordConvertInputDialogFragment: function(oController) {
                return new Promise((resolve, reject) => {
                    if (!this._oPlordConvertInputDialog) {
                        sap.ui.core.Fragment.load({
                            id: this.getView().getId(),
                            name: "zpp.zppplnt.view.PlordConvertInputDialog",
                            type: "XML",
                            controller: oController
                        }).then((oDialog) => {
                            this._oPlordConvertInputDialog = oDialog;
                            this.getView().addDependent(this._oPlordConvertInputDialog);
                            resolve(this._oPlordConvertInputDialog);
                        });    
                    } else {
                        resolve(this._oPlordConvertInputDialog);
                    }                  
                });
            },

            loadProdordCreateInputDialogFragment: function(oController) {
                return new Promise((resolve, reject) => {
                    if (!this._oProdordCreateInputDialog) {
                        sap.ui.core.Fragment.load({
                            id: this.getView().getId(),
                            name: "zpp.zppplnt.view.ProdordCreateInputDialog",
                            type: "XML",
                            controller: oController
                        }).then((oDialog) => {
                            this._oProdordCreateInputDialog = oDialog;
                            this.getView().addDependent(this._oProdordCreateInputDialog);
                            resolve(this._oProdordCreateInputDialog);
                        });    
                    } else {
                        resolve(this._oProdordCreateInputDialog);
                    }                  
                });
            },            

            loadSODeliveryDateInputDialogFragment: function(oController) {
                return new Promise((resolve, reject) => {
                    if (!this._oSODeliveryDateInputDialog) {
                        sap.ui.core.Fragment.load({
                            id: this.getView().getId(),
                            name: "zpp.zppplnt.view.SODeliveryDateInputDialog",
                            type: "XML",
                            controller: oController
                        }).then((oDialog) => {
                            this._oSODeliveryDateInputDialog = oDialog;
                            this.getView().addDependent(this._oSODeliveryDateInputDialog);
                            resolve(this._oSODeliveryDateInputDialog);
                        });    
                    } else {
                        resolve(this._oSODeliveryDateInputDialog);
                    }                  
                });
            },                 

            loadOrderQuantityInputDialogFragment: function(oController) {
                return new Promise((resolve, reject) => {
                    if (!this._oOrderQuantityInputDialog) {
                        sap.ui.core.Fragment.load({
                            id: this.getView().getId(),
                            name: "zpp.zppplnt.view.OrderQuantityInputDialog",
                            type: "XML",
                            controller: oController
                        }).then((oDialog) => {
                            this._oOrderQuantityInputDialog = oDialog;
                            this.getView().addDependent(this._oOrderQuantityInputDialog);
                            resolve(this._oOrderQuantityInputDialog);
                        });    
                    } else {
                        resolve(this._oOrderQuantityInputDialog);
                    }                  
                });
            },   


            onMessagesPress: function() {
                if (!this._messageDialog) {
                    this._messageDialog = new MessageDialog(this.getView());
                };
                this._messageDialog.show(this.getModel("component").getProperty("/messages"));
            },

            onMissingOrdersPress: function() {
                if (!this._missingOrdersDialog) {
                    this._missingOrdersDialog = new MissingOrdersDialog(this.getView());
                };
                this._missingOrdersDialog.show();
            },            

            onPressSelectStrategy: function() {
                if (!this._strategyDialog) {
                    this._strategyDialog = new StrategyDialog(this.getView());
                };
                this._strategyDialog.show();
            },
            
            onChangesPress: function() {
                if (!this._changesDialog) {
                    this._changesDialog = new ChangesDialog(this.getView());
                };
                this._changesDialog.show();
            },            

            onChangesCheck: async function() {
                this.getOwnerComponent().setBusy(true);
                try {                    
                    let result = await this.getOwnerComponent().getPltModel().savePendingChanges(this.getModel("Data").getProperty("/PendingChanges"), false);
                    this.getOwnerComponent().setActionResultMessages(result);
                    MessageToast.show("Simulácia bola vykonaná. Skontrolujte hlásenia.");
                } catch (err) {
                    this.getOwnerComponent().showErrorResponse(err);
                }
                this.getOwnerComponent().setBusy(false);
            },

            onChangesSave: async function() {
                this.getOwnerComponent().setBusy(true);
                try {
                    let result = await this.getOwnerComponent().getPltModel().savePendingChanges(this.getModel("Data").getProperty("/PendingChanges"), true);
                    this.getOwnerComponent().refreshOrders(this.getModel("Data").getProperty("/PendingChanges/0/OriginalOrders"));
                    this.getOwnerComponent().setActionResultMessages(result);
                    MessageToast.show("Zmeny boli vykonané. Skontrolujte hlásenia.");
                    this.getOwnerComponent().saveDispatchedOrdersState();  //save state
                } catch (err) {
                    this.getOwnerComponent().showErrorResponse(err);
                }
                this.getOwnerComponent().setBusy(false);
            },

            checkPlanningToPast: function(requestedDate) {
                if (requestedDate < new Date()) {
                    MessageBox.error("Plánovanie do minulosti nie je možné!"); 
                    return false;               
                }
                return true;
            },

            isPlanningToPast: function(requestedDate) {
                return (requestedDate < new Date());
            },            

			_getDragBindingModel: function(oComponent) {
				if (oComponent.getBindingContext("Data")) {
					return oComponent.getModel("Data");
				} else if (oComponent.getBindingContext("view")) {
					return oComponent.getModel("view");
				}
			},

			_getDragBindingContext: function(oComponent) {
				if (oComponent.getBindingContext("Data")) {
					return oComponent.getBindingContext("Data");
				} else if (oComponent.getBindingContext("view")) {
					return oComponent.getBindingContext("view");
				}
			},            

			onDropListItem: function(oEvent) {
				var oDragged = oEvent.getParameter("draggedControl"),
					oDropped = oEvent.getParameter("droppedControl"),	  	
					bSame = oDragged.getParent() === oDropped.getParent(),
					idDrag = oDragged.getParent().getId(),
					idDropped = oDropped.getParent().getId(),
					oModel = this.getModel("Data").getProperty("/"),
					oModelDropped = this._getDragBindingModel(oDropped),
					oModelDragged = this._getDragBindingModel(oDragged),
					workcenters = this.getModel("Data").getProperty("/WorkCenters"),
					sDragWorkCenter = oModelDragged.getProperty("/FilterBar/WorkCenter"),
					oDragWorkCenter = workcenters.find((w) => w.Arbpl === sDragWorkCenter),
					sDropWorkCenter = oModelDropped.getProperty("/FilterBar/WorkCenter"),
					oDropWorkCenter = workcenters.find((w) => w.Arbpl === sDropWorkCenter),
					oDroppedItem = oModelDropped.getProperty(this._getDragBindingContext(oDropped).getPath()),
					oDraggedItem = oModelDragged.getProperty(this._getDragBindingContext(oDragged).getPath()),
                    sAlignMode = this.getModel("component").getProperty("/alignMode");
                if (idDrag.includes("idTimeTable")) {
                    if (!oDraggedItem.Order) return;
                    if (oDraggedItem.Order.isFixed) return;
                } 
                if (idDrag.includes("idTimeTableGlobal")) {
                    sDragWorkCenter = oDraggedItem.Order.Arbpl;
                    oDragWorkCenter = workcenters.find((w) => w.Arbpl === sDragWorkCenter);
                }

				// Doplnenie kontroly o aky view ide... Medzi dvoma identickymi tabulkami s inymi view vojde do podmienky(Nefukncnost)
				if (!bSame && (idDrag.includes("idListOrders") || idDropped.includes("idListOrders"))) {	
					//zaradenie / vyradenie zakazky z planu
					var aOrderPool = oModel.Orders.NotDispatched;

					if (idDrag.includes("idListOrders")) {	
						//zaradenie
						if (!oDraggedItem) return;

                        let newTime = this.isPlanningToPast(oDroppedItem.DateFrom) ? new Date() : oDroppedItem.DateFrom;
                        this.dispatchOrderToWorkcenter(oDraggedItem, newTime, oDropWorkCenter, sAlignMode);
                        this.getModel("Data").refresh(true);	   

					} else {
						//vyradenie
						if (!oDraggedItem.Order) return;

                        this.deallocateOrderFromWorkcenter(oDraggedItem.Order, oDragWorkCenter, sAlignMode);                     
						this.getModel("Data").refresh(true);	
					}

				} else {
					//Kontrola ci obidva view obsahuju idTameTable
					if (idDrag.includes("idTimeTable") === idDropped.includes("idTimeTable") && idDropped !== idDrag) {
						//presun medzi 2 tabulkami
						if (!oDraggedItem.Order) return;

                        let newTime = this.isPlanningToPast(oDroppedItem.DateFrom) ? new Date() : oDroppedItem.DateFrom;
                        this.moveOrderBetweenWorkcenters(oDraggedItem.Order, newTime, oDragWorkCenter, oDropWorkCenter, sAlignMode);                        
                        this.getModel("Data").refresh(true);		

					} else {
						//presun v jednej tabulke
						if (!oDraggedItem.Order) return;

                        let newTime = this.isPlanningToPast(oDroppedItem.DateFrom) ? new Date() : oDroppedItem.DateFrom;
                        this.shiftOrderToTime(oDraggedItem.Order, newTime, oDropWorkCenter, sAlignMode);
                        this.getModel("Data").refresh(true);		

                    }	
				}

				this.getOwnerComponent().assignOrdersToTimeTable();
			},  
            
            onCreateVirtualBlock: function(oEvent) {
                const sFragmentName = "zpp.zppplnt.view.VirtualBlockDetailDialog1";
                if (!this._oDialogVirtualBlockDetail) {
                    this._oDialogVirtualBlockDetail = new VirtualBlockDetailPopover(this, sFragmentName);                                                
                }
                this._oDialogVirtualBlockDetail.openDialog();                     
            },

            sleep: function (ms) {
                return new Promise(resolve => setTimeout(resolve, ms));
            },

            onShiftPlannedPast: async function() {
                var now = new Date();
                var timeThreshold = new Date();
                timeThreshold.setMinutes(timeThreshold.getMinutes()-10);
                var sAlignMode = "0";  //this.getModel("component").getProperty("/alignMode");                

                var aWorkcenters = this.getModel("Data").getProperty("/WorkCenters");   
                var aMovableOrders = {};
                var movableOrdersCount = 0;
                
                for (let workCenter of aWorkcenters) {
                    //zakazky, ktore sa este nezacali vyrabat
                    let movableOrders = workCenter.Orders.filter(o => 
                        ( o.PltObjectType === '2' || 
                        (o.PltObjectType === '1' && Number(o.Wemng) === 0) ) &&
                        o.GstrsTs < timeThreshold);
                        
                    aMovableOrders[workCenter.Arbpl] = movableOrders;
                    movableOrdersCount+=movableOrders.length;
                }

                if (movableOrdersCount === 0) {
                    MessageBox.information("Žiadne zákazky na posun nenájdené.");
                    return;
                };

                let userAction = await this.asyncConfirmMessageBox("Posunúť "+movableOrdersCount+" plánovaných/nezačatých zákaziek v minulosti na aktuálny čas?", MessageBox.information);

                if (userAction !== MessageBox.Action.YES) {
                    return;
                }

                var __cnt = 0;
                for (let workCenter of aWorkcenters) {
                    let movableOrders = aMovableOrders[workCenter.Arbpl];
                    for (let i=movableOrders.length-1; i>= 0; i--) {
                        __cnt++;
                        //let oOrder = movableOrders[i];
                        this.shiftOrderToTime(movableOrders[i], now, workCenter, sAlignMode);

                        //pre vizualizaciu
                        if (__cnt % 10 === 0) {
                            this.getModel("Data").refresh(true);	
                            await this.sleep(0);
                        }
                    }
                }      
                
                this.getModel("Data").refresh(true);	
                MessageToast.show("Zákazky boli posunuté.")

            },

            shiftOrderToTime: function(oOrder, newTime, workCenter, sAlignMode) {
                var oOrderOrig = this.getPltModel().copyPlanTableOrderObject(oOrder);
                var iOrderDurationMs = oOrderOrig.GltrsTs.getTime() - oOrderOrig.GstrsTs.getTime();

                oOrder.GstrsTs = newTime;
                oOrder.GltrsTs = new Date(oOrder.GstrsTs.getTime() + iOrderDurationMs);

                this.getOwnerComponent().addPendingChange("1", oOrderOrig, oOrder);
                if (sAlignMode) {
                    this.getOwnerComponent().alignWorkCenterOrders(workCenter, sAlignMode, oOrder);           
                }     
            },

            moveOrderBetweenWorkcenters: function(oOrder, newTime, workCenterFrom, workCenterTo, sAlignMode) {
                var oOrderOrig = this.getPltModel().copyPlanTableOrderObject(oOrder);
                var iOrderDurationMs = oOrderOrig.GltrsTs.getTime() - oOrderOrig.GstrsTs.getTime();
                var indexRemove = workCenterFrom.Orders.findIndex((item) => item === oOrder);
                workCenterFrom.Orders.splice(indexRemove, 1);

                oOrder.GstrsTs = newTime;
                oOrder.GltrsTs = new Date(oOrder.GstrsTs.getTime() + iOrderDurationMs);
                oOrder.Arbpl = workCenterTo.Arbpl;

                workCenterTo.Orders.push(oOrder);

                this.getOwnerComponent().addPendingChange("1", oOrderOrig, oOrder);
                this.getOwnerComponent().alignWorkCenterOrders(workCenterTo, sAlignMode, oOrder);
                this.getOwnerComponent().alignWorkCenterOrders(workCenterFrom, sAlignMode, oOrder);
 
            },

            deallocateOrderFromWorkcenter: function(oOrder, workCenterFrom, sAlignMode) {
                var oOrderOrig = this.getPltModel().copyPlanTableOrderObject(oOrder);
                var aOrderPool = this.getModel("Data").getProperty("/Orders/NotDispatched");

                oOrder.Kapfx = false;

                this.getOwnerComponent().addPendingChange("1", oOrderOrig, oOrder);

                var nIndexToInsert = aOrderPool.findIndex((item) => item.GstrsTs > oOrder.GstrsTs);						
                aOrderPool.splice(nIndexToInsert, 0, oOrder);         

                var nIndexToRemove = workCenterFrom.Orders.findIndex((item) => item === oOrder); 
                workCenterFrom.Orders.splice(nIndexToRemove, 1); // najde zakazku na stroji a vymaze ju 

                this.getOwnerComponent().alignWorkCenterOrders(workCenterFrom, sAlignMode, oOrderOrig);
            },

            dispatchOrderToWorkcenter: function(oOrder, newTime, workCenterTo, sAlignMode) {
                var oOrderOrig = this.getPltModel().copyPlanTableOrderObject(oOrder);
                var aOrderPool = this.getModel("Data").getProperty("/Orders/NotDispatched");

                var nIndexToRemove = aOrderPool.findIndex((item) => item === oOrder);
                if (nIndexToRemove >= 0) {
                    aOrderPool.splice(nIndexToRemove, 1);
                }
    
                var iOrderDurationMs = oOrderOrig.GltrsTs.getTime() - oOrderOrig.GstrsTs.getTime();
    
                oOrder.GstrsTs = newTime;
                oOrder.GltrsTs = new Date(oOrder.GstrsTs.getTime() + iOrderDurationMs);
                oOrder.Arbpl = workCenterTo.Arbpl;
                oOrder.Kapfx = true;
    
                workCenterTo.Orders.push(oOrder);
    
                this.getOwnerComponent().addPendingChange("1", oOrderOrig, oOrder);
                this.getOwnerComponent().alignWorkCenterOrders(workCenterTo, sAlignMode, oOrderOrig);                
            },

            
            alignBlock: async function(aOrders, oWorkcenter, sAlignMode) {
                //zarovnat pole zakaziek
                var aWorkCenterOrdersBeforeBlock = oWorkcenter.Orders.filter(x => x.GstrsTs < aOrders[0].GstrsTs);


                let aOrdersToAlign = [];

                if (aWorkCenterOrdersBeforeBlock.length > 0) {
                    aOrdersToAlign.push(aWorkCenterOrdersBeforeBlock[aWorkCenterOrdersBeforeBlock.length-1]);
                }
                for (let ord of aOrders) {
                    aOrdersToAlign.push(ord);
                }

                if (sAlignMode === "2") {
                    this.getOwnerComponent().alignOrders(aOrdersToAlign, "0", aOrdersToAlign[0]);
                } else if (sAlignMode === "3") {
                    this.getOwnerComponent().alignOrders(aOrdersToAlign, "1", aOrdersToAlign[0]);
                }
                
                for (let ord of aOrders) {
                    ord._isFixedOnAlign = ord.isFixedOnAlign;
                    ord.isFixedOnAlign = true;
                }
                
                this.getOwnerComponent().alignWorkCenterOrders(oWorkcenter, sAlignMode, aOrders[0]);  

                for (let ord of aOrders) {
                    ord.isFixedOnAlign = ord._isFixedOnAlign;
                    delete ord._isFixedOnAlign;
                }                
            },

            onOrderPoolTableFilter: function(oEvent) {
                console.log(oEvent);
                var oTable = oEvent.getSource();

                let oColumn = oEvent.getParameter("column");
                let sFilterProperty = oColumn.getFilterProperty();



                let sValue = oEvent.getParameter("value");
                let aTerms = sValue.split("*").filter(t =>t);                

                if (sFilterProperty && aTerms.length > 1) {
                    let aFilters = [];
                    aTerms.forEach(t => {
                        aFilters.push( new sap.ui.model.Filter(sFilterProperty, sap.ui.model.FilterOperator.Contains, t));
                    })

                    oTable.getBinding().filter(new sap.ui.model.Filter(aFilters, true));
                    oEvent.preventDefault();
                }
            }

            

		});

	}
);