sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
    "sap/ui/model/json/JSONModel"

], (Controller, MessageBox, JSONModel) => {
    "use strict";

    return Controller.extend("com.nav.navigation.controller.Createrecords", {
        onInit() {

            var oRelations = new JSONModel({

                Students: [
                    {
                        "StudId": "001",
                        "Merit": "",
                        "Name": "RAMA",
                        "Branch": "IT",
                        "Location": "HYD",
                        "Marks": "100%"

                    },
                    {
                        "StudId": "002",
                        "Merit": "",
                        "Name": "Ganu",
                        "Branch": "Mech",
                        "Location": "Pune",
                        "Marks": "80%"

                    },
                    {
                        "StudId": "003",
                        "Merit": "",
                        "Name": "Bihu",
                        "Branch": "Electronics",
                        "Location": "Chennai",
                        "Marks": "75%"

                    }

                ]
            });
            this.getView().setModel(oRelations, "sModel");

        },
        onNext: function () {
            this.getOwnerComponent()
                .getRouter()
                .navTo("RoutePersonaldetails");
        }
        // onSave() {
        //     MessageBox.information("Data Saved Successfully");
        // }

    });
});