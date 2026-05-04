sap.ui.define([
    "sap/ui/model/json/JSONModel",
    "sap/ui/Device"
], 
    /**
     * provide app-view type models (as in the first "V" in MVVC)
     * 
     * @param {typeof sap.ui.model.json.JSONModel} JSONModel
     * @param {typeof sap.ui.Device} Device
     * 
     * @returns {Function} createDeviceModel() for providing runtime info for the device the UI5 app is running on
     */
    function (JSONModel, Device) {
        "use strict";

        return {
            createDeviceModel: function () {
                var oModel = new JSONModel(Device);
                oModel.setDefaultBindingMode("OneWay");
                return oModel;
            },

			createComponentModel : function() {
                var oData = {	
                    constants: {
                        Months: [],
                        WeekDays: []				
                    },
                    busy: false,
                    splitAppMode: "ShowHideMode",
                    messages: [

                    ],
                    alignMode: "0",
                    alignModes: [
                        {
                            id: "0",
                            text: "Zachovať voľné miesto medzi zákazkami"
                        },
                        {
                            id: "1",
                            text: "Zrušiť voľné miesto medzi zákazkami"
                        },
                        {
                            id: "2",
                            text: "Presunúť blok viacerých zákaziek"
                        }                        
                        
                    ],
                    gantt1Settings: {
                        enableAdhocLine: true,
                        enableCursorLine: true,
                        enableDeltaLine: true,
                        enableNonWorkingTime: true,
                        enableNowLine: true,
                        enableTimeScrollSync: true,
                        enableStatusBar: false
                    },
                    gantt2Settings: {
                        enableAdhocLine: true,
                        enableCursorLine: true,
                        enableDeltaLine: true,
                        enableNonWorkingTime: true,
                        enableNowLine: true,
                        enableTimeScrollSync: true,
                        enableStatusBar: false
                    }
				}

                let sLocale = sap.ui.getCore().getConfiguration().getLanguage();

                let date = new Date();                
                date.setDate(1);
                for (let i=0; i<12; i++) {
                    date.setMonth(i);          
                    oData.constants.Months[i] = date.toLocaleString(sLocale, { month: 'long' }).substring(0,3);                
                }

                date = new Date(0);
                for (let i=1; i<8; i++) {
                    date.setDate(i);          
                    oData.constants.WeekDays[ date.getDay() ] = date.toLocaleString(sLocale, { weekday: 'long' });                
                }                

				var oModel = new JSONModel(oData);                

				return oModel;				
			},    
            
			createDataModel: function () {
				var oModel = new JSONModel({  
                    HolidayCalendar: [],
                    TimeProfiles: [], 
                    WorkCenters: [],    
                    SalesOrders: [],                
					Orders: {
                        NotDispatched: [],
                        Dispatched: []                        
                    },
                    TimeTableRows: [],
                    FilterBar: {
                        TimeProfile: null,
                        WorkCenter: null
                    },
                    PendingChanges: [],
                    MissingOrders: []
				});
				return oModel;
			},

            createTimeProfileModel: function () {
                var oModel = new JSONModel({
                });
                oModel.setDefaultBindingMode("OneWay");
                return oModel;
            }
        };
});