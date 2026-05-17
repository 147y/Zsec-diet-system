<template>
  <view style="display: flex; flex-direction: column; height: 100vh; background-color: #f5f5f5; overflow: hidden;">
    <!-- 顶部导航栏 -->
    <view style="height: 70px; background-color: #263978; color: white; display: flex; align-items: center; font-size: 16px; font-weight: bold; flex-shrink: 0;">
      <view style="flex: 1; text-align: center; padding-top: 30px;">
        健康助手
      </view>
    </view>

    <!-- 聊天消息区域 -->
    <view style="flex: 1; padding: 20px; display: flex; flex-direction: column; gap: 15px; overflow-y: auto;">
      <!-- 系统消息 -->
      <view style="display: flex; justify-content: center;">
        <text style="font-size: 12px; color: #999; background-color: #e9e9e9; padding: 5px 10px; border-radius: 10px;">
          您好！我是您的健康助手，请问有什么可以帮助您？
        </text>
      </view>

      <view v-for="(msg, index) in messages" :key="index" :style="{
        'display': 'flex',
        'align-items': 'flex-end',
        'gap': '10px',
        'justify-content': msg.isUser ? 'flex-end' : 'flex-start'
      }">
        <image v-if="!msg.isUser" src="/static/robot.png" style="width: 36px; height: 36px; border-radius: 50%; object-fit: cover;" mode="aspectFill" />

        <view :style="{
          'max-width': '85%',
          'display': 'flex',
          'flex-direction': 'column',
          'align-items': msg.isUser ? 'flex-end' : 'flex-start'
        }">
          <view v-if="msg.isUser" style="background-color: #263978; color: white; padding: 10px; border-radius: 12px 12px 0 12px; word-wrap: break-word; font-size: 13px;">
            {{ msg.content }}
          </view>
          <view v-else style="background-color: white; color: #333; padding: 10px; border-radius: 12px 12px 12px 0; word-wrap: break-word; box-shadow: 0 1px 2px rgba(0,0,0,0.1); font-size: 13px;">
            {{ msg.content }}
          </view>
          <view :style="{
            'font-size': '10px',
            'color': '#999',
            'margin-top': '5px',
            'text-align': msg.isUser ? 'right' : 'left'
          }">
            {{ msg.time }}
          </view>
        </view>
        <image v-if="msg.isUser" :src="userAvatar" style="width: 36px; height: 36px; border-radius: 50%; object-fit: cover;" mode="aspectFill" />
      </view>
      <view v-if="loading" style="display: flex; justify-content: flex-start;">
        <view style="color: #838383; font-size: 13px;">
          <text>正在思考...</text>
        </view>
      </view>
    </view>

    <!-- 输入区域 -->
    <view style="background-color: white; padding: 10px 20px; border-top: 1px solid #e0e0e0; flex-shrink: 0;">
      <view style="display: flex; align-items: center;gap:10px">
        <input 
          type="text" 
          v-model="inputMessage" 
          placeholder="请输入您的问题..." 
          style="flex: 1; padding: 8px; border: 1px solid #ddd; border-radius: 20px; font-size: 14px;"
          :disabled="loading"
        />
        <button 
          style="background-color: #263978; color: white; padding: 2px 15px; border-radius: 15px; font-size: 10px;"
          @click="sendMessage"
          :disabled="!inputMessage.trim() || loading"
        >
          发送
        </button>
      </view>
    </view>
  </view>
</template>

