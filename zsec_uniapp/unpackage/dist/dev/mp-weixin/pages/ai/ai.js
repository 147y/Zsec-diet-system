"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const utils_request = require("../../utils/request.js");
const _sfc_main = {
  __name: "ai",
  setup(__props) {
    const messages = common_vendor.ref([]);
    const inputMessage = common_vendor.ref("");
    const loading = common_vendor.ref(false);
    const memoryId = common_vendor.ref(1);
    const userAvatar = common_vendor.ref("/static/DefaultUser.png");
    function sendMessage() {
      if (!inputMessage.value.trim() || loading.value)
        return;
      const userMessage = {
        isUser: true,
        content: inputMessage.value.trim(),
        time: getCurrentTime()
      };
      messages.value.push(userMessage);
      const message = inputMessage.value.trim();
      inputMessage.value = "";
      loading.value = true;
      if (messages.value.length === 1) {
        const storedUserInfo = common_vendor.index.getStorageSync("userInfo");
        if (storedUserInfo) {
          utils_request.request.get(`/user/selectById/${storedUserInfo.id}`).then((userRes) => {
            if (userRes.code === 1) {
              const userInfo = userRes.data;
              utils_request.request.get("/order/selectAll", { userId: storedUserInfo.id }).then((orderRes) => {
                let orderInfo = [];
                if (orderRes.code === 1) {
                  orderInfo = orderRes.data;
                }
                fetchOrderDetailsAndSend(orderInfo, userInfo, message);
              }).catch(() => {
                fetchAiResponse(message);
              });
            } else {
              fetchAiResponse(message);
            }
          }).catch(() => {
            fetchAiResponse(message);
          });
        } else {
          fetchAiResponse(message);
        }
      } else {
        fetchAiResponse(message);
      }
    }
    function fetchAiResponse(message) {
      const isWxMini = common_vendor.index.getSystemInfoSync().platform === "devtools" || common_vendor.index.getSystemInfoSync().platform === "ios" || common_vendor.index.getSystemInfoSync().platform === "android";
      if (isWxMini) {
        fetchWxSyncApi(message);
      } else {
        fetchSseApi(message);
      }
    }
    function fetchWxSyncApi(message) {
      let tempMessageIndex = messages.value.length;
      messages.value.push({
        isUser: false,
        content: "",
        time: ""
      });
      common_vendor.index.request({
        url: "http://localhost:9090/ai/chat/answer",
        // 后端同步接口地址，本地调试用这个
        method: "POST",
        header: {
          "content-type": "application/x-www-form-urlencoded"
        },
        data: {
          memoryId: memoryId.value,
          // 传memoryId
          message: encodeURIComponent(message)
          // 传递用户问题（含格式化的用户/订单信息）
        },
        success: (res) => {
          var _a;
          if (res.data && res.data.code === 1) {
            messages.value[tempMessageIndex].content = res.data.data;
          } else {
            messages.value[tempMessageIndex].content = ((_a = res.data) == null ? void 0 : _a.msg) || "AI回答失败，请稍后再试";
          }
          messages.value[tempMessageIndex].time = getCurrentTime();
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/ai/ai.vue:183", "小程序请求AI失败：", err);
          messages.value[tempMessageIndex].content = "网络错误，无法获取回答";
          messages.value[tempMessageIndex].time = getCurrentTime();
        },
        complete: () => {
          loading.value = false;
        }
      });
    }
    function fetchSseApi(message) {
      const url = `http://localhost:9090/ai/chat?memoryId=${memoryId.value}&message=${encodeURIComponent(message)}`;
      const eventSource = new EventSource(url);
      let aiMessage = "";
      let tempMessageIndex = messages.value.length;
      messages.value.push({
        isUser: false,
        content: "",
        time: ""
      });
      eventSource.onmessage = (event) => {
        aiMessage += event.data;
        messages.value[tempMessageIndex].content = aiMessage;
      };
      eventSource.onclose = () => {
        loading.value = false;
        messages.value[tempMessageIndex].time = getCurrentTime();
      };
      eventSource.onerror = (error) => {
        loading.value = false;
        common_vendor.index.__f__("error", "at pages/ai/ai.vue:226", "SSE 连接错误:", error);
        eventSource.close();
      };
    }
    function getCurrentTime() {
      const now = /* @__PURE__ */ new Date();
      const hours = now.getHours().toString().padStart(2, "0");
      const minutes = now.getMinutes().toString().padStart(2, "0");
      return `${hours}:${minutes}`;
    }
    function fetchOrderDetailsAndSend(orderInfo, userInfo, userMessage) {
      if (orderInfo.length === 0) {
        const formattedData = formatUserDataForAI(userInfo, []);
        const fullMessage = `${formattedData}

用户问题：${userMessage}`;
        fetchAiResponse(fullMessage);
        return;
      }
      const recentOrders = orderInfo.slice(0, 5);
      let completedOrders = 0;
      const orderDetailsMap = {};
      recentOrders.forEach((order) => {
        utils_request.request.get(`/order/selectDetail/${order.id}`).then((detailRes) => {
          if (detailRes.code === 1) {
            orderDetailsMap[order.id] = detailRes.data;
          }
          completedOrders++;
          if (completedOrders === recentOrders.length) {
            fetchDishDetailsAndSend(recentOrders, userInfo, orderDetailsMap, userMessage);
          }
        }).catch(() => {
          completedOrders++;
          if (completedOrders === recentOrders.length) {
            fetchDishDetailsAndSend(recentOrders, userInfo, orderDetailsMap, userMessage);
          }
        });
      });
    }
    function fetchDishDetailsAndSend(recentOrders, userInfo, orderDetailsMap, userMessage) {
      const dishDetailsMap = {};
      let completedDishes = 0;
      let totalDishes = 0;
      Object.values(orderDetailsMap).forEach((details) => {
        totalDishes += details.length;
      });
      if (totalDishes === 0) {
        const formattedData = formatUserDataForAI(userInfo, recentOrders, orderDetailsMap, dishDetailsMap);
        const fullMessage = `${formattedData}

用户问题：${userMessage}`;
        fetchAiResponse(fullMessage);
        return;
      }
      Object.values(orderDetailsMap).forEach((details) => {
        details.forEach((detail) => {
          utils_request.request.get(`/dish/selectById/${detail.dishId}`).then((dishRes) => {
            if (dishRes.code === 1) {
              dishDetailsMap[detail.dishId] = dishRes.data;
            }
            completedDishes++;
            if (completedDishes === totalDishes) {
              const formattedData = formatUserDataForAI(userInfo, recentOrders, orderDetailsMap, dishDetailsMap);
              const fullMessage = `${formattedData}

用户问题：${userMessage}`;
              fetchAiResponse(fullMessage);
            }
          }).catch(() => {
            completedDishes++;
            if (completedDishes === totalDishes) {
              const formattedData = formatUserDataForAI(userInfo, recentOrders, orderDetailsMap, dishDetailsMap);
              const fullMessage = `${formattedData}

用户问题：${userMessage}`;
              fetchAiResponse(fullMessage);
            }
          });
        });
      });
    }
    function formatUserDataForAI(userInfo, orderInfo, orderDetailsMap = {}, dishDetailsMap = {}) {
      let dataText = `用户基本信息：
`;
      dataText += `姓名：${userInfo.userName || "未知"}
`;
      dataText += `性别：${userInfo.sex || "未知"}
`;
      dataText += `身高：${userInfo.height || "未知"}cm
`;
      dataText += `体重：${userInfo.weight || "未知"}kg
`;
      dataText += `健康目标：${userInfo.goal || "未知"}
`;
      dataText += `口味偏好：${userInfo.taste || "未知"}
`;
      dataText += `忌口：${userInfo.taboo || "无"}

`;
      dataText += `近期订单信息：
`;
      if (orderInfo.length > 0) {
        orderInfo.forEach((order, index) => {
          dataText += `订单${index + 1}：
`;
          dataText += `日期：${order.startTime || "未知"}
`;
          dataText += `总金额：¥${order.orderPrice || "0"}
`;
          const details = orderDetailsMap[order.id] || [];
          if (details.length > 0) {
            dataText += `菜品明细：
`;
            details.forEach((detail) => {
              dataText += `  - ${detail.dishName} x${detail.quantity} (¥${detail.unitPrice})`;
              const dishInfo = dishDetailsMap[detail.dishId];
              if (dishInfo) {
                dataText += `
    营养成分：`;
                if (dishInfo.calorie)
                  dataText += ` 卡路里${dishInfo.calorie}kcal`;
                if (dishInfo.protein)
                  dataText += ` 蛋白质${dishInfo.protein}g`;
                if (dishInfo.carbohydrate)
                  dataText += ` 碳水${dishInfo.carbohydrate}g`;
                if (dishInfo.fat)
                  dataText += ` 脂肪${dishInfo.fat}g`;
                if (dishInfo.taste)
                  dataText += ` 口味：${dishInfo.taste}`;
                if (dishInfo.taboo)
                  dataText += ` 忌口：${dishInfo.taboo}`;
              }
              dataText += `
`;
            });
          }
          dataText += `
`;
        });
      } else {
        dataText += `暂无订单信息
`;
      }
      dataText += `请基于以上信息，为用户提供个性化的健康饮食建议和分析。`;
      return dataText;
    }
    common_vendor.onMounted(() => {
      const storedUserInfo = common_vendor.index.getStorageSync("userInfo");
      if (storedUserInfo) {
        if (storedUserInfo.userImg) {
          userAvatar.value = storedUserInfo.userImg;
        }
        memoryId.value = storedUserInfo.id;
      }
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_vendor.f(messages.value, (msg, index, i0) => {
          return common_vendor.e({
            a: !msg.isUser
          }, !msg.isUser ? {
            b: common_assets._imports_0$2
          } : {}, {
            c: msg.isUser
          }, msg.isUser ? {
            d: common_vendor.t(msg.content)
          } : {
            e: common_vendor.t(msg.content)
          }, {
            f: common_vendor.t(msg.time),
            g: msg.isUser ? "right" : "left",
            h: msg.isUser ? "flex-end" : "flex-start",
            i: msg.isUser
          }, msg.isUser ? {
            j: userAvatar.value
          } : {}, {
            k: index,
            l: msg.isUser ? "flex-end" : "flex-start"
          });
        }),
        b: loading.value
      }, loading.value ? {} : {}, {
        c: loading.value,
        d: inputMessage.value,
        e: common_vendor.o(($event) => inputMessage.value = $event.detail.value),
        f: common_vendor.o(sendMessage),
        g: !inputMessage.value.trim() || loading.value
      });
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/ai/ai.js.map
