<template>
  <div class="order-container">
    <h2>订单管理</h2>
    <el-card>
      <el-table :data="orderList" style="width: 100%">
        <el-table-column prop="id" label="订单ID" width="100" align="center" />
        <el-table-column prop="userName" label="用户姓名" width="120" align="center" />
        <el-table-column prop="userPhone" label="用户电话" width="150" align="center" />
        <el-table-column prop="userAddress" label="用户地址" min-width="200" align="center" />
        <el-table-column prop="orderPrice" label="订单金额" width="120" align="center" />
        <el-table-column prop="description" label="备注" min-width="150" align="center" />
        <el-table-column prop="startTime" label="下单时间" width="180" align="center">
          <template #default="scope">
            {{ formatDate(scope.row.startTime) }}
          </template>
        </el-table-column>
        <el-table-column label="订单状态" width="200" align="center">
          <template #default="scope">
            <div v-if="scope.row.status === '待接单'" style="display: flex; gap: 5px; justify-content: center;">
              <el-button type="primary" size="small" @click="acceptOrder(scope.row.id)">接受订单</el-button>
              <el-button type="danger" size="small" @click="cancelOrder(scope.row.id)">取消订单</el-button>
            </div>
            <div v-else>
              {{ scope.row.status }}
            </div>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150" align="center">
          <template #default="scope">
            <el-button type="info" size="small" @click="viewOrderDetail(scope.row.id)">查看明细</el-button>
          </template>
        </el-table-column>
      </el-table>
      
      <!-- 分页 -->
      <div class="pagination-container">
        <el-pagination
          v-model:current-page="queryParams.pageNum"
          v-model:page-size="queryParams.pageSize"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          :total="total"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </el-card>

    <!-- 订单明细对话框 -->
    <el-dialog
      v-model="dialogVisible"
      title="订单明细"
      width="800px"
    >
      <el-table :data="orderDetailList" style="width: 100%">
        <el-table-column prop="dishName" label="菜品名称" width="200" align="center" />
        <el-table-column prop="specName" label="规格" width="150" align="center" />
        <el-table-column prop="quantity" label="数量" width="100" align="center" />
        <el-table-column prop="unitPrice" label="单价" width="100" align="center" />
        <el-table-column prop="totalPrice" label="小计" width="100" align="center" />
      </el-table>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import request from '@/utils/request'
import { ElMessage, ElMessageBox } from 'element-plus'

// 订单列表数据
const orderList = ref([])
// 订单明细数据
const orderDetailList = ref([])
// 总条数
const total = ref(0)
// 查询参数
const queryParams = ref({
  pageNum: 1,
  pageSize: 10
})
// 对话框显示状态
const dialogVisible = ref(false)

// 格式化日期
const formatDate = (dateStr) => {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  return date.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  })
}

// 获取订单列表
const getOrderList = () => {
  request({
    url: '/order/selectPage',
    method: 'get',
    params: queryParams.value
  }).then(res => {
    if (res.code === 1) {
      orderList.value = res.data.list
      total.value = res.data.total
    }
  })
}

// 接受订单
const acceptOrder = (orderId) => {
  ElMessageBox.confirm('确定要接受这个订单吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    request({
      url: `/order/acceptOrder/${orderId}`,
      method: 'put'
    }).then(res => {
      if (res.code === 1) {
        ElMessage.success(res.msg)
        getOrderList()
      }
    })
  }).catch(() => {
    // 取消操作
  })
}

// 取消订单
const cancelOrder = (orderId) => {
  ElMessageBox.confirm('确定要取消这个订单吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'danger'
  }).then(() => {
    request({
      url: `/order/cancelOrder/${orderId}`,
      method: 'put'
    }).then(res => {
      if (res.code === 1) {
        ElMessage.success(res.msg)
        getOrderList()
      }
    })
  }).catch(() => {
    // 取消操作
  })
}

// 查看订单明细
const viewOrderDetail = (orderId) => {
  request({
    url: `/order/selectDetail/${orderId}`,
    method: 'get'
  }).then(res => {
    if (res.code === 1) {
      orderDetailList.value = res.data
      dialogVisible.value = true
    }
  })
}

// 分页大小变化
const handleSizeChange = (size) => {
  queryParams.value.pageSize = size
  getOrderList()
}

// 当前页变化
const handleCurrentChange = (current) => {
  queryParams.value.pageNum = current
  getOrderList()
}

// 初始加载
onMounted(() => {
  getOrderList()
})
</script>

<style scoped>
.order-container {
  padding: 20px;
}

h2 {
  text-align: center;
  margin-bottom: 20px;
}

.pagination-container {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}

.el-button {
  margin: 0 5px;
}
</style>