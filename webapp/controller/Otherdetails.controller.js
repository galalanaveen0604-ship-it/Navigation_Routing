sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox"
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          
], (Controller, MessageBox) => {
    "use strict";

    return Controller.extend("com.nav.navigation.controller.Otherdetails", {
        onInit() {
        },
        onNavClick: function () {
            this.getOwnerComponent()
                .getRouter()
                .navTo("RouteAddressdetails");
        },
        onSave() {
            MessageBox.information("Data Saved Successfully");
        }
        
    });
});