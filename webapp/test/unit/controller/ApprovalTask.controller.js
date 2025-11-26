/*global QUnit*/

sap.ui.define([
	"com/company/approval/approvaltask/controller/ApprovalTask.controller"
], function (Controller) {
	"use strict";

	QUnit.module("ApprovalTask Controller");

	QUnit.test("I should test the ApprovalTask controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
