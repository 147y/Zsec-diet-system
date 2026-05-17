"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_request = require("../../utils/request.js");
if (!Array) {
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  _easycom_uni_icons2();
}
const _easycom_uni_icons = () => "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
if (!Math) {
  _easycom_uni_icons();
}
const _sfc_main = {
  __name: "settlement",
  setup(__props) {
    const cart = common_vendor.ref([]);
    const userInfo = common_vendor.ref({});
    const addressList = common_vendor.ref([]);
    const selectedAddress = common_vendor.ref(null);
    const showAddressModal = common_vendor.ref(false);
    const orderRemark = common_vendor.ref("");
    const deliveryFee = common_vendor.ref(5);
    const totalPrice = common_vendor.computed(() => {
      return cart.value.reduce((sum, item) => sum + item.price * item.quantity, 0);
    });
    const totalNutrition = common_vendor.computed(() => {
      return cart.value.reduce((total, item) => {
        return {
          protein: total.protein + (item.protein || 0) * item.quantity,
          carbohydrate: total.carbohydrate + (item.carbohydrate || 0) * item.quantity,
          fat: total.fat + (item.fat || 0) * item.quantity,
          calorie: total.calorie + (item.calorie || 0) * item.quantity
        };
      }, {
        protein: 0,
        carbohydrate: 0,
        fat: 0,
        calorie: 0
      });
    });
    function navigateBack() {
      common_vendor.index.navigateBack();
    }
    function showAddressList() {
      if (!userInfo.value.id) {
        common_vendor.index.showToast({ title: "请先登录", icon: "none" });
        return;
      }
      loadAddressList();
      showAddressModal.value = true;
    }
    function closeAddressModal() {
      showAddressModal.value = false;
    }
    function loadAddressList() {
      utils_request.request.get(`/userAddress/selectAll/${userInfo.value.id}`).then((res) => {
        if (res.code === 1) {
          addressList.value = res.data;
          const defaultAddress = addressList.value.find((item) => item.isDefault === 1);
          if (defaultAddress) {
            selectedAddress.value = defaultAddress;
          }
        } else {
          common_vendor.index.__f__("error", "at pages/settlement/settlement.vue:217", "获取地址失败:", res.msg);
        }
      }).catch((err) => {
        common_vendor.index.__f__("error", "at pages/settlement/settlement.vue:220", "获取地址失败:", err);
      });
    }
    function selectAddress(item) {
      selectedAddress.value = item;
      showAddressModal.value = false;
    }
    function navigateToAddAddress() {
      showAddressModal.value = false;
      common_vendor.index.navigateTo({
        url: "/pages/user/user"
      });
    }
    function submitOrder() {
      if (!userInfo.value.id) {
        common_vendor.index.showToast({ title: "请先登录", icon: "none" });
        return;
      }
      if (!selectedAddress.value) {
        common_vendor.index.showToast({ title: "请选择收货地址", icon: "none" });
        return;
      }
      if (cart.value.length === 0) {
        common_vendor.index.showToast({ title: "购物车为空", icon: "none" });
        return;
      }
      const orderData = {
        userId: userInfo.value.id,
        userName: selectedAddress.value.userName,
        userPhone: selectedAddress.value.userPhone,
        userAddress: selectedAddress.value.province + selectedAddress.value.city + selectedAddress.value.district + selectedAddress.value.detailAddress,
        orderPrice: totalPrice.value + deliveryFee.value,
        status: "待支付",
        description: orderRemark.value
      };
      common_vendor.index.showLoading({ title: "提交中..." });
      utils_request.request.post("/order/add", orderData).then((res) => {
        if (res.code === 1) {
          utils_request.request.get("/order/selectAll", { userId: userInfo.value.id }).then((orderRes) => {
            common_vendor.index.hideLoading();
            if (orderRes.code === 1 && orderRes.data.length > 0) {
              const orders = orderRes.data.sort((a, b) => new Date(b.startTime) - new Date(a.startTime));
              const orderId = orders[0].id;
              const orderDetails = cart.value.map((item) => ({
                orderId,
                dishId: item.id,
                dishName: item.name,
                specName: item.spec,
                quantity: item.quantity,
                unitPrice: item.price,
                totalPrice: item.price * item.quantity
              }));
              utils_request.request.post("/order/batchAddOrderDetail", orderDetails).then((detailRes) => {
                if (detailRes.code === 1) {
                  common_vendor.index.showToast({ title: "订单提交成功", icon: "success" });
                  common_vendor.index.removeStorageSync("cart");
                  cart.value = [];
                  setTimeout(() => {
                    common_vendor.index.switchTab({
                      url: "/pages/index/index"
                    });
                  }, 500);
                } else {
                  common_vendor.index.showToast({ title: "订单详情提交失败", icon: "none" });
                }
              }).catch((err) => {
                common_vendor.index.__f__("error", "at pages/settlement/settlement.vue:304", "提交订单详情失败:", err);
                common_vendor.index.showToast({ title: "网络错误，请稍后重试", icon: "none" });
              });
            } else {
              common_vendor.index.hideLoading();
              common_vendor.index.showToast({ title: "获取订单ID失败", icon: "none" });
            }
          }).catch((err) => {
            common_vendor.index.hideLoading();
            common_vendor.index.__f__("error", "at pages/settlement/settlement.vue:313", "获取订单列表失败:", err);
            common_vendor.index.showToast({ title: "网络错误，请稍后重试", icon: "none" });
          });
        } else {
          common_vendor.index.hideLoading();
          common_vendor.index.showToast({ title: res.msg || "订单提交失败", icon: "none" });
        }
      }).catch((err) => {
        common_vendor.index.hideLoading();
        common_vendor.index.__f__("error", "at pages/settlement/settlement.vue:322", "提交订单失败:", err);
        common_vendor.index.showToast({ title: "网络错误，请稍后重试", icon: "none" });
      });
    }
    common_vendor.onMounted(() => {
      const storedUserInfo = common_vendor.index.getStorageSync("userInfo");
      if (storedUserInfo) {
        userInfo.value = storedUserInfo;
      }
      const storedCart = common_vendor.index.getStorageSync("cart");
      if (storedCart) {
        cart.value = storedCart;
      } else {
        const pages = getCurrentPages();
        const prevPage = pages[pages.length - 2];
        if (prevPage && prevPage.data && prevPage.data.cart) {
          cart.value = prevPage.data.cart;
        }
      }
      if (userInfo.value.id) {
        loadAddressList();
      }
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.o(navigateBack),
        b: selectedAddress.value
      }, selectedAddress.value ? common_vendor.e({
        c: common_vendor.t(selectedAddress.value.userName),
        d: common_vendor.t(selectedAddress.value.userPhone),
        e: selectedAddress.value.isDefault === 1
      }, selectedAddress.value.isDefault === 1 ? {} : {}, {
        f: common_vendor.t(selectedAddress.value.province),
        g: common_vendor.t(selectedAddress.value.city),
        h: common_vendor.t(selectedAddress.value.district),
        i: common_vendor.t(selectedAddress.value.detailAddress),
        j: common_vendor.p({
          type: "right",
          size: "14"
        })
      }) : {
        k: common_vendor.p({
          type: "right",
          size: "14"
        })
      }, {
        l: common_vendor.o(showAddressList),
        m: cart.value.length > 0
      }, cart.value.length > 0 ? {
        n: common_vendor.f(cart.value, (item, index, i0) => {
          return {
            a: item.imgUrl || "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=delicious%20food%20dish&image_size=square",
            b: common_vendor.t(item.name),
            c: common_vendor.t(item.spec),
            d: common_vendor.t(((item.protein || 0) * item.quantity).toFixed(1)),
            e: common_vendor.t(((item.carbohydrate || 0) * item.quantity).toFixed(1)),
            f: common_vendor.t(((item.fat || 0) * item.quantity).toFixed(1)),
            g: common_vendor.t(((item.calorie || 0) * item.quantity).toFixed(1)),
            h: common_vendor.t(item.price.toFixed(2)),
            i: common_vendor.t(item.quantity),
            j: index
          };
        })
      } : {}, {
        o: orderRemark.value,
        p: common_vendor.o(($event) => orderRemark.value = $event.detail.value),
        q: common_vendor.t(totalPrice.value.toFixed(2)),
        r: common_vendor.t(deliveryFee.value.toFixed(2)),
        s: common_vendor.t((totalPrice.value + deliveryFee.value).toFixed(2)),
        t: common_vendor.t(totalNutrition.value.protein.toFixed(1)),
        v: common_vendor.t(totalNutrition.value.carbohydrate.toFixed(1)),
        w: common_vendor.t(totalNutrition.value.fat.toFixed(1)),
        x: common_vendor.t(totalNutrition.value.calorie.toFixed(1)),
        y: common_vendor.t((totalPrice.value + deliveryFee.value).toFixed(2)),
        z: common_vendor.o(submitOrder),
        A: showAddressModal.value
      }, showAddressModal.value ? common_vendor.e({
        B: common_vendor.o(closeAddressModal),
        C: common_vendor.p({
          type: "right",
          size: "24"
        }),
        D: addressList.value.length > 0
      }, addressList.value.length > 0 ? {
        E: common_vendor.f(addressList.value, (item, index, i0) => {
          return common_vendor.e({
            a: common_vendor.t(item.userName),
            b: common_vendor.t(item.userPhone),
            c: item.isDefault === 1
          }, item.isDefault === 1 ? {} : {}, {
            d: common_vendor.t(item.province),
            e: common_vendor.t(item.city),
            f: common_vendor.t(item.district),
            g: common_vendor.t(item.detailAddress),
            h: item.id,
            i: common_vendor.o(($event) => selectAddress(item), item.id)
          });
        })
      } : {
        F: common_vendor.o(navigateToAddAddress)
      }) : {});
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/settlement/settlement.js.map
