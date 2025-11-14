/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["logaligroup/invoices/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
