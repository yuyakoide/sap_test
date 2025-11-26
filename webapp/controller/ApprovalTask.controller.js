sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel",
  "sap/m/MessageToast"
], function (Controller, JSONModel, MessageToast) {
  "use strict";

  return Controller.extend("ApprovalTask.controller.Approval", {
    onInit: function () {
      // モデル初期化
      var oModel = new JSONModel({
        company: "",
        department: ""
      });
      this.getView().setModel(oModel, "myModel");

      // BPAから渡されたcontextモデルを反映
      var oContext = this.getOwnerComponent().getModel("context");
      if (oContext) {
        oModel.setProperty("/company", oContext.getProperty("/company"));
        oModel.setProperty("/department", oContext.getProperty("/department"));
      }
    },

    onApprove: function () {
      // BPAに承認結果を返す
      var oContext = this.getOwnerComponent().getModel("context");
      if (oContext) {
        oContext.setProperty("/approvalStatus", "approved");
      }

      // 完了メッセージ表示
      MessageToast.show("承認しました");
    }
  });
});