<script setup>
  import { ref, onMounted } from 'vue';
  import request from '@/utils/request';

  const messages = ref([]);
  const inputMessage = ref('');
  const loading = ref(false);
  const memoryId = ref(1); // 暂时使用固定值，后续可根据用户登录状态获取
  const userAvatar = ref('/static/DefaultUser.png'); // 默认头像

  function sendMessage() {
    if (!inputMessage.value.trim() || loading.value) return;

    // 添加用户消息
    const userMessage = {
      isUser: true,
      content: inputMessage.value.trim(),
      time: getCurrentTime()
    };
    messages.value.push(userMessage);

    // 清空输入框
    const message = inputMessage.value.trim();
    inputMessage.value = '';

    // 显示加载状态
    loading.value = true;

    // 检查是否是第一次发送消息
    if (messages.value.length === 1) {
      const storedUserInfo = uni.getStorageSync('userInfo');
      if (storedUserInfo) {
        request.get(`/user/selectById/${storedUserInfo.id}`).then(userRes => {
          if (userRes.code === 1) {
            const userInfo = userRes.data;
            
            request.get('/order/selectAll', { userId: storedUserInfo.id }).then(orderRes => {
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

  // 入口）
function fetchAiResponse(message) {
  // uniapp判断微信小程序环境（开发者工具/真机iOS/Android都适配）
  const isWxMini = uni.getSystemInfoSync().platform === 'devtools' || uni.getSystemInfoSync().platform === 'ios' || uni.getSystemInfoSync().platform === 'android';
  if (isWxMini) {
    fetchWxSyncApi(message); // 小程序：调用新增的同步接口
  } else {
    fetchSseApi(message);    // 其他端：走原来的SSE流式接口
  }
}

// 微信小程序接口
function fetchWxSyncApi(message) {
  let tempMessageIndex = messages.value.length;
  // 先加空的AI消息占位（和原有SSE逻辑一致的UI展示）
  messages.value.push({
    isUser: false,
    content: '',
    time: ''
  });
  // 发起POST请求调用同步接口
  uni.request({
    url: 'http://localhost:9090/ai/chat/answer', // 后端同步接口地址，本地调试用这个
    method: 'POST',
    header: {
      'content-type': 'application/x-www-form-urlencoded', 
    },
    data: {
      memoryId: memoryId.value, // 传memoryId
      message: encodeURIComponent(message)// 传递用户问题（含格式化的用户/订单信息）
    },
    success: (res) => {
      if (res.data && res.data.code === 1) {
        // 成功：赋值AI完整回答
        messages.value[tempMessageIndex].content = res.data.data;
      } else {
        // 失败：显示错误信息
        messages.value[tempMessageIndex].content = res.data?.msg || 'AI回答失败，请稍后再试';
      }
      // 赋值时间
      messages.value[tempMessageIndex].time = getCurrentTime();
    },
    fail: (err) => {
      // 网络错误
      console.error('小程序请求AI失败：', err);
      messages.value[tempMessageIndex].content = '网络错误，无法获取回答';
      messages.value[tempMessageIndex].time = getCurrentTime();
    },
    complete: () => {
      // 关闭加载状态
      loading.value = false;
    }
  });
}

// SSE流式接口逻辑
function fetchSseApi(message) {
  const url = `http://localhost:9090/ai/chat?memoryId=${memoryId.value}&message=${encodeURIComponent(message)}`;
  
  // 使用 EventSource 接收 SSE 流
  const eventSource = new EventSource(url);
  
  let aiMessage = '';
  let tempMessageIndex = messages.value.length;
  
  // 添加临时消息
  messages.value.push({
    isUser: false,
    content: '',
    time: ''
  });

  // 接收消息块
  eventSource.onmessage = (event) => {
    aiMessage += event.data;
    messages.value[tempMessageIndex].content = aiMessage;
  };

  // 连接关闭
  eventSource.onclose = () => {
    loading.value = false;
    messages.value[tempMessageIndex].time = getCurrentTime();
  };

  // 连接错误
  eventSource.onerror = (error) => {
    loading.value = false;
    console.error('SSE 连接错误:', error);
    eventSource.close();
  };
}



  // 获取当前时间
  function getCurrentTime() {
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  }

  // 获取用户信息、订单信息和菜品信息
  function fetchUserAndOrderData(userId) {
    // 1. 获取用户基本信息
    uni.request({
      url: `http://localhost:9090/user/selectById/${userId}`,
      method: 'GET',
      success: (userRes) => {
        if (userRes.data.code === 1) {
          const userInfo = userRes.data.data;
          
          // 2. 获取用户订单信息
          uni.request({
            url: `http://localhost:9090/orderMain/selectByUserId/${userId}`,
            method: 'GET',
            success: (orderRes) => {
              let orderInfo = [];
              if (orderRes.data.code === 1) {
                orderInfo = orderRes.data.data;
              }
              
              // 3. 格式化数据并发送给AI
              const formattedData = formatUserDataForAI(userInfo, orderInfo);
              sendInitialDataToAI(formattedData);
            }
          });
        }
      }
    });
  }

  // 获取订单详情并发送给AI
  function fetchOrderDetailsAndSend(orderInfo, userInfo, userMessage) {
    if (orderInfo.length === 0) {
      const formattedData = formatUserDataForAI(userInfo, []);
      const fullMessage = `${formattedData}\n\n用户问题：${userMessage}`;
      fetchAiResponse(fullMessage);
      return;
    }

    const recentOrders = orderInfo.slice(0, 5);
    let completedOrders = 0;
    const orderDetailsMap = {};

    recentOrders.forEach((order) => {
      request.get(`/order/selectDetail/${order.id}`).then(detailRes => {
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

  // 获取菜品详细信息并发送给AI
  function fetchDishDetailsAndSend(recentOrders, userInfo, orderDetailsMap, userMessage) {
    const dishDetailsMap = {};
    let completedDishes = 0;
    let totalDishes = 0;

    Object.values(orderDetailsMap).forEach(details => {
      totalDishes += details.length;
    });

    if (totalDishes === 0) {
      const formattedData = formatUserDataForAI(userInfo, recentOrders, orderDetailsMap, dishDetailsMap);
      const fullMessage = `${formattedData}\n\n用户问题：${userMessage}`;
      fetchAiResponse(fullMessage);
      return;
    }

    Object.values(orderDetailsMap).forEach(details => {
      details.forEach((detail) => {
        request.get(`/dish/selectById/${detail.dishId}`).then(dishRes => {
          if (dishRes.code === 1) {
            dishDetailsMap[detail.dishId] = dishRes.data;
          }
          completedDishes++;
          
          if (completedDishes === totalDishes) {
            const formattedData = formatUserDataForAI(userInfo, recentOrders, orderDetailsMap, dishDetailsMap);
            const fullMessage = `${formattedData}\n\n用户问题：${userMessage}`;
            fetchAiResponse(fullMessage);
          }
        }).catch(() => {
          completedDishes++;
          if (completedDishes === totalDishes) {
            const formattedData = formatUserDataForAI(userInfo, recentOrders, orderDetailsMap, dishDetailsMap);
            const fullMessage = `${formattedData}\n\n用户问题：${userMessage}`;
            fetchAiResponse(fullMessage);
          }
        });
      });
    });
  }

  // 格式化用户数据为AI可理解的文本
  function formatUserDataForAI(userInfo, orderInfo, orderDetailsMap = {}, dishDetailsMap = {}) {
    let dataText = `用户基本信息：\n`;
    dataText += `姓名：${userInfo.userName || '未知'}\n`;
    dataText += `性别：${userInfo.sex || '未知'}\n`;
    dataText += `身高：${userInfo.height || '未知'}cm\n`;
    dataText += `体重：${userInfo.weight || '未知'}kg\n`;
    dataText += `健康目标：${userInfo.goal || '未知'}\n`;
    dataText += `口味偏好：${userInfo.taste || '未知'}\n`;
    dataText += `忌口：${userInfo.taboo || '无'}\n\n`;
    
    dataText += `近期订单信息：\n`;
    if (orderInfo.length > 0) {
      orderInfo.forEach((order, index) => {
        dataText += `订单${index + 1}：\n`;
        dataText += `日期：${order.startTime || '未知'}\n`;
        dataText += `总金额：¥${order.orderPrice || '0'}\n`;
        
        // 添加订单详情（菜品信息）
        const details = orderDetailsMap[order.id] || [];
        if (details.length > 0) {
          dataText += `菜品明细：\n`;
          details.forEach((detail) => {
            dataText += `  - ${detail.dishName} x${detail.quantity} (¥${detail.unitPrice})`;
            
            // 添加菜品详细信息（营养成分）
            const dishInfo = dishDetailsMap[detail.dishId];
            if (dishInfo) {
              dataText += `\n    营养成分：`;
              if (dishInfo.calorie) dataText += ` 卡路里${dishInfo.calorie}kcal`;
              if (dishInfo.protein) dataText += ` 蛋白质${dishInfo.protein}g`;
              if (dishInfo.carbohydrate) dataText += ` 碳水${dishInfo.carbohydrate}g`;
              if (dishInfo.fat) dataText += ` 脂肪${dishInfo.fat}g`;
              if (dishInfo.taste) dataText += ` 口味：${dishInfo.taste}`;
              if (dishInfo.taboo) dataText += ` 忌口：${dishInfo.taboo}`;
            }
            dataText += `\n`;
          });
        }
        dataText += `\n`;
      });
    } else {
      dataText += `暂无订单信息\n`;
    }
    
    dataText += `请基于以上信息，为用户提供个性化的健康饮食建议和分析。`;
    
    return dataText;
  }

  // 发送初始数据给AI
  function sendInitialDataToAI(data) {
    // 显示加载状态
    loading.value = true;
    
    // 调用后端AI接口
    const url = `http://localhost:9090/ai/chat?memoryId=${memoryId.value}&message=${encodeURIComponent(data)}`;
    
    // 使用EventSource接收SSE流
    const eventSource = new EventSource(url);
    
    let aiMessage = '';
    let tempMessageIndex = messages.value.length;
    
    // 添加临时消息
    messages.value.push({
      isUser: false,
      content: '',
      time: ''
    });
    
    // 接收消息块
    eventSource.onmessage = (event) => {
      aiMessage += event.data;
      messages.value[tempMessageIndex].content = aiMessage;
    };
    
    // 连接关闭
    eventSource.onclose = () => {
      loading.value = false;
      messages.value[tempMessageIndex].time = getCurrentTime();
    };
    
    // 连接错误
    eventSource.onerror = (error) => {
      loading.value = false;
      console.error('SSE连接错误:', error);
      eventSource.close();
    };
  }

  // 页面加载时的初始化
  onMounted(() => {
    // 从本地存储中获取用户信息，包括头像
    const storedUserInfo = uni.getStorageSync('userInfo');
    if (storedUserInfo) {
      // 更新用户头像
      if (storedUserInfo.userImg) {
        userAvatar.value = storedUserInfo.userImg;
      }
      // 更新memoryId为用户真实ID
      memoryId.value = storedUserInfo.id;
    }
  });
</script>

<style>
 
 
</style>
