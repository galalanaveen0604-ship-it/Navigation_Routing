sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("com.nav.navigation.controller.Personaldetails", {
        onInit() {
        },
        onNavigate: function () {
            this.getOwnerComponent()
                .getRouter()
                .navTo("RouteCreaterecords");
        },
         onNext: function () {
      this.getOwnerComponent()
        .getRouter()
        .navTo("RouteAddressdetails");
         }
    });
});