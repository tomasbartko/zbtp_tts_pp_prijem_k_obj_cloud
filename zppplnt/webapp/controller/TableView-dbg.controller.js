sap.ui.define([
    "zpp/zppplnt/controller/DetailPageController",
    "zpp/zppplnt/model/formatter",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/ui/model/json/JSONModel",
    'sap/m/Token',
    "zpp/zppplnt/controller/selectdialog/SelectSimpleODataDialog",
    "zpp/zppplnt/controller/selectdialog/SelectTableODataDialog",    
    "sap/m/Text"  
],
    /**
     * @param {typeof sap.ui.core.mvc.Controller} Controller
     */
    function (DetailPageController, formatter, Filter, FilterOperator, JSONModel, Token, SelectSimpleODataDialog, SelectTableODataDialog, Text) {
        "use strict";

        return DetailPageController.extend("zpp.zppplnt.controller.TableView", {

           // formatter: formatter,

            _monthFilters: [],
            _orderFilters: [],
            _materialFilters: [],
            _customerFilters: [],

            onInit: function () {

                var oModel = new JSONModel({
                    TimeTableRows: [],
                    TimeTableRowsGlobal: [],
                    FilterBar: {
                        WorkCenter: null,
                        GlobalFiltering: false
                    },
                    TimeTableGrowingThreshold: 9999                    
                });

             
                this.setModel(oModel, "view");
                this.getRouter().getRoute("plantable").attachPatternMatched(this._onObjectMatched, this);

                //this._oDialog = sap.ui.xmlfragment("zpp.zppplnt.view.CollumnShow", this);
                //this.getView().addDependent(this._oDialog);
            
                this.getOwnerComponent().addTimeTablePersoController(this.byId("idTimeTable"));
                this.getView().byId("idTimeTable").attachUpdateFinished(this.onTimeTableUpdateFinished.bind(this));
                           
                sap.ui.core.ResizeHandler.register(this.getView().byId("filterbar"), (oEvent) => {
                    console.log("ResizeEvent");
                    this.updateStickyHeader();
                });

                this.getView().byId("idFBMatnrFilter").addValidator(function(args){

                    var text = args.text;

                    return new Token({key: text, text: text});

                });

                this.getView().byId("idFBKunnrFilter").addValidator(function(args){

                    var text = args.text;

                    return new Token({key: text, text: text});

                });

            },

            initializeView: function() {
                let workCenterId = 0;

                if (!this._bInitialized) {
                    //filterbar init
                    this.getModel("view").setProperty("/FilterBar/WorkCenter", this.getModel("Data").getProperty("/WorkCenters/0/Arbpl"));
                    this._bInitialized = true;
                } else {
                    //get selected workCenter ID
                    let workCenter = this.getModel("view").getProperty("/FilterBar/WorkCenter");
                    let workcenters = this.getModel("Data").getProperty("/WorkCenters");
                    for (let i = 0; i< workcenters.length; i++) {
                        if (workcenters[i].Arbpl === workCenter) {
                            workCenterId = i;
                            break;
                        }
                    }
                }

                //create time table
				let aRows = this.createTimeTableRows();
               
				//assign orders to timetable
				//TODO: date / time zones
				let aOrders = this.getModel("Data").getProperty("/WorkCenters/"+workCenterId+"/Orders");
        
                this.assignOrdersToTimeTable(aRows, aOrders);
				this.getModel("view").setProperty("/TimeTableRows", aRows);
                
                
            },

            createTimeTableRows: function()
            {
				//create time table
				let aRows = [];
				let dateFrom = this.getModel("TimeProfile").getProperty("/Lidav");

                if (!dateFrom) {
                    return [];
                }

				let dateTo = this.getModel("TimeProfile").getProperty("/Lidab");
				let iterDate = new Date(dateFrom.getTime());
				let shiftTime = new Date(iterDate.getTime()+6*60*60*1000);
				let constants = this.getModel("component").getProperty("/constants");

				while( iterDate < dateTo ) {
					let oRow = {						
						Month: constants.Months[iterDate.getMonth()].substring(0,3),
						Day: constants.WeekDays[iterDate.getDay()],
						Shift: "I.",                        
                        Order: null,
						RowStatus: sap.ui.core.MessageType.None
					};					

					oRow.DateFrom = new Date(shiftTime.getTime());
					shiftTime.setHours(shiftTime.getHours()+8);
					oRow.DateTo = new Date(shiftTime.getTime());

					aRows.push(oRow);

					oRow = {
						Month: constants.Months[iterDate.getMonth()].substring(0,3),
						Day: ""+iterDate.getDate()+"."+(iterDate.getMonth()+1)+"."+iterDate.getFullYear(),
						Shift: "II.",
                        Order: null,
						RowStatus: sap.ui.core.MessageType.None
					};

					oRow.DateFrom = new Date(shiftTime.getTime());
					shiftTime.setHours(shiftTime.getHours()+8);
					oRow.DateTo = new Date(shiftTime.getTime());

					aRows.push(oRow);

					oRow = {
						Month: constants.Months[iterDate.getMonth()].substring(0,3),
						Day: "",
						Shift: "III.",
                        Order: null,
						RowStatus: sap.ui.core.MessageType.None
					};

					oRow.DateFrom = new Date(shiftTime.getTime());
					shiftTime.setHours(shiftTime.getHours()+8);
					oRow.DateTo = new Date(shiftTime.getTime());

					aRows.push(oRow);

					iterDate.setDate(iterDate.getDate()+1);
				}      
                
                return aRows;
            },

            assignOrdersToTimeTable: function(aTableRows, aOrders) {

                for (let i=0; i<aTableRows.length; i++) {
                    if (aTableRows[i].Split) {
                        aTableRows.splice(i, 1);
                        i--;
                    }
                }

				for (let i=0; i<aTableRows.length; i++) {
                    aTableRows[i].Order = null;
					for (let j=0; j<aOrders.length; j++) {
						if (aOrders[j].GstrsTs < aTableRows[i].DateTo && aOrders[j].GltrsTs >= aTableRows[i].DateFrom) {
							if (aTableRows[i].Order) {
								let newRow = Object.assign({}, aTableRows[i]);
								newRow.Order = aOrders[j];
								newRow.RowStatus = sap.ui.core.MessageType.Success;
								newRow.Split = true;
								aTableRows.splice(i+1, 0, newRow);
								i++;
							} else {
								aTableRows[i].Order = aOrders[j];
								aTableRows[i].RowStatus = sap.ui.core.MessageType.Success;
							}
						}
					}
				}

                aTableRows.sort((o1, o2) => {
                    if (o1.DateFrom < o2.DateFrom) return -1;
                    if (o1.DateFrom > o2.DateFrom) return 1;
                    if (o1.Order && o2.Order && o1.Order.GstrsTs < o1.Order.GstrsTs) return -1;
                    if (o1.Order && o2.Order && o1.Order.GstrsTs > o1.Order.GstrsTs) return 1;
                    return 0;
                });

                //potlacenie duplicitnych riadkov zakaziek
                for (let i=1; i<aTableRows.length; i++) {
                    if (!aTableRows[i].Order || aTableRows[i].Order === aTableRows[i-1].Order) {
                        aTableRows[i].Supress = true;
                    } else {
                        aTableRows[i].Supress = false;
                    }
                }
                aTableRows[0].Supress = !aTableRows[0].Order;                
            },

            assignOrdersToGlobalTimeTable: function(aTableRows, aOrders) {

                for (let i=0; i<aTableRows.length; i++) {
                    if (aTableRows[i].Split) {
                        aTableRows.splice(i, 1);
                        i--;
                    }
                }

				for (let i=0; i<aTableRows.length; i++) {
                    aTableRows[i].Order = null;
					for (let j=0; j<aOrders.length; j++) {
						if (aOrders[j].GstrsTs < aTableRows[i].DateTo && aOrders[j].GltrsTs >= aTableRows[i].DateFrom) {
							if (aTableRows[i].Order) {
								let newRow = Object.assign({}, aTableRows[i]);
								newRow.Order = aOrders[j];
								newRow.RowStatus = sap.ui.core.MessageType.Success;
								newRow.Split = true;
								aTableRows.splice(i+1, 0, newRow);
								i++;
							} else {
								aTableRows[i].Order = aOrders[j];
								aTableRows[i].RowStatus = sap.ui.core.MessageType.Success;
							}
						}
					}
				}

                aTableRows.sort((o1, o2) => {
                    if (o1.Order && o2.Order && o1.Order.Arbpl < o2.Order.Arbpl) return -1;
                    if (o1.DateFrom < o2.DateFrom) return -1;
                    if (o1.DateFrom > o2.DateFrom) return 1;
                    if (o1.Order && o2.Order && o1.Order.GstrsTs < o1.Order.GstrsTs) return -1;
                    if (o1.Order && o2.Order && o1.Order.GstrsTs > o1.Order.GstrsTs) return 1;
                    return 0;
                });

                //potlacenie duplicitnych riadkov zakaziek
                for (let i=1; i<aTableRows.length; i++) {
                    if (!aTableRows[i].Order || aTableRows[i].Order === aTableRows[i-1].Order) {
                        aTableRows[i].Supress = true;
                    } else {
                        aTableRows[i].Supress = false;
                    }
                }
                aTableRows[0].Supress = !aTableRows[0].Order;                
            },

            onTimeTableUpdateFinished: function(oEvent) {
                var oTable = this.getView().byId("idTimeTable");
                var aItems = oTable.getItems();
                var actStyle = "2";
                var prevOrder = "";
                var newOrder = "";
                
                if (aItems && aItems.length > 0) {
                    for (var i = 0; i < aItems.length; i++) {
                        var aCells = aItems[i].getCells();
                        newOrder = aItems[i].getBindingContext("view").getObject().Order;
                        if (!newOrder) {
                            actStyle = "1";
                            prevOrder = newOrder;
                        } else 
                        if (newOrder !== prevOrder) {
                            if (actStyle !== "2") {
                                actStyle = "2";
                            } else {
                                actStyle = "3";
                            }
                            
                            prevOrder = newOrder;
                        } 
                        aItems[i].removeStyleClass("zzZebra1");  
                        aItems[i].removeStyleClass("zzZebra2");  
                        aItems[i].removeStyleClass("zzZebra3");                          
                        aItems[i].addStyleClass("zzZebra"+actStyle);                           
                    }
                  }

/*
                  var oTableItems = oTable.$().find('.sapMListTblCell');
                  //Since I have header columns '4', Starting the loop from 4 
                  for(var i=0;i<oTableItems.length;i++){
                  var oColumnListItemID = oTableItems[i].id;
                    $('#'+oColumnListItemID).css({
                                          'padding-top' : '0px !important',
                                          'padding-bottom' : '0px !important' 
                                              });
                  }
  */                

            },

            onTimeTableUpdateFinished2: function(oEvent) {
                var oTable = this.getView().byId("idTimeTable");
                var aItems = oTable.getItems();
                var actStyle = "2";
                var prevDay = "";
                var newDay = "";
                
                if (aItems && aItems.length > 0) {
                    for (var i = 0; i < aItems.length; i++) {
                        var aCells = aItems[i].getCells();
                        newDay = aItems[i].getBindingContext("view").getObject().DateFrom.getDay();
                        if (newDay !== prevDay) {
                            if (actStyle === "2") {
                                actStyle = "1";
                            } else {
                                actStyle = "2";
                            }
                            prevDay = newDay;
                        }
                        aItems[i].removeStyleClass("zzZebra1");  
                        aItems[i].removeStyleClass("zzZebra2");  
                        aItems[i].addStyleClass("zzZebra"+actStyle);                      
                    }
                  }
            },     
            
            onTimeTableUpdateFinished3: function(oEvent) {
                var oTable = this.getView().byId("idTimeTable");
                var aItems = oTable.getItems();
                var actStyle = "2";
                var prevDay = "";
                var newDay = "";
                
                if (aItems && aItems.length > 0) {
                    for (var i = 0; i < aItems.length; i++) {
                        var aCells = aItems[i].getCells();
                        newDay = aItems[i].getBindingContext("view").getObject().DateFrom.getDay();
                        if (newDay !== prevDay) {
                            actStyle = "2";
                            prevDay = newDay;
                        } else {
                            actStyle = "1";
                        }
                        aItems[i].removeStyleClass("zzZebra1");  
                        aItems[i].removeStyleClass("zzZebra2");  
                        aItems[i].addStyleClass("zzZebra"+actStyle);                      
                    }
                  }
            },            

            _onObjectMatched: function(oEvent) {
                
                // update timetablerows statusu po prekliknuti
                //let aRows = this.createTimeTableRows(); 
				//let aOrders = this.getModel("Data").getProperty("/WorkCenters/0/Orders");
                //this.assignOrdersToTimeTable(aRows, aOrders);
				//this.getModel("view").setProperty("/TimeTableRows", aRows);
                
                //this.checkRows();

                console.log(oEvent.getParameters());
               
                if (!this.getOwnerComponent().isDataLoaded()) {
                    return;
                }

                var oQuery = oEvent.getParameter("arguments")["?query"];
                if (oQuery.init === "true") {
                    this.initializeView();
                } else {
                    this.onWorkCenterSelectChange();
                }

            },

            onWorkCenterSelectChange: function(oEvent) {
                if (!this.getModel("Data")) return;

                let aRows = this.getModel("view").getProperty("/TimeTableRows");
                let sArbpl = this.getModel("view").getProperty("/FilterBar/WorkCenter");
                let oWorkcenter = this.getModel("Data").getProperty("/WorkCenters").find(o => o.Arbpl === sArbpl);

                if (!aRows || aRows.length === 0) {
                    this.initializeView();
                } else {
                    this.assignOrdersToTimeTable(aRows, oWorkcenter.Orders);
                }
                this.getModel("view").refresh(true);
            },

            onFilterBarSearch: function() {
                let oMonthEl = this.getView().byId('idFBMonthFilter');
                this._monthFilters = oMonthEl.getSelectedItems().map(o => new Filter('Month', FilterOperator.EQ, o.getBindingContext('component').getObject()));

                let oMatnrEl = this.getView().byId('idFBMatnrFilter');
                this._materialFilters = oMatnrEl.getTokens().map(o => new Filter('Order/Matnr', FilterOperator.EQ, o.getText().replace(/^0+/, '') ));
                if (oMatnrEl.getValue()) {
                    this._materialFilters.push(new Filter('Order/Matnr', FilterOperator.Contains, oMatnrEl.getValue()));
                }

                let oCustomerEl = this.getView().byId('idFBKunnrFilter');
                this._customerFilters = oCustomerEl.getTokens().map(o => new Filter('Order/Kunnr', FilterOperator.EQ, o.getText().replace(/^0+/, '') ));
                if (oCustomerEl.getValue()) {
                    this._customerFilters.push(new Filter('Order/Kunnr', FilterOperator.Contains, oCustomerEl.getValue()));
                }                

                let oOrderEl = this.getView().byId('idFBAufnrFilter');
                this._orderFilters = [];
                if (oOrderEl.getValue()) {
                    this._orderFilters.push(new Filter('Order/Aufnr', FilterOperator.Contains, oOrderEl.getValue()));

                    //determine workplace by order
                    let aWorkcenters = this.getModel("Data").getProperty("/WorkCenters");
                    let oWorkcenter = aWorkcenters.find(w => {
                        return !!w.Orders.find(o => o.Aufnr.match( oOrderEl.getValue() )) ;
                    });

                    if (oWorkcenter) {
                        this.getModel("view").setProperty("/FilterBar/WorkCenter", oWorkcenter.Arbpl);
                        this.onWorkCenterSelectChange();
                    }

                }

                this.filterTable();
            },

            onMatnrValueHelpRequest: function(oEvent) {
                var oSource = oEvent.getSource();

                if (!this._selectDialog) {
                    this._selectDialog = new SelectTableODataDialog(this.getView(), "Materiál", "MATNR", [
                        {header: "Č.materiálu", width: "14em"},
                        {header: "Krátky text"}
                    ]);
                }

				this._selectDialog
					.setMultiSelect(true)
					.select()
					.done(oSelection => {
                        if (oSelection && oSelection.length > 0) {
                            oSelection.forEach(function (o) {
                                oSource.addToken(new Token({
                                    text: o.Value
                                }));
                            });
                        }                        
                    })
					.always(() => {
						this._selectDialog.destroy();
						delete this._selectDialog;                    
					});                 
            },

            onKunnrValueHelpRequest: function(oEvent) {
                var oSource = oEvent.getSource();

                if (!this._selectDialog) {
                    this._selectDialog = new SelectTableODataDialog(this.getView(), "Odberateľ", "KUNNR", [
                        {header: "Č.odberateľa", width: "10em"},
                        {header: "Názov"}
                    ]);
                }

				this._selectDialog
					.setMultiSelect(true)
					.select()
					.done(oSelection => {
                        if (oSelection && oSelection.length > 0) {
                            oSelection.forEach(function (o) {
                                oSource.addToken(new Token({
                                    text: o.Value
                                }));
                            });
                        }                        
                    })
					.always(() => {
						this._selectDialog.destroy();
						delete this._selectDialog;                    
					});                 
            },     
            

            filterTable: function( ) {
                var oTable = this.byId("idTimeTable");
                var oTableGlobal = this.byId("idTimeTableGlobal");
                var global = this.getView().getModel("view").getProperty("/FilterBar/GlobalFiltering");

                var aFilters = [];
                if (this._customerFilters.length) {
                    aFilters.push(new Filter(this._customerFilters, false));
                }
                if (this._materialFilters.length) {
                    aFilters.push(new Filter(this._materialFilters, false));
                }
                if (this._monthFilters.length) {
                    aFilters.push(new Filter(this._monthFilters, false));
                }
                if (this._orderFilters.length) {
                    aFilters.push(new Filter(this._orderFilters, false));
                }

                var items = this.getView().getModel("view").getProperty("/TimeTableRowsGlobal");
                if (global) {
                    //Filter orders and bind them to Table
                    var aRows = this.createTimeTableRows()
                    var aWorkcenters = this.getView().getModel("Data").getProperty("/WorkCenters");
                    var aOrders = [];
                    for (let workcenter of aWorkcenters) {
                        for (let order of workcenter.Orders) {
                            aOrders.push(order);
                        }
                    }
                    if (aOrders) {
                        this.assignOrdersToGlobalTimeTable(aRows, aOrders);
                        this.clearRowsForGlobal(aRows);
                        this.getView().getModel("view").setProperty("/TimeTableRowsGlobal", aRows);
                    }
                    //aOrders.filter(aFilters);
                   
                }

                //oTable.getBinding().filter(aFilters);                          
                oTable.getBinding('items').filter(aFilters);     
                oTableGlobal.getBinding('items').filter(aFilters);
            },

            clearRowsForGlobal: function(aRows) {
                
                for (var i = aRows.length - 1; i >= 0; i--) {
                    if (!aRows[i].Order || !aRows[i].Order.Kapfx) {  
                        aRows.splice(i, 1);
                    }
                }
                
               //return aRows.filter(x => !x.Supress);
            },

            onDropFromTable: function(oEvent) {
                //this.getOwnerComponent().onDrop(oEvent);
                this.onDropListItem(oEvent);
            },  
            
            clicks: 0,

            onRowPressed: function(oEvent) {
                this.clicks++;

                setTimeout(()=> {
                    this.clicks = 0;
                }, 500);

                if (this.clicks >= 2) {
                    var oItem = oEvent.getParameter("listItem");
                    
                    if(oItem && oItem.getBindingContext("view").getObject().Order) {
                        //this.getOwnerComponent().getOrderDetailPopover(oItem, oEvent);
                        this._getOrderDetailPopover(oItem, oEvent);                        
                    }
                }
            },         

            checkRows: function() {
  
            },

            onSettingButtonPressed: function(oEvent) {             
                this._oDialog.open();
            },

            onButtonSettingsReject: function() {
                this._oDialog.close();
            },           

            updateStickyHeader: function() {
                var styleId = "cimtStickyTableMSW"+this.getView().byId("idTimeTable").getId();
                this.getView().byId("idTimeTable").addStyleClass(styleId);
                let iTop = this.getView().byId("filterbar").$().outerHeight();
                if ($("head").find("style#"+styleId).length !== 0) {
                    $("head").find("style#"+styleId).remove();
                }
                var style = $("<style id='"+styleId+"'></style>");
                $(style).html(" ."+styleId+" > table > thead > tr," +
                    "."+styleId+" > table > thead > tr > th {" +
                    "	position: sticky;" +
                    "	position: -webkit-sticky;" +
                    "	top: " + iTop + "px;" +
                    "	z-index: 100;" +
                    "}");
                $("head").prepend(style); //eslint-disable-line
            }                
            

        });
    });
