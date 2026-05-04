sap.ui.define([
	"sap/ui/base/ManagedObject",
    "sap/ui/model/json/JSONModel",
    "zpp/zppplnt/model/formatter",
], function (ManagedObject, JSONModel, formatter) {
	"use strict";

	return ManagedObject.extend("zpp.zppplnt.controller.ChangesDialog", {

        formatter: formatter,

		constructor : function (oView) {
			this._oView = oView;
            this._sFragment = "zpp.zppplnt.view.ChangesDialog";
		},

		exit : function () {
            if (this._oDialog) {
                this._oView.removeDependent(this._oDialog);
                this._oDialog.destroy(true);
            }
            delete this._oDialog;            
			delete this._oView;
		},

		show : function () {
            this._oPromise = new $.Deferred();

            if (!this._oDialog) {
                this._oDialog = sap.ui.xmlfragment(this._oView.getId(), this._sFragment, this);
                this._oView.addDependent(this._oDialog);
                this._initModel();
                this._oDialog.open();                                                
            } else {
                this._initModel();
                this._oDialog.open();   
            }

            return this._oPromise;
		},

        _initModel: function() {
            var oModelData = {
                changes: []
            };

            var oDialogModel = new JSONModel(oModelData);            

            let dispatched = this.getView().getModel("Data").getProperty("/Orders/Dispatched");
            let notDispatched = this.getView().getModel("Data").getProperty("/Orders/NotDispatched");         
            let changes = this.getView().getModel("Data").getProperty("/PendingChanges/0");      
            
            if (changes.CloiOrdOpruImpSet) {
                changes.CloiOrdOpruImpSet.forEach(o => {
                    oModelData.changes.push(o);
                });
            }
            if (changes.CloiPlordOpruImpSet) {
                changes.CloiPlordOpruImpSet.forEach(o => {
                    oModelData.changes.push(o);
                });
            }            
            if (changes.PlanTableOrderSet) {
                changes.PlanTableOrderSet.forEach(o => {
                    oModelData.changes.push(o);
                });
            }              

            this._oDialog.setModel(oDialogModel, "ChangesModel");            
        },

        /**
         * Uzavretie dialogu
         */
        close: function() {
            if (this._oDialog) {
                this._oDialog.close();
            }
        },

        getDialog: function() {
            return this._oDialog;
        },

        getView: function() {
            return this._oView;
        },
        
        onClose: function(oEvent) {
            this.close();
        }

	});

});