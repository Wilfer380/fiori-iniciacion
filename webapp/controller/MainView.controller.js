sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], function (Controller, JSONModel, Filter, FilterOperator) {
    "use strict";

    return Controller.extend("logaligroup.project1.controller.MainView", {

        onInit: function () {
            // Modelo JSON para la pantalla de filtros
            var oJSONModel = new JSONModel();
            oJSONModel.loadData("model/SelectionScreenMenu.json");
            this.getView().setModel(oJSONModel, "selectionScreen");
        },

        onFilter: function () {
            var oData = this.getView().getModel("selectionScreen").getData();
            var aFilters = [];

            if (oData.ShipName) {
                aFilters.push(
                    new Filter("ShipName", FilterOperator.Contains, oData.ShipName)
                );
            }

            if (oData.CountryKey) {
                aFilters.push(
                    new Filter("Country", FilterOperator.EQ, oData.CountryKey)
                );
            }

            var oList = this.getView().byId("invoicesList");
            var oBinding = oList.getBinding("items");
            oBinding.filter(aFilters);
        },

        onClearFilter: function () {
            var oModelSelScreen = this.getView().getModel("selectionScreen");
            oModelSelScreen.setProperty("/ShipName", "");
            oModelSelScreen.setProperty("/CountryKey", "");

            var oList = this.getView().byId("invoicesList");
            var oBinding = oList.getBinding("items");
            oBinding.filter([]);
        }
    });
});
