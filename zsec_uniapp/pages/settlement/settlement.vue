<template>
  <view style="display: flex; flex-direction: column; min-height: 93vh; background-color: #f5f5f5; padding-bottom: 105px;">
    <!-- 顶部导航栏 -->
    <view style="height: 70px; background-color: #263978; color: white; display: flex; align-items: center; font-size: 16px; font-weight: bold; position: sticky; top: 0; z-index: 100;">
      <view style="width: 50px; padding-left: 15px;" @click="navigateBack">
        <text style="font-size: 18px;">←</text>
      </view>
      <view style="flex: 1; text-align: center;padding-top: 30px;">
        确认订单
      </view>
      <view style="width: 50px;"></view>
    </view>

    <!-- 收货地址 -->
    <view style="background-color: white; margin: 10px 0; padding: 15px;" @click="showAddressList">
      <view v-if="selectedAddress" style="display: flex; justify-content: space-between; align-items: center;">
        <view style="flex: 1;">
          <view style="display: flex; align-items: center; margin-bottom: 8px;">
            <text style="font-size: 15px; font-weight: bold; color: #333;">{{ selectedAddress.userName }}</text>
            <text style="font-size: 13px; color: #666; margin-left: 10px;">{{ selectedAddress.userPhone }}</text>
            <text v-if="selectedAddress.isDefault === 1" style="font-size: 11px; background-color: #263978; color: white; padding: 2px 6px; border-radius: 3px; margin-left: 8px;">默认</text>
          </view>
          <text style="font-size: 13px; color: #666;">{{ selectedAddress.province }}{{ selectedAddress.city }}{{ selectedAddress.district }}{{ selectedAddress.detailAddress }}</text>
        </view>
        <uni-icons type="right" size="14"></uni-icons>
      </view>
      <view v-else style="display: flex; justify-content: space-between; align-items: center; padding: 10px 0;">
        <text style="font-size: 14px; color: #666;">请选择收货地址</text>
        <uni-icons type="right" size="14"></uni-icons>
      </view>
    </view>

    <!-- 商品清单 -->
    <view style="background-color: white; margin: 10px 0; padding: 15px;">
      <text style="font-size: 15px; font-weight: bold; color: #333; margin-bottom: 15px; display: block;">商品清单</text>
      <view v-if="cart.length > 0">
        <view v-for="(item, index) in cart" :key="index" style="display: flex; margin-bottom: 15px; padding-bottom: 15px; border-bottom: 1px solid #f0f0f0;">
				<image :src="item.imgUrl || 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=delicious%20food%20dish&image_size=square'" style="width: 70px; height: 70px; border-radius: 8px;" mode="aspectFill"></image>
				<view style="flex: 1; margin-left: 10px; display: flex; flex-direction: column;">
					<!-- 菜名、规格和营养数据 -->
					<view style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 5px;">
						<view style="flex: 1; margin-right: 10px;">
							<text style="font-size: 14px; color: #333; display: block; margin-bottom: 3px;">{{ item.name }}</text>
							<text style="font-size: 12px; color: #999; display: block;">{{ item.spec }}</text>
						</view>
						<!-- 营养数据 -->
						<view style="font-size: 10px; color: #666; text-align: right;">
							<view style="margin-bottom: 3px;">蛋白质: {{ ((item.protein || 0) * item.quantity).toFixed(1) }}g 碳水: {{ ((item.carbohydrate || 0) * item.quantity).toFixed(1) }}g</view>
							<view>脂肪: {{ ((item.fat || 0) * item.quantity).toFixed(1) }}g 卡路里: {{ ((item.calorie || 0) * item.quantity).toFixed(1) }}kcal</view>
						</view>
					</view>
					<!-- 价格和数量 -->
					<view style="display: flex; justify-content: space-between; align-items: center;">
						<text style="font-size: 14px; font-weight: bold; color: #ff6b6b;">¥{{ item.price.toFixed(2) }}</text>
						<text style="font-size: 13px; color: #666;">x{{ item.quantity }}</text>
					</view>
				</view>
			</view>
      </view>
      <view v-else style="display: flex; justify-content: center; padding: 20px 0; color: #999;">
        购物车为空
      </view>
    </view>

    <!-- 订单备注 -->
    <view style="background-color: white; margin: 10px 0; padding: 15px;">
      <text style="font-size: 14px; color: #333; margin-bottom: 10px; display: block;">订单备注</text>
      <input type="text" style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 6px; font-size: 14px;" placeholder="请输入备注信息" v-model="orderRemark" />
    </view>

    <!-- 价格明细 -->
    <view style="background-color: white; margin: 10px 0; padding: 15px;">
      <text style="font-size: 15px; font-weight: bold; color: #333; margin-bottom: 15px; display: block;">价格明细</text>
      <view style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
        <text style="font-size: 14px; color: #666;">商品总价</text>
        <text style="font-size: 14px; color: #333;">¥{{ totalPrice.toFixed(2) }}</text>
      </view>
      <view style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
        <text style="font-size: 14px; color: #666;">配送费</text>
        <text style="font-size: 14px; color: #333;">¥{{ deliveryFee.toFixed(2) }}</text>
      </view>
      <view style="display: flex; justify-content: space-between; align-items: center; margin-top: 15px; padding-top: 15px; border-top: 1px solid #f0f0f0;">
        <text style="font-size: 15px; font-weight: bold; color: #333;">实付金额</text>
        <text style="font-size: 16px; font-weight: bold; color: #ff6b6b;">¥{{ (totalPrice + deliveryFee).toFixed(2) }}</text>
      </view>
    </view>

    <!-- 营养明细固定栏 -->
    <view style="height: 45px; background-color: #fff; border-top: 1px solid #eee; display: flex; align-items: center; padding: 0 15px; position: fixed; bottom: 60px; left: 0; right: 0; z-index: 998;">
      <view style="flex: 1; font-size: 12px; color: #666; display: flex; flex-wrap: wrap; gap: 12px;">
        <text>蛋白质: {{ totalNutrition.protein.toFixed(1) }}g</text>
        <text>碳水: {{ totalNutrition.carbohydrate.toFixed(1) }}g</text>
        <text>脂肪: {{ totalNutrition.fat.toFixed(1) }}g</text>
        <text style="font-weight: bold;">卡路里: {{ totalNutrition.calorie.toFixed(1) }}kcal</text>
      </view>
    </view>

    <!-- 底部结算栏 -->
    <view style="height: 60px; background-color: #fff; border-top: 1px solid #eee; display: flex; align-items: center; justify-content: space-between; padding: 0 15px; position: fixed; bottom: 0; left: 0; right: 0; z-index: 999;">
      <view style="display: flex; align-items: center;">
        <text style="font-size: 14px; color: #333;">合计：</text>
        <text style="font-size: 16px; font-weight: bold; color: #ff6b6b;">¥{{ (totalPrice + deliveryFee).toFixed(2) }}</text>
      </view>
      <view style="background-color: #FF6B6B; color: white; font-size: 14px; padding: 8px 24px; border-radius: 20px; font-weight: bold;" @click="submitOrder">
        提交订单
      </view>
    </view>

    <!-- 地址选择弹窗 -->
    <view v-if="showAddressModal" style="position: fixed; top: 0; left: 0; right: 0; bottom: 0; background-color: rgba(0, 0, 0, 0.5); display: flex; justify-content: center; align-items: flex-end; z-index: 1000;">
      <view style="background-color: white; width: 100%; max-height: 80vh; border-top-left-radius: 20px; border-top-right-radius: 20px; padding: 20px; overflow-y: auto;">
        <!-- 弹窗头部 -->
        <view style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
          <text style="font-size: 18px; font-weight: bold; color: #333;">选择地址</text>
          <uni-icons type="right" size="24" @click="closeAddressModal"></uni-icons>
        </view>

        <!-- 地址列表 -->
        <view v-if="addressList.length > 0">
          <view v-for="(item, index) in addressList" :key="item.id" 
                style="background-color: #f9f9f9; padding: 15px; margin-bottom: 10px; border-radius: 8px; border: 1px solid #e0e0e0;" 
                @click="selectAddress(item)">
            <view style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px;">
              <view style="flex: 1;">
                <view style="display: flex; align-items: center; margin-bottom: 5px;">
                  <text style="font-size: 15px; font-weight: bold; color: #333;">{{ item.userName }}</text>
                  <text style="font-size: 13px; color: #666; margin-left: 10px;">{{ item.userPhone }}</text>
                  <text v-if="item.isDefault === 1" style="font-size: 11px; background-color: #263978; color: white; padding: 2px 6px; border-radius: 3px; margin-left: 8px;">默认</text>
                </view>
                <text style="font-size: 13px; color: #666;">{{ item.province }}{{ item.city }}{{ item.district }}{{ item.detailAddress }}</text>
              </view>
            </view>
          </view>
        </view>
        <view v-else style="display: flex; flex-direction: column; justify-content: center; align-items: center; padding: 40px 0; color: #999;">
          <text style="font-size: 14px; margin-bottom: 15px;">暂无地址</text>
          <view style="background-color: #263978; color: white; font-size: 12px; padding: 6px 16px; border-radius: 16px;" @click="navigateToAddAddress">
            添加地址
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
  import { ref, onMounted, computed } from 'vue';
  import request from '@/utils/request';

  // 购物车数据
  const cart = ref([]);
  // 用户信息
  const userInfo = ref({});
  // 地址列表
  const addressList = ref([]);
  // 选中的地址
  const selectedAddress = ref(null);
  // 地址选择弹窗
  const showAddressModal = ref(false);
  // 订单备注
  const orderRemark = ref('');
  // 配送费
  const deliveryFee = ref(5);

  // 计算购物车总价
  const totalPrice = computed(() => {
    return cart.value.reduce((sum, item) => sum + item.price * item.quantity, 0);
  });

  // 计算营养数据总和
  const totalNutrition = computed(() => {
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

  // 导航返回
  function navigateBack() {
    uni.navigateBack();
  }

  // 显示地址选择弹窗
  function showAddressList() {
    if (!userInfo.value.id) {
      uni.showToast({ title: '请先登录', icon: 'none' });
      return;
    }
    loadAddressList();
    showAddressModal.value = true;
  }

  // 关闭地址选择弹窗
  function closeAddressModal() {
    showAddressModal.value = false;
  }

  // 加载地址列表
  function loadAddressList() {
    request.get(`/userAddress/selectAll/${userInfo.value.id}`).then(res => {
      if (res.code === 1) {
        addressList.value = res.data;
        const defaultAddress = addressList.value.find(item => item.isDefault === 1);
        if (defaultAddress) {
          selectedAddress.value = defaultAddress;
        }
      } else {
        console.error('获取地址失败:', res.msg);
      }
    }).catch(err => {
      console.error('获取地址失败:', err);
    });
  }

  // 选择地址
  function selectAddress(item) {
    selectedAddress.value = item;
    showAddressModal.value = false;
  }

  // 跳转到添加地址页面
  function navigateToAddAddress() {
    showAddressModal.value = false;
    // 这里可以跳转到添加地址页面，暂时使用用户页面的地址管理
    uni.navigateTo({
      url: '/pages/user/user'
    });
  }

  // 提交订单
    function submitOrder() {
      // 验证登录状态
      if (!userInfo.value.id) {
        uni.showToast({ title: '请先登录', icon: 'none' });
        return;
      }

      // 验证地址
      if (!selectedAddress.value) {
        uni.showToast({ title: '请选择收货地址', icon: 'none' });
        return;
      }

      // 验证购物车
      if (cart.value.length === 0) {
        uni.showToast({ title: '购物车为空', icon: 'none' });
        return;
      }

      // 构建主订单数据
      const orderData = {
        userId: userInfo.value.id,
        userName: selectedAddress.value.userName,
        userPhone: selectedAddress.value.userPhone,
        userAddress: selectedAddress.value.province + selectedAddress.value.city + selectedAddress.value.district + selectedAddress.value.detailAddress,
        orderPrice: totalPrice.value + deliveryFee.value,
        status: '待支付',
        description: orderRemark.value
      };

      // 提交主订单
      uni.showLoading({ title: '提交中...' });
      request.post('/order/add', orderData).then(res => {
        if (res.code === 1) {
          request.get('/order/selectAll', { userId: userInfo.value.id }).then(orderRes => {
            uni.hideLoading();
            if (orderRes.code === 1 && orderRes.data.length > 0) {
              const orders = orderRes.data.sort((a, b) => new Date(b.startTime) - new Date(a.startTime));
              const orderId = orders[0].id;
              
              const orderDetails = cart.value.map(item => ({
                orderId: orderId,
                dishId: item.id,
                dishName: item.name,
                specName: item.spec,
                quantity: item.quantity,
                unitPrice: item.price,
                totalPrice: item.price * item.quantity
              }));
              
              request.post('/order/batchAddOrderDetail', orderDetails).then(detailRes => {
                if (detailRes.code === 1) {
                  uni.showToast({ title: '订单提交成功', icon: 'success' });
                  uni.removeStorageSync('cart');
                  cart.value = [];
                  setTimeout(() => {
                    uni.switchTab({
                      url: '/pages/index/index'
                    });
                  }, 500);
                } else {
                  uni.showToast({ title: '订单详情提交失败', icon: 'none' });
                }
              }).catch(err => {
                console.error('提交订单详情失败:', err);
                uni.showToast({ title: '网络错误，请稍后重试', icon: 'none' });
              });
            } else {
              uni.hideLoading();
              uni.showToast({ title: '获取订单ID失败', icon: 'none' });
            }
          }).catch(err => {
            uni.hideLoading();
            console.error('获取订单列表失败:', err);
            uni.showToast({ title: '网络错误，请稍后重试', icon: 'none' });
          });
        } else {
          uni.hideLoading();
          uni.showToast({ title: res.msg || '订单提交失败', icon: 'none' });
        }
      }).catch(err => {
        uni.hideLoading();
        console.error('提交订单失败:', err);
        uni.showToast({ title: '网络错误，请稍后重试', icon: 'none' });
      });
    }

  // 页面加载
  onMounted(() => {
    // 获取用户信息
    const storedUserInfo = uni.getStorageSync('userInfo');
    if (storedUserInfo) {
      userInfo.value = storedUserInfo;
    }

    // 获取购物车数据
    const storedCart = uni.getStorageSync('cart');
    if (storedCart) {
      cart.value = storedCart;
    } else {
      // 从首页获取购物车数据
      const pages = getCurrentPages();
      const prevPage = pages[pages.length - 2];
      if (prevPage && prevPage.data && prevPage.data.cart) {
        cart.value = prevPage.data.cart;
      }
    }

    // 如果用户已登录，加载地址列表
    if (userInfo.value.id) {
      loadAddressList();
    }
  });
</script>

<style>

</style>