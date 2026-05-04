        sap.ui.define([
            "sap/gantt/simple/BaseRectangle",
            "sap/gantt/simple/RenderUtils",
            "sap/ui/core/IconPool", 
            "sap/ui/core/Core" 
        ], function (BaseRectangle, RenderUtils, IconPool, Core) {
            "use strict";
            var OrderRectangle = BaseRectangle.extend("zpp.zppplnt.control.OrderRectangle", {
                metadata: {
                    properties: {
                        important: {type: "boolean", defaultValue: false},
                        sample: {type: "boolean", defaultValue: false},
                        src: { type: "sap.ui.core.URI", defaultValue: null }
                    }
                }
            });

            OrderRectangle.prototype.getIconText = function(src) {
                    var oIconInfo = IconPool.getIconInfo(src);
                    if (oIconInfo) {
                        return oIconInfo.content;
                    }
            };
        
            OrderRectangle.prototype.getIconFontFamily = function(src) {
                    var oIconInfo = IconPool.getIconInfo(src);
                    if (oIconInfo) {
                        return oIconInfo.fontFamily;
                    }
            };
        
            OrderRectangle.prototype.getIconFontSize = function() {
                    return parseFloat(this.getHeight()/2);
            };

            OrderRectangle.prototype.renderElement = function (oRm, oElement) {        
                BaseRectangle.prototype.renderElement.apply(this, arguments);
            
                /*
                if (this.getProperty("important") || this.getProperty("sample")) {
                    var text = "";
                    if (this.getProperty("important")) {
                        text = text + this.getIconText("sap-icon://alert")
                    }
                    if (this.getProperty("sample")) {
                        text = text + this.getIconText("sap-icon://blank-tag");
                    }
                    oRm.openStart("text")
                        .attr("x", this.getX())
                        .attr("y", this.getY()-1)
                        .attr("font-family", this.getIconFontFamily("sap-icon://alert"))
                        .attr("font-size", this.getIconFontSize() + "px" )
                        .openEnd()
                        .text(text)
                        .close("text");    
                }
                */
            
                
                if (this.getProperty("important")) {
                    var text = this.getIconText("sap-icon://alert")
                    oRm.openStart("text")
                        .attr("x", this.getX()+this.getWidth()-this.getIconFontSize())
                        .attr("y", this.getY()+this.getIconFontSize())
                        .attr("font-family", this.getIconFontFamily("sap-icon://alert"))
                        .attr("font-size", this.getIconFontSize() + "px" )
                        .openEnd()
                        .text(text)
                        .close("text");    
                }

                /*
                if (this.getProperty("sample")) {
                    var text = this.getIconText("sap-icon://flag-2");
                    oRm.openStart("text")
                        .attr("x", this.getX()+this.getWidth()-this.getIconFontSize())
                        .attr("y", this.getY()+this.getHeight())
                        .attr("font-family", this.getIconFontFamily("sap-icon://flag-2"))
                        .attr("font-size", this.getIconFontSize() + "px" )
                        .openEnd()
                        .text(text)
                        .close("text");    
                }    
                */            

            };            
        

            return OrderRectangle;
        }, true); 