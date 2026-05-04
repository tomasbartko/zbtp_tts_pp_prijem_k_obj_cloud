sap.ui.define(
  [
    "sap/m/MessagePopover",
    "sap/m/MessageItem",
    "sap/ui/base/Object",
    "sap/m/MessageToast",
  ],
  function (MessagePopover, MessageItem, BaseObject, MessageToast) {
    "use strict";

    return BaseObject.extend("zbtpttsppodvodvyrobyapp.util.MessageHandler", {
      constructor: function (oView) {
        this._oView = oView;
        this._oMessagePopover = null;
        this._oMessageButton = this._oView.byId("messageButton");

        this._oCustomMessageModel = new sap.ui.model.json.JSONModel([]);
        this._oView.setModel(this._oCustomMessageModel, "customMessage");
        this._updateMessageButton();
      },

      show: function () {
        if (!this._oMessagePopover) {
          const oMessageModel = sap.ui
            .getCore()
            .getMessageManager()
            .getMessageModel();
          const that = this;

          this._oMessagePopover = new MessagePopover({
            items: {
              path: "customMessage>/",
              template: new MessageItem({
                type: "{customMessage>type}",
                title: "{customMessage>message}",
                description: "{customMessage>description}",
                subtitle: "{customMessage>subtitle}",
                activeTitle: "{customMessage>active}",
                counter: "{customMessage>counter}",
              }),
            },
            activeTitlePress: function () {
              MessageToast.show("Active title is pressed");
            },
            afterClose: function () {
              that._oMessageButton.removeStyleClass("messageButtonWarning");
            },
          });

          this._oMessagePopover.setModel(oMessageModel);
          this._oView.setModel(oMessageModel, "message");
          this._oMessageButton.addDependent(this._oMessagePopover);
        }

        this._oMessagePopover.openBy(this._oMessageButton);
      },

      clearAllMessages: function () {
        this._oCustomMessageModel.setData([]); // vymaže vlastné správy
        this._updateMessageButton();
        this._oMessageButton.setText("");
      },

      addMessage: function (sMessage, sType, sDescription, sSubtitle) {
        const MessageType = sap.ui.core.MessageType;

        let oType;
        switch (sType) {
          case "E":
            oType = MessageType.Error;
            break;
          case "W":
            oType = MessageType.Warning;
            break;
          case "I":
            oType = MessageType.Information;
            break;
          case "S":
            oType = MessageType.Success;
            break;
          default:
            oType = MessageType.Error;
        }

        const aMessages = this._oCustomMessageModel.getData();
        const oExisting = aMessages.find((msg) => msg.message === sMessage);
        if (oExisting) {
          oExisting.counter += 1;
        } else {
          aMessages.push({
            type: oType,
            message: sMessage,
            description: sDescription,
            //subtitle: sSubtitle || "Show me",
            //active: true,
            counter: 1,
          });
        }
        this._oCustomMessageModel.setData(aMessages);
        this._updateMessageButton();

        if (!this._oMessagePopover || !this._oMessagePopover.isOpen()) {
          this.show();
        }
      },

      getMessageCountAndTitle: function () {
        var aMessages = this._oView.getModel("customMessage")?.getData();
        if (!aMessages) return "";

        var iErrorCount = 0,
          iWarningCount = 0,
          iInfoCount = 0;

        aMessages.forEach(function (msg) {
          switch (msg.type) {
            case "Error":
              iErrorCount += msg.counter || 1;
              break;
            case "Warning":
              iWarningCount += msg.counter || 1;
              break;
            case "Information":
              iInfoCount += msg.counter || 1;
              break;
          }
        });

        var iTotalCount = iErrorCount + iWarningCount + iInfoCount;
        return iTotalCount ? iTotalCount.toString() : "";
      },

      buttonTypeFormatter: function () {
        var sHighestSeverityIcon = "Neutral";
        var aMessages = this._oView.getModel("customMessage").getData();

        aMessages.forEach(function (sMessage) {
          switch (sMessage.type) {
            case "Error":
              sHighestSeverityIcon = "Negative";
              break;
            case "Warning":
              if (sHighestSeverityIcon !== "Negative")
                sHighestSeverityIcon = "Critical";
              break;
            case "Success":
              if (
                sHighestSeverityIcon !== "Negative" &&
                sHighestSeverityIcon !== "Critical"
              )
                sHighestSeverityIcon = "Success";
              break;
            default:
              if (!sHighestSeverityIcon) sHighestSeverityIcon = "Neutral";
              break;
          }
        });

        return sHighestSeverityIcon;
      },

      buttonIconFormatter: function () {
        var sIcon = "sap-icon://message-popup";
        var aMessages = this._oView.getModel("customMessage")?.getData();
        if (!aMessages) return sIcon;

        aMessages.forEach(function (sMessage) {
          switch (sMessage.type) {
            case "Error":
              sIcon = "sap-icon://error";
              break;
            case "Warning":
              if (sIcon !== "sap-icon://error") sIcon = "sap-icon://alert";
              break;
            case "Success":
              if (sIcon !== "sap-icon://error" && sIcon !== "sap-icon://alert")
                sIcon = "sap-icon://sys-enter-2";
              break;
            default:
              if (!sIcon) sIcon = "sap-icon://information";
              break;
          }
        });

        return sIcon;
      },

      _updateMessageButton: function () {
        this._oMessageButton.setText(this.getMessageCountAndTitle());
        this._oMessageButton.setIcon(this.buttonIconFormatter());
        this._oMessageButton.setType(this.buttonTypeFormatter());
      },

      hasErrors: function () {
        const aMessages = this._oCustomMessageModel.getData();
        return aMessages.some((msg) => msg.type === "Error");
      },

      handleMessagePopoverPress: function (oEvent) {
        this._oMessagePopover.toggle(oEvent.getSource());
      },
    });
  }
);
