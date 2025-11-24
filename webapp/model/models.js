sap.ui.define([
    "sap/ui/model/json/JSONModel",
    "sap/ui/Device"
], function (JSONModel, Device) {
    "use strict";

    return {

        createDeviceModel: function () {
            var oModel = new JSONModel(Device);
            oModel.setDefaultBindingMode("OneWay");
            return oModel;
        },

        // Modelo JSON con las facturas simuladas
        createInvoicesModel: function () {
            // Ruta al JSON de mock
            var sPath = sap.ui.require.toUrl("logaligroup/project1/model/InvoicesMock.json");
            var oModel = new JSONModel(sPath);   // carga el JSON desde ese path
            return oModel;                       // este será el modelo por defecto
        }

    };
});
