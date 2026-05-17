<template>
	
  <view style="display: flex; flex-direction: column; height: 100vh; background-color: #f5f5f5; overflow: hidden;">
	  <!-- 顶部导航栏 -->
	  <view style="height: 70px; background-color: #263978; color: white; display: flex; align-items: center; font-size: 16px; font-weight: bold; flex-shrink: 0;">
	    <view style="flex: 1; text-align: center;padding-top: 30px;">
	      我的订单
	    </view>
	  </view>
    <!-- 订单列表 -->
    <view style="background-color: #f5f5f5; flex: 1; overflow-y: auto; padding: 15px;">
      <!-- 加载中状态 -->
      <view v-if="loading" style="display: flex; justify-content: center; align-items: center; height: 200px;">
        <text style="font-size: 14px; color: #666;">加载中...</text>
      </view>
      <view v-else-if="orders.length === 0" style="display: flex; flex-direction: column; justify-content: center; align-items: center; height: 200px;">
        <text style="font-size: 14px; color: #999; margin-bottom: 10px;">暂无订单</text>
        <view style="background-color: #263978; color: white; font-size: 12px; padding: 6px 12px; border-radius: 16px;" @click="navigateToHome">
          去下单
        </view>
      </view>

      <!-- 订单列表 -->
      <view v-else>
        <view v-for="order in orders" :key="order.id" style="background-color: white; margin-bottom: 15px; padding: 15px; border-radius: 8px;" @click="showOrderDetail(order.id)">
          <view style="display: flex; justify-content: space-between; align-items: center; padding: 12px 0; border-bottom: 1px solid #f0f0f0;">
            <text style="font-size: 14px; color: #333; font-weight: bold;">订单号: {{ order.id }}</text>
            <text style="font-size: 12px; color: #666;">{{ formatDate(order.startTime) }}</text>
          </view>
          <view style="padding: 12px 0; border-bottom: 1px solid #f0f0f0;">
            <text style="font-size: 14px; color: #333;">配送地址: {{ order.userAddress }}</text>
          </view>
          <view style="display: flex; justify-content: space-between; align-items: center; padding: 12px 0;">
            <text style="font-size: 14px; color: #ff6b6b; font-weight: bold;">¥{{ parseFloat(order.orderPrice).toFixed(2) }}</text>
            <text :style="{ fontSize: '12px', color: getStatusColor(order.status) }">
              {{ getStatusText(order.status) }}
            </text>
          </view>
        </view>
      </view>
    </view>


    <!-- 订单详情弹窗 -->
    <view v-if="showDetailModal" style="position: fixed; top: 0; left: 0; right: 0; bottom: 0; background-color: rgba(0, 0, 0, 0.5); display: flex; justify-content: center; align-items: center; z-index: 999;">
      <view style="background-color: white; width: 85%; height: 70%; border-radius: 12px; display: flex; flex-direction: column; overflow: hidden; box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);">
        <!-- 弹窗顶部 -->
        <view style="height: 45px; background-color: #263978; color: white; display: flex; align-items: center; font-size: 16px; font-weight: bold;">
          <view style="width: 40px; padding-left: 15px;" @click="closeDetailModal">
            <text style="font-size: 18px;">×</text>
          </view>
          <view style="flex: 1; text-align: center;">
            订单详情
          </view>
          <view style="width: 40px;"></view>
        </view>
        <view style="flex: 1; padding: 10px; overflow: hidden;">
          <!-- 加载中状态 -->
          <view v-if="detailLoading" style="display: flex; justify-content: center; align-items: center; height: 100%;">
            <text style="font-size: 14px; color: #666;">加载中...</text>
          </view>
    
          <!-- 无数据状态 -->
          <view v-else-if="orderDetails.length === 0" style="display: flex; flex-direction: column; justify-content: center; align-items: center; height: 100%;">
            <text style="font-size: 14px; color: #999; margin-bottom: 10px;">暂无订单详情</text>
          </view>
    
          <!-- 订单详情 -->
          <view v-else style="height: 100%; display: flex; flex-direction: column;">
            <view style="background-color: white; padding: 12px; border-radius: 8px; margin-bottom: 10px;">
              <view style="display: flex; justify-content: space-between; align-items: center; padding: 8px 0; border-bottom: 1px solid #f0f0f0;">
                <text style="font-size: 14px; color: #333; font-weight: bold;">订单号: {{ currentOrder.id }}</text>
                <view style="display: flex; align-items: center;">
                  <text :style="{ fontSize: 12, color: getStatusColor(currentOrder.status), backgroundColor: getStatusColor(currentOrder.status) + '20', padding: '3px 6px', borderRadius: '10px', fontWeight: 'bold' }">
                    {{ getStatusText(currentOrder.status) }}
                  </text>
                </view>
              </view>
              <view style="padding: 5px 0; border-bottom: 1px solid #f0f0f0;">
                <text style="font-size: 13px; color: #333;">配送地址: {{ currentOrder.userAddress }}</text>
              </view>
              <view style="padding: 5px 0; border-bottom: 1px solid #f0f0f0;">
                <text style="font-size: 13px; color: #333;">下单时间: {{ formatDate(currentOrder.startTime) }}</text>
              </view>
              <view style="padding: 5px 0;">
                <text style="font-size: 13px; color: #333;">联系电话: {{ currentOrder.userPhone }}</text>
              </view>
            </view>
    
            <!-- 菜品列表 -->
            <view style="background-color: white; padding: 12px; border-radius: 5px; flex: 2; overflow: hidden; margin-bottom: 10px;">
              <text style="font-size: 14px; color: #333; font-weight: bold; margin-bottom: 10px; display: block; padding-bottom: 5px; border-bottom: 1px solid #f0f0f0;">菜品详情</text>
              
              <!-- 菜品列表滚动容器 -->
              <view style="height: calc(100% - 30px); overflow-y: auto;">
                <view v-for="detail in orderDetails" :key="detail.id" style="padding: 10px 0; border-bottom: 1px solid #f0f0f0;">
                  <view style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px;">
                    <view style="flex: 1;">
                      <text style="font-size: 13px; color: #333; display: block; margin-bottom: 4px; font-weight: 500;">{{ detail.dishName }}</text>
                      <text style="font-size: 12px; color: #666; margin-right: 10px;">{{ detail.specName }}</text>
                      <text style="font-size: 12px; color: #666;">x{{ detail.quantity }}</text>
                    </view>
                    <view style="text-align: right;">
                      <text style="font-size: 13px; color: #ff6b6b; font-weight: bold;">¥{{ parseFloat(detail.totalPrice).toFixed(2) }}</text>
                    </view>
                  </view>
                  <view style="font-size: 11px; color: #666; padding: 6px 8px; background-color: #f9f9f9; border-radius: 4px;">
                    <view style="display: flex; align-items: center; margin-bottom: 4px;">
                      <text style="width: 50px; flex-shrink: 0;">蛋白质:</text>
                      <text>{{ ((detail.protein || 0) * detail.quantity).toFixed(1) }}g</text>
                    </view>
                    <view style="display: flex; align-items: center; margin-bottom: 4px;">
                      <text style="width: 50px; flex-shrink: 0;">碳水:</text>
                      <text>{{ ((detail.carbohydrate || 0) * detail.quantity).toFixed(1) }}g</text>
                    </view>
                    <view style="display: flex; align-items: center; margin-bottom: 4px;">
                      <text style="width: 50px; flex-shrink: 0;">脂肪:</text>
                      <text>{{ ((detail.fat || 0) * detail.quantity).toFixed(1) }}g</text>
                    </view>
                    <view style="display: flex; align-items: center;">
                      <text style="width: 50px; flex-shrink: 0;">卡路里:</text>
                      <text>{{ ((detail.calorie || 0) * detail.quantity).toFixed(1) }}kcal</text>
                    </view>
                  </view>
                </view>
              </view>
            </view>
    
            <!-- 配送员信息 -->
            <view v-if="currentOrder.employeeId" style="background-color: white; padding-right:12px;padding-left: 12px; border-radius: 8px;">
              <view style="display: flex; justify-content: space-between; align-items: center; padding: 4px 0;">
                <text style="font-size: 13px; color: #333;">配送员: {{ currentOrder.employeeName }}</text>
                <text style="font-size: 13px; color: #333;">电话：{{ currentOrder.employeePhone }}</text>
              </view>
            </view>
    
            <!-- 订单总价 -->
            <view style="background-color: white; padding-right: 12px;padding-left: 12px; border-radius: 8px;">
              <view style="display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-top: 1px solid #f0f0f0; margin-top: 5px;">
                <text style="font-size: 14px; color: #333; font-weight: bold;">订单总价</text>
                <text style="font-size: 16px; color: #ff6b6b; font-weight: bold;">¥{{ parseFloat(currentOrder.orderPrice).toFixed(2) }}</text>
              </view>
            </view>
          </view>
        </view>
      </view>
    </view>
		
	</view>
