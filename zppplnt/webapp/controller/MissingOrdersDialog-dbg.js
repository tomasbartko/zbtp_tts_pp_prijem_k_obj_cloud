sap.ui.define([
	"sap/ui/base/ManagedObject",
    "sap/ui/model/json/JSONModel",
    "zpp/zppplnt/model/formatter",
], function (ManagedObject, JSONModel, formatter) {
	"use strict";

	return ManagedObject.extend("zpp.zppplnt.controller.MissingOrdersDialog", {

        formatter: formatter,

		constructor : function (oView) {
			this._oView = oView;
            this._sFragment = "zpp.zppplnt.view.MissingOrdersDialog";
		},

		exit : function () {
            if (this._oDialog) {
                this._oView.removeDependent(this._oDialog);
                this._oDialog.destroy(true);
            }
            delete this._oDialog;            
			delete this._oView;
		},

		show : function (aMessages, sTitle) {
            this._oPromise = new $.Deferred();
            this._sTitle = sTitle;    

            if (!this._oDialog) {
                this._oDialog = sap.ui.xmlfragment(this._oView.getId(), this._sFragment, this);
                this._oView.addDependent(this._oDialog);
                this._initModel(aMessages);
                this._oDialog.open();                                                
            } else {
                this._initModel(aMessages);
                this._oDialog.open();   
            }

            return this._oPromise;
		},

        _initModel: function(aMessages) {        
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