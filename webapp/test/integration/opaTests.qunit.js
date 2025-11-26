/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["com/company/approval/approvaltask/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
