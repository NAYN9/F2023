sap.ui.define(
  [
    "i2d/eam/malfunction/manages1/controller/BaseController",
    "sap/ui/model/json/JSONModel",
    "i2d/eam/malfunction/manages1/util/Constants",
    "sap/ui/generic/app/ApplicationController",
    "i2d/eam/malfunction/manages1/util/DraftHandler",
    "i2d/eam/malfunction/manages1/util/Notification",
    "sap/m/MessageBox",
    "i2d/eam/malfunction/manages1/model/formatter",
    "i2d/eam/malfunction/manages1/util/Order",
    "sap/m/MessageToast",
  ],
  function (a, e, n, t, i, o, l, s, r, m) {
    "use strict";
    return sap.ui.controller(
      "customer.f2023.ext.controller.subview.PartsListCustom",
      {
        OnZgmaoURL: function () {
          var a = $("div[id$='malfuncManageJobDetailsMaintenanceOrderField']");
          var e = sap.ui
            .getCore()
            .byId(a[a.length - 1].id)
            .getValue();
          var n = sap.ushell.Container.getService("CrossApplicationNavigation");
          var t = "ZZGMA-display&/" + e;
          var i = (n && n.hrefForExternal({ target: { shellHash: t } })) || "";
          console.log(t, `/n`, i);
          n.toExternal({ target: { shellHash: i } });
        },
      }
    );
  }
);
//# sourceMappingURL=PartsListCustom-dbg.controller.js.map
