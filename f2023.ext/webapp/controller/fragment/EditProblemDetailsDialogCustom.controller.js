sap.ui.define([
	"i2d/eam/malfunction/manages1/controller/DialogController",
	"i2d/eam/malfunction/manages1/controls/TechnicalObjectValueHelp",
	"sap/ui/core/ValueState"
], function (D, T, V) {
	"use strict";
	var g = function (i) {
		var b = i.getBinding("value"),
			c = i.getValue();
		if (!b) {
			return c;
		}
		var r = b.getRawValue();
		if (jQuery.isArray(r)) {
			if (c.indexOf(r[0]) === -1) {
				return c;
			} else {
				return r[0] || "";
			}
		} else {
			return r;
		}
	};
	return sap.ui.controller("customer.f2023.ext.controller.fragment.EditProblemDetailsDialogCustom", {
		CheckBox:function(e){
			var oBindingContext = this.getView().getBindingContext();
			var oObject = oBindingContext.getObject();

			if(e.getParameter("selected") == true){
				oObject.zbrc = 'X';
			}
			console.log(this.getView().getBindingContext().getObject());
		}
		//    oMaintNotificationCodeComboBox: null,
		//    sCatalogProfile: null,
		//    _oTechnicalObjectValueHelp: null,
		//    applyCodesVHFilter: function (i) {
		//        var n = this.getView().getBindingContext().getObject(), b = this.oMaintNotificationCodeComboBox.getBinding("items");
		//        if (!n) {
		//            return;
		//        }
		//        if (!b) {
		//            this.getModel().attachRequestSent(this.onLoadCodesVH, this);
		//            return;
		//        }
		//        this.sCatalogProfile = n.CatalogProfile;
		//        b.filter([
		//            new sap.ui.model.Filter("CatalogType", sap.ui.model.FilterOperator.EQ, n.MaintNotificationCatalog),
		//            new sap.ui.model.Filter("NotificationType", sap.ui.model.FilterOperator.EQ, n.NotificationType),
		//            new sap.ui.model.Filter("CatalogProfile", sap.ui.model.FilterOperator.EQ, n.CatalogProfile)
		//        ]);
		//        if (i) {
		//            b.attachChange(this.setSelectedCode, this);
		//        }
		//    },
		//    setSelectedCode: function () {
		//        var n = this.getView().getBindingContext().getObject();
		//        if (!n || !n.MaintNotificationCodeGroup) {
		//            return;
		//        }
		//        var I = this.oMaintNotificationCodeComboBox.getItems(), o;
		//        for (var i in I) {
		//            o = I[i];
		//            var a = o.getBindingContext().getObject();
		//            if (a.InspectionCodeGroup === n.MaintNotificationCodeGroup && a.InspectionCode === n.MaintNotificationCode) {
		//                break;
		//            } else {
		//                o = null;
		//            }
		//        }
		//        if (o) {
		//            this.oMaintNotificationCodeComboBox.setSelectedItem(o);
		//        }
		//    },
		//    onInit: function () {
		//        this.getRouter().getRoute("editProblemDetails").attachMatched(this.onRouteMatched, this);
		//        this.getView().byId("malfuncManageSmartFieldMaintNotificationCode").attachInnerControlsCreated(function (e) {
		//            var c = e.getSource().getInnerControls().filter(function (C) {
		//                return C instanceof sap.m.ComboBoxBase;
		//            });
		//            if (!c) {
		//                return;
		//            }
		//            this.oMaintNotificationCodeComboBox = c[0];
		//            this.oMaintNotificationCodeComboBox.attachSelectionChange(this.onNotificationCodeSelected, this);
		//        }, this);
		//        this.getView().byId("malfuncManageSmartFieldTechObj").attachInnerControlsCreated(function (e) {
		//            var c = this.getView().byId("malfuncManageSmartFieldTechObj").getInnerControls();
		//            if (c.length > 0 && c[0] instanceof sap.m.Input) {
		//                var t = c[0];
		//                t.setShowValueHelp(true);
		//                t.attachValueHelpRequest(function () {
		//                    if (!this._oTechnicalObjectValueHelp) {
		//                        this._oTechnicalObjectValueHelp = new T({
		//                            entitySetFlat: "C_TechnicalObjectFlatVH",
		//                            entityTypeFlat: "C_TechnicalObjectFlatVHType",
		//                            entitySetHierarchy: "C_TechnicalObjectHierVH",
		//                            entityTypeHierarchy: "C_TechnicalObjectHierVHType",
		//                            triggeringView: this.getView()
		//                        });
		//                        if (this._oTechnicalObjectValueHelp._oSmartTableHierarchy) {
		//                            this._oTechnicalObjectValueHelp._oSmartTableHierarchy.setEnableAutoBinding(true);
		//                        }
		//                        this._oTechnicalObjectValueHelp.attachTechnicalObjectSelected(function (e) {
		//                            var s = e.getParameters();
		//                            this.getModel().setProperty(this.getView().getBindingContext().getPath() + "/TechnicalObjectForEdit", s.TechnicalObjectLabel);
		//                            this.getModel().setProperty(this.getView().getBindingContext().getPath() + "/TechObjIsEquipOrFuncnlLoc", s.TechObjIsEquipOrFuncnlLoc);
		//                            this.getModel().setProperty(this.getView().getBindingContext().getPath() + "/TechnicalObject", s.TechnicalObject);
		//                        }, this);
		//                    }
		//                    var v = t.getValue();
		//                    if (v !== "") {
		//                        this.getView().byId("malfuncManageSmartFieldTechObj").setValueState(V.None);
		//                        this._oApplicationController.propertyChanged("TechnicalObjectForEdit", this.getView().getBindingContext());
		//                        this._oApplicationController.attachEventOnce("beforeSideEffectExecution", this._onValidateFieldGroup, this);
		//                        t.triggerValidateFieldGroup(t.getFieldGroupIds());
		//                        t.setBusy(true);
		//                    } else {
		//                        this._setDynamicTechnicalObjectInput(t);
		//                        this._oTechnicalObjectValueHelp._setTextSearchButton();
		//                        this._oTechnicalObjectValueHelp.open();
		//                    }
		//                }, this);
		//            }
		//        }, this);
		//    },
		//    _setDynamicTechnicalObjectInput: function (t) {
		//        var m = this.getView().getBindingContext().getObject();
		//        this._oTechnicalObjectValueHelp.setSearchString(g(t));
		//        this._oTechnicalObjectValueHelp.setTechnicalObject(m.TechnicalObject);
		//        this._oTechnicalObjectValueHelp.setTechObjIsEquipOrFuncnlLoc(m.TechObjIsEquipOrFuncnlLoc);
		//        this._oTechnicalObjectValueHelp.setTechnicalObjectLabel(m.TechnicalObjectForEdit);
		//        this._oTechnicalObjectValueHelp.setIsValidTechnicalObject(m.TechnicalObject && m.TechObjIsEquipOrFuncnlLoc ? true : false);
		//        this._oTechnicalObjectValueHelp.setHierarchyNodeLevel(m.HierarchyNodeLevel);
		//    },
		//    _onValidateFieldGroup: function (e) {
		//        e.getParameter("promise").then(function () {
		//            var c = this.getView().byId("malfuncManageSmartFieldTechObj").getInnerControls();
		//            var t = c[0];
		//            t.setBusy(false);
		//            this._setDynamicTechnicalObjectInput(t);
		//            this._oTechnicalObjectValueHelp._setTextSearchButton();
		//            this._oTechnicalObjectValueHelp.open();
		//        }.bind(this));
		//    },
		//    onRouteMatched: function () {
		//        var t = this;
		//        t.getModel("app").setProperty("/isBusy", true);
		//        this.prepareTransaction().then(function () {
		//            t.getModel().attachRequestSent(t.onLoadCodesVH, t);
		//            return t.parentContextAvailable();
		//        }).then(function () {
		//            t.registerAdditionalAssociation("to_MaintNotifLongTextTP");
		//            return t.initializeDraftDialog("pmMalfuncManageDialogEditProblemDetails", t.getView().getParent().getBindingContext(), "malfuncManageSmartFormEditProblemDetails");
		//        }).then(function () {
		//            t.applyCodesVHFilter(true);
		//            t._oApplicationController.attachEvent("beforeSideEffectExecution", t.onBeforeSideEffectExecution, t);
		//            t.registerAdditionalAssociation("to_TechnicalObject");
		//            t.registerAdditionalAssociation("to_MalfunctionEffect");
		//        });
		//    },
		//    onNotificationCodeSelected: function (e) {
		//        this.getModel().setProperty(this.getView().getBindingContext().getPath() + "/MaintNotificationCodeGroup", e.getParameter("selectedItem").getBindingContext().getProperty("InspectionCodeGroup"));
		//    },
		//    onBeforeSideEffectExecution: function (e) {
		//        e.getParameter("promise").then(function () {
		//            var c = this.getView().getBindingContext().getProperty("CatalogProfile");
		//            if (this.sCatalogProfile !== c) {
		//                this.applyCodesVHFilter(false);
		//            }
		//        }.bind(this));
		//    },
		//    onLoadCodesVH: function (e) {
		//        if (!this.oMaintNotificationCodeComboBox || !this.oMaintNotificationCodeComboBox.isBound("items")) {
		//            return;
		//        }
		//        this.getModel().detachRequestSent(this.onLoadCodesVH, this);
		//        this.applyCodesVHFilter(true);
		//    }
	});
});