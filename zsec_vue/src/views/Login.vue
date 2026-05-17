<template>
  <div class="login-container">
    <div class="login-box">
      <div style="margin-bottom: 30px;font-size: 40px;color: #263978;font-weight: bold;text-align: center;margin-top: 100px;">
        欢迎登录
      </div>
      <div>
        <el-form ref = "formRef" :rules="data.rules" :model="data.form" style="width: 450px; margin: 0 auto;">
          <el-form-item  prop="username" >
            <el-input style="box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);" v-model="data.form.username" size="large" placeholder="请输入账号" prefix-icon="User"/>
          </el-form-item>
          <el-form-item prop="password" style="margin-top: 30px;"  >
            <el-input show-password style="box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);" v-model="data.form.password" size="large" placeholder="请输入密码" prefix-icon="Lock"/>
          </el-form-item>
          <div>
            <el-button @click="login" size="large" type="primary"  style="width: 100%;margin-top: 40px;box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);">登录</el-button>
          </div>
        </el-form>
      </div>
    </div>
  </div>
</template>

<script setup>

import { reactive,ref } from "vue";
import { User,Lock } from "@element-plus/icons-vue";
import request from "@/utils/request";
import {ElMessage} from "element-plus";


const data = reactive({
  form:{},
  rules:{
    username:[
      { required: true, message: '请输入账号', trigger: 'blur' }
    ],
    password:[
      { required: true, message: '请输入密码', trigger: 'blur' }
    ]
  }
})

const formRef = ref()

const login = ()=>{
  formRef.value.validate((valid) => {
    if(valid){
      request.post('/merchant/login',data.form).then(res=>{
        if(res.code === 1) {
          localStorage.setItem('token', res.data.token)
          localStorage.setItem('user', JSON.stringify(res.data.merchant))
          ElMessage.success('登录成功')
          location.href = '/manager/dish'
        }else {
          ElMessage.error(res.msg)
        }
      })
    }
  })
}


</script>

<style scoped>

.login-container {
  height: 100vh;
  overflow: hidden;
  background-image: url("@/assets/login.png");
  background-size: cover;
}

.login-box {
  width: 600px;
  height: 500px;
  background-color: rgba(255, 255, 255, 0.76);
  position: absolute;
  left: 35%;
  top: 25%;
  border-radius: 20px;
  box-shadow: 0 0 20px 8px rgba(0, 0, 0, 0.6);
}
</style>