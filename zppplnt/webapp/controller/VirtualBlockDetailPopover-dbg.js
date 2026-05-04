sap.ui.define([
	"zpp/zppplnt/controller/OrderDetailPopover",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageBox",
    "zpp/zppplnt/model/formatter",
], function (OrderDetailPopover, JSONModel, MessageBox, formatter) {
	"use strict";

    return OrderDetailPopover.extend("zpp.zppplnt.controller.OrderDetailPopover", {
   

        openDialog: function(oEvent) {
            var dateTimeTo = new Date();
            dateTimeTo.setHours(dateTimeTo.getHours()+8);
            var oOrderData = {
                PltObjectType: "4",
                Arbpl: null,
                Edatu: new Date(),     
                EdatuTs: new Date(),             
                GstrsTs: new Date(),
                GltrsTs: dateTimeTo,
                Kapfx: true,
                isFixed: false,
                isFixedOnAlign: false
            };

            var _open = ()=> {
                this._oDialog.getModel("popover").setData( {
                    editable: true,
                    orderData: oOrderData                                       
                });
                this._oDialog.open();  
            };

            if (!this._oDialog) {
                sap.ui.core.Fragment.load({
                    id: this.getView().getId(),
                    name: this._sFragment,
                    type: "XML",
                    controller: this
                }).then(function(oDialog){
                    this._oDialog = oDialog;
                    this._oDialog.setModel(new JSONModel(), "popover");
                    this.getView().addDependent(this._oDialog);
                    _open();                    
                }.bind(this));

            } else {
                _open();   
            }                
        },

        onDialogSavePress: function() {
            let oNewOrder = this._oDialog.getModel("popover").getProperty("/orderData");                
            let oOrder4Id = { 
                IAction: "CR_VIRTUAL",
                PltObjectType: "4" ,
                Ltxa1: oNewOrder.Ltxa1
            };

            if (!oNewOrder.Arbpl) {
                MessageBox.error("Zadajte pracovisko!");
                return;
            }
            if (oNewOrder.GltrsTs <= oNewOrder.GstrsTs) {
                MessageBox.error("Dátum DO musí byť neskôr ako dátum OD!");
                return;
            }            

            oNewOrder.EdatuTs = oNewOrder.Edatu;

            this.getOwnerComponent().setBusy(true);      
            
            this.getOwnerComponent().getPltModel().createPlanTableOrder({}, oOrder4Id).done(result => {
                oNewOrder.Aufnr = result.Aufnr;

                let oOrderOrig = this.getPltModel().copyPlanTableOrderObject(oNewOrder);

                var oWorkcenter = this.getModel("Data").getProperty("/WorkCenters").find(w => w.Arbpl === oNewOrder.Arbpl);                           
                oWorkcenter.Orders.push(oNewOrder);	

                this.getOwnerComponent().addPendingChange("1", 
                    oOrderOrig, 
                    oNewOrder);                

                this.getOwnerComponent().alignWorkCenterOrders(oWorkcenter, this.getModel("component").getProperty("/alignMode"), oNewOrder);
                this.getModel("Data").refresh(true);
                this.getOwnerComponent().assignOrdersToTimeTable();                


                this._oDialog.close();                    

            }).fail((err) => {
                sap.m.MessageBox.error( "Chyba", { details: err });
            }).always(() => {
                this.getOwnerComponent().setBusy(false);
            });                     
        },
        
        onPopoverSavePress: function() {
            var oOriginalOrder = this._oPopover.getModel("popover").getProperty("/originalOrderData");
            var oOrder = this._oPopover.getModel("popover").getProperty("/orderData");                

            if (!oOrder.Arbpl) {
                this._oPopover.setModal(true);
                MessageBox.error("Zadajte pracovisko!");
                return;
            }
            if (oOrder.GltrsTs <= oOrder.GstrsTs) {
                this._oPopover.setModal(true);
                MessageBox.error("Dátum DO musí byť neskôr ako dátum OD!");
                return;
            } 
            oOrder.EdatuTs = oOrder.Edatu;
            oOrder.Kapfx = true;

            var oWorkcenterOriginal = this.getModel("Data").getProperty("/WorkCenters").find(w => w.Arbpl === oOriginalOrder.Arbpl);   
            var oWorkcenter = this.getModel("Data").getProperty("/WorkCenters").find(w => w.Arbpl === oOrder.Arbpl);           
            
            var nIndexToRemove =  oWorkcenterOriginal.Orders.findIndex((item) => item.Aufnr === oOriginalOrder.Aufnr);	
            if (nIndexToRemove >= 0) {
                oWorkcenterOriginal.Orders.splice(nIndexToRemove, 1);
            }  
            oWorkcenter.Orders.push(oOrder);	

            var aOrderPool = this.getModel("Data").getProperty("/Orders/NotDispatched");
            
            nIndexToRemove =  aOrderPool.findIndex((item) => item === oOriginalOrder);	
            if (nIndexToRemove >= 0) {
                aOrderPool.splice(nIndexToRemove, 1);
            }                 

            this.getOwnerComponent().addPendingChange("1", 
                oOriginalOrder, 
                oOrder);                

            this.getOwnerComponent().alignWorkCenterOrders(oWorkcenter, this.getModel("component").getProperty("/alignMode"), oOrder);
            this.getModel("Data").refresh(true);
            this.getOwnerComponent().assignOrdersToTimeTable();
            this._oPopover.close();

        }

	});

});