sap.ui.define([
    "zpp/zppplnt/controller/DetailPageController",
    "sap/ui/layout/SplitPane",
    "sap/ui/core/mvc/XMLView",
    "sap/ui/model/json/JSONModel"
],
    /**
     * @param {typeof sap.ui.core.mvc.Controller} Controller
     */
    function (DetailPageController, SplitPane, XMLView, JSONModel) {
        "use strict";

        return DetailPageController.extend("zpp.zppplnt.controller.SplitTableView", {
            onInit: function () {
                this.getView().setModel(new JSONModel({
                    isSplitted: false,
                    orientation: sap.ui.core.Orientation.Horizontal
                }), "view");
                this.registerTableControllers();
            },

            onPressGraphicView: function() {
                this.getOwnerComponent().navToDetailView("plangraph", false);
            },            

            registerTableControllers: function() {
                var oContainer = this.getView().byId("idTableSplitContainer");
                var aPanes = oContainer.getPanes().map(p => p.getContent().getController());
                this.getOwnerComponent().registerTimeTables(aPanes);
            },

            onPressSingleTableView: function() {
                var oContainer = this.getView().byId("idTableSplitContainer");

                if (this._secondPane) {
                    oContainer.removePane(this._secondPane);                    
                }
                this.getView().getModel("view").setProperty("/isSplitted", false);
                this.registerTableControllers();
            },

            onPressSplitTableViewHorizontal: function() {
                var oContainer = this.getView().byId("idTableSplitContainer");

                if (!this._secondPane) {
                    var oView = this.getOwnerComponent().runAsOwner( ( ) => new XMLView({viewName: "zpp.zppplnt.view.TableView"}) );

                    this._secondPane = new SplitPane({
                        content: [
                            oView
                        ]
                    });
                }

                if (!this.getView().getModel("view").getProperty("/isSplitted")) {
                    oContainer.addPane(this._secondPane);
                }
                this.getView().getModel("view").setProperty("/isSplitted", true);
                this.getView().getModel("view").setProperty("/orientation", sap.ui.core.Orientation.Vertical);
                this.registerTableControllers();
                this.getOwnerComponent().refreshDetailView(false);
            },   

            onPressSplitTableViewVertical: function() {
                var oContainer = this.getView().byId("idTableSplitContainer");

                if (!this._secondPane) {
                    var oView = this.getOwnerComponent().runAsOwner( ( ) => new XMLView({viewName: "zpp.zppplnt.view.TableView"}) );

                    this._secondPane = new SplitPane({
                        content: [
                            oView
                        ]
                    });
                }

                if (!this.getView().getModel("view").getProperty("/isSplitted")) {
                    oContainer.addPane(this._secondPane);
                }
                this.getView().getModel("view").setProperty("/isSplitted", true);
                this.getView().getModel("view").setProperty("/orientation", sap.ui.core.Orientation.Horizontal);
                this.registerTableControllers();
                this.getOwnerComponent().refreshDetailView(false);
            },   
            
            onSettingButtonPressed: function(oEvent) {
                this.getOwnerComponent().getTimeTablePersoController().openDialog();                
            }           

        });
    });
