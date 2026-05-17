  <template>
  <div style="width: 200px;height: 100px;font-size: large">
    NotFound!!!!
  </div>
  <div>
    <el-button type="primary" @click="()=>{
      router.push('/manager')
    }">返回首页</el-button>
  </div>
</template>



<script setup>
import {useRouter} from "vue-router";
const router = useRouter()
</script>