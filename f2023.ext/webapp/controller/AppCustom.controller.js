sap.ui.define(["i2d/eam/malfunction/manages1/controller/BaseController"], function (B) {
	"use strict";
	return sap.ui.controller("customer.f2023.ext.controller.AppCustom", {
		//    onInit: function () {
		//        var r = this.getRouter();
		//        r.getRoute("initial").attachMatched(this.onInitialRouteMatched, this);
		//    },
		//    onInitialRouteMatched: function () {
		//        var t = this.getStartupParameter("target"), a = this.byId("pmMalfunctionManageAppContainer"), A = a && a.getBindingContext();
		//        switch (t) {
		//        case "processJob":
		//            var m = this.getStartupParameter("MaintenanceNotification"), M = this.getStartupParameter("MaintenanceOrder"), s = this.getModel("app").getProperty("/standaloneOrdersAreSupported");
		//            if (s && m && M && M[0]) {
		//                this.getRouter().navTo("displayJob", {
		//                    MaintenanceNotification: m[0] || "0",
		//                    MaintenanceOrder: M[0]
		//                }, true);
		//            } else if (m && m[0]) {
		//                this.getRouter().navTo("displayJob", { MaintenanceNotification: m[0] }, true);
		//            } else {
		//                this.getOwnerComponent().showErrorPage();
		//            }
		//            break;
		//        case "manageJobs":
		//            this.getRouter().getTargets().display("manageWorkItem");
		//            break;
		//        case "manage":
		//            this.getRouter().getTargets().display("manageJob");
		//            break;
		//        case "create":
		//        default:
		//            this.getRouter().getTargets().display("create", { fromRoute: "initial" });
		//            break;
		//        }
		//        if (A) {
		//            a.unbindElement();
		//        }
		//    }
	});
});