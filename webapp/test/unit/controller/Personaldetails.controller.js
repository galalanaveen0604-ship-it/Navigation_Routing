/*global QUnit*/

sap.ui.define([
	"com/nav/navigation/controller/Personaldetails.controller"
], function (Controller) {
	"use strict";

	QUnit.module("Personaldetails Controller");

	QUnit.test("I should test the Personaldetails controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