</template>

<script setup>
  import { ref, onMounted } from 'vue';
  import { onTabItemTap } from '@dcloudio/uni-app';
  import request from '@/utils/request';

  // 状态管理
  const loading = ref(false);
  const orders = ref([]);
  const userInfo = ref({});
  
  // 订单详情弹窗状态
  const showDetailModal = ref(false);
  const detailLoading = ref(false);
  const currentOrderId = ref(null);
  const currentOrder = ref({});
  const orderDetails = ref([]);

  // 页面加载时获取用户订单
  onMounted(() => {
    // 获取当前登录用户信息
    const storedUserInfo = uni.getStorageSync('userInfo');
    if (storedUserInfo) {
      userInfo.value = storedUserInfo;
      // 获取用户订单
      getOrders();
    } else {
      // 未登录状态，显示提示
      uni.showToast({
        title: '请先登录',
        icon: 'none'
      });
      // 跳转到登录页面
      setTimeout(() => {
        uni.switchTab({
          url: '/pages/user/user'
        });
      }, 1500);
    }
  });
  
  onTabItemTap(() => {
    // 只有用户已登录时才刷新
    if (userInfo.value.id) {
      getOrders();
    }
  });
  

  // 获取用户订单
  async function getOrders() {
    loading.value = true;
    try {
      const userId = userInfo.value.id;
      
      const res = await request.get('/order/selectAll', {
        userId: userId
      });
      
      if (res.code === 1) {
        orders.value = res.data;
      } else {
        uni.showToast({
          title: res.msg || '获取订单失败',
          icon: 'none'
        });
      }
    } catch (error) {
      uni.showToast({
        title: '网络错误，请稍后重试',
        icon: 'none'
      });
    } finally {
      loading.value = false;
    }
  }

  // 显示订单详情弹窗
  function showOrderDetail(orderId) {
	getOrderDetail(orderId);
    currentOrderId.value = orderId;
    showDetailModal.value = true;
  }

  // 关闭订单详情弹窗
  function closeDetailModal() {
    showDetailModal.value = false;
    orderDetails.value = [];
    currentOrder.value = {};
  }

  // 获取订单详情
  async function getOrderDetail(orderId) {
    detailLoading.value = true;
    try {
      const orderRes = await request.get(`/order/selectById/${orderId}`);
      
      if (orderRes.code === 1) {
        currentOrder.value = orderRes.data;
      }
      
      const detailRes = await request.get(`/order/selectDetail/${orderId}`);
      
      if (detailRes.code === 1) {
        orderDetails.value = detailRes.data;
      } else {
        uni.showToast({
          title: detailRes.msg || '获取订单详情失败',
          icon: 'none'
        });
      }
    } catch (error) {
      uni.showToast({
        title: '网络错误，请稍后重试',
        icon: 'none'
      });
    } finally {
      detailLoading.value = false;
    }
  }

  // 跳转到首页
  function navigateToHome() {
    uni.switchTab({
      url: '/pages/index/index'
    });
  }

  // 格式化日期
  function formatDate(dateStr) {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${year}-${month}-${day} ${hours}:${minutes}`;
  }

  // 获取订单状态文本
  function getStatusText(status) {
    const statusMap = {
      '待支付': '待付款',
      '待配送': '待配送',
      '配送中': '配送中',
      '已完成': '已完成',
      '已取消': '已取消'
    };
    return statusMap[status] || status;
  }

  // 获取订单状态颜色
  function getStatusColor(status) {
    const colorMap = {
      '待支付': '#ff6b6b',
      '待配送': '#ff9800',
      '配送中': '#2196f3',
      '已完成': '#4caf50',
      '已取消': '#9e9e9e'
    };
    return colorMap[status] || '#666';
  }
</script>
