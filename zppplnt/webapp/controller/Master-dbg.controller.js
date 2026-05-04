/*global history */
sap.ui.define([
		"zpp/zppplnt/controller/DetailPageController",
		"sap/ui/model/json/JSONModel",
		"sap/ui/core/routing/History",
		"sap/ui/model/Filter",
		"sap/ui/model/FilterOperator",
		"sap/m/GroupHeaderListItem",
		"sap/ui/Device",
		'sap/m/ViewSettingsItem',
		'sap/m/ViewSettingsFilterItem',		
		'sap/ui/core/CustomData',
		'sap/ui/core/Fragment',	
		"zpp/zppplnt/model/formatter",
		"zpp/zppplnt/controller/SalesOrderDetailPopover",	
		"sap/m/MessageBox",
		
	], function (DetailPageController, JSONModel, History, Filter, FilterOperator, GroupHeaderListItem, Device, ViewSettingsItem, ViewSettingsFilterItem, CustomData, Fragment, formatter, SalesOrderDetailPopover, MessageBox) {
		"use strict";

		return DetailPageController.extend("zpp.zppplnt.controller.Master", {

			formatter: formatter,
			
            onInit: function () {		
				
				this._oListFilterState = {
					aFilter : [],
					aSearch : []
				};

				this._oSalesOrderListFilterState = {
					aFilter : [],
					aSearch : []
				};

				let oViewModelData = {
					newOrdersFeedPressed: false,
					notDispatchedOrdersCount: 0 //not used now
				}

				this.getView().setModel(new JSONModel(oViewModelData), "view");

				//this.byId("idListSalesOrders").setGrowing(true);
				//this.byId("idListSalesOrders").setGrowingScrollToLoad(true);

				this.getRouter().getRoute("master").attachPatternMatched(this._onMasterMatched, this);
				this.getRouter().getRoute("plantable").attachPatternMatched(this._onMasterMatched, this);
				this.getRouter().getRoute("plangraph").attachPatternMatched(this._onMasterMatched, this);
            },

			_onMasterMatched :  function(oEvent) {
				if (!this.metadataLoaded) {
					this.getOwnerComponent().getModel().metadataLoaded().then(this._onMetadataLoaded.bind(this));	
					this.metadataLoaded = true;
				}
				this.getOwnerComponent().setActiveRoute(oEvent.getParameter("name"));
			},

			_onMetadataLoaded: async function() {
				await this.getOwnerComponent().loadData();
				//this.getView().getModel("view").setProperty("/notDispatchedOrdersCount", 
				//	this.getView().getModel("Data").getProperty("/Orders/NotDispatched/length"));

				var oModel = this.getModel();				
				//oModel.setTokenHandlingEnabled(true);				
				window.setInterval(function(){
					oModel.refreshSecurityToken(function() {
						var token = oModel.getSecurityToken();
						console.log(token);
					});
				}, 300000 );			
	

			},

			onMasterRefresh: async function() {
				await this.getOwnerComponent().loadData();
				//this.getView().getModel("view").setProperty("/notDispatchedOrdersCount", 
				//	this.getView().getModel("Data").getProperty("/Orders/NotDispatched/length"));				
			},

			onMasterSearch: function(oEvent) {
				var sQuery = oEvent.getParameter("query");
				this._searchInMasterList(sQuery);
			},

			onNewOrdersFeedPress: function(oEvent) {
				var sQuery = this.getView().byId("idMasterSearchField").getValue();
				if (this.getView().getModel("view").getProperty("/newOrdersFeedPressed") === true) {
					let fromDate = new Date();
					fromDate.setDate(fromDate.getDate()-2);
					let news = this.getView().getModel("Data").getProperty("/Orders/NotDispatched").filter(o => o.VbakErdat > fromDate);
					MessageBox.information("Za posledný deň pribudlo "+news.length+" nových zákaziek.");
				}
				this._searchInMasterList(sQuery);
			},

			_searchInMasterList: function(sQuery) {

				let bImportant = false;
				if (sQuery.indexOf("!")===0) {
					bImportant = true;
					sQuery = sQuery.substring(1);
				}

				let aFiltersArray = [];

				if (sQuery) {
					aFiltersArray = [
						new Filter("Aufnr", FilterOperator.Contains, sQuery), 
						new Filter("Plnbez", FilterOperator.Contains, sQuery),
						new Filter("Maktx", FilterOperator.Contains, sQuery),
						new Filter("Matnr", FilterOperator.Contains, sQuery),
						new Filter("Name1", FilterOperator.Contains, sQuery),
						new Filter("Kunnr", FilterOperator.Contains, sQuery)
					];
					
					if (bImportant) {
						aFiltersArray.push(new Filter("IsImportant", FilterOperator.EQ, true));
					}
					this._oListFilterState.aSearch = [new Filter(aFiltersArray, false)];
				} else {
					if (bImportant)	{
						aFiltersArray.push(new Filter("IsImportant", FilterOperator.EQ, true));
						this._oListFilterState.aSearch = [new Filter(aFiltersArray, false)];
					} else {			 
						this._oListFilterState.aSearch = [];
					}
				}

				var aFilters = this._oListFilterState.aSearch.concat(this._oListFilterState.aFilter);

				if (this.getView().getModel("view").getProperty("/newOrdersFeedPressed") === true) {
					let fromDate = new Date();
					fromDate.setDate(fromDate.getDate()-2);		
					aFilters.push(new Filter("VbakErdat", FilterOperator.GT, fromDate));			
				}

				this.byId("idListOrders").getBinding("items").filter(aFilters, "Application");		
				
				
				if (sQuery) {
					this._oSalesOrderListFilterState.aSearch = [
						new Filter([
							new Filter("Vbeln", FilterOperator.Contains, sQuery), 
							new Filter("Arktx", FilterOperator.Contains, sQuery),
							new Filter("Maktx", FilterOperator.Contains, sQuery),
							new Filter("Matnr", FilterOperator.Contains, sQuery),
							new Filter("Kna1Name1", FilterOperator.Contains, sQuery),
							new Filter("Kunnr", FilterOperator.Contains, sQuery)
						], false)]
				} else {
					this._oSalesOrderListFilterState.aSearch = [];
				}

				aFilters = this._oSalesOrderListFilterState.aSearch.concat(this._oSalesOrderListFilterState.aFilter);
				
				this.byId("idListSalesOrders").getBinding("items").filter(aFilters, "Application");			
			},

            _getTimeProfileDialog: function() {
				let oProf = this.getOwnerComponent().getPltModel().copyTimeProfile(this.getModel("TimeProfile").getProperty("/"));

				if (!this._oTimeProfileDialog) {
                    sap.ui.core.Fragment.load({
                        name: "zpp.zppplnt.view.TimeProfileDialog",
                        type: "XML",
                        controller: this
                    }).then(function(oDialog){
                        this._oTimeProfileDialog = oDialog;
                        this.setModel(new JSONModel(), "timeProfileDlgModel");
                        this.getView().addDependent(this._oTimeProfileDialog);
                        this.getModel("timeProfileDlgModel").setData(
							oProf
						);
						this._oTimeProfileDialog.open();						
                    }.bind(this));
					
                } else {
                    this.getModel("timeProfileDlgModel").setData( 
						oProf
					);
					this._oTimeProfileDialog.open();
                }
            },   

			onMasterChangeTimeProfile: function() {
				this._getTimeProfileDialog();
			},			

			onTimeProfileDlgValueChange: function() {
				let prof = this.getModel("timeProfileDlgModel").getProperty("/");
				let reqProf = {
					TiproId: prof.TiproId,
					Anatimt: prof.Anatimt,
					Anadatf: prof.Anadatf,
					Anadatt: prof.Anadatt
				}
				this.getOwnerComponent().getPltModel().getModifiedTimeProfile(reqProf).then((profNew) => {
					prof.Lidav = profNew.Lidav;
					prof.Lidab = profNew.Lidab;
					this.getModel("timeProfileDlgModel").refresh();
				});
			},

			onTimeProfileChange: async function(oEvent) {
				var tipro = this.getModel("timeProfileDlgModel").getProperty("/TiproId");
				var profiles = this.getModel("Data").getProperty("/TimeProfiles");
				this.getModel("timeProfileDlgModel").setProperty("/", 
					this.getOwnerComponent().getPltModel().copyTimeProfile(profiles.find(o => o.TiproId === tipro ))
				);

				/*
				var tipro = this.getModel("Data").getProperty("/FilterBar/TimeProfile");
				var profiles = this.getModel("Data").getProperty("/TimeProfiles");
				this.getModel("TimeProfile").setProperty("/", profiles.find(o => o.TiproId === tipro ));
				await this.getOwnerComponent().loadOrders();
				this.getOwnerComponent().refreshDetailView(true);
				*/
			},

			onTimeProfileDialogReject: function() {
				this._oTimeProfileDialog.close();
			},

			onTimeProfileDialogAccept: async function() {
				this.getModel("TimeProfile").setProperty("/", this.getModel("timeProfileDlgModel").getProperty("/"));
				this._oTimeProfileDialog.close();
				this.getOwnerComponent().savePersoSettings();
				//await this.getOwnerComponent().loadOrders();
				//this.getOwnerComponent().refreshDetailView(true);				
				await this.getOwnerComponent().loadData();				
			},

			onDrop: function(oEvent) {
				//this.getOwnerComponent().onDrop(oEvent);
				this.onDropListItem(oEvent);
			},

			onChangeSplitAppMode: function() {
				let mode = this.getModel("component").getProperty("/splitAppMode");
				if (mode === "ShowHideMode") {
					this.getModel("component").setProperty("/splitAppMode", "HideMode");
				} else {
					this.getModel("component").setProperty("/splitAppMode", "ShowHideMode");
				}
			},

            clicks: 0,

            onOrderPressed: function(oEvent) {
                this.clicks++;
/*
                setTimeout(()=> {
                    this.clicks = 0;
                }, 500);

                if (this.clicks >= 2) {*/
                    var oItem = oEvent.getParameter("listItem");
                    
                    if(oItem && oItem.getBindingContext("Data").getObject()) {
                        //this.getOwnerComponent().getOrderDetailPopover(oItem, oEvent);
                        this._getOrderDetailPopover(oItem, oEvent);                        
                    }
               // }
            },  
			
			onSalesOrderPressed: function(oEvent) {
				var oItem = oEvent.getParameter("listItem");                  
				if(oItem && oItem.getBindingContext("Data").getObject()) {
					//this._getSalesOrderDetailPopover(oItem, oEvent);          
                    if (!this._oPopoverSalesOrderDetail) {
                        this._oPopoverSalesOrderDetail = new SalesOrderDetailPopover(this);                                                
                    }
                    this._oPopoverSalesOrderDetail.openPopover(oItem, oEvent);    					              
				}
			},
	
			onOpenMasterSettingsDialog: function () {
				if (!this._pMasterSettingsDialog) {
					this._pMasterSettingsDialog = Fragment.load({
						id: "dialogSingleCustomTab",
						name: "zpp.zppplnt.view.MasterSettingsDialog",
						controller: this
					});
				}
				this._pMasterSettingsDialog.then(function(oDialog) {
					oDialog.open();
				});
			},
	
			
			onMasterSettingsConfirm: function (oEvent) {
				if (oEvent.getParameters().filterString) {
					MessageToast.show(oEvent.getParameters().filterString);
				}
			}		
				

			/*
            _getSalesOrderDetailPopover: function(oItem, oEvent) {
				var oOrderData;
				oOrderData = oItem.getBindingContext("Data").getObject();

				this.iPopoverOffsetX = oEvent.getParameter("popoverOffsetX");
                if (!this._oSalesOrderPopover) {
                    sap.ui.core.Fragment.load({
                        id: this.getView().getId(),
                        name: "zpp.zppplnt.view.SalesOrderDetailPopover",
                        type: "XML",
                        controller: this
                    }).then(function(oPopover){
                        this._oSalesOrderPopover = oPopover;
                        this._oSalesOrderPopover.setModel(new JSONModel(), "popover");
                        this.getView().addDependent(this._oPopover);
                        this._oSalesOrderPopover.getModel("popover").setData( {
                            orderData: oOrderData
                        });
						this._oSalesOrderPopover.setOffsetX(this.iPopoverOffsetX).openBy(oItem);
                    }.bind(this));
    
                } else {
                    this._oSalesOrderPopover.getModel("popover").setData( {
                        orderData: oOrderData                        
                    });
                    this._oSalesOrderPopover.setOffsetX(this.iPopoverOffsetX).openBy(oItem);
                }
            },  	
			
            onPopoverSalesOrderStartPress: function(oEvent) {
				let oSO = this._oSalesOrderPopover.getModel("popover").getProperty("/orderData");     
				let pltModel = this.getOwnerComponent().getPltModel();
				
				let oNewOrder = {
					Kdauf: oSO.Vbeln,
					Kdpos: oSO.Posnr
				};
				pltModel.createPlanTableOrder({}, oNewOrder).done(result => {

					this._oSalesOrderPopover.close();
					sap.m.MessageBox.success(
						"Pl.zák. "+result.Plnum + " je založená", {
							title: "Info",
							actions: [sap.m.MessageBox.Action.OK],
							onClose: function () {
							}
						});

					this.getOwnerComponent().refreshOrders([{Plnum: result.Plnum, Typkz: "2"}]);

				}).fail(err => {

					sap.m.MessageBox.error(
						pltModel.getError(err), {
							title: "Chyba",
							actions: [sap.m.MessageBox.Action.OK],
							onClose: function () {
							}
						});

				});
            },
            

            onPopoverSalesOrderClosePress: function(oEvent) {
                this._oSalesOrderPopover.close();
            }, 			
			*/


		});

	}
);