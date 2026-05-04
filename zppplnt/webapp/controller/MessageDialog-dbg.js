sap.ui.define([
	"sap/ui/base/ManagedObject",
    "sap/ui/model/json/JSONModel",
    "zpp/zppplnt/model/formatter",
], function (ManagedObject, JSONModel, formatter) {
	"use strict";

	return ManagedObject.extend("zpp.zppplnt.controller.MessageDialog", {

        formatter: formatter,

		constructor : function (oView) {
			this._oView = oView;
            this._sFragment = "zpp.zppplnt.view.MessageDialog";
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
            var oDialogModel = new JSONModel({
                title: this._sTitle,
                messages: aMessages,
                hasError: !!aMessages.find(o => o.Type === 'E' || o.Type === 'A' || o.Type === 'X'),
                hasWarning: !!aMessages.find(o => o.Type === 'W')
            });            
            this._oDialog.setModel(oDialogModel, "MessageModel");            
        },

        /**
         * Uzavretie dialogu
         */
        close: function() {
            if (this._oDialog) {
                this._oDialog.close();
                var oData = this._oDialog.getModel("MessageModel").getProperty("/");
                if (oData.hasError) {
                    this._oPromise.reject();
                } else {
                    this._oPromise.resolve();
                }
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