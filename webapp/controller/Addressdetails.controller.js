sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/Fragment",
    "sap/ui/model/json/JSONModel"
], (Controller, Fragment, JSONModel) => {
    "use strict";

    return Controller.extend("com.nav.navigation.controller.Addressdetails", {
        onInit() {
            var oModel = new JSONModel({
                villages: [
                    { name: "Srikakulam", code: "SKLM" },
                    { name: "Visakhapatnam", code: "VSKP" },
                    { name: "Hyderabad", code: "HYD" }
                ]
            });
            this.getView().setModel(oModel);
        },

        onVillageHelp: function () {
            var oView = this.getView();

            if (!this._oVillageDialog) {
                Fragment.load({
                    id: oView.getId(),
                    name: "com.nav.navigation.view.Village",
                    controller: this
                }).then(function (oDialog) {
                    this._oVillageDialog = oDialog;
                    oView.addDependent(oDialog);
                    oDialog.open();
                }.bind(this));
            } else {
                this._oVillageDialog.open();
            }
        },

        onVillageSelect: function (oEvent) {
            var oItem = oEvent.getParameter("selectedItem");
            if (oItem) {
                this.byId("_IDGenEmployeeId1").setValue(oItem.getTitle());
            }
        },

        onVillageCancel: function () {
            this._oVillageDialog.close();
        },

        onNavBack: function () {
            this.getOwnerComponent()
                .getRouter()
                .navTo("RoutePersonaldetails");
        },
                onNext: function () {
      this.getOwnerComponent()
        .getRouter()
        .navTo("RouteOtherdetails");
        }
    });
});