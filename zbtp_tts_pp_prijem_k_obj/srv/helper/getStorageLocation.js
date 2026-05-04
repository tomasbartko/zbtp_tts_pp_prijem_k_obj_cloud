const cds = require('@sap/cds');
const { executeHttpRequest } = require('@sap-cloud-sdk/http-client');

module.exports = {
  getStorageLocation: async function (storageType) {
    let result = {};
    switch (storageType) {
      case "1100":
        result = {
          StorageLocation: "1000",
          StockType: "F1"
        };
        break;
      case "1200":
        result = {
          StorageLocation: "1000",
          StockType: "F1"
        };
        break;
      case "1300":
        result = {
          StorageLocation: "1000",
          StockType: "F1"
        };
        break;
      case "1400":
        result = {
          StorageLocation: "1000",
          StockType: "F1"
        };
        break;
      case "1500":
        result = {
          StorageLocation: "1000",
          StockType: "F1"
        };
        break;
      case "2100":
        result = {
          StorageLocation: "2001",
          StockType: "F2"
        };
        break;
      case "2200":
        result = {
          StorageLocation: "2001",
          StockType: "F2"
        };
        break;
      case "2300":
        result = {
          StorageLocation: "2002",
          StockType: "F3"
        };
        break;
      case "2400":
        result = {
          StorageLocation: "2002",
          StockType: "F3"
        };
        break;
      case "2500":
        result = {
          StorageLocation: "2003",
          StockType: "F4"
        };
        break;
      case "2600":
        result = {
          StorageLocation: "2003",
          StockType: "F4"
        };
        break;
      case "2700":
        result = {
          StorageLocation: "2003",
          StockType: "F4"
        };
        break;
      case "3100":
        result = {
          StorageLocation: "3000",
          StockType: "F5"
        };
        break;
      case "3500":
        result = {
          StorageLocation: "3000",
          StockType: "F5"
        };
        break;
    }
    return result;
  }
};