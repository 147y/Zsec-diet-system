<template>
  <!-- 上面部分开始 -->
  <div>
    <div style="height: 100px;background-color: #263978;display: flex;align-items: center">
      <div style="display: flex;height: 100px;padding-left: 20px">
        <img :src="logo" alt="" style="background: transparent; filter: drop-shadow(-8px 8px 1px rgba(0, 0, 0, 0.6)); max-height: 90px;">
      </div>
      <div style="width: 500px;display: flex;align-items: center;font-size: 20px;color: white;padding-left: 80px;text-shadow: -8px 8px 4px rgba(0, 0, 0, 1);">
        欢迎来到个性化膳食后台管理系统！
      </div>
    </div>
  </div>
  <!-- 上面部分结束 -->

  <!-- 下面部分开始 -->
    <div style="display: flex;">
      <!-- 左侧菜单开始 -->
      <div style="width: 190px;border-right: 1px solid #333333;min-height: calc(100vh - 100px);">
        <el-menu router :default-active="router.currentRoute.value.path" style="border: 0">
          <el-menu-item index="/manager/dish"><el-icon><Dish /></el-icon>菜品管理</el-menu-item>
          <el-menu-item index="/manager/staff"><el-icon><User /></el-icon>员工管理</el-menu-item>
          <el-sub-menu index="1">
            <template #title><el-icon><MessageBox /></el-icon>订单管理</template>
            <el-menu-item index="/manager/order"><el-icon><Food /></el-icon>订单信息</el-menu-item>
            <el-menu-item index="/manager/delivery"><el-icon><Bicycle /></el-icon>配送管理</el-menu-item>
          </el-sub-menu>
          <el-menu-item @click="handleLogout"><el-icon><SwitchButton /></el-icon>退出登录</el-menu-item>
        </el-menu>
      </div>
      <!-- 左侧菜单结束 -->

      <!-- 右侧内容开始 -->
      <div style="flex: 1;width: 0;background-color: #e7e7ef; padding: 10px">
        <router-view/>
      </div>
      <!-- 右侧内容end -->

    </div>





  <!-- 下面部分结束 -->

</template>

<script setup>
import {reactive} from "vue";
import {User, Food, MessageBox, Dish, DataAnalysis, Bicycle, SwitchButton} from "@element-plus/icons-vue";
import router from "@/router/index.js";
import logo from '@/assets/logo.png'
import {ElMessage} from "element-plus";

function handleLogout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  ElMessage.success('退出登录成功');
  router.push('/login');
}
</script>