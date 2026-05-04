sap.ui.define([
    "zpp/zppplnt/controller/DetailPageController",
    "sap/ui/model/json/JSONModel",
    "sap/gantt/config/TimeHorizon",
    "sap/gantt/axistime/ProportionZoomStrategy",
    "sap/m/MessageBox",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
],
    /**
     * @param {typeof sap.ui.core.mvc.Controller} Controller
     */
    function (DetailPageController, JSONModel, TimeHorizon, ProportionZoomStrategy, MessageBox, Filter, FilterOperator) {
        "use strict";

        return DetailPageController.extend("zpp.zppplnt.controller.GraphicView", {

            onInit: function () {
                this.setModel(new JSONModel({
                    calendar: []
                }), "view");
                this.getOwnerComponent().addGraphOrderPoolPersoController(this.byId("idGraphOrderPoolTable"));                
                this.getRouter().getRoute("plangraph").attachPatternMatched(this._onObjectMatched, this);

                this.getView().addEventDelegate({
                    onBeforeHide: this._onBeforeHide.bind(this)
                });                
            },

            _onObjectMatched: function(oEvent) {
                console.log(oEvent.getParameters());
                this._setAxisTimeStrategy();

                /*
                let oBinding = this.byId("idGraphOrderPoolTable").getBinding("rows");
                oBinding.filter(new Filter([
                    new Filter("Name1", "NE", ""),
                    new Filter("Name1", "NE", null)
                ], true));
                */
             //   ,
             //                   filters: [ { path : 'Name1', operator : 'NE', value1 : ''} ]
            },

            _onBeforeHide: function(pEvent) {
                this.getOwnerComponent().savePersoSettings();
            },

            _setAxisTimeStrategy: function() {
                var that = this;
                
                if (!this.getOwnerComponent().isDataLoaded()) {
                    return;
                }

                let oTimeProfile = this.getModel("TimeProfile").getProperty("/");

                let startTime = oTimeProfile.Lidav;
                let endTime =  oTimeProfile.Lidab;

                let aOrders = this.getModel("Data").getProperty("/Orders/NotDispatched/");
                if (aOrders) {
                    aOrders.forEach(o=> {
                        if (o.GstrsTs < startTime) {
                            startTime = o.GstrsTs;
                        }
                        if (o.GltrsTs > endTime) {
                            endTime = o.GltrsTs;
                        }
                    });
                }          

                function _createHorizon() {
                    return new TimeHorizon({
                        startTime: startTime,
                        endTime: endTime
                    });
                }


                const oZoomStrategy1 = new ProportionZoomStrategy({
                    totalHorizon: _createHorizon(),
                    visibleHorizon: _createHorizon()
                });
                
                const oZoomStrategy2 = new ProportionZoomStrategy({
                    totalHorizon: _createHorizon(),
                    visibleHorizon: _createHorizon()
                });


                this.getView().byId("idGanttDispatched").setAxisTimeStrategy(oZoomStrategy1);         
                this.getView().byId("idGanttPool").setAxisTimeStrategy(oZoomStrategy2);    
                
                this._createCalendar(oTimeProfile.Lidav, oTimeProfile.Lidab);
            },

            _createCalendar: function(dateFrom, dateTo) {
                let day = dateFrom.getDay();
                let date = new Date(dateFrom.getTime());

                date.setHours(0);
                date.setMinutes(0);
                date.setSeconds(0);
                date.setMilliseconds(0);
                date.setDate(date.getDate() + 6 - day);

                let id = 1;
                let aCalendar = [];
                while(date < dateTo) {
                    let cal = {
                        CalendarIntervalID: id++,
                        StartDateTime: new Date(date.getTime())
                    }
                    
                    date.setDate(date.getDate() + 2);
                    cal.EndDateTime = new Date(date.getTime());
                    aCalendar.push(cal);

                    date.setDate(date.getDate() + 5);
                }



            },

            onPressTableView: function() {
                this.getOwnerComponent().navToDetailView("plantable", false);
                //this.getRouter().getTargets().display("plantable");
            },

            onGraphOrderPoolTableSettingPressed: function() {
                this.getOwnerComponent().getGraphOrderPoolPersoController().openDialog();       
            },

            onGantt1CustomSettingChange: function(oEvent) {

            },
            

            onDispatchedShapePress: function(oEvent) {
                console.log(oEvent);
            },

            onDispatchedShapeDoubleClick: function(oEvent) {
                console.log(oEvent);
                var oShape = oEvent.getParameter("shape");

                if (oShape) {
                    //this.getOwnerComponent().getOrderDetailPopover(oShape, oEvent);
                    this._getOrderDetailPopover(oShape, oEvent);
                }                
            },

            onDispatchedShapeDrop: async function (oEvent) {
                var oSource = oEvent.getParameter("sourceGanttChart");
                var oTarget = oEvent.getParameter("targetGanttChart");
                var oTableGantt = this.getView().byId("idGanttDispatched");
                var oDataModel = this.getView().getModel("Data");
                var oTimeTableRows = this.getView("idTimeTable").getModel("view");//.getProperty("/");
                var oNewDateTime = oEvent.getParameter("newDateTime");
                var oDraggedShapeDates = oEvent.getParameter("draggedShapeDates");
                var sLastDraggedShapeUid = oEvent.getParameter("lastDraggedShapeUid");
                var oOldStartDateTime = oDraggedShapeDates[sLastDraggedShapeUid].time;
                var oOldEndDateTime = oDraggedShapeDates[sLastDraggedShapeUid].endTime;
                var iMoveWidthInMs = oNewDateTime.getTime() - oOldStartDateTime.getTime();
                var sAlignMode = this.getView().getModel("component").getProperty("/alignMode");

                if (oTableGantt.getGhostAlignment() === sap.gantt.dragdrop.GhostAlignment.End) {
                    iMoveWidthInMs = oNewDateTime.getTime() - oOldEndDateTime.getTime();
                }

                var getBindingContextPath = function (sShapeUid) {
                    var oParsedUid = sap.gantt.misc.Utility.parseUid(sShapeUid);
                    return oParsedUid.shapeDataName;
                };

                console.log(oNewDateTime);

                var aSelectedObjects = [];
                if (oSource.getId().includes("idGanttDispatched")) {
                    Object.keys(oDraggedShapeDates).forEach((sShapeUid) => {
                        let sOrderPath = getBindingContextPath(sShapeUid);
                        let sWorkplacePath = sOrderPath.replace(/(\/WorkCenters\/\d+)\/.*/, "$1");
                        
                        var oWorkCenterOrder = oDataModel.getProperty(sOrderPath); //Ziska zakazku vdaka ceste z oEvent
                        var oWorkCenter = oDataModel.getProperty(sWorkplacePath);

                        aSelectedObjects.push({
                            workCenter: oWorkCenter,
                            order: oWorkCenterOrder,
                        })
                    });       
                }      
                if (aSelectedObjects.length > 0) {
                    aSelectedObjects.sort((x,y) => x.GstrsTs < y.GstrsTs); 
                    let deltaMs = oNewDateTime.getTime() - aSelectedObjects[0].order.GstrsTs.getTime();
                    aSelectedObjects.forEach(x => {
                        x.newTime = new Date(x.order.GstrsTs.getTime() + deltaMs);
                    });
                }  
                
                
                //Pokial sa robi drag and drop medzi dvoma gantt
                if (oSource !== oTarget) {

                    var oTargetRow = oEvent.getParameter("targetRow");
                    var oTargetShape = oEvent.getParameter("targetShape");

                    if ((!oTargetRow || !oTargetRow.getBindingContext("Data")) && !oTargetShape) {
                        return;
                    }

                    var sPathToData = oTargetRow ? oTargetRow.getBindingContext("Data").getPath() : oTargetShape.getParent().getBindingContext("Data").getPath();
                    var sSourceRowPath = oEvent.getParameter("sourceRowData").getBindingContext("Data").getPath();
                    var oDraggedData = oDataModel.getProperty(sSourceRowPath);

                    if (oTarget.getId().includes("idGanttDispatched")) {    //pokial je cielovy gantt, prida zakazku ku stroju...

                        let newTime = this.isPlanningToPast(oNewDateTime) ? new Date() : oNewDateTime;
                        let oWorkcenterTo = oDataModel.getProperty(sPathToData);
                        this.dispatchOrderToWorkcenter(oDraggedData, newTime, oWorkcenterTo, sAlignMode);

                    } else { //... inak prida zakazku a odstrani ju zo stroja

                        for (let obj of aSelectedObjects) {
                            this.deallocateOrderFromWorkcenter(obj.order, obj.workCenter, sAlignMode);
                        }
                        //var oWorkCenterOrder = oDataModel.getProperty(getBindingContextPath(sLastDraggedShapeUid)); //Ziska zakazku vdaka ceste z oEvent
                        //this.deallocateOrderFromWorkcenter(oWorkCenterOrder, oDraggedData, sAlignMode);
                    }
                    oDataModel.refresh(true);

                } else if (oSource.getId().includes("idGanttDispatched")) {
                    //Drag and drop medzi pracoviskami
                    var sourceRow = oEvent.getParameter("sourceRowData").getBindingContext("Data").getPath();
                    var targetRow = null;

                    if (oEvent.getParameter("targetRow")) {
                        if (!oEvent.getParameter("targetRow").getBindingContext("Data")) {
                            return;
                        }
                        targetRow = oEvent.getParameter("targetRow").getBindingContext("Data").getPath();
                    } else if (oEvent.getParameter("targetShape")) {
                        targetRow = oEvent.getParameter("targetShape").getParent().getBindingContext("Data").getPath();
                    }

                    if (targetRow && sourceRow !== targetRow) {
                        //Vymaze zakazku z predosleho stroja a nastavi ju k novemu stroju na kurzor

                        let oWorkcenter0 = aSelectedObjects[0].workCenter;
                        for (let obj of aSelectedObjects) {
                            if (obj.workCenter !== oWorkcenter0) {
                                MessageBox.error("Označte iba zákazky na jednom pracovisku!");
                                return;
                            }
                        }

                        for (let obj of aSelectedObjects) {
                            let newTime = this.isPlanningToPast(obj.newTime) ? new Date() : obj.newTime;
                            let oWorkcenterTo = oDataModel.getProperty(targetRow);
                            this.moveOrderBetweenWorkcenters(obj.order, newTime, obj.workCenter, oWorkcenterTo, sAlignMode);
                        }

                        /*
                        for (let obj of aSelectedObjects) {
                            this.getOwnerComponent().alignWorkCenterOrders(obj.workCenter, sAlignMode, obj.order);  
                        }
                        */

                        /*
                        var sPath = getBindingContextPath(sLastDraggedShapeUid);
                        var oOrder = oDataModel.getProperty(sPath);
                        var oWorkcenterFrom = oDataModel.getProperty(sourceRow);
                        var oWorkcenterTo = oDataModel.getProperty(targetRow);

                        let newTime = this.isPlanningToPast(oNewDateTime) ? new Date() : oNewDateTime;
                        this.moveOrderBetweenWorkcenters(oOrder, newTime, oWorkcenterFrom, oWorkcenterTo, sAlignMode);
                        */

                    } else {

                        for (let obj of aSelectedObjects) {
                            let newTime = this.isPlanningToPast(obj.newTime) ? new Date() : obj.newTime;
                            this.shiftOrderToTime(obj.order, newTime, obj.workCenter, null); //zarovnanie pojde az na koniec po vsetkych zak.
                        }
                        this.getOwnerComponent().alignWorkCenterOrders(aSelectedObjects[0].workCenter, sAlignMode, aSelectedObjects[0].order);  
                        
                        
                        //this.alignBlock(aSelectedObjects.map(x=>x.order), aSelectedObjects[0].workCenter, sAlignMode);

                        //alignment az po posune vsetkych zakaziek
                        /*
                        this.getOwnerComponent().alignOrders(aSelectedObjects.map(x=>x.order), "0", aSelectedObjects[0].order);

                        for (let obj of aSelectedObjects) {
                            obj._isFixedOnAlign = obj.order.isFixedOnAlign;
                            obj.order.isFixedOnAlign = true;
                        }
                        this.getOwnerComponent().alignWorkCenterOrders(aSelectedObjects[0].workCenter, sAlignMode, aSelectedObjects[0].order);  
                        for (let obj of aSelectedObjects) {
                            obj.order.isFixedOnAlign = obj._isFixedOnAlign;
                        }
                        */
                        /*
                        //for (let i = aSelectedObjects.length-1; i>=0; i--) { 
                        for (let i = 0; i<aSelectedObjects.length; i++) { 
                        //for (let obj of aSelectedObjects) {
                            let obj = aSelectedObjects[i];
                            //let newTime = this.isPlanningToPast(oNewDateTime) ? new Date() : oNewDateTime;
                            let newTime = this.isPlanningToPast(obj.newTime) ? new Date() : obj.newTime;
                            //obj.order.isFixedOnAlign = true;

                           // if (i === aSelectedObjects.length-1) {
                           //     this.shiftOrderToTime(obj.order, newTime, obj.workCenter, sAlignMode);
                           // } else {
                                this.shiftOrderToTime(obj.order, newTime, obj.workCenter, null); //zarovnanie pojde az na koniec po vsetkych zak.
                           // }

                           //oDataModel.refresh(true);
                           //await this.sleep(1000);
                           
                        }
                        this.getOwnerComponent().alignWorkCenterOrders(aSelectedObjects[0].workCenter, sAlignMode, aSelectedObjects[0].order);  
                        */
                        /*
                        for (let i = aSelectedObjects.length-1; i>=0; i--) { 
                            let obj = aSelectedObjects[i];
                            obj.order.isFixedOnAlign = false;                       
                        }
                        */

                        /*
                        Object.keys(oDraggedShapeDates).forEach(function (sShapeUid) {
                            //if (this.checkPlanningToPast(new Date(oDraggedShapeDates[sShapeUid].time.getTime() + iMoveWidthInMs))) {
                            var sPath = getBindingContextPath(sShapeUid);
                            var oOrder = oDataModel.getProperty(sPath);
                            var oWorkcenter = oDataModel.getProperty(sourceRow);

                            this.shiftOrderToTime(oOrder, this.isPlanningToPast(oNewDateTime) ? new Date() : oNewDateTime, oWorkcenter, sAlignMode);


                        }.bind(this));
                        */
                    }
                    oDataModel.refresh(true);

                }

                oSource.selectShapes([], true);
                oTarget.selectShapes([], true);

            },
              //Metoda ktora prida zakazku do ganttu ku stroju
              onAddOrder: function(oEvent) {
                const oDroppedRow = oEvent.getParameter("droppedControl"),
                    sWorkcenterPath = oDroppedRow.getBindingContext("Data").getPath(),
                    oWorkcenterTo = this.getView().getModel("Data").getProperty(sWorkcenterPath);

                const oDraggedOrder = oEvent.getParameter("draggedControl"),
                    sOrderPath = oDraggedOrder.getBindingContext("Data").getPath(),
                    oOrder = this.getView().getModel("Data").getProperty(sOrderPath);

                const sAlignMode = this.getView().getModel("component").getProperty("/alignMode");    

                let newTime = this.isPlanningToPast(oOrder.GstrsTs) ? new Date() : oOrder.GstrsTs;
                
                this.dispatchOrderToWorkcenter(oOrder, newTime, oWorkcenterTo, sAlignMode);
                this.getView().getModel("Data").refresh(true);
            },

            onOrderPoolTableSelectionChange: function(oEvent) {
                let oCtx = oEvent.getParameter("rowContext");
                if (!oCtx) return;
                let oOrder = oCtx.getModel().getProperty(oCtx.getPath());
                if (!oOrder) return;

                let axis_strategy = this.getView().byId("idGanttPool").getAxisTimeStrategy();
                if (axis_strategy) {
                    let zoom_level = axis_strategy.getZoomLevel();
                    if (zoom_level < 3) {
                        axis_strategy.setZoomLevel(3);
                    }
                }             
                this.getView().byId("idGanttPool").jumpToPosition(oOrder.GstrsTs);
            },

            onGraphWorkCentersTableSearchOrder: function(oEvent) {
                var aWorkcenters = this.getModel("Data").getProperty("/WorkCenters");  
                var sSearchOrder = this.getView().byId("idGraphWorkCentersTableSearchInput").getValue();
                if (!sSearchOrder) return;

                var oOrder = null;
                for (let workcenter of aWorkcenters) {
                    oOrder = workcenter.Orders.find(x => x.Aufnr === sSearchOrder);
                    if (oOrder) {
                        break;
                    }
                }

                if (oOrder) {
                    let axis_strategy = this.getView().byId("idGanttDispatched").getAxisTimeStrategy();
                    if (axis_strategy) {
                        let zoom_level = axis_strategy.getZoomLevel();
                        if (zoom_level < 3) {
                            axis_strategy.setZoomLevel(3);
                        }
                    } 
                    this.getView().byId("idGanttDispatched").jumpToPosition(oOrder.GstrsTs);
                } else {
                    MessageBox.information("Zákazka nebola nájdená na plánovacej tabuli.")
                }         
            }


        });
    });
