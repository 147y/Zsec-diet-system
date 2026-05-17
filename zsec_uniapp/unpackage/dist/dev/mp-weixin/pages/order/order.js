"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_request = require("../../utils/request.js");
const _sfc_main = {
  __name: "order",
  setup(__props) {
    const loading = common_vendor.ref(false);
    const orders = common_vendor.ref([]);
    const userInfo = common_vendor.ref({});
    const showDetailModal = common_vendor.ref(false);
    const detailLoading = common_vendor.ref(false);
    const currentOrderId = common_vendor.ref(null);
    const currentOrder = common_vendor.ref({});
    const orderDetails = common_vendor.ref([]);
    common_vendor.onMounted(() => {
      const storedUserInfo = common_vendor.index.getStorageSync("userInfo");
      if (storedUserInfo) {
        userInfo.value = storedUserInfo;
        getOrders();
      } else {
        common_vendor.index.showToast({
          title: "请先登录",
          icon: "none"
        });
        setTimeout(() => {
          common_vendor.index.switchTab({
            url: "/pages/user/user"
          });
        }, 1500);
      }
    });
    common_vendor.onTabItemTap(() => {
      if (userInfo.value.id) {
        getOrders();
      }
    });
    async function getOrders() {
      loading.value = true;
      try {
        const userId = userInfo.value.id;
        const res = await utils_request.request.get("/order/selectAll", {
          userId
        });
        if (res.code === 1) {
          orders.value = res.data;
        } else {
          common_vendor.index.showToast({
            title: res.msg || "获取订单失败",
            icon: "none"
          });
        }
      } catch (error) {
        common_vendor.index.showToast({
          title: "网络错误，请稍后重试",
          icon: "none"
        });
      } finally {
        loading.value = false;
      }
    }
    function showOrderDetail(orderId) {
      getOrderDetail(orderId);
      currentOrderId.value = orderId;
      showDetailModal.value = true;
    }
    function closeDetailModal() {
      showDetailModal.value = false;
      orderDetails.value = [];
      currentOrder.value = {};
    }
    async function getOrderDetail(orderId) {
      detailLoading.value = true;
      try {
        const orderRes = await utils_request.request.get(`/order/selectById/${orderId}`);
        if (orderRes.code === 1) {
          currentOrder.value = orderRes.data;
        }
        const detailRes = await utils_request.request.get(`/order/selectDetail/${orderId}`);
        if (detailRes.code === 1) {
          orderDetails.value = detailRes.data;
        } else {
          common_vendor.index.showToast({
            title: detailRes.msg || "获取订单详情失败",
            icon: "none"
          });
        }
      } catch (error) {
        common_vendor.index.showToast({
          title: "网络错误，请稍后重试",
          icon: "none"
        });
      } finally {
        detailLoading.value = false;
      }
    }
    function navigateToHome() {
      common_vendor.index.switchTab({
        url: "/pages/index/index"
      });
    }
    function formatDate(dateStr) {
      if (!dateStr)
        return "";
      const date = new Date(dateStr);
      const year = date.getFullYear();
      const month = (date.getMonth() + 1).toString().padStart(2, "0");
      const day = date.getDate().toString().padStart(2, "0");
      const hours = date.getHours().toString().padStart(2, "0");
      const minutes = date.getMinutes().toString().padStart(2, "0");
      return `${year}-${month}-${day} ${hours}:${minutes}`;
    }
    function getStatusText(status) {
      const statusMap = {
        "待支付": "待付款",
        "待配送": "待配送",
        "配送中": "配送中",
        "已完成": "已完成",
        "已取消": "已取消"
      };
      return statusMap[status] || status;
    }
    function getStatusColor(status) {
      const colorMap = {
        "待支付": "#ff6b6b",
        "待配送": "#ff9800",
        "配送中": "#2196f3",
        "已完成": "#4caf50",
        "已取消": "#9e9e9e"
      };
      return colorMap[status] || "#666";
    }
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: loading.value
      }, loading.value ? {} : orders.value.length === 0 ? {
        c: common_vendor.o(navigateToHome)
      } : {
        d: common_vendor.f(orders.value, (order, k0, i0) => {
          return {
            a: common_vendor.t(order.id),
            b: common_vendor.t(formatDate(order.startTime)),
            c: common_vendor.t(order.userAddress),
            d: common_vendor.t(parseFloat(order.orderPrice).toFixed(2)),
            e: common_vendor.t(getStatusText(order.status)),
            f: getStatusColor(order.status),
            g: order.id,
            h: common_vendor.o(($event) => showOrderDetail(order.id), order.id)
          };
        })
      }, {
        b: orders.value.length === 0,
        e: showDetailModal.value
      }, showDetailModal.value ? common_vendor.e({
        f: common_vendor.o(closeDetailModal),
        g: detailLoading.value
      }, detailLoading.value ? {} : orderDetails.value.length === 0 ? {} : common_vendor.e({
        i: common_vendor.t(currentOrder.value.id),
        j: common_vendor.t(getStatusText(currentOrder.value.status)),
        k: getStatusColor(currentOrder.value.status),
        l: getStatusColor(currentOrder.value.status) + "20",
        m: common_vendor.t(currentOrder.value.userAddress),
        n: common_vendor.t(formatDate(currentOrder.value.startTime)),
        o: common_vendor.t(currentOrder.value.userPhone),
        p: common_vendor.f(orderDetails.value, (detail, k0, i0) => {
          return {
            a: common_vendor.t(detail.dishName),
            b: common_vendor.t(detail.specName),
            c: common_vendor.t(detail.quantity),
            d: common_vendor.t(parseFloat(detail.totalPrice).toFixed(2)),
            e: common_vendor.t(((detail.protein || 0) * detail.quantity).toFixed(1)),
            f: common_vendor.t(((detail.carbohydrate || 0) * detail.quantity).toFixed(1)),
            g: common_vendor.t(((detail.fat || 0) * detail.quantity).toFixed(1)),
            h: common_vendor.t(((detail.calorie || 0) * detail.quantity).toFixed(1)),
            i: detail.id
          };
        }),
        q: currentOrder.value.employeeId
      }, currentOrder.value.employeeId ? {
        r: common_vendor.t(currentOrder.value.employeeName),
        s: common_vendor.t(currentOrder.value.employeePhone)
      } : {}, {
        t: common_vendor.t(parseFloat(currentOrder.value.orderPrice).toFixed(2))
      }), {
        h: orderDetails.value.length === 0
      }) : {});
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/order/order.js.map
