sap.ui.define(["sap/ui/thirdparty/jquery"], function (jQuery) {
  "use strict";

  // Very simple page-context personalization
  // persistence service, only for non-fiori use, personalization is saved to localstorage
  var TableTimePersoService = {
    oResetData: {
      _persoSchemaVersion: "1.0",
      aColumns: [
        {
          id: "zppplnt-idTimeTable-columnMonth",
          order: 0,
          visible: true,
        },
        {
          id: "zppplnt-idTimeTable-columnDay",
          order: 1,
          visible: true,
        },
        {
          id: "zppplnt-idTimeTable-columnShift",
          order: 2,
          visible: true,
        },
        {
          id: "zppplnt-idTimeTable-columnKunnr",
          order: 3,
          visible: true,
        },
        {
          id: "zppplnt-idTimeTable-columnName1",
          order: 4,
          visible: true,
        },
        {
          id: "zppplnt-idTimeTable-columnBstnk",
          order: 5,
          visible: true,
        },
        {
          id: "zppplnt-idTimeTable-columnMatnr",
          order: 6,
          visible: true,
        },
        {
          id: "zppplnt-idTimeTable-columnMaktx",
          order: 7,
          visible: true,
        },
        {
          id: "zppplnt-idTimeTable-columnKdauf",
          order: 8,
          visible: true,
        },
        {
          id: "zppplnt-idTimeTable-columnFinalMatnr",
          order: 9,
          visible: true,
        },
        {
          id: "zppplnt-idTimeTable-columnFinalMaktx",
          order: 10,
          visible: true,
        },
        {
          id: "zppplnt-idTimeTable-columnEdatuTs",
          order: 11,
          visible: true,
        },
        {
          id: "zppplnt-idTimeTable-columnAufnr",
          order: 12,
          visible: true,
        },
        {
          id: "zppplnt-idTimeTable-columnQuantity",
          order: 13,
          visible: true,
        },
        {
          id: "zppplnt-idTimeTable-columnProgress",
          order: 14,
          visible: true,
        },
      ],
    },

    getPersData: function () {
      var oDeferred = new jQuery.Deferred();
      //if (!this._oBundle) {
      //	this._oBundle = this.oData;
      //}
      try {
        this._oBundle = JSON.parse(localStorage.getItem("zppplnt-idTimeTable"));
      } catch (err) {}

      oDeferred.resolve(this._oBundle);
      // setTimeout(function() {
      // 	oDeferred.resolve(this._oBundle);
      // }.bind(this), 2000);
      return oDeferred.promise();
    },

    setPersData: function (oBundle) {
      var oDeferred = new jQuery.Deferred();
      this._oBundle = oBundle;

      localStorage.setItem(
        "zppplnt-idTimeTable",
        JSON.stringify(this._oBundle)
      );

      oDeferred.resolve();
      return oDeferred.promise();
    },

    getResetPersData: function () {
      var oDeferred = new jQuery.Deferred();

      // oDeferred.resolve(this.oResetData);

      setTimeout(
        function () {
          oDeferred.resolve(this.oResetData);
        }.bind(this),
        2000
      );

      return oDeferred.promise();
    },

    resetPersData: function () {
      var oDeferred = new jQuery.Deferred();

      //set personalization
      this._oBundle = this.oResetData;

      //reset personalization, i.e. display table as defined
      //this._oBundle = null;

      oDeferred.resolve();

      // setTimeout(function() {
      // 	this._oBundle = this.oResetData;
      // 	oDeferred.resolve();
      // }.bind(this), 2000);

      return oDeferred.promise();
    },

    //this caption callback will modify the TablePersoDialog' entry for the 'Weight' column
    //to 'Weight (Important!)', but will leave all other column names as they are.
    getCaption: function (oColumn) {
      return null;
    },

    getGroup: function (oColumn) {
      return "";
    },
  };

  return TableTimePersoService;
});
