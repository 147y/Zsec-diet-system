<template>
  <div>

    <div>
      <el-input v-model="data.input" style="width: 240px" placeholder="Please input" :prefix-icon="Search"/>{{data.input}}
    </div>


  </div>
</template>

<script setup>
import {reactive} from "vue";
import {Search} from "@element-plus/icons-vue";

const data = reactive({
  input: null
})

</script>