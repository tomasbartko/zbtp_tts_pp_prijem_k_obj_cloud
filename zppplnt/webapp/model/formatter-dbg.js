sap.ui.define([
    'sap/ui/core/format/DateFormat'
], function (coreDateFormat) {
    "use strict";

    return {

        sapDateFormat: coreDateFormat.getDateInstance({
            pattern: "yyyyMMdd"
        }),  
        sapTimeFormat: coreDateFormat.getDateInstance({
            pattern: "HHmmss"
        }),                   
        sapDateTimeFormat: coreDateFormat.getDateInstance({
            pattern: "yyyyMMddHHmmss"
        }),    
        shortDateTimeFormat: coreDateFormat.getDateInstance({
            pattern: "dd.MM.yyyy"
        }),  

        locale: sap.ui.getCore().getConfiguration().getLanguage(),

        formatTimeTableRowStatus: function(oOrder) {
            if (!oOrder) return null;

            if (oOrder.IsSample) {
                return sap.ui.core.IndicationColor.Indication07;
            }

            if (oOrder.EdatuTs) {
                if (oOrder.EdatuTs.getTime() < oOrder.GltrsTs.getTime()) {
                    return sap.ui.core.MessageType.Error;
                }
                if (oOrder.EdatuTs.getTime() - 7*24*3600*1000 < oOrder.GltrsTs.getTime()) {
                    return sap.ui.core.MessageType.Warning;
                }
            }

            if (oOrder.PltObjectType === "2") {
                return sap.ui.core.IndicationColor.Indication05;
            } 
            if (oOrder.PltObjectType === "3") {
                return sap.ui.core.MessageType.Neutral;
            }
            if (oOrder.PltObjectType === "4") {
                return sap.ui.core.MessageType.Neutral;
            }            

            return sap.ui.core.MessageType.Success;
        },

        formatOrderShapeColor: function(oOrder) {
            if (!oOrder) return "green";

            if (oOrder._IsFallen) {
                return "#FF00FF";
            }

            if (oOrder.PltObjectType === "3") {
                return "#707070";
            }

            if (oOrder.PltObjectType === "4") {
                if (oOrder.EdatuTs) {
                    if (oOrder.EdatuTs.getTime() < oOrder.GltrsTs.getTime()) {
                        return "#f5b7b1";
                    }
                    if (oOrder.EdatuTs.getTime() - 7*24*3600*1000 < oOrder.GltrsTs.getTime()) {
                        return "#f5cba7";
                    }
                }                
                return "#a9cce3";
            }            

            if (oOrder.PltObjectType === "2") {                
                if (oOrder.IsSample) {
                    return "#A000A0";                    
                }          

                if (oOrder.VbkdDelco === "NZP") {
                    return "yellow";
                }

                    
                if (oOrder.EdatuTs) {
                    if (oOrder.EdatuTs.getTime() < oOrder.GltrsTs.getTime()) {
                        return "red";
                    }
                    if (oOrder.EdatuTs.getTime() - 7*24*3600*1000 < oOrder.GltrsTs.getTime()) {
                        return "orange";
                    }
                }
                
                    
                return "#AFEEEE";                
            }

            let r0 = 0;
            let g0 = 0;
            let b0 = 0;            

            if (oOrder.IsSample) {
                r0 = 128;
                g0 = 0;
                b0 = 128;    
            } else  if (oOrder.EdatuTs) {
                if (oOrder.EdatuTs.getTime() < oOrder.GltrsTs.getTime()) {
                    r0 = 255;
                    g0 = 0;
                    b0 = 0;                     
                } else if (oOrder.EdatuTs.getTime() - 7*24*3600*1000 < oOrder.GltrsTs.getTime()) {
                    r0 = 255;
                    g0 = 165;
                    b0 = 0;
                } else {
                    r0 = 124;
                    g0 = 252;
                    b0 = 0; 
                }
            }

            let delivered = Number(oOrder.Wemng) / Number(oOrder.Psmng);
            if (delivered > 1) delivered = 1;

            let r = (r0 *  (0.67+0.33*(1 - delivered))).toFixed(0);
            let g = (g0 *  (0.67+0.33*(1 - delivered))).toFixed(0);
            let b = (b0 *  (0.67+0.33*(1 - delivered))).toFixed(0);

            //return "#7CFC00";
            return "rgb("+ r + "," + g + "," + b +")";

        },

        formatOrderShapeTooltip: function(oOrder) {
            if (!oOrder) return null;
            let str = "";

            switch (oOrder.PltObjectType) {
                case "1": str = "Výr.zákazka:  " + oOrder.Aufnr; break;
                case "2": str = "Pl.zákazka:  " + oOrder.Plnum; break;
                case "3": str = "Zákazka údržby:  " + oOrder.Aufnr; break;               
                case "4": str = "Virtuálna zákazka:  " + oOrder.Aufnr; break;    
                default: str = "Zákazka:  " + oOrder.Aufnr;           
            }

            if (oOrder.Matnr) {
                str += "\nMateriál:  " + oOrder.Matnr + " - " + oOrder.Maktx;
            }

            if (oOrder.Auart) {
                str+="\nDr.zák: " + oOrder.Auart + " - " + oOrder.Auarttext;
            }
            if (oOrder.Ktext) {
                str+="\n" + oOrder.Ktext;
            }            
            if (oOrder.Kdauf) {
                str+="\nZák.odb:  " + oOrder.Kdauf + "/" + oOrder.Kdpos + "\nOdberateľ:  " + oOrder.Kunnr + " - " + oOrder.Name1;
                str+="\nObj.:  " + oOrder.Bstnk;
            }
            if (oOrder.Edatu) {
                str+="\nDátum dodania:  " + this.formatter.shortDateTimeFormat.format(oOrder.Edatu);
            }
            
            let delivered = Number(oOrder.Wemng) / Number(oOrder.Psmng);
            if (oOrder.PltObjectType === "1") {
                str+="\nOdvedené:  " + oOrder.Wemng + "/" + oOrder.Psmng + " (" + (delivered*100).toFixed(0) + "%)";
            }            
            if (oOrder.MatAvailNok) {
                str+="\nKontrola disponibility: NOK!";
            }
            if (oOrder.IsSample) {
                str+="\nSAMPLE: " + oOrder.SampleNumber;
            }
            if (oOrder.IsImportant) {
                str+="\nDôležitá!";
            }
            return str;
        },

        formatTimeHorizon: function(oDate) {
            return this.formatter.sapDateTimeFormat.format(oDate);
        },

        convertLocalDatetoUTCDate: function(date){
            return new Date(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate(),  date.getUTCHours(), date.getUTCMinutes(), date.getUTCSeconds());
        },        

        getLeadMessageIcon: function(aMessages) {
            if (!aMessages || aMessages.length === 0) 
                return "sap-icon://message-information";
            if (aMessages.find(m => m.Msgty === "E" || m.Msgty === "A")) 
                return "sap-icon://message-error";
            if (aMessages.find(m => m.Msgty === "W")) 
                return "sap-icon://message-warning";
            return "sap-icon://message-information";
        },

        getLeadMessageButtonType: function(aMessages) {
            if (!aMessages || aMessages.length === 0) 
                return sap.m.ButtonType.Default;
            if (aMessages.find(m => m.Msgty === "E" || m.Msgty === "A")) 
                return sap.m.ButtonType.Reject;
            if (aMessages.find(m => m.Msgty === "W")) 
                return sap.m.ButtonType.Attention;
            return sap.m.ButtonType.Accept;
        },

        getLeadMessageText: function(aMessages) {
            if (!aMessages || aMessages.length === 0) 
                return "Žiadne hlásenia";
            let m;
            if (m = aMessages.find(m => m.Msgty === "E" || m.Msgty === "A")) 
                return m.MsgText;
            if (m = aMessages.find(m => m.Msgty === "W")) 
                return m.MsgText;
            return aMessages[aMessages.length-1].MsgText;
        },        

        getPendingChangesText: function(oPendingChange) {
            if (!oPendingChange || !oPendingChange.OriginalOrders || !oPendingChange.OriginalOrders.length) {
                return null;
            }

            return "*Zmeny: "+oPendingChange.OriginalOrders.length;
        },

        formatMessageIcon: function(sType) {
            switch( sType ) {
                case 'W':
                    return 'sap-icon://message-warning';
                case 'E':
                case 'A':
                case 'X':
                    return 'sap-icon://message-error';
                default:
                    return 'sap-icon://message-information';
            }
        },

        formatMessageStatus: function(sType) {
            switch( sType ) {
                case 'W':
                    return 'Warning';
                case 'E':
                case 'A':
                case 'X':
                    return 'Error';
                default:
                    return 'Information';
            }
        },

        formatOrderProgressPercentage: function(oOrder) {
            if (!oOrder) {
                return 0;
            } else {
                return ((Number(oOrder.Wemng) / Number(oOrder.Psmng)) * 100).toFixed(0);
            }

        },

        formatOrderIcon: function(oOrder) {
            if (oOrder.MatAvailNok) {
                return "sap-icon://alert";
            } //else if (oOrder.PltObjectType === '2') {
               // return "sap-icon://future";
            //} else if (oOrder.PltObjectType === '1') {
            //}
            return "";
        },

        formatDisponibilityHighlight: function(flag) {
            switch( flag ) {
                case 'X':
                    return 'Warning';
                case '':
                    return 'Success';
            }         
            return 'None'   ;
        },

        getTotalHorizonTo: function(date) {
            let d1 = new Date(date);
            d1.setDate(d1.getDate() + 2);
            return d1;
        },

        getVisibleHorizonTo: function(date) {
            let d1 = new Date(date);
            d1.setDate(d1.getDate() + 2);
            return d1;
        },
        
        getMissingOrdersText: function(count) {
            return ""+count;
        }

    };

}
);