sap.ui.define(
  [
    "sap/ui/core/UIComponent",
    "zbtpttsppodvodvyrobyapp/model/models",
    "zbtpttsppodvodvyrobyapp/utils/ErrorHandler",
  ],
  (UIComponent, models, ErrorHandler) => {
    "use strict";

    return UIComponent.extend("zbtpttsppodvodvyrobyapp.Component", {
      metadata: {
        manifest: "json",
        interfaces: ["sap.ui.core.IAsyncContentCreation"],
      },

      init() {
        // call the base component's init function
        UIComponent.prototype.init.apply(this, arguments);

        // set the device model
        this.setModel(models.createDeviceModel(), "device");

        // enable routing
        this.getRouter().initialize();

        //error handler init
        this._oErrorHandler = new ErrorHandler(this);
      },
      getContentDensityClass() {
        if (!this._sContentDensityClass) {
          if (!sap.ui.Device.support.touch) {
            this._sContentDensityClass = "sapUiSizeCompact";
          } else {
            this._sContentDensityClass = "sapUiSizeCozy";
          }
        }
        return this._sContentDensityClass;
      },
    });
  }
);
