sap.ui.define([
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    'sap/ui/core/format/DateFormat'    
], function (JSONModel, Filter, FilterOperator, coreDateFormat) {
    "use strict";

    return {
        oModel: null,
        bMock: false,

        setModel: function (oModel) {
            this.oModel = oModel;
            this.sapDateFormat = coreDateFormat.getDateInstance({
                pattern: "yyyyMMdd"
            });
            this.sapTimeFormat = coreDateFormat.getDateInstance({
                pattern: "HHmmss"
            });          
        },

        _addSlashBeforePath: function (sPath) {
            if (!sPath.startsWith("/")) {
                return "/" + sPath;
            }
            return sPath;
        },        

        convertUTCDatetoLocalDate: function(date){
            if (!date) return null;
            return new Date(date.getTime()-60000*date.getTimezoneOffset());
        },   

        convertLocalDatetoUTCDate: function(date){
            if (!date) return null;
            return new Date(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate(),  date.getUTCHours(), date.getUTCMinutes(), date.getUTCSeconds());
        },    

        convertLocalDateAndTimetoUTCDate: function(date, time){
            if (!date) return null;
            let d = new Date(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate(), 0,0,0);
            if (time && time.ms) {
                d.setTime(d.getTime() + time.ms);
            }
            return d;
        },          

        /**
         *
         * @param {string} sCollection - nazov EntitySet-u
         * @param {object} oParameters - volitelny parameter ak je potreba zadefinovat filter,sorter a pod
         * @returns {Deferred}
         */
         getEntitySet: function (sCollection, oParameters) {
            var deferr = $.Deferred();

            if (oParameters === undefined)
                oParameters = {};

            var sPath = this._addSlashBeforePath(sCollection);

            this.oModel.read(sPath, {
                urlParameters: oParameters.urlParameters,
                filters: oParameters.filters,
                sorters: oParameters.sorters,
                success: deferr.resolve,
                error: deferr.reject
            });
            return deferr;
        },

        /**
         * Vrati 1 entitu
         * @param {string} sCollection - nazov entity
         * @param {object} oKey - kluc entity
         * @returns {Deferred} - promise object
         */
        getEntity: function (sCollection, oKey, oParameters) {
            var deferr = $.Deferred();

            var sKey = this._addSlashBeforePath(this.oModel.createKey(sCollection, oKey));

            this.oModel.read(sKey, {
                urlParameters: oParameters.urlParameters,
                success: deferr.resolve,
                error: deferr.reject
            });
            return deferr;
        },

        createEntity: function (sCollection, oData, mParameters) {
            var deferr = $.Deferred();
            var sPath = this._addSlashBeforePath(sCollection);

            this.oModel.create(sPath, oData, {
                success: deferr.resolve,
                error: deferr.reject
            });
            return deferr;
        },

        updateEntity: function (sCollection, oKey, oData, mParameters) {
            var deferr = $.Deferred();
            var sKey = this._addSlashBeforePath(this.oModel.createKey(sCollection, oKey));

            this.oModel.update(sKey, oData, {
                success: deferr.resolve,
                error: deferr.reject
            });
            return deferr;
        },

        deleteEntity: function (sCollection, oKey) {
            var deferr = $.Deferred();

            var sKey = this._addSlashBeforePath(this.oModel.createKey(sCollection, oKey));

            this.oModel.remove(sKey, {
                success: deferr.resolve,
                error: deferr.reject
            });
            return deferr;
        },

        callFunction: function (sName, mParameters) {
            var deferr = $.Deferred();
            var oParams = Object.assign({}, mParameters);

            if (!oParams.success) {
                oParams.success = deferr.resolve
            }
            if (!oParams.error) {
                oParams.error = deferr.reject
            }

            this.oModel.callFunction(this._addSlashBeforePath(sName), oParams);
            return deferr;
        },

        addFilter: function(oParam, oFilter) {
            if (oParam.filters) {
                oParam.filters.push(oFilter);
            }  else {
                oParam.filters = [oFilter];
            }  
        },

        getError: function (error) {
            if (typeof error === 'object') {
                console.error("Detail chyby: " + JSON.stringify(error));
            } else {
                console.error("Detail chyby: " + error);
            }

            try {
                var err = JSON.parse(error.responseText);
                return err.error.message.value;
            } catch (e) {
                if (error.statusCode || error.message || error.statusText) {
                    return error.message + ":" + error.statusText;
                } else {
                    return error;
                }
            }
        },        

        getZPPFParameters: function( ) {        
            var result = $.Deferred();
            this.getEntitySet('ZPPFParameterSet').then((o) => {
                var obj = {};
                o.results.forEach(r => obj[r.Param] = r.Value );
                result.resolve(obj);
            });
            return result;
        }, 

        getTimeProfiles: function( oParameters ) {          
            var oParam = Object.assign({ }, oParameters);
            var deferred = this.getEntitySet('TimeProfileSet', oParam);   
            
            deferred.then((result) => {
                result.results.forEach(o => {
                    o.Lidav = this.convertLocalDatetoUTCDate(o.Lidav);
                    o.Lidab = this.convertLocalDatetoUTCDate(o.Lidab);
                    o.Pladatv = this.convertLocalDatetoUTCDate(o.Pladatv);
                    o.Pladatb = this.convertLocalDatetoUTCDate(o.Pladatb);
                });
            });

            return deferred;
        },   

        getModifiedTimeProfile: function( oProfile ) {          
            var oParam = {};
            var deferred = this.createEntity('TimeProfileSet', oProfile, oParam);   
            
            deferred.then((o) => {
                o.Lidav = this.convertLocalDatetoUTCDate(o.Lidav);
                o.Lidab = this.convertLocalDatetoUTCDate(o.Lidab);
                o.Pladatv = this.convertLocalDatetoUTCDate(o.Pladatv);
                o.Pladatb = this.convertLocalDatetoUTCDate(o.Pladatb);
            });
            
            return deferred;
        },     
        
        copyTimeProfile: function(oProf) {
            return Object.assign({}, oProf, {Lidav: new Date(oProf.Lidav), Lidab: new Date(oProf.Lidab), Pladatv: new Date(oProf.Pladatv), Pladatb: new Date(oProf.Pladatb)});
        },
        
        getTimePeriods: function(  ) {                  
            var oParam = {};            
            this.addFilter(oParam, new Filter("HelpId", FilterOperator.EQ, "ZAPER"));                                              
            return this.getEntitySet('ValueHelpSet', oParam)
        },         

        getWorkCenters: function(  ) {                  
            return this.getEntitySet('WorkCenterSet');             
        },   
        
        getHolidayCalendar: function(oTimeProfile) {
            var oParam = {};

            if (!this.bMock) {
            this.addFilter(oParam, new Filter("Date", FilterOperator.BT, 
                this.convertUTCDatetoLocalDate(oTimeProfile.Lidav), 
                this.convertUTCDatetoLocalDate(oTimeProfile.Lidab)));
            }             
            let defer = this.getEntitySet("/HolidayCalendarSet", oParam);
            defer.then(result => {
                result.results.forEach(o => {
                    o.Date = this.convertLocalDatetoUTCDate(o.Date);
                    o.DateTo = new Date(o.Date);
                    o.DateTo.setDate(o.DateTo.getDate() + 1);
                });
                for (let i=0; i<result.results.length-1; i++) {
                    if (result.results[i].DateTo.getTime() === result.results[i+1].Date.getTime()) {
                        result.results[i].DateTo = result.results[i+1].DateTo;
                        result.results.splice(i+1,1);
                        
                    }
                }                
            });
            return defer;
        },

        getOrdersForWorkCenter: function( oParameters, aWorkCenter, bDispatched, oTimeProfile ) {
            var oParam = Object.assign({ }, oParameters);

            //pracoviska
            if (aWorkCenter) {            
                aWorkCenter.forEach((o) => {
                    this.addFilter(oParam, new Filter("I_Arbpl", FilterOperator.EQ, o));
                });   
            }
            
            if (bDispatched) {
                //zaradene do planu
                this.addFilter(oParam, new Filter("I_Syop", FilterOperator.EQ, "ZARP"));
            } else {
                //nezaradene do planu
                this.addFilter(oParam, new Filter("I_Syop", FilterOperator.NE, "ZARP"));
                this.addFilter(oParam, new Filter("I_Syop", FilterOperator.NE, "TEUZ"));
            }
     
            //pre mock
            if (!this.bMock) {
            if (oTimeProfile) {
                //zakazky s casom zacatia od...
                this.addFilter(oParam, new Filter("Gstrp", FilterOperator.LE, this.convertUTCDatetoLocalDate(oTimeProfile.Lidab)));              
                //zakazky s casom ukoncenia do...
                this.addFilter(oParam, new Filter("Gltrp", FilterOperator.GE, this.convertUTCDatetoLocalDate(oTimeProfile.Lidav)));              
            }
            }
            

            //planovane, procesne, vyrobne zakazky
            this.addFilter(oParam, new Filter("I_SelTyp", FilterOperator.EQ, "1"));   

            //nacitaj aj operacie zakazky
            oParam.urlParameters = "$expand=OrderOperationSet";

            let deferred = this.getEntitySet('OrderSet', oParam);     

            deferred.then(result => {
                result.results.forEach(o => {
                    o.GltrpTs = this.convertLocalDateAndTimetoUTCDate(o.Gltrp, o.Gluzp);
                    o.GstrpTs = this.convertLocalDateAndTimetoUTCDate(o.Gstrp, o.Gsuzp);
                    o.GltrsTs = this.convertLocalDateAndTimetoUTCDate(o.Gltrs, o.Gluzs);
                    o.GstrsTs = this.convertLocalDateAndTimetoUTCDate(o.Gstrs, o.Gsuzs);
                    o.Psmng = Number(o.Psmng);
                    o.Wemng = Number(o.Wemng);
                });
            });
            
            return deferred;
        },

        getPlanTableOrders: function( oParameters, aWorkCenter, oTimeProfile ) {
            var oParam = Object.assign({ }, oParameters);

            //pracoviska
            if (aWorkCenter) {            
                aWorkCenter.forEach((o) => {
                    this.addFilter(oParam, new Filter("Arbpl", FilterOperator.EQ, o));
                });   
            }
     
            if (!this.bMock) {
            if (oTimeProfile) {
                //zakazky s casom zacatia od...
                this.addFilter(oParam, new Filter("Gstrs", FilterOperator.LE, this.convertUTCDatetoLocalDate(oTimeProfile.Lidab)));              
                //zakazky s casom ukoncenia do...
                this.addFilter(oParam, new Filter("Gltrs", FilterOperator.GE, this.convertUTCDatetoLocalDate(oTimeProfile.Lidav)));              
            }
            }

            //planovane+vyrobne zakazky+zakazky udrzby
            this.addFilter(oParam, new Filter( [
                new Filter("PltObjectType", FilterOperator.EQ, "1"),
                new Filter("PltObjectType", FilterOperator.EQ, "2"),
                new Filter("PltObjectType", FilterOperator.EQ, "3"),
                new Filter("PltObjectType", FilterOperator.EQ, "4")                
            ], false));   


            let edatuFrom = new Date();
            edatuFrom.setMonth(edatuFrom.getMonth()-1);
            this.addFilter(oParam, new Filter("Edatu", FilterOperator.GE, this.convertUTCDatetoLocalDate(edatuFrom)));     

            //this.addFilter(oParam, new Filter("Aufnr", FilterOperator.EQ, "1069088"));

            oParam.urlParameters = "$expand=MatAvailReturnSet";

            let deferred = this.getEntitySet('PlanTableOrderSet', oParam);     

            deferred.then(result => {
               // for (var i=0; i<40; i++) {
               //     result.results.push(result.results[0]);
               // }
                result.results.forEach(o => {
                    o.EdatuTs = this.convertLocalDatetoUTCDate(o.Edatu);
                    o.GltrpTs = this.convertLocalDateAndTimetoUTCDate(o.Gltrp, o.Gluzp);
                    o.GstrpTs = this.convertLocalDateAndTimetoUTCDate(o.Gstrp, o.Gsuzp);
                    o.GltrsTs = this.convertLocalDateAndTimetoUTCDate(o.Gltrs, o.Gluzs);
                    o.GstrsTs = this.convertLocalDateAndTimetoUTCDate(o.Gstrs, o.Gsuzs);
                    if (o.Typkz === '2') {
                        o.Aufnr = o.Plnum;
                    }
                    if (o.PltObjectType === '3') {
                        o.isFixed = true;
                    } else {
                        o.isFixed = false;
                    }
                    if (o.PltObjectType === '3') {
                        o.isFixedOnAlign = true;
                    } else {
                        o.isFixedOnAlign = false;
                    }

                    o.Psmng = Number(o.Psmng);
                    o.Wemng = Number(o.Wemng);

                });
            });
            
            return deferred;
        },   

        copyPlanTableOrderObject: function(oOrd) {
            return Object.assign({}, oOrd, {
                GstrsTs: new Date(oOrd.GstrsTs), 
                GltrsTs: new Date(oOrd.GltrsTs)
            });
        },        
        
        refreshPlanTableOrders: function( aOrders ) {
            //var oParam = { };

            var _fnRefresh = (__aOrders, __sType) => {
                if (__aOrders.length === 0) {
                    let deferred2 = $.Deferred();
                    deferred2.resolve({results: []});
                    return deferred2;
                }

                let oParam = { };

                this.addFilter(oParam, new Filter("PltObjectType", FilterOperator.EQ, __sType));

                if (__sType === "1") {
                    __aOrders.forEach( o => this.addFilter(oParam, new Filter("Aufnr", FilterOperator.EQ, o.Aufnr)));                
                } else if (__sType === "2") {
                    __aOrders.forEach(o => this.addFilter(oParam, new Filter("Plnum", FilterOperator.EQ, o.Plnum)));                
                } else if (__sType === "4") {
                    __aOrders.forEach(o => this.addFilter(oParam, new Filter("Aufnr", FilterOperator.EQ, o.Aufnr)));                
                } 

                oParam.urlParameters = "$expand=MatAvailReturnSet";
    
                let deferred1 = this.getEntitySet('PlanTableOrderSet', oParam);     
    
                deferred1.done(result => {
                    result.results.forEach(o => {
                        o.EdatuTs = this.convertLocalDatetoUTCDate(o.Edatu);
                        o.GltrpTs = this.convertLocalDateAndTimetoUTCDate(o.Gltrp, o.Gluzp);
                        o.GstrpTs = this.convertLocalDateAndTimetoUTCDate(o.Gstrp, o.Gsuzp);
                        o.GltrsTs = this.convertLocalDateAndTimetoUTCDate(o.Gltrs, o.Gluzs);
                        o.GstrsTs = this.convertLocalDateAndTimetoUTCDate(o.Gstrs, o.Gsuzs);
                        if (o.Typkz === '2') {
                            o.Aufnr = o.Plnum;
                        }
                        if (o.PltObjectType === '3') {
                            o.isFixed = true;
                        } else {
                            o.isFixed = false;
                        }   
                        if (o.PltObjectType === '3') {
                            o.isFixedOnAlign = true;
                        } else {
                            o.isFixedOnAlign = false;
                        }        
                        o.Psmng = Number(o.Psmng);
                        o.Wemng = Number(o.Wemng);                                                             
                    });
                });
                
                return deferred1;
            };

            let deferred = $.Deferred();
            let aPlanned = aOrders.filter(o => o.PltObjectType === "2");
            let aProd = aOrders.filter(o => o.PltObjectType === "1");
            let aCustom = aOrders.filter(o => o.PltObjectType === "4");
            let aUpdatedOrders = [];
            if (aProd.length > 0 || aPlanned.length > 0 || aCustom.length > 0) {

                let d1 = _fnRefresh(aPlanned, "2");
                let d2 = _fnRefresh(aProd, "1");
                let d3 = _fnRefresh(aCustom, "4");

                d1.done(r1 => {
                    r1.results.forEach(r => aUpdatedOrders.push(r));
                });
                d2.done(r2 => {
                    r2.results.forEach(r => aUpdatedOrders.push(r));
                });
                d3.done(r3 => {
                    r3.results.forEach(r => aUpdatedOrders.push(r));
                });                

                $.when(d1, d2, d3).done(()=>{
                    deferred.resolve(aUpdatedOrders);
                });
            }
            
            return deferred;
        },     
        
        createPlanTableOrder: function( oParameters, oData ) {
            var oParam = Object.assign({ }, oParameters);

            let deferred = this.createEntity('PlanTableOrderSet', oData, oParam);     

            deferred.done(result => {
                console.log(result);
            }).fail(err => {
                console.log(err);
            });
            
            return deferred;
        },          
        
        createPlanTableActivity: function( oParameters, oData ) {
            var oParam = Object.assign({ }, oParameters);

            let deferred = this.createEntity('PlanTableActivitySet', oData, oParam);     

            deferred.done(result => {
                console.log(result);
            }).fail(err => {
                console.log(err);
            });
            
            return deferred;
        },  

        getSalesOrders: function( oParameters, aWorkCenter, oTimeProfile ) {
            var oParam = Object.assign({ }, oParameters);
            
            if (!this.bMock) {
            if (oTimeProfile) {
                //this.addFilter(oParam, new Filter("Vdatu", FilterOperator.BT, this.convertUTCDatetoLocalDate(oTimeProfile.Lidav), this.convertUTCDatetoLocalDate(oTimeProfile.Lidab))); 
                let dateTo = new Date();
                dateTo.setFullYear(dateTo.getFullYear()+1);

                let dateFrom = new Date();
                dateFrom.setMonth(dateFrom.getMonth()-1);                
//                this.addFilter(oParam, new Filter("Vdatu", FilterOperator.BT, this.convertUTCDatetoLocalDate(oTimeProfile.Lidav), dateTo));                                              
                this.addFilter(oParam, new Filter("Vdatu", FilterOperator.BT, dateFrom, dateTo));                                              
            }
            }

            oParam.urlParameters = "$expand=SalesOrderItemSet";

            let defer = $.Deferred();    

            this.getEntitySet('SalesOrderSet', oParam).then( (result) => {
                let targetArray = [];
                result.results.forEach(o => {

                    o.SalesOrderItemSet.results.forEach(it => {
                        let obj = Object.assign(it, o);
                        delete obj.SalesOrderItemSet;                        
                        obj.EdatuTs = this.convertLocalDatetoUTCDate(obj.Edatu);
                        obj.Kwmeng = Number(obj.Kwmeng);
                        targetArray.push(obj);
                    });

                });

                defer.resolve(targetArray);
            });

            return defer;
        },

        getMaterialClassification: function(sMatnr) {

            if (!sMatnr) {
                let d = new $.Deferred();
                d.resolve({results: []});
                return d;
            }

            if (this._materialClassification) {
                //check cache
                if (this._materialClassification[sMatnr]) {
                    return this._materialClassification[sMatnr];
                }
            } else {
                this._materialClassification = {};                
            }

            var oParam = {
                filters: [
                    new Filter("Matnr", FilterOperator.EQ, sMatnr),
                    new Filter("Classnum", FilterOperator.EQ, "SFPR_EF_MET_M"),
                    new Filter("Classtype", FilterOperator.EQ, "001"),
                    new Filter("Charact", FilterOperator.EQ, "CISLO_SABLONY"),
                    new Filter("Charact", FilterOperator.EQ, "OLEJOVA_TRUBICA"),
                    new Filter("Charact", FilterOperator.EQ, "SPECIFIKACIA_VYROBKU"),
                    new Filter("Charact", FilterOperator.EQ, "SLEEVA")
                ]
            }

            let result = this.getEntitySet('MaterialClassificationSet', oParam);
            //add to cache
            this._materialClassification[sMatnr] = result;

            return result;
        },

        getComponentsAvailability: function(oParams) {

            const oParameters = {} //Object.assign({}, oParams);

            oParameters.Matnr = oParams.Matnr ? oParams.Matnr : "";
            oParameters.Werks = oParams.Werks ? oParams.Werks : "";
            oParameters.Verid = oParams.Verid ? oParams.Verid : "";
            oParameters.Plnum = oParams.Plnum ? oParams.Plnum : "";
            oParameters.Aufnr = oParams.Aufnr ? oParams.Aufnr : "";
            oParameters.Prreg = oParams.Prreg ? oParams.Prreg : "";
            oParameters.Menge = oParams.Menge ? Number(oParams.Menge) : 0;

            let date = oParams.Datuv ? oParams.Datuv : new Date();
            date.setHours(12);

            oParameters.Datuv = date.toISOString().substring(0, 10).replaceAll("-", "");
            

            var promise = this.callFunction("GetComponentsAvailability", {
                method: "GET",
                urlParameters: oParameters
            });
            
            return promise;
        },

        getTaskListForPlannedOrder: function(oOrder) {
            var oParam = {
                filters: [
                    new Filter("Matnr", FilterOperator.EQ, oOrder.Matnr),
                    new Filter("Werks", FilterOperator.EQ, oOrder.Werks)
                ]
            }

            let result = this.getEntitySet('TaskListSet', oParam);

            return result;            
        },

        getTaskListForMaterial: function(matnr, werks) {
            var oParam = {
                filters: [
                    new Filter("Matnr", FilterOperator.EQ, matnr),
                    new Filter("Werks", FilterOperator.EQ, werks)
                ]
            }

            let result = this.getEntitySet('TaskListSet', oParam);

            return result;            
        },        

        getMRPDocumentsForSalesOrder: function(oOrder, sMatkl) {
            var oParam = {
                filters: [
                    //new Filter("IMatnr", FilterOperator.EQ, oOrder.Matnr),
                    //new Filter("IWerks", FilterOperator.EQ, "1000"),
                    new Filter("Kdauf", FilterOperator.EQ, oOrder.Vbeln),
                    new Filter("Kdpos", FilterOperator.EQ, oOrder.Posnr)
                ]
            }
            if (sMatkl) {
                oParam.filters.push(new Filter("IMatkl", FilterOperator.EQ, sMatkl));
            }

            let result = this.getEntitySet('MRPDocumentItemSet', oParam);

            return result;            
        },

        deletePlannedOrder: function(oOrder) {
            return this.deleteEntity('PlanTableOrderSet', {
                Aufnr: "",
                Aufpl: "",
                Plnum: oOrder.Plnum
            });
        },

        savePendingChanges: function(aPendingChanges, bCommit) {
            if (aPendingChanges.length === 0) {
                return null;
            }

            let request = {
                ChangeId: aPendingChanges[0].ChangeId,
                CloiIfPar: {
                    Commitflg: bCommit ? "C" : " ",
                    MetlogReq: true,
                    MsglogReq: true,
                    MsgobjReq: true
                },
                CloiMessageLogExpSet: [],
                CloiMethodLogExpSet: [],
                CloiMsgObjLogExpSet: [],
                CloiOrdOpruImpSet: aPendingChanges[0].CloiOrdOpruImpSet,
                CloiPlordOpruImpSet: aPendingChanges[0].CloiPlordOpruImpSet,
                PlanTableOrderSet: aPendingChanges[0].PlanTableOrderSet
            };

            console.log(request);
            var resultPromise = this.createEntity("/CloiChangesSet", request);

            resultPromise.then(result => {
                console.log(result);
            }).fail(err => {
                console.log(err);
            });

            return resultPromise;
        },

        addPendingChange: function(aChanges, sChangeId, oOrderOld, oOrderNew ) {
            let oChange = null;
            if (!(oChange = aChanges.find(log=> log.ChangeId === sChangeId))) {
                oChange = {
                    OriginalOrders: [],
                    ChangeId: sChangeId, 
                    Committed: false,
                    CloiOrdOpruImpSet: [],
                    CloiPlordOpruImpSet: [],
                    PlanTableOrderSet: []
                };
                aChanges.push(oChange);
            }

            let oOrderOriginal = oChange.OriginalOrders.find(o => o.Aufnr === oOrderOld.Aufnr);
            if (!oOrderOriginal) {
                oChange.OriginalOrders.push(oOrderOld);
                oOrderOriginal = oOrderOld;
            }

            let bDispatch = (!oOrderOriginal.Kapfx && oOrderNew.Kapfx);
            let bDeallocate = (oOrderOriginal.Kapfx && !oOrderNew.Kapfx);
            let bReschedule = (oOrderOriginal.GstrsTs.getTime() !== oOrderNew.GstrsTs.getTime());
            let bChangeWorkCenter = (oOrderOriginal.Arbpl !== oOrderNew.Arbpl);
            let bPltObject = false;

            if ((bReschedule || bChangeWorkCenter) && oOrderNew.Kapfx) {
                bDispatch = true;
            }        
            if (bDispatch) {
                bChangeWorkCenter = true;
            }

            let idx;
            let sNewDate = this.sapDateFormat.format(oOrderNew.GstrsTs);
            let sNewTime = this.sapTimeFormat.format(oOrderNew.GstrsTs);

            if (oOrderNew.PltObjectType === "1") {

                while ((idx = oChange.CloiOrdOpruImpSet.findIndex(o => o.Aufnr === oOrderNew.Aufnr && o.Vornr === oOrderNew.Vornr)) !== -1) {
                    oChange.CloiOrdOpruImpSet.splice(idx, 1);
                }

                if (bChangeWorkCenter) { 
                    oChange.CloiOrdOpruImpSet.push(
                        {
                            Aufnr: oOrderNew.Aufnr,
                            Aplfl: "00000", 
                            Vornr: oOrderNew.Vornr,
                            Field: "WERKS",
                            Value: oOrderNew.Werks
                        }
                    );                      
                    oChange.CloiOrdOpruImpSet.push(
                        {
                            Aufnr: oOrderNew.Aufnr,
                            Aplfl: "00000", 
                            Vornr: oOrderNew.Vornr,
                            Field: "ARBPL",
                            Value: oOrderNew.Arbpl
                        }
                    );                    
                }

                if (bReschedule) {
                    oChange.CloiOrdOpruImpSet.push(
                        {
                            Aufnr: oOrderNew.Aufnr,
                            Aplfl: "00000", 
                            Vornr: oOrderNew.Vornr,
                            Field: "SSAVD",
                            Value: sNewDate
                        }
                    );
                    oChange.CloiOrdOpruImpSet.push(
                        {
                            Aufnr: oOrderNew.Aufnr,
                            Aplfl: "00000", 
                            Vornr: oOrderNew.Vornr,
                            Field: "SSAVZ",
                            Value: sNewTime
                        }
                    );		
                    /*
                    if (oOrderNew.Kapfx) {
                        oChange.CloiOrdOpruImpSet.push(
                            {
                                Aufnr: oOrderNew.Aufnr,
                                Aplfl: "00000", 
                                Vornr: oOrderNew.Vornr,
                                Field: "METHOD",
                                Value: "DISPATCH"
                            }
                        )	 
                    }     
                    */              						
                }
                if (bDispatch) {
                    oChange.CloiOrdOpruImpSet.push(
                        {
                            Aufnr: oOrderNew.Aufnr,
                            Aplfl: "00000", 
                            Vornr: oOrderNew.Vornr,
                            Field: "METHOD",
                            Value: "DISPATCH"
                        }
                    )					
                }
                if (bDeallocate) {
                    oChange.CloiOrdOpruImpSet.push(
                        {
                            Aufnr: oOrderNew.Aufnr,
                            Aplfl: "00000", 
                            Vornr: oOrderNew.Vornr,
                            Field: "METHOD",
                            Value: "DEALLOCATE"
                        }
                    )					
                }					


            } else if (oOrderNew.PltObjectType === "2") {

                while ((idx = oChange.CloiPlordOpruImpSet.findIndex(o => o.Plnum === oOrderNew.Plnum)) !== -1) {
                    oChange.CloiPlordOpruImpSet.splice(idx, 1);
                }

                if (bChangeWorkCenter) { 
                    oChange.CloiPlordOpruImpSet.push(
                        {
                            Plnum: oOrderNew.Plnum,
                            Plnfl: "000000",
                            Vornr: "0010",	
                            Field: "WERKS",
                            Value: oOrderNew.Werks
                        }
                    );                     
                    oChange.CloiPlordOpruImpSet.push(
                        {
                            Plnum: oOrderNew.Plnum,
                            Plnfl: "000000", 
                            Vornr: "0010",	
                            Field: "ARBPL",
                            Value: oOrderNew.Arbpl
                        }
                    );                                        
                }                
                if (bReschedule) {
                    oChange.CloiPlordOpruImpSet.push(
                        {
                            Plnum: oOrderNew.Plnum,
                            Plnfl: "000000", 
                            Vornr: "0010",	
                            Field: "SSAVD",
                            Value: sNewDate
                        }
                    );
                    oChange.CloiPlordOpruImpSet.push(
                        {
                            Plnum: oOrderNew.Plnum,
                            Plnfl: "000000", 
                            Vornr: "0010",	
                            Field: "SSAVZ",
                            Value: sNewTime
                        }
                    );                   								
                }
                if (bDispatch) {
                    oChange.CloiPlordOpruImpSet.push(
                        {
                            Plnum: oOrderNew.Plnum,
                            Plnfl: "000000", 
                            Vornr: "0010",	
                            Field: "METHOD",
                            Value: "DISPATCH"
                        }
                    )		
                }
                if (bDeallocate) {
                    oChange.CloiPlordOpruImpSet.push(
                        {
                            Plnum: oOrderNew.Plnum,
                            Plnfl: "000000", 
                            Vornr: "0010",	
                            Field: "METHOD",
                            Value: "DEALLOCATE"
                        }
                    )					
                }									
            } else if (oOrderNew.PltObjectType === "4") {
                while ((idx = oChange.PlanTableOrderSet.findIndex(o => o.Aufnr === oOrderNew.Aufnr)) !== -1) {
                    oChange.PlanTableOrderSet.splice(idx, 1);
                }      
                let oOrd = {
                    Aufnr: oOrderNew.Aufnr,
                    PltObjectType: oOrderNew.PltObjectType,
                    Arbpl: oOrderNew.Arbpl,
                    Edatu: oOrderNew.Edatu,                    
                    GstrsTs: oOrderNew.GstrsTs,
                    GltrsTs: oOrderNew.GltrsTs,
                    Kapfx: oOrderNew.Kapfx,
                    Ltxa1: oOrderNew.Ltxa1
                };
                oChange.PlanTableOrderSet.push(oOrd);

                bPltObject = true;
            }

            //zakazka bez zmeny
            if (!bDispatch && !bReschedule && !bDeallocate && !bPltObject) {
                if ((idx = oChange.OriginalOrders.findIndex(o => o.Aufnr === oOrderOriginal.Aufnr))!==-1) {
                    oChange.OriginalOrders.splice(idx, 1);
                }                
            }            
        },


        dispatchOrder: function(oOrder) {
            let request = {
                ChangeId: "1",
                CloiIfPar: {
                    Commitflg: "C",
                    MetlogReq: true,
                    MsglogReq: true,
                    MsgobjReq: true
                },
                CloiMessageLogExpSet: [],
                CloiMethodLogExpSet: [],
                CloiMsgObjLogExpSet: []
            };

            if (oOrder.PltObjectType === "1") {
                request.CloiOrdOpruImpSet = [
                    {
                        Aufnr: oOrder.Aufnr,
                        Aplfl: "00000",
                        Vornr: oOrder.Vornr,
                        Field: "METHOD",
                        Value: "DISPATCH"
                    }
                ];
            } else if (oOrder.PltObjectType === "2") {
                request.CloiPlordOpruImpSet = [
                    {
                        Plnum: oOrder.Plnum,
                        Plnfl: "000000",
                        Vornr: "0010",
                        Field: "METHOD",
                        Value: "DISPATCH"
                    }
                ];
            }

            let defer = this.createEntity("/CloiChangesSet", request).done(o => {
                console.log(o);
            }).fail(e => console.log(e));

            return defer;
        },

        deallocateOrder: function(oOrder) {
            let request = {
                ChangeId: "1",
                CloiIfPar: {
                    Commitflg: "C",
                    MetlogReq: true,
                    MsglogReq: true,
                    MsgobjReq: true
                },
                CloiMessageLogExpSet: [],
                CloiMethodLogExpSet: [],
                CloiMsgObjLogExpSet: []
            };

            if (oOrder.PltObjectType === "1") {
                request.CloiOrdOpruImpSet = [
                    {
                        Aufnr: oOrder.Aufnr,
                        Aplfl: "00000",
                        Vornr: oOrder.Vornr,
                        Field: "METHOD",
                        Value: "DEALLOCATE"
                    }
                ];
            } else if (oOrder.PltObjectType === "2") {
                request.CloiPlordOpruImpSet = [
                    {
                        Plnum: oOrder.Plnum,
                        Plnfl: "000000",
                        Vornr: "0010",
                        Field: "METHOD",
                        Value: "DEALLOCATE"
                    }
                ];
            }

            let defer =this.createEntity("/CloiChangesSet", request).done(o => {
                console.log(o);
            }).fail(e => console.log(e));

            return defer;
        }

    }

});