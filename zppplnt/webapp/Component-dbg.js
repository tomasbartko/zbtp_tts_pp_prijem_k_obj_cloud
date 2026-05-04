/**
 * eslint-disable @sap/ui5-jsdocs/no-jsdoc
 */

sap.ui.define([
        "sap/ui/core/UIComponent",
        "sap/ui/Device",
		"sap/m/MessageBox",
        "zpp/zppplnt/model/models",
        'zpp/zppplnt/model/PltModel',
		"zpp/zppplnt/model/formatter",
		"sap/ui/model/json/JSONModel",
		"sap/m/TablePersoController",
		"sap/ui/table/TablePersoController",
		"zpp/zppplnt/model/TimeTablePersoService",
		"zpp/zppplnt/model/GraphOrderPoolPersoService",		
		"sap/m/library"    		
    ],
    function (UIComponent, Device, MessageBox, models, PltModel, formatter, JSONModel, TablePersoController, uiTablePersoController, TimeTablePersoService, GraphOrderPoolPersoService, mlibrary) {
        "use strict";

		var ResetAllMode =  mlibrary.ResetAllMode;      

        return UIComponent.extend("zpp.zppplnt.Component", {
            metadata: {
                manifest: "json"
            },

			formatter: formatter,

			_activeRoute: null,
			_sUid: null,
			_bDataLoaded: false,

			ALIGN_MODE_ALLOW_GAPS: "0",
			ALIGN_MODE_NO_GAPS: "1",
			ALIGN_MODE_BLOCKS: "2",

            /**
             * The component is initialized by UI5 automatically during the startup of the app and calls the init method once.
             * @public
             * @override
             */
            init: async function () {
                // call the base component's init function
                UIComponent.prototype.init.apply(this, arguments);

                // enable routing
                this.getRouter().initialize();

                // set the device model
                this.setModel(models.createDeviceModel(), "device");
				// set data model
				this.setModel(models.createDataModel(), "Data");
				// set config model
				this.setModel(models.createComponentModel(), "component");

                this.setModel(models.createTimeProfileModel(), "TimeProfile");

				this.loadPersoSettings();

                this.oPltModel = PltModel;
                PltModel.setModel(this.getModel());

                this.getModel("component").attachPropertyChange((oEvent) => {
                    if (oEvent.getParameter("path").indexOf("gantt") !== -1) {
                        this.savePersoSettings();
                    }
                });				
            },

			setBusy: function(bBusy) {
				this.getModel("component").setProperty("/busy", bBusy);
			},

			isDataLoaded: function() {
				return this._bDataLoaded;
			},

			setActiveRoute: function(sRoute) {
				this._activeRoute = sRoute;
			},

			refreshDetailView: function(bInit) {
				if (this._activeRoute === "master") {
					this._activeRoute = "plangraph";
				}
				this.navToDetailView(this._activeRoute, bInit);
			},

			navToDetailView: function(sRoute, bInit) {
				this.getRouter().navTo(sRoute, {
					"?query" : {
						uid: new Date().getTime(), //meniaca sa cast URL kvoli refresh
						init: bInit ? true: false
					}
				}, true);				
			},

            getPltModel: function() {
                return this.oPltModel;
            },

			getZPPFParameter: function(sParam) {
				return this.getModel("component").getProperty("/ZPPFParameters/"+sParam);
			},

            loadData: async function() {
				this.setBusy(true);
				try {
					if (!this._bDataLoaded) {
						//parametre
						let zppfParameters = await PltModel.getZPPFParameters( );
						this.getModel("component").setProperty("/ZPPFParameters", zppfParameters);

						//ciselnik casovych usekov
						let timePeriodsResult = await PltModel.getTimePeriods();
						this.getModel("Data").setProperty("/TimePeriods", timePeriodsResult.results);

						//casove profily
						let timeProfileResult = await PltModel.getTimeProfiles();	
						this.getModel("Data").setProperty("/TimeProfiles", timeProfileResult.results);

						//vyber prednastaveneho casoveho profilu
						let oSettings = JSON.parse(localStorage.getItem("zppplnt-settings"));
						let timeProfileLocal = null;
						if (oSettings && oSettings.timeProfile) {
							try {
								timeProfileLocal = await PltModel.getModifiedTimeProfile(oSettings.timeProfile);
								this.getModel("TimeProfile").setProperty("/", timeProfileLocal);
							} catch (oErr) {
							}
						}
						if (!timeProfileLocal) {
							let timeProfileDefault = this.getZPPFParameter("TIMEPROFILE_DEFAULT");				
							if (timeProfileDefault) {
								this.getModel("TimeProfile").setProperty("/", 
									PltModel.copyTimeProfile(timeProfileResult.results.find(o => o.TiproId === timeProfileDefault )));
								this.getModel("Data").setProperty("/FilterBar/TimeProfile", timeProfileDefault);
							} else {
								this.getModel("TimeProfile").setProperty("/", PltModel.copyTimeProfile(timeProfileResult.results[0]));
								this.getModel("Data").setProperty("/FilterBar/TimeProfile", timeProfileResult.results[0].TiproId);
							}
						}
					}					

					//pracoviska
					let workcenterResult = await PltModel.getWorkCenters( );
					workcenterResult.results.sort((o1,o2)=>{
						if (o1.Pos < o2.Pos) return -1;
						if (o1.Pos > o2.Pos) return 1;
						if (o1.Arbpl < o2.Arbpl) return -1;
						if (o1.Arbpl > o2.Arbpl) return 1;
						return 0;
					});
					this.getModel("Data").setProperty("/WorkCenters", workcenterResult.results.map(o => ({ Orders: [], ...o }) ));

					//nacitanie zakaziek
					await this.loadOrders();

					this._bDataLoaded = true; //inicialne nacitanie dat OK
					this.refreshDetailView(true);	//zavolaj refresh detail obrazovky
				} catch (err) {
					MessageBox.error(err);
				}

				this.setBusy(false);
            },

            loadOrders: async function() {

				//kalendar
				let oCalendar = await PltModel.getHolidayCalendar(this.getModel("TimeProfile").getProperty("/"));
				this.getModel("Data").setProperty("/HolidayCalendar", oCalendar.results);

				let aWorkCenters = this.getModel("Data").getProperty("/WorkCenters").map(o => o.Arbpl);

				let orders = await PltModel.getPlanTableOrders({}, aWorkCenters, this.getModel("TimeProfile").getProperty("/") );
				this.getModel("Data").setProperty("/Orders/NotDispatched/", orders.results.filter(o => !o.Kapfx));

				let ordersDispatched = orders.results.filter(o => o.Kapfx);
				this.getModel("Data").setProperty("/Orders/Dispatched/", ordersDispatched);
				
				aWorkCenters = this.getModel("Data").getProperty("/WorkCenters");
				aWorkCenters.forEach(w => {
					w.Orders = ordersDispatched.filter( o => o.Arbpl === w.Arbpl );
				});

				this.sortOrdersInModel();
				this.clearPendingChanges();
				this.setActionResultMessages(null);

				//objednavky
				let salesOrders = await PltModel.getSalesOrders({}, aWorkCenters, this.getModel("TimeProfile").getProperty("/"));
				/*
				if (salesOrders) {
					let edatuFrom = new Date();
					edatuFrom.setMonth(edatuFrom.getMonth()-1);
					salesOrders = salesOrders.filter(o => o.Edatu > edatuFrom);
					salesOrders.forEach(o => delete o.SalesOrderItemSet);
				}
				*/
				this.getModel("Data").setProperty("/SalesOrders", salesOrders);

				//zisti prekryvy
				await this.alignOverlayedOrders();

				this.getModel("Data").refresh(true);

				this.checkDispatchedOrdersState();		 			
            },

			sortOrdersInModel: function() {
				let dispatched = this.getModel("Data").getProperty("/Orders/Dispatched");
				let notDispatched = this.getModel("Data").getProperty("/Orders/NotDispatched");
				let aWorkCenters = this.getModel("Data").getProperty("/WorkCenters");

				let _fnSort = (o1, o2) => o1.GstrsTs < o2.GstrsTs ? -1 : 1;

				dispatched.sort(_fnSort);
				notDispatched.sort(_fnSort);
				aWorkCenters.forEach(w => w.Orders.sort(_fnSort));
			},

			//Aktualizuje s backendu iba vybrane zakazky 
			refreshOrders: async function(aOrders) {
				let dispatched = this.getModel("Data").getProperty("/Orders/Dispatched");
				let notDispatched = this.getModel("Data").getProperty("/Orders/NotDispatched");
				let aWorkCenters = this.getModel("Data").getProperty("/WorkCenters");
				let idx;

				try {
					let orderResult = await PltModel.refreshPlanTableOrders(aOrders);

					//odstran stare aktualizovane zakazky
					aOrders.forEach(o => {
						if ((idx = dispatched.findIndex(o1 => o1.Aufnr === o.Aufnr)) !== -1) {
							dispatched.splice(idx,1);
						}

						if ((idx = notDispatched.findIndex(o1 => o1.Aufnr === o.Aufnr)) !== -1) {
							notDispatched.splice(idx,1);
						}

						aWorkCenters.forEach(w => {
							if ((idx = w.Orders.findIndex(o1 => o1.Aufnr === o.Aufnr)) !== -1) {
								w.Orders.splice(idx,1);
							}												
						});					
					});

					//pridaj nove aktualizovane zakazky
					orderResult.forEach(o => {
						if (o.Kapfx) {						
							dispatched.push(o);
							let wrkc =aWorkCenters.find(w => o.Arbpl === w.Arbpl);
							if (wrkc) {
								wrkc.Orders.push(o);
							} 
						} else {
							notDispatched.push(o);
						}
					});

					//usporiadaj podla datumu
					this.sortOrdersInModel();
					this.clearPendingChanges();
					this.getModel("Data").refresh(true);

					if (this.getCurrentRouteName()==="plantable") {
						this.assignOrdersToTimeTable();
					}									

					this.saveDispatchedOrdersState();			

				} catch (oError) {
					MessageBox.error("Chyba pri aktualizácii zoznamu zákaziek", {details: oError})
				}
			},	
			
			addPendingChange: function(sChangeId, oOrderOld, oOrderNew ) {
				let aChanges = this.getModel("Data").getProperty("/PendingChanges");
				PltModel.addPendingChange(aChanges, sChangeId, oOrderOld, oOrderNew);				
			},

			clearPendingChanges: function() {
				let aChanges = this.getModel("Data").getProperty("/PendingChanges");
				aChanges.splice(0, aChanges.length);
			},		
			
			setMessages: function(aMessages) {
				this.getModel("component").setProperty("/messages", aMessages);
			},

			setActionResultMessages: function(oResult) {
				if (oResult && oResult.CloiMessageLogExpSet && oResult.CloiMessageLogExpSet.results) {
					this.setMessages(oResult.CloiMessageLogExpSet.results);
				} else {
					this.setMessages([]);                        
				}
			},

			registerTimeTables: function(timeTables) {
				this.aTimeTables = timeTables;
			},

			assignOrdersToTimeTable: function() {
				if (!this.aTimeTables) return;
				this.aTimeTables.forEach(tt => {
					tt.assignOrdersToTimeTable(
						tt.getModel("view").getProperty("/TimeTableRows"), 
						this.getModel("Data").getProperty("/WorkCenters").find(o => o.Arbpl === tt.getModel("view").getProperty("/FilterBar/WorkCenter")).Orders
					);	
					
					let aGlobalRows = tt.getModel("view").getProperty("/TimeTableRowsGlobal");
					if (aGlobalRows && aGlobalRows.length>0) {
						tt.clearRowsForGlobal(aGlobalRows);
					}
					tt.getModel("view").refresh();				
				});
			},

			/**
			 * Zosortuje zakazky na zaciatku
			 */
			sortOrders: function() {
				//Jednoduchy bubble sort
				var oNotDispatched = this.getModel("Data").getProperty("/Orders/NotDispatched");

				var bSorted = true;
				for(var i = 0; i < oNotDispatched.length - 1; i++) {
					for(var j = 0; j < oNotDispatched.length - 1; j++) {
						if (oNotDispatched[j].GstrpTs.getTime() > oNotDispatched[j + 1].GstrpTs.getTime()) {
							var temp = oNotDispatched[j];
							oNotDispatched[j] = oNotDispatched[j + 1];
							oNotDispatched[j + 1] = temp;
						}
					}
				}
				this.getModel("Data").setProperty("/Orders/NotDispatched", oNotDispatched);

			},

			alignOrders: function(aOrders, mode, oLeadOrder) {				
				aOrders.sort((o1, o2) => o1.GstrsTs < o2.GstrsTs ? -1 : 1);	

				var _move_ = (theOrder, relativeOrder) => {
					var oOrderOrig = PltModel.copyPlanTableOrderObject(theOrder);
					var duration = theOrder.GltrsTs.getTime() - theOrder.GstrsTs.getTime();
					if (duration < 0) {
						console.log("Duration of order "+theOrder.Aufnr+" is negative! ");
						console.log(theOrder);
					}
					theOrder.GstrsTs = relativeOrder.GltrsTs;
					theOrder.GltrsTs = new Date(theOrder.GstrsTs.getTime() + duration);	
					this.addPendingChange("1", oOrderOrig, theOrder);          	 	
					return oOrderOrig;					
				};

				var i = 0;
				
				while (true) {
					var bResorted = false;
					for (var j=1; j<aOrders.length; j++) {
						if (!aOrders[j].isFixedOnAlign && aOrders[j-1].GltrsTs > aOrders[j].GstrsTs) {
							_move_(aOrders[j], aOrders[j-1]);
						}
						if (aOrders[j].isFixedOnAlign && !aOrders[j-1].isFixedOnAlign && aOrders[j-1].GltrsTs > aOrders[j].GstrsTs) {
							_move_(aOrders[j-1], aOrders[j]);
							aOrders.sort((o1, o2) => o1.GstrsTs < o2.GstrsTs ? -1 : 1);	
							bResorted = true;
							break;
						}
					}
					if (!bResorted) {
						break;
					}
				}

				for (var j=0; j<aOrders.length; j++) {
					console.log(aOrders[j].Aufnr+": "+aOrders[j].GstrsTs.getTime()+" - "+aOrders[j].GltrsTs.getTime());
				}

				//v rezime bez prazdnych miest su vsetky zakazky od [oLeadOrder=hybana zakazka] zarovnane za sebou bez medzier
				if (mode === this.ALIGN_MODE_NO_GAPS) {
					let iFirstInFuture = aOrders.findIndex(o => o.GltrsTs > new Date()) + 1;
					let iFromOrder = iFirstInFuture;
					if (oLeadOrder) {
						iFromOrder = aOrders.findIndex(o => o.Aufnr === oLeadOrder.Aufnr);
						if (iFromOrder < iFirstInFuture) {
							iFromOrder = iFirstInFuture;
						}
					}		
					if (!iFromOrder) {
						return;
					}		
					
					for(var i = iFromOrder; i < aOrders.length; i++) {
						if (!aOrders[i].isFixedOnAlign) {
							_move_(aOrders[i], aOrders[i-1]);								
						}
					}
				}
			},
			

			alignWorkCenterOrders: function(oWorkCenter, mode, oLeadOrder) {				
				var aOrders = oWorkCenter.Orders;
				this.alignOrders(aOrders, mode, oLeadOrder);
			},

			detectOrdersOverlay: function() {	
				//pre vsetky zakazky, ktore nelezia v minulosti detekuje prekryv casu vyroby s nasledujucou zakazkou v poradi	
				let aWorkCenters = this.getModel("Data").getProperty("/WorkCenters");
				var overlays = [];

				aWorkCenters.forEach(w => {
					let aOrders = w.Orders;
					let now = new Date();
					aOrders.sort((o1, o2) => o1.GstrsTs < o2.GstrsTs ? -1 : 1);	
					for (var j=1; j<aOrders.length; j++) {
						if (aOrders[j-1].GltrsTs > aOrders[j].GstrsTs && aOrders[j-1].GltrsTs >= now) {
							overlays.push(aOrders[j-1]);
						}
					}					
				});						

				return overlays;
			},
			
			alignOverlayedOrders: function() {
				return new Promise((resolve, reject) => {
					//zisti prekryv zakaziek
					let overlayedOrders = this.detectOrdersOverlay();

					if (!overlayedOrders.length) {
						resolve([]);
						return;
					}

					//zobraz pre potvrdenie zoznam zakaziek a info, ze dojde k zmene naplanovania.
					//zmeny potvrdi uzivatel
					let aWorkCenters = this.getModel("Data").getProperty("/WorkCenters");
					//console.log(overlayedOrders);
					let message = 'Zákazka(y) #orders# boli zmenené. Má sa vykonať úprava naplánovania následných zákaziek?'
					let ordersString = "";
					for (let i = 0; i< overlayedOrders.length; i++) {
						if (i>0) {
							ordersString+=", ";
						}
						ordersString += overlayedOrders[i].Aufnr;
					}
					message = message.replace("#orders#", ordersString);

					MessageBox.confirm(message, {
						title: "Potvrdiť automatickú akciu",      
						actions: [ sap.m.MessageBox.Action.YES,
								sap.m.MessageBox.Action.NO ],        
						onClose: (oAction) => {
							if (oAction === sap.m.MessageBox.Action.YES) {
								//prekryte zakazky poposuvat v rezime 0 (zachovat miesto)
								for (let o of overlayedOrders) {
									this.alignWorkCenterOrders(aWorkCenters.find(w=>w.Arbpl === o.Arbpl), 0, o); //oWorkCenter, mode, oLeadOrder
								}
							}
							resolve(overlayedOrders);
						}
					});
				}) 
			},

			showErrorResponse: function(error) {		
				
				var _handleError = function (errorCode, errorText, errorDetails) {					
					MessageBox.error(
						errorText, {
							title: "Chyba",
							details: errorDetails,
							actions: [MessageBox.Action.OK]
						});
					}

				try {
					var err = JSON.parse(error.responseText);
					_handleError(error.statusCode, err.error.message.value, error);
				} catch (e) {
					if (error.statusCode || error.message || error.statusText) {
						_handleError(error.statusCode, error.message + "\n" + error.statusText, error);
					} else {
						_handleError("", error, error);
					}
				}
				
			},

			/**
			 * Funkcia, ktora sortuje zakazky daneho stroja a posunie ich v gantte
			 * @param {*} oWorkCenter: stroj, ktoreho zakazky sa budu triedit 
			 */
			sortWorkCenterOrders: function(oWorkCenter) {
				this._sortWorkCenters();
				var oOrders = oWorkCenter.Orders;
				var bSorted = true;
				for(var i = 0; i < oOrders.length - 1; i++) {
					
					if ((oOrders[i].GltrsTs.getTime() > oOrders[i + 1].GstrsTs.getTime()) && (oOrders[i].GltrsTs.getTime() < oOrders[i + 1].GltrsTs.getTime())) {
						var movedInMs = oOrders[i].GltrsTs.getTime() - oOrders[i + 1].GstrsTs.getTime();
						oOrders[i + 1].GstrsTs = oOrders[i].GltrsTs;
						var newTime = new Date(oOrders[i + 1].GltrsTs.getTime + movedInMs);
						oOrders[i + 1].GltrsTs = newTime;
						
						bSorted = false;
					} else if ((oOrders[i].GstrsTs.getTime() < oOrders[i + 1].GstrsTs.getTime()) && (oOrders[i].GltrsTs.getTime() > oOrders[i + 1].GltrsTs.getTime())) {
						var movedInMs = oOrders[i].GltrsTs.getTime() - oOrders[i].GstrsTs.getTime();
						oOrders[i].GstrsTs = new Date(oOrders[i].GstrsTs.getTime() + movedInMs);
						oOrders[i].GltrsTs = new Date(oOrders[i].GltrsTs.getTime() + movedInMs);
						
						bSorted = false;
					}
					
					if (!bSorted) {
						this._sortWorkCenters();
						this.sortWorkCenterOrders(oWorkCenter);
						return;
					}
				}
			},



			/**
			 * Funkcia, ktora sortuje vsetky zakazky u vsetkychs strojov.
			 * funckia nemeni ziadne atributy zakaziek, len ich zaradi na spravny index
			 */
			_sortWorkCenters: function() {
				var oWorkCenters = this.getModel("Data").getProperty("/WorkCenters");

				for(var i = 0; i < oWorkCenters.length; i++) {
					var oOrders = oWorkCenters[i].Orders;
					for(var j = 0; j < oOrders.length - 1; j++) {
						for(var k = 0; k < oOrders.length - 1; k++) {
							if (oOrders[k].GstrpTs.getTime() > oOrders[k + 1].GstrpTs.getTime()) {
								var tempObject = oOrders[k];
								oOrders[k] = oOrders[k + 1];
								oOrders[k + 1] = tempObject;
							}
						}
					}
					oWorkCenters[i].Orders = oOrders;
				}
				this.getModel("Data").setProperty("/WorkCenters", oWorkCenters);
			},

			addTimeTablePersoController: function(oTable) {
				if (!this._oTPC) {
					this._oTPC = new TablePersoController({
						table: oTable,
						//specify the first part of persistence ids e.g. 'demoApp-productsTable-dimensionsCol'
						componentName: "zppplnt",
						resetAllMode: ResetAllMode.ServiceReset,
						persoService: TimeTablePersoService
					}).activate();   				
				} else {
					this._oTPC.addTable(oTable);	
					this._oTPC.applyPersonalizations(oTable);
				}
				return this._oTPC;				
			},

			getTimeTablePersoController: function() {
				return this._oTPC;				
			},		
			
			getTimeTablePersoService: function() {
				return TimeTablePersoService;
			},

			addGraphOrderPoolPersoController: function(oTable) {
				if (!this._oGOPPC) {		
					this._oGOPPC = new uiTablePersoController({
						table: oTable,
						resetAllMode: ResetAllMode.ServiceReset,
						persoService: GraphOrderPoolPersoService
					});  				
				} else {
					this._oGOPPC.addTable(oTable);	
					this._oGOPPC.applyPersonalizations(oTable);
				}
				return this._oGOPPC;				
			},

			getGraphOrderPoolPersoController: function() {
				return this._oGOPPC;				
			},		
			
			getGraphOrderPoolPersoService: function() {
				return GraphOrderPoolPersoService;
			},			

			savePersoSettings: function() {
				const oTimeprofile = this.getModel("TimeProfile").getProperty("/");
				const oTimeprofileSave = {
					TiproId: oTimeprofile.TiproId,
					Anatimt: oTimeprofile.Anatimt,
					Anadatf: oTimeprofile.Anadatf,
					Anadatt: oTimeprofile.Anadatt
				};
				let sSettings = JSON.stringify({
					alignMode: this.getModel("component").getProperty("/alignMode"),
					timeProfile: oTimeprofileSave,
					gantt1Settings: this.getModel("component").getProperty("/gantt1Settings"),
					gantt2Settings: this.getModel("component").getProperty("/gantt2Settings"),
				});

				localStorage.setItem("zppplnt-settings", sSettings);
			},

			loadPersoSettings: function() {
				let oSettings = JSON.parse(localStorage.getItem("zppplnt-settings"));
				if (!oSettings) {
					return;
				}
				if (oSettings.alignMode) {
					this.getModel("component").setProperty("/alignMode", oSettings.alignMode);
				}
				if (oSettings.gantt1Settings) {
					this.getModel("component").setProperty("/gantt1Settings", oSettings.gantt1Settings);
				}		
				if (oSettings.gantt2Settings) {
					this.getModel("component").setProperty("/gantt2Settings", oSettings.gantt2Settings);
				}							
			},
			
			getCurrentRoute: function(router = this.getRouter()) {
				const currentHash = router.getHashChanger().getHash();
				const { name } = router.getRouteInfoByHash(currentHash); // API available since 1.75
				return router.getRoute(name);
			},
			
			getCurrentRouteName: function() {
				const route = this.getCurrentRoute();
				if (route) {
					return route._oConfig.name;
				}
			},

			saveDispatchedOrdersState: function() {
				
				let aWorkCenters = this.getModel("Data").getProperty("/WorkCenters");
				let aOrdersToSave = [];			
				aWorkCenters.forEach(w => {
					w.Orders.forEach(o => {
						if (o.PltObjectType === "1" || o.PltObjectType === "2" ) {
							aOrdersToSave.push({
								Aufnr: o.Aufnr,
								Plnum: o.Plnum,
								Arbpl: w.Arbpl,
								Matnr: o.Matnr,
								Maktx: o.Maktx,
								Psmng: o.Psmng,
								Amein: o.Amein,
								GstrsTs: o.GstrsTs,
								GltrsTs: o.GltrsTs
							});
						}
					});
				});		

				let timeProfileModel = this.getModel("TimeProfile");
				let oObjectToSave = {
					startTime: timeProfileModel.getProperty("/Lidav"),
					endTime: timeProfileModel.getProperty("/Lidab"),
					orders: aOrdersToSave
				};		

				localStorage.setItem("EF_MET_DispatchedOrders", JSON.stringify(oObjectToSave));
				this.getModel("Data").setProperty("/MissingOrders", []);
			},

			checkDispatchedOrdersState: function() {	
				let ok_result = true;
				let lsItem = localStorage.getItem("EF_MET_DispatchedOrders");				
				if (!lsItem) {
					this.getModel("Data").setProperty("/MissingOrders", []);
					return ok_result;
				} 

				let oObjectStored = JSON.parse(lsItem);
				if (!oObjectStored.orders) {
					this.getModel("Data").setProperty("/MissingOrders", []);
					return ok_result;					
				}

				oObjectStored.orders.forEach(o => {
					o.GltrsTs = new Date(o.GltrsTs);
					o.GstrsTs = new Date(o.GstrsTs);
				});

				oObjectStored.startTime = new Date(oObjectStored.startTime);
				oObjectStored.endTime = new Date(oObjectStored.endTime);

				let timeProfileModel = this.getModel("TimeProfile");
				let timeProfileInterval = {
					startTime: timeProfileModel.getProperty("/Lidav"),
					endTime: timeProfileModel.getProperty("/Lidab")
				};						


				let notDispatched = this.getModel("Data").getProperty("/Orders/NotDispatched");
				let dispatched = this.getModel("Data").getProperty("/Orders/Dispatched");
				let missingOrders = [];

				let shouldHaveOrders = oObjectStored.orders.filter(o => 
					o.GstrsTs <= timeProfileInterval.endTime &&
					o.GltrsTs >= timeProfileInterval.startTime
				);
				shouldHaveOrders.forEach(o => {

					let found = dispatched.find(o1 => o1.Aufnr === o.Aufnr && o1.Plnum === o.Plnum);
					/*
					if (!found) {
						found = notDispatched.find(o1 => o1.Aufnr === o.Aufnr && o1.Plnum === o.Plnum);
					};
					*/

					if (!found) {
						ok_result = false;
						missingOrders.push(o);						
					}

				});

				this.getModel("Data").setProperty("/MissingOrders", missingOrders);
				return ok_result;
			},

			checkAndSaveOrdersState: function() {
				this.checkDispatchedOrdersState();
				this.saveDispatchedOrdersState();	
			}

        });
    }
);