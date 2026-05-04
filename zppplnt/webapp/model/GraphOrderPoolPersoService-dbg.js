sap.ui.define(['sap/ui/thirdparty/jquery'],
	function(jQuery) {
	"use strict";

	// Very simple page-context personalization
	// persistence service, only for non-fiori use, personalization is saved to localstorage
	var GraphOrderPoolPersoService = {

		oResetData : {
			_persoSchemaVersion: "1.0",
			aColumns : [
				{
					id: "GraphOrderPoolTable-Matnr",
					order: 0,
					visible: false
				},
				{
					id: "GraphOrderPoolTable-Aufnr",
					order: 1,
					visible: true
				},
				{
					id: "GraphOrderPoolTable-Vornr",
					order: 2,
					visible: false
				},
				{
					id: "GraphOrderPoolTable-Arbpl",
					order: 3,
					visible: false
				},
				{
					id: "GraphOrderPoolTable-Maktx",
					order: 4,
					visible: true
				},
				{
					id: "GraphOrderPoolTable-Name1",
					order: 5,
					visible: true
				},
				{
					id: "GraphOrderPoolTable-EdatuTs",
					order: 6,
					visible: true
				},
				{
					id: "GraphOrderPoolTable-Psmng",
					order: 7,
					visible: true
				}                                       
			]
		},

		getPersData : function () {
			var oDeferred = new jQuery.Deferred();
			try {
				this._oBundle = JSON.parse(localStorage.getItem("zppplnt-idGraphOrderPoolTable"));
			} catch (err) {				
			}

			if (!this._oBundle) {
				this._oBundle = Object.assign({},this.oResetData);				
			}

			oDeferred.resolve(this._oBundle);
			return oDeferred.promise();
		},

		setPersData : function (oBundle) {
			var oDeferred = new jQuery.Deferred();
			this._oBundle = oBundle;

			localStorage.setItem("zppplnt-idGraphOrderPoolTable", JSON.stringify(this._oBundle));

			oDeferred.resolve();
			return oDeferred.promise();
		},

		delPersData : function (oBundle) {
			var oDeferred = new jQuery.Deferred();
			this._oBundle = oBundle;

			localStorage.removeItem("zppplnt-idGraphOrderPoolTable");

			oDeferred.resolve();
			return oDeferred.promise();
		},

		getResetPersData : function () {
			var oDeferred = new jQuery.Deferred();
			setTimeout(function() {
				oDeferred.resolve(this.oResetData);
			}.bind(this), 2000);

			return oDeferred.promise();
		},

		resetPersData : function () {
			var oDeferred = new jQuery.Deferred();

			//set personalization
			this._oBundle = this.oResetData;

			//reset personalization, i.e. display table as defined
			//this._oBundle = null;

			oDeferred.resolve();
			return oDeferred.promise();
		},

		//this caption callback will modify the TablePersoDialog' entry for the 'Weight' column
		//to 'Weight (Important!)', but will leave all other column names as they are.
		getCaption : function (oColumn) {
			return null;
		},

		getGroup : function(oColumn) {
		    return "";
		}
	};

	return GraphOrderPoolPersoService;

});
