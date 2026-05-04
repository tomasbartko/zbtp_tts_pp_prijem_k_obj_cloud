sap.ui.define([], function () {
  "use strict";

  return {
    formatFloatTwoDecimals: function (value) {
      if (value == null || value === "") {
        return "";
      }
      return parseFloat(value).toFixed(2);
    },

    formatFloatThreeDecimals: function (value) {
      if (value == null || value === "") {
        return "";
      }
      return parseFloat(value).toFixed(3);
    },
  };
});
