<template>
  <div>
    <div style="font-size: 20px; font-weight: bold; color: red;">
      主页
    </div>

    <div style="margin-bottom: 30px; font-size: 20px;">
      {{ data.a }}
      {{ data.b }}
      {{ data.c }}
    </div>

    <div style="margin-bottom: 30px; font-size: 20px;">
      <input v-model="data.a"/>
    </div>

    <div style="margin-bottom: 30px; font-size: 20px;">
      <span style="color: red" v-if="data.name==='佩奇'">小猪佩奇</span>
      <span style="color: blue" v-if="data.name==='乔治'">小猪乔治</span>
      <span style="color: pink" v-else>小猪朵朵</span>
    </div>

    <div style="margin-bottom: 30px; font-size: 20px;display: flex">
      <div style="width: 300px;height: 300px;background-color: green;margin-right: 30px" v-for="item in data.arr">{{item}}</div>
      <div>
        <select style="width: 200px">
          <option v-for="item in data.fruits">{{item}}</option>
        </select>
      </div>
    </div>

    <div style="margin-bottom: 30px; font-size: 20px;">
      <button v-on:click="click">点我加好运</button>
      <button @click="click">点我加好运</button>
    </div>

    <div style="margin-bottom: 30px; font-size: 20px;">
      <div v-bind:style="{'width':'100px','height':'100px','backgroundColor':'red'}"></div>
      <div :style="data.box"></div>
    </div>

    <div style="margin: 30px; font-size: 20px;">
      <el-button>Default</el-button>
    </div>

    <div style="margin: 30px;">
      <el-icon :size="20">
        <Edit/>
      </el-icon>

    </div>

  </div>
</template>

<script setup>
import {reactive} from 'vue'
import {Edit} from "@element-plus/icons-vue";


const data=reactive({
  a:1,
  b:2,
  c:3,
  name:'佩奇',
  arr:[4,2],
  fruits:['苹果','香蕉','橘子'],
  box:{
    width:'100px',
    height:'100px',
    backgroundColor:'yellow'
  },
})

const click=()=>{
  alert('好运+1')
}

</script>