sap.ui.define([
	"sap/ui/base/ManagedObject",
    "sap/ui/model/json/JSONModel",
    "zpp/zppplnt/model/formatter",
    "sap/m/MessageBox",
    "sap/m/MessageToast"
], function (ManagedObject, JSONModel, formatter, MessageBox, MessageToast) {
	"use strict";

	return ManagedObject.extend("zpp.zppplnt.controller.OrderComponentsEditDialog", {

        formatter: formatter,

		constructor : function (oView) {
			this._oView = oView;
            this._sFragment = "zpp.zppplnt.view.OrderComponentsEditDialog";
		},

		exit : function () {
            if (this._oDialog) {
                this._oView.removeDependent(this._oDialog);
                this._oDialog.destroy(true);
            }
            delete this._oDialog;            
			delete this._oView;
		},

		show : function (oComponents) {
            this._oPromise = new $.Deferred();

            if (!this._oDialog) {
                this._oDialog = sap.ui.xmlfragment(this._oView.getId(), this._sFragment, this);
                this._oView.addDependent(this._oDialog);
                this._initModel(oComponents);
                this._oDialog.open();                                                
            } else {
                this._initModel(oComponents);
                this._oDialog.open();   
            }

            return this._oPromise;
		},

        _initModel: function(oComponents) {
            this._oDialog.setModel(new JSONModel(oComponents), "orderComponents"); 
            this._oDialog.setModel(new JSONModel({
                components: oComponents.components.map(c => Object.assign({},c))
            }), "orderComponentsInitial"); 
        },

        /**
         * Uzavretie dialogu
         */
        close: function() {
            if (this._oDialog) {
                this._oDialog.close();
                this.exit();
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
            this._oPromise.reject();
        },

        onConfirm: async function(oEvent) {
            // this.close();
            // this._oPromise.resolve();

            //this.getView().getController().getOwnerComponent()
            const aComponents = this._oDialog.getModel("orderComponents").getProperty("/components"); 
            const aInitComponents = this._oDialog.getModel("orderComponentsInitial").getProperty("/components"); 

            this._oDialog.setBusy(true);

            try {
                let someChange = false;
                for (let i=0; i<aComponents.length; i++) {
                    if (Number(aComponents[i].Bdmng)!==Number(aInitComponents[i].Bdmng)) {

                            let result = await this.getView().getController().getOwnerComponent().getPltModel().updateEntity("OrderComponentSet", {
                                Aufnr: aComponents[i].Aufnr,
                                Rsnum: aComponents[i].Rsnum,
                                Rspos: aComponents[i].Rspos
                            }, aComponents[i]);

                            someChange = true;
                    }
                }

                if (someChange)
                    MessageToast.show("Komponenty boli upravené");
                else 
                    MessageToast.show("Žiadna zmena nebola vykonaná");         

                setTimeout(()=>{
                    this.close();
                    this._oPromise.resolve();
                }, 1000);

            } catch (oError) {
                MessageBox.error("Chyba pri zmene zákazky", {details: oError})                        
            }           
            
            this._oDialog.setBusy(false);

        }

	});

});