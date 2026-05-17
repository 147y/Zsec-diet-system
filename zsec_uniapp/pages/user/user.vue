<template>
  <view style="display: flex; flex-direction: column; min-height: 93vh; background-color: #f5f5f5; padding-bottom: 50px;">
    <!--  顶部导航栏 -->
    <view style="height: 70px; background-color: #263978; color: white; display: flex; align-items: center; font-size: 16px; font-weight: bold; position: sticky; top: 0; z-index: 100;">
      <view style="flex: 1; text-align: center;padding-top: 30px;">
        个人中心
      </view>
    </view>

    <!--  用户信息区域 -->
    <view style="background-color: #263978; padding: 30px 20px; display: flex; align-items: center;">
      <!-- 头像 -->
      <image 
        v-if="!isLoggedIn" 
        src="/static/DefaultUser.png" 
        style="width: 80px; height: 80px; border: 3px solid white; margin-right: 20px;" 
        mode="aspectFill"
        @click="showLoginModal"
      />
      <image 
        v-else
        :src="userInfo.userImg || '/static/DefaultUser.png'" 
        style="width: 80px; height: 80px; border: 3px solid white; margin-right: 20px;" 
        mode="aspectFill"
      />
      <!-- 用户信息 -->
      <view style="flex: 1;" v-if="isLoggedIn">
        <view style="margin-bottom: 8px;">
          <text style="color: white; font-size: 18px; font-weight: bold;">{{ userInfo.userName || '用户昵称' }}</text>
        </view>
      </view>
      <view style="flex: 1;" v-else>
        <text style="color: white; font-size: 16px; font-weight: bold;">点击头像登录</text>
      </view>
    </view>

    <!--  个人中心选项 -->
    <view style="background-color: white; margin: 5px 0; padding: 15px;">
		<view style="display: flex; justify-content: space-between; align-items: center; padding: 12px 0; border-bottom: 1px solid #f0f0f0;" @click="showProfileModal">
		  <text style="font-size: 14px; color: #333;">个人信息</text>
		  <uni-icons type="right" size="14"></uni-icons>
		</view>
    <view style="display: flex; justify-content: space-between; align-items: center; padding: 12px 0; border-bottom: 1px solid #f0f0f0;" @click="showAddressModal">
		  <text style="font-size: 14px; color: #333;">我的地址</text>
		  <uni-icons type="right" size="14"></uni-icons>
		</view>
      <view style="display: flex; justify-content: space-between; align-items: center; padding: 12px 0; border-bottom: 1px solid #f0f0f0;">
        <text style="font-size: 14px; color: #333;">账号设置</text>
        <uni-icons type="right" size="14"></uni-icons>
      </view>
      <view style="display: flex; justify-content: space-between; align-items: center; padding: 12px 0; border-bottom: 1px solid #f0f0f0;">
        <text style="font-size: 14px; color: #333;">隐私设置</text>
        <uni-icons type="right" size="14"></uni-icons>
      </view>
      <view style="display: flex; justify-content: space-between; align-items: center; padding: 12px 0;">
        <text style="font-size: 14px; color: #333;">关于我们</text>
        <uni-icons type="right" size="14"></uni-icons>
      </view>
    </view>

    <!--  退出登录按钮 -->
    <view style="padding: 20px;" v-if="isLoggedIn">
      <view style="background-color: white; color: #ff6b6b; font-size: 14px; padding: 12px; border-radius: 8px; text-align: center; border: 1px solid #ff6b6b;" @click="logout">
        退出登录
      </view>
    </view>

    <!-- 登录弹窗 -->
    <view v-if="loginModalVisible" style="position: fixed; top: 0; left: 0; right: 0; bottom: 0; background-color: rgba(0, 0, 0, 0.5); display: flex; justify-content: center; align-items: center; z-index: 999;">
      <view style="background-color: white; width: 80%; padding: 20px; border-radius: 12px;">
        <text style="font-size: 18px; font-weight: bold; text-align: center; display: block; margin-bottom: 20px;">登录</text>
        <view style="margin-bottom: 15px; display: flex; align-items: center;">
          <text style="font-size: 14px; color: #333; width: 70px;">账号</text>
          <input type="text" style="flex: 1; padding: 8px; border: 1px solid #ddd; border-radius: 6px; font-size: 14px;" placeholder="请输入账号" v-model="loginForm.userAccount" />
        </view>
        <view style="margin-bottom: 15px; display: flex; align-items: center;">
          <text style="font-size: 14px; color: #333; width: 70px;">密码</text>
          <input type="password" password="true" style="flex: 1; padding: 8px; border: 1px solid #ddd; border-radius: 6px; font-size: 14px;" placeholder="请输入密码" v-model="loginForm.userPassword" />
        </view>
        <view style="margin-bottom: 15px; text-align: right;">
          <text style="font-size: 12px; color: #263978;" @click="switchToRegister">点击此处注册</text>
        </view>
        <view style="display: flex; justify-content: space-between;">
          <button style="flex: 1; margin-right: 10px; padding: 8px; background-color: #f0f0f0; color: #333; border: none; border-radius: 6px; font-size: 14px;" @click="closeLoginModal">取消</button>
          <button style="flex: 1; margin-left: 10px; padding: 8px; background-color: #263978; color: white; border: none; border-radius: 6px; font-size: 14px;" @click="login">登录</button>
        </view>
      </view>
    </view>

    <!-- 注册弹窗 -->
    <view v-if="registerModalVisible" style="position: fixed; top: 0; left: 0; right: 0; bottom: 0; background-color: rgba(0, 0, 0, 0.5); display: flex; justify-content: center; align-items: center; z-index: 999;">
      <view style="background-color: white; width: 80%; padding: 20px; border-radius: 12px;">
        <text style="font-size: 18px; font-weight: bold; text-align: center; display: block; margin-bottom: 20px;">注册</text>
        <view style="margin-bottom: 15px; display: flex; align-items: center;">
          <text style="font-size: 14px; color: #333; width: 70px;">账号</text>
          <input type="text" style="flex: 1; padding: 8px; border: 1px solid #ddd; border-radius: 6px; font-size: 14px;" placeholder="请输入账号" v-model="registerForm.userAccount" />
        </view>
        <view style="margin-bottom: 15px; display: flex; align-items: center;">
          <text style="font-size: 14px; color: #333; width: 70px;">密码</text>
          <input type="password" password="true" style="flex: 1; padding: 8px; border: 1px solid #ddd; border-radius: 6px; font-size: 14px;" placeholder="请输入密码" v-model="registerForm.userPassword" />
        </view>
        <view style="margin-bottom: 15px; display: flex; align-items: center;">
          <text style="font-size: 14px; color: #333; width: 70px;">确认密码</text>
          <input type="password" password="true" style="flex: 1; padding: 8px; border: 1px solid #ddd; border-radius: 6px; font-size: 14px;" placeholder="请确认密码" v-model="registerForm.confirmPassword" />
        </view>
        <view style="margin-bottom: 15px; display: flex; align-items: center;">
          <text style="font-size: 14px; color: #333; width: 70px;">用户名</text>
          <input type="text" style="flex: 1; padding: 8px; border: 1px solid #ddd; border-radius: 6px; font-size: 14px;" placeholder="请输入用户名" v-model="registerForm.userName" />
        </view>
        <view style="margin-bottom: 15px; display: flex; align-items: center;">
          <text style="font-size: 14px; color: #333; width: 70px;">手机号</text>
          <input type="text" style="flex: 1; padding: 8px; border: 1px solid #ddd; border-radius: 6px; font-size: 14px;" placeholder="请输入手机号" v-model="registerForm.phone" />
        </view>
        <view style="margin-bottom: 15px; text-align: right;">
          <text style="font-size: 12px; color: #263978;" @click="switchToLogin">点击此处登录</text>
        </view>
        <view style="display: flex; justify-content: space-between;">
          <button style="flex: 1; margin-right: 10px; padding: 8px; background-color: #f0f0f0; color: #333; border: none; border-radius: 6px; font-size: 14px;" @click="closeRegisterModal">取消</button>
          <button style="flex: 1; margin-left: 10px; padding: 8px; background-color: #263978; color: white; border: none; border-radius: 6px; font-size: 14px;" @click="register">注册</button>
        </view>
      </view>
    </view>

    <!-- 个人信息弹窗 -->
    <view v-if="profileModalVisible" style="position: fixed; top: 0; left: 0; right: 0; bottom: 0; background-color: rgba(0, 0, 0, 0.5); display: flex; justify-content: center; align-items: center; z-index: 999;">
      <view style="background-color: white; width: 85%; padding: 20px; border-radius: 12px; max-height: 80vh; overflow-y: auto;">
        <text style="font-size: 18px; font-weight: bold; text-align: center; display: block; margin-bottom: 20px;">个人信息</text>
        
        <!-- 头像上传区域 -->
        <view style="margin-bottom: 20px; display: flex; flex-direction: column; align-items: center;">
          <image 
            :src="profileForm.userImg || userInfo.userImg || '/static/DefaultUser.png'" 
            style="width: 100px; height: 100px; border-radius: 10%; border: 3px solid #263978;" 
            mode="aspectFill"
            @click="chooseAvatar"
          />
          <text style="font-size: 12px; color: #999; margin-top: 8px;">点击头像上传</text>
        </view>
        
        <view style="margin-bottom: 15px; display: flex; align-items: center;">
          <text style="font-size: 14px; color: #333; width: 70px;">用户名</text>
          <input type="text" style="flex: 1; padding: 8px; border: 1px solid #ddd; border-radius: 6px; font-size: 14px;" placeholder="请输入用户名" v-model="profileForm.userName" />
        </view>
        
        <view style="margin-bottom: 15px; display: flex; align-items: center;">
          <text style="font-size: 14px; color: #333; width: 70px;">性别</text>
          <picker mode="selector" :range="sexOptions" style="flex: 1; padding: 8px; border: 1px solid #ddd; border-radius: 6px; font-size: 14px;" @change="onSexChange">
            <text>{{ sexOptions[sexIndex] || '请选择性别' }}</text>
          </picker>
        </view>
        
        <view style="margin-bottom: 15px; display: flex; align-items: center;">
          <text style="font-size: 14px; color: #333; width: 70px;">手机号</text>
          <input type="text" style="flex: 1; padding: 8px; border: 1px solid #ddd; border-radius: 6px; font-size: 14px;" placeholder="请输入手机号" v-model="profileForm.phone" />
        </view>
        
        <view style="margin-bottom: 15px; display: flex; align-items: center;">
          <text style="font-size: 14px; color: #333; width: 70px;">体重(kg)</text>
          <input type="number" style="flex: 1; padding: 8px; border: 1px solid #ddd; border-radius: 6px; font-size: 14px;" placeholder="请输入体重" v-model="profileForm.weight" />
        </view>
        
        <view style="margin-bottom: 15px; display: flex; align-items: center;">
          <text style="font-size: 14px; color: #333; width: 70px;">身高(cm)</text>
          <input type="number" style="flex: 1; padding: 8px; border: 1px solid #ddd; border-radius: 6px; font-size: 14px;" placeholder="请输入身高" v-model="profileForm.height" />
        </view>
        
        <view style="margin-bottom: 15px; display: flex; align-items: center;">
          <text style="font-size: 14px; color: #333; width: 70px;">生日</text>
          <picker mode="date" style="flex: 1; padding: 8px; border: 1px solid #ddd; border-radius: 6px; font-size: 14px;" @change="onBirthDateChange">
            <text>{{ profileForm.birthDate || '请选择生日' }}</text>
          </picker>
        </view>
        
        <view style="margin-bottom: 15px;">
          <text style="font-size: 14px; color: #333; display: block; margin-bottom: 8px;">忌口（可多选）</text>
          <view style="display: flex; flex-wrap: wrap; gap: 10px;">
            <view v-for="(item, index) in tabooOptions" :key="index" 
                  style="padding: 6px 12px; border-radius: 6px; font-size: 13px; border: 1px solid #ddd;"
                  :style="{ backgroundColor: profileForm.selectedTaboo.includes(item) ? '#263978' : 'white', color: profileForm.selectedTaboo.includes(item) ? 'white' : '#333' }"
                  @click="toggleTaboo(item)">
              {{ item }}
            </view>
          </view>
        </view>
        
        <view style="margin-bottom: 15px;">
          <text style="font-size: 14px; color: #333; display: block; margin-bottom: 8px;">口味偏好（单选）</text>
          <view style="display: flex; flex-wrap: wrap; gap: 10px;">
            <view v-for="(item, index) in tasteOptions" :key="index"
                  style="padding: 6px 12px; border-radius: 6px; font-size: 13px; border: 1px solid #ddd;"
                  :style="{ backgroundColor: profileForm.taste === item ? '#263978' : 'white', color: profileForm.taste === item ? 'white' : '#333' }"
                  @click="selectTaste(item)">
              {{ item }}
            </view>
          </view>
        </view>
        
        <view style="margin-bottom: 20px;">
          <text style="font-size: 14px; color: #333; display: block; margin-bottom: 8px;">饮食目标（单选）</text>
          <view style="display: flex; flex-wrap: wrap; gap: 10px;">
            <view v-for="(item, index) in goalOptions" :key="index"
                  style="padding: 6px 12px; border-radius: 6px; font-size: 13px; border: 1px solid #ddd;"
                  :style="{ backgroundColor: profileForm.goal === item ? '#263978' : 'white', color: profileForm.goal === item ? 'white' : '#333' }"
                  @click="selectGoal(item)">
              {{ item }}
            </view>
          </view>
        </view>
        
        <view style="display: flex; justify-content: space-between;">
          <button style="flex: 1; margin-right: 10px; padding: 8px; background-color: #f0f0f0; color: #333; border: none; border-radius: 6px; font-size: 14px;" @click="closeProfileModal">取消</button>
          <button style="flex: 1; margin-left: 10px; padding: 8px; background-color: #263978; color: white; border: none; border-radius: 6px; font-size: 14px;" @click="updateProfile">保存</button>
        </view>
      </view>
    </view>

    <!-- 地址管理弹窗 -->
    <view v-if="addressModalVisible" style="position: fixed; top: 0; left: 0; right: 0; bottom: 0; background-color: rgba(0, 0, 0, 0.5); display: flex; justify-content: center; align-items: center; z-index: 100;">
      <view style="background-color: white; width: 90%; padding: 20px; border-radius: 12px; max-height: 80vh; overflow-y: auto;">
        <text style="font-size: 18px; font-weight: bold; text-align: center; display: block; margin-bottom: 20px;">我的地址</text>
        
        <!-- 地址列表 -->
        <view v-if="addressList.length > 0" style="margin-bottom: 20px;">
          <view v-for="(item, index) in addressList" :key="item.id" 
                style="background-color: #f9f9f9; padding: 15px; margin-bottom: 10px; border-radius: 8px; border: 1px solid #e0e0e0;">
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
            <view style="display: flex; justify-content: space-between; align-items: center; margin-top: 10px; border-top: 1px solid #e0e0e0; padding-top: 10px;">
              <view v-if="item.isDefault !== 1" style="font-size: 13px; color: #263978;" @click="setDefaultAddress(item.id)">
                设为默认
              </view>
              <view v-else style="font-size: 13px; color: #999;">
                默认地址
              </view>
              <view style="display: flex; gap: 15px;">
                <view style="font-size: 13px; color: #263978;" @click="editAddress(item)">
                  编辑
                </view>
                <view style="font-size: 13px; color: #ff6b6b;" @click="deleteAddress(item.id)">
                  删除
                </view>
              </view>
            </view>
          </view>
        </view>
        
        <!-- 空状态 -->
        <view v-else style="text-align: center; padding: 40px 20px; color: #999;">
          <text style="font-size: 14px;">暂无地址</text>
        </view>
        
        <!-- 添加地址按钮 -->
        <view style="display: flex; justify-content: space-between; margin-top: 20px;">
          <button style="flex: 1; margin-right: 10px; padding: 10px; background-color: #f0f0f0; color: #333; border: none; border-radius: 6px; font-size: 14px;" @click="closeAddressModal">关闭</button>
          <button style="flex: 1; margin-left: 10px; padding: 10px; background-color: #263978; color: white; border: none; border-radius: 6px; font-size: 14px;" @click="showAddAddressModal">添加地址</button>
        </view>
      </view>
    </view>

    <!-- 添加/编辑地址弹窗 -->
    <view v-if="addAddressModalVisible" style="position: fixed; top: 0; left: 0; right: 0; bottom: 0; background-color: rgba(0, 0, 0, 0.5); display: flex; justify-content: center; align-items: center; z-index: 600;">
      <view style="background-color: white; width: 90%; padding: 20px; border-radius: 12px; max-height: 80vh; overflow-y: auto;">
        <text style="font-size: 18px; font-weight: bold; text-align: center; display: block; margin-bottom: 20px;">{{ isEditMode ? '编辑地址' : '添加地址' }}</text>
        
        <view style="margin-bottom: 15px; display: flex; align-items: center;">
          <text style="font-size: 14px; color: #333; width: 70px;">收货人</text>
          <input type="text" style="flex: 1; padding: 8px; border: 1px solid #ddd; border-radius: 6px; font-size: 14px;" placeholder="请输入收货人姓名" v-model="addressForm.userName" />
        </view>
        
        <view style="margin-bottom: 15px; display: flex; align-items: center;">
          <text style="font-size: 14px; color: #333; width: 70px;">手机号</text>
          <input type="text" style="flex: 1; padding: 8px; border: 1px solid #ddd; border-radius: 6px; font-size: 14px;" placeholder="请输入手机号" v-model="addressForm.userPhone" />
        </view>
        
        <view style="margin-bottom: 15px; display: flex; align-items: center;">
          <text style="font-size: 14px; color: #333; width: 70px;">省市区</text>
          <picker mode="region" :value="regionValue" style="flex: 1; padding: 8px; border: 1px solid #ddd; border-radius: 6px; font-size: 14px;" @change="onRegionChange">
            <text>{{ addressForm.province && addressForm.city && addressForm.district ? addressForm.province + ' ' + addressForm.city + ' ' + addressForm.district : '请选择省市区' }}</text>
          </picker>
        </view>
        
        <view style="margin-bottom: 15px; display: flex; align-items: center;">
          <text style="font-size: 14px; color: #333; width: 70px;">详细地址</text>
          <input type="text" style="flex: 1; padding: 8px; border: 1px solid #ddd; border-radius: 6px; font-size: 14px;" placeholder="请输入详细地址" v-model="addressForm.detailAddress" />
        </view>
        
        <view style="margin-bottom: 20px; display: flex; align-items: center;">
          <text style="font-size: 14px; color: #333; width: 70px;">设为默认</text>
          <view style="flex: 1; display: flex; align-items: center;">
            <view @click="addressForm.isDefault = addressForm.isDefault === 1 ? 0 : 1" 
                  style="width: 40px; height: 22px; border-radius: 11px; background-color: #ddd; position: relative; transition: background-color 0.3s;"
                  :style="{ backgroundColor: addressForm.isDefault === 1 ? '#263978' : '#ddd' }">
              <view style="width: 18px; height: 18px; border-radius: 50%; background-color: white; position: absolute; top: 2px; transition: left 0.3s;"
                    :style="{ left: addressForm.isDefault === 1 ? '20px' : '2px' }">
              </view>
            </view>
          </view>
        </view>
        
        <view style="display: flex; justify-content: space-between;">
          <button style="flex: 1; margin-right: 10px; padding: 8px; background-color: #f0f0f0; color: #333; border: none; border-radius: 6px; font-size: 14px;" @click="closeAddAddressModal">取消</button>
          <button style="flex: 1; margin-left: 10px; padding: 8px; background-color: #263978; color: white; border: none; border-radius: 6px; font-size: 14px;" @click="saveAddress">保存</button>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
  import { ref, onMounted } from 'vue';

  // 登录状态
  const isLoggedIn = ref(false);
  // 登录弹窗可见性
  const loginModalVisible = ref(false);
  // 注册弹窗可见性
  const registerModalVisible = ref(false);
  // 个人信息弹窗可见性
  const profileModalVisible = ref(false);
  // 地址管理弹窗可见性
  const addressModalVisible = ref(false);
  // 添加/编辑地址弹窗可见性
  const addAddressModalVisible = ref(false);
  // 是否编辑模式
  const isEditMode = ref(false);
  // 加载状态
  const loading = ref(false);
  // 登录表单
  const loginForm = ref({
    userAccount: '',
    userPassword: ''
  });
  // 注册表单
  const registerForm = ref({
    userAccount: '',
    userPassword: '',
    confirmPassword: '',
    userName: '',
    phone: ''
  });
  // 用户信息
  const userInfo = ref({});
  // 个人信息表单
  const profileForm = ref({
    userName: '',
    sex: '',
    phone: '',
    weight: '',
    height: '',
    birthDate: '',
    taste: '',
    selectedTaboo: [],
    goal: '',
    userImg: ''
  });
  // 性别选项
  const sexOptions = ['男', '女'];
  const sexIndex = ref(0);
  // 忌口选项
  const tabooOptions = ['海鲜类', '豆类', '蛋类', '坚果类'];
  // 口味偏好选项
  const tasteOptions = ['酸', '甜', '苦', '辣', '咸', '淡'];
  // 饮食目标选项
  const goalOptions = ['增肌', '减脂'];
  // 地址列表
  const addressList = ref([]);
  // 选中的省市区
  const regionValue = ref([]);
  // 地址表单
  const addressForm = ref({
    id: null,
    userId: null,
    userName: '',
    userPhone: '',
    province: '',
    city: '',
    district: '',
    detailAddress: '',
    isDefault: 0
  });

  // 显示登录弹窗
  function showLoginModal() {
    loginModalVisible.value = true;
  }

  // 关闭登录弹窗
  function closeLoginModal() {
    clearLoginForm();
    loginModalVisible.value = false;
  }


  // 登录
  function login() {
    if (!loginForm.value.userAccount || !loginForm.value.userPassword) {
      uni.showToast({ title: '请输入账号和密码', icon: 'none' });
      return;
    }

    loading.value = true;
    uni.request({
      url: 'http://localhost:9090/user/login',
      method: 'POST',
      data: loginForm.value,
      success: (res) => {
        loading.value = false;
        console.log('登录响应:', res.data);
        if (res.data.code === 1) {
          isLoggedIn.value = true;
          userInfo.value = res.data.data.user;
          uni.setStorageSync('userInfo', res.data.data.user);
          uni.setStorageSync('token', res.data.data.token);
          clearLoginForm();
          closeLoginModal();
		  setTimeout(() => {
		      uni.reLaunch({
		        url: '/pages/user/user' 
		      });
		    }, 800);
          uni.showToast({ title: '登录成功', icon: 'success' });
        } else {
          uni.showToast({ title: res.data.msg || '登录失败', icon: 'none' });
        }
      },
      fail: (err) => {
        loading.value = false;
        console.error('登录失败:', err);
        uni.showToast({ title: '网络错误，请稍后重试', icon: 'none' });
      }
    });
  }

  // 切换到注册弹窗
  function switchToRegister() {
    clearLoginForm();
    loginModalVisible.value = false;
    registerModalVisible.value = true;
  }

  // 切换到登录弹窗
  function switchToLogin() {
    clearRegisterForm();
    registerModalVisible.value = false;
    loginModalVisible.value = true;
  }

  // 关闭注册弹窗
  function closeRegisterModal() {
    clearRegisterForm();
    registerModalVisible.value = false;
  }

  // 清空注册表单
  function clearRegisterForm() {
    registerForm.value = {
      userAccount: '',
      userPassword: '',
      confirmPassword: '',
      userName: '',
      phone: ''
    };
  }

  // 清空登录表单
  function clearLoginForm() {
    loginForm.value = {
      userAccount: '',
      userPassword: ''
    };
  }

  // 显示个人信息弹窗
  function showProfileModal() {
    if (!isLoggedIn.value) {
      uni.showToast({ title: '请先登录', icon: 'none' });
      return;
    }
    // 初始化表单数据
    profileForm.value = {
      userName: userInfo.value.userName || '',
      sex: userInfo.value.sex || '',
      phone: userInfo.value.phone || '',
      weight: userInfo.value.weight || '',
      height: userInfo.value.height || '',
      birthDate: userInfo.value.birthDate ? userInfo.value.birthDate.split('T')[0] : '',
      taste: userInfo.value.taste || '',
      selectedTaboo: userInfo.value.taboo ? userInfo.value.taboo.split('/') : [],
      goal: userInfo.value.goal || '',
      userImg: userInfo.value.userImg || ''
    };
    // 设置性别索引
    sexIndex.value = sexOptions.indexOf(userInfo.value.sex);
    if (sexIndex.value === -1) sexIndex.value = 0;
    profileModalVisible.value = true;
  }

  // 关闭个人信息弹窗
  function closeProfileModal() {
    profileModalVisible.value = false;
  }

  // 性别选择
  function onSexChange(e) {
    sexIndex.value = e.detail.value;
    profileForm.value.sex = sexOptions[e.detail.value];
  }

  // 生日选择
  function onBirthDateChange(e) {
    profileForm.value.birthDate = e.detail.value;
  }

  // 忌口多选切换
  function toggleTaboo(item) {
    const index = profileForm.value.selectedTaboo.indexOf(item);
    if (index > -1) {
      profileForm.value.selectedTaboo.splice(index, 1);
    } else {
      profileForm.value.selectedTaboo.push(item);
    }
  }

  // 口味偏好单选
  function selectTaste(item) {
    if (profileForm.value.taste === item) {
      profileForm.value.taste = '';
    } else {
      profileForm.value.taste = item;
    }
  }

  // 饮食目标单选
  function selectGoal(item) {
    if (profileForm.value.goal === item) {
      profileForm.value.goal = '';
    } else {
      profileForm.value.goal = item;
    }
  }

  // 更新个人信息
  function updateProfile() {
    if (!profileForm.value.userName) {
      uni.showToast({ title: '请输入用户名', icon: 'none' });
      return;
    }

    // 验证手机号格式
    if (profileForm.value.phone) {
      const phoneRegex = /^1[3-9]\d{9}$/;
      if (!phoneRegex.test(profileForm.value.phone)) {
        uni.showToast({ title: '请输入正确的手机号', icon: 'none' });
        return;
      }
    }

    // 将忌口数组转换为字符串，用/分割
    const tabooStr = profileForm.value.selectedTaboo.length > 0 ? profileForm.value.selectedTaboo.join('/') : '';

    const updateData = {
      id: userInfo.value.id,
      userName: profileForm.value.userName,
      sex: profileForm.value.sex,
      phone: profileForm.value.phone,
      weight: profileForm.value.weight ? Number(profileForm.value.weight) : null,
      height: profileForm.value.height ? Number(profileForm.value.height) : null,
      birthDate: profileForm.value.birthDate,
      taste: profileForm.value.taste,
      taboo: tabooStr,
      goal: profileForm.value.goal,
      userImg: profileForm.value.userImg
    };

    loading.value = true;
    const token = uni.getStorageSync('token');
    uni.request({
      url: 'http://localhost:9090/user/update',
      method: 'POST',
      header: {
        'Authorization': `Bearer ${token}`
      },
      data: updateData,
      success: (res) => {
        loading.value = false;
        console.log('更新个人信息响应:', res.data);
        if (res.data.code === 1) {
          // 更新成功
          // 更新本地用户信息
          userInfo.value = { ...userInfo.value, ...updateData };
          uni.setStorageSync('userInfo', userInfo.value);
          closeProfileModal();
          uni.showToast({ title: '更新成功', icon: 'success' });
        } else {
          // 更新失败
          uni.showToast({ title: res.data.msg || '更新失败', icon: 'none' });
        }
      },
      fail: (err) => {
        loading.value = false;
        console.error('更新个人信息失败:', err);
        uni.showToast({ title: '网络错误，请稍后重试', icon: 'none' });
      }
    });
  }

  // 选择头像
  function chooseAvatar() {
    uni.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const tempFilePaths = res.tempFilePaths;
        uploadAvatar(tempFilePaths[0]);
      },
      fail: (err) => {
        console.error('选择图片失败:', err);
        uni.showToast({ title: '选择图片失败', icon: 'none' });
      }
    });
  }

  // 上传头像
  function uploadAvatar(filePath) {
    uni.showLoading({ title: '上传中...' });
    
    const token = uni.getStorageSync('token');
    uni.uploadFile({
      url: 'http://localhost:9090/user/uploadAvatar',
      filePath: filePath,
      name: 'file',
      header: {
        'Authorization': `Bearer ${token}`
      },
      formData: {
        userId: userInfo.value.id
      },
      success: (res) => {
        uni.hideLoading();
        console.log('上传头像响应:', res);
        if (res.statusCode === 200) {
          const data = JSON.parse(res.data);
          if (data.code === 1) {
            // 上传成功，更新头像URL
            profileForm.value.userImg = data.data;
            uni.showToast({ title: '头像上传成功', icon: 'success' });
          } else {
            uni.showToast({ title: data.msg || '上传失败', icon: 'none' });
          }
        } else {
          uni.showToast({ title: '上传失败', icon: 'none' });
        }
      },
      fail: (err) => {
        uni.hideLoading();
        console.error('上传头像失败:', err);
        uni.showToast({ title: '网络错误，请稍后重试', icon: 'none' });
      }
    });
  }

  // 注册
  function register() {
    // 验证表单
    if (!registerForm.value.userAccount || !registerForm.value.userPassword || !registerForm.value.confirmPassword || !registerForm.value.userName || !registerForm.value.phone) {
      uni.showToast({ title: '请填写完整信息', icon: 'none' });
      return;
    }

    if (registerForm.value.userPassword !== registerForm.value.confirmPassword) {
      uni.showToast({ title: '两次密码不一致', icon: 'none' });
      return;
    }

    // 验证手机号格式
    const phoneRegex = /^1[3-9]\d{9}$/;
    if (!phoneRegex.test(registerForm.value.phone)) {
      uni.showToast({ title: '请输入正确的手机号', icon: 'none' });
      return;
    }

    loading.value = true;
    // 直接发送原始密码到后端，后端会进行MD5加密
    const registerData = {
      userAccount: registerForm.value.userAccount,
      userPassword: registerForm.value.userPassword,
      userName: registerForm.value.userName,
      phone: registerForm.value.phone
    };
    // 调用后端注册接口
    uni.request({
      url: 'http://localhost:9090/user/register',
      method: 'POST',
      data: registerData,
      success: (res) => {
        loading.value = false;
        console.log('注册响应:', res.data);
        if (res.data.code === 1) {
          // 注册成功
          clearRegisterForm();
          closeRegisterModal();
          uni.showToast({ 
            title: '注册成功', 
            icon: 'success',
            duration: 1500
          });
          // 切换到登录弹窗
          setTimeout(() => {
            switchToLogin();
          }, 1500);
        } else {
          // 注册失败
          uni.showToast({ title: res.data.msg || '注册失败', icon: 'none' });
        }
      },
      fail: (err) => {
        loading.value = false;
        console.error('注册失败:', err);
        uni.showToast({ title: '网络错误，请稍后重试', icon: 'none' });
      }
    });
  }

  // 可以在这里添加页面逻辑
  function navigateToOrderDetail() {
    uni.navigateTo({
      url: `/pages/order/order`
    });
  }

  function navigateToAddress() {
    uni.navigateTo({
      url: '/pages/address/address'
    });
  }

  function navigateToAi() {
    uni.navigateTo({
      url: '/pages/ai/ai'
    });
  }

  // 退出登录
  function logout() {
    uni.showModal({
      title: '确认退出',
      content: '确定退出登录吗？',
      showCancel: true,
      cancelText: '取消',
      confirmText: '确定',
      success: function (res) {
        if (res.confirm) {
          isLoggedIn.value = false;
          userInfo.value = {};
          uni.removeStorageSync('userInfo');
          uni.removeStorageSync('token');
		  setTimeout(() => {
		      uni.reLaunch({
		        url: '/pages/user/user' 
		      });
		    }, 800);
          uni.showToast({ title: '退出登录成功', icon: 'success' });
        }
      }
    });
  }

  // 显示地址管理弹窗
  function showAddressModal() {
    if (!isLoggedIn.value) {
      uni.showToast({ title: '请先登录', icon: 'none' });
      return;
    }
    loadAddressList();
    addressModalVisible.value = true;
  }

  // 关闭地址管理弹窗
  function closeAddressModal() {
    addressModalVisible.value = false;
  }

  // 加载地址列表
  function loadAddressList() {
    const token = uni.getStorageSync('token');
    uni.request({
      url: `http://localhost:9090/userAddress/selectAll/${userInfo.value.id}`,
      method: 'GET',
      header: {
        'Authorization': `Bearer ${token}`
      },
      success: (res) => {
        if (res.data.code === 1) {
          addressList.value = res.data.data;
        } else {
          uni.showToast({ title: res.data.msg || '加载地址失败', icon: 'none' });
        }
      },
      fail: (err) => {
        console.error('加载地址失败:', err);
        uni.showToast({ title: '网络错误，请稍后重试', icon: 'none' });
      }
    });
  }

  // 显示添加地址弹窗
  function showAddAddressModal() {
    isEditMode.value = false;
    addressForm.value = {
      id: null,
      userId: userInfo.value.id,
      userName: '',
      userPhone: '',
      province: '',
      city: '',
      district: '',
      detailAddress: '',
      isDefault: 0
    };
    regionValue.value = [];
    addAddressModalVisible.value = true;
  }

  // 编辑地址
  function editAddress(item) {
    isEditMode.value = true;
    addressForm.value = {
      id: item.id,
      userId: item.userId,
      userName: item.userName,
      userPhone: item.userPhone,
      province: item.province,
      city: item.city,
      district: item.district,
      detailAddress: item.detailAddress,
      isDefault: item.isDefault
    };
    regionValue.value = [item.province, item.city, item.district];
    addAddressModalVisible.value = true;
  }

  // 省市区选择
  function onRegionChange(e) {
    const value = e.detail.value;
    regionValue.value = value;
    addressForm.value.province = value[0];
    addressForm.value.city = value[1];
    addressForm.value.district = value[2];
  }

  // 关闭添加地址弹窗
  function closeAddAddressModal() {
    addAddressModalVisible.value = false;
  }

  // 保存地址
  function saveAddress() {
    // 验证表单
    if (!addressForm.value.userName || !addressForm.value.userPhone || 
        !addressForm.value.province || !addressForm.value.city || 
        !addressForm.value.district || !addressForm.value.detailAddress) {
      uni.showToast({ title: '请填写完整地址信息', icon: 'none' });
      return;
    }

    // 验证手机号格式
    const phoneRegex = /^1[3-9]\d{9}$/;
    if (!phoneRegex.test(addressForm.value.userPhone)) {
      uni.showToast({ title: '请输入正确的手机号', icon: 'none' });
      return;
    }

    loading.value = true;
    const url = isEditMode.value ? 'http://localhost:9090/userAddress/update' : 'http://localhost:9090/userAddress/add';
    const method = isEditMode.value ? 'PUT' : 'POST';

    const token = uni.getStorageSync('token');
    uni.request({
      url: url,
      method: method,
      header: {
        'Authorization': `Bearer ${token}`
      },
      data: addressForm.value,
      success: (res) => {
        loading.value = false;
        if (res.data.code === 1) {
          uni.showToast({ title: isEditMode.value ? '更新成功' : '添加成功', icon: 'success' });
          closeAddAddressModal();
          loadAddressList();
        } else {
          uni.showToast({ title: res.data.msg || '操作失败', icon: 'none' });
        }
      },
      fail: (err) => {
        loading.value = false;
        console.error('保存地址失败:', err);
        uni.showToast({ title: '网络错误，请稍后重试', icon: 'none' });
      }
    });
  }

  // 设置默认地址
  function setDefaultAddress(id) {
    const token = uni.getStorageSync('token');
    uni.request({
      url: `http://localhost:9090/userAddress/setDefault/${id}`,
      method: 'PUT',
      header: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      data: {
        userId: userInfo.value.id
      },
      success: (res) => {
        if (res.data.code === 1) {
          uni.showToast({ title: '设置默认地址成功', icon: 'success' });
          loadAddressList();
        } else {
          uni.showToast({ title: res.data.msg || '设置失败', icon: 'none' });
        }
      },
      fail: (err) => {
        console.error('设置默认地址失败:', err);
        uni.showToast({ title: '网络错误，请稍后重试', icon: 'none' });
      }
    });
  }

  // 删除地址
  function deleteAddress(id) {
    uni.showModal({
      title: '确认删除',
      content: '确定删除该地址吗？',
      showCancel: true,
      cancelText: '取消',
      confirmText: '确定',
      success: function (res) {
        if (res.confirm) {
          const token = uni.getStorageSync('token');
          uni.request({
            url: `http://localhost:9090/userAddress/deleteById/${id}`,
            method: 'DELETE',
            header: {
              'Authorization': `Bearer ${token}`
            },
            success: (res) => {
              if (res.data.code === 1) {
                uni.showToast({ title: '删除成功', icon: 'success' });
                loadAddressList();
              } else {
                uni.showToast({ title: res.data.msg || '删除失败', icon: 'none' });
              }
            },
            fail: (err) => {
              console.error('删除地址失败:', err);
              uni.showToast({ title: '网络错误，请稍后重试', icon: 'none' });
            }
          });
        }
      }
    });
  }

  // 页面加载时检查登录状态
  onMounted(() => {
    // 从本地存储中检查登录状态
    const storedUserInfo = uni.getStorageSync('userInfo');
    if (storedUserInfo) {
      isLoggedIn.value = true;
      userInfo.value = storedUserInfo;
    }
  });
</script>

<style>

</style>
