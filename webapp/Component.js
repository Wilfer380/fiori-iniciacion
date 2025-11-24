sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/Device",
    "logaligroup/project1/model/models"
], function (UIComponent, Device, models) {
    "use strict";

    return UIComponent.extend("logaligroup.project1.Component", {

        metadata: {
            manifest: "json"
        },

        init: function () {
            // Llama al init del componente base
            UIComponent.prototype.init.apply(this, arguments);

            // Habilita el enrutamiento
            this.getRouter().initialize();

            // Modelo del dispositivo
            this.setModel(models.createDeviceModel(), "device");

            // 🔹 Modelo de facturas SIMULADO como modelo por defecto
            var oInvoicesModel = models.createInvoicesModel();
            this.setModel(oInvoicesModel);   // SIN nombre => modelo por defecto
        }
    });
});
