<template>
  <div class="delivery-container">
    <h2>配送管理</h2>
    <el-card>
      <el-table :data="orderList" style="width: 100%">
        <el-table-column prop="id" label="订单ID" width="100" align="center" />
        <el-table-column prop="userName" label="用户姓名" width="120" align="center" />
        <el-table-column prop="userPhone" label="用户电话" width="150" align="center" />
        <el-table-column prop="userAddress" label="用户地址" min-width="200" align="center" />
        <el-table-column prop="orderPrice" label="订单金额" width="120" align="center" />
        <el-table-column prop="employeeName" label="配送员" width="120" align="center" />
        <el-table-column prop="employeePhone" label="配送员电话" width="150" align="center" />
        <el-table-column prop="startTime" label="下单时间" width="180" align="center">
          <template #default="scope">
            {{ formatDate(scope.row.startTime) }}
          </template>
        </el-table-column>
        <el-table-column prop="status" label="订单状态" width="120" align="center" />
        <el-table-column label="操作" width="150" align="center">
          <template #default="scope">
            <div v-if="scope.row.status === '待配送'">
              <el-button type="primary" size="small" @click="selectCourier(scope.row.id)">选择配送员</el-button>
            </div>
            <div v-else-if="scope.row.status === '配送中'">
              <el-button type="success" size="small" @click="completeDelivery(scope.row.id)">点击送达</el-button>
            </div>
            <div v-else>
              <el-button type="info" size="small" @click="viewOrderDetail(scope.row.id)">查看明细</el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 选择配送员对话框 -->
    <el-dialog
      v-model="courierDialogVisible"
      title="选择配送员"
      width="500px"
    >
      <el-form :model="courierForm" label-width="80px">
        <el-form-item label="配送员">
          <el-select v-model="courierForm.employeeId" placeholder="请选择配送员" @change="handleCourierChange">
            <el-option
              v-for="courier in courierList"
              :key="courier.id"
              :label="courier.name"
              :value="courier.id"
            />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="courierDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="confirmCourier">确定</el-button>
        </span>
      </template>
    </el-dialog>

    <!-- 订单明细对话框 -->
    <el-dialog
      v-model="detailDialogVisible"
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
// 配送员列表
const courierList = ref([])
// 选择配送员对话框显示状态
const courierDialogVisible = ref(false)
// 订单明细对话框显示状态
const detailDialogVisible = ref(false)
// 当前操作的订单ID
const currentOrderId = ref(null)
// 配送员表单
const courierForm = ref({
  employeeId: '',
  employeeName: '',
  employeePhone: ''
})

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

// 获取配送订单列表
const getDeliveryOrders = () => {
  request({
    url: '/order/selectDeliveryOrders',
    method: 'get'
  }).then(res => {
    if (res.code === 1) {
      orderList.value = res.data
    }
  })
}

// 获取空闲配送员列表
const getAvailableCouriers = () => {
  request({
    url: '/employee/selectAvailableCouriers',
    method: 'get'
  }).then(res => {
    if (res.code === 1) {
      courierList.value = res.data
    }
  })
}

// 选择配送员
const selectCourier = (orderId) => {
  currentOrderId.value = orderId
  courierForm.value = {
    employeeId: '',
    employeeName: ''
  }
  getAvailableCouriers()
  courierDialogVisible.value = true
}

// 处理配送员选择变化
const handleCourierChange = (employeeId) => {
  const selectedCourier = courierList.value.find(courier => courier.id === employeeId)
  if (selectedCourier) {
    courierForm.value.employeeName = selectedCourier.name
    courierForm.value.employeePhone = selectedCourier.phone
  }
}

// 确认选择配送员
const confirmCourier = () => {
  if (!courierForm.value.employeeId || !courierForm.value.employeeName) {
    ElMessage.warning('请选择配送员')
    return
  }
  
  ElMessageBox.confirm(`你确定选择${courierForm.value.employeeName}进行配送吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    request({
      url: '/order/assignDelivery',
      method: 'put',
      params: {
        orderId: currentOrderId.value,
        employeeId: courierForm.value.employeeId,
        employeeName: courierForm.value.employeeName,
        employeePhone: courierForm.value.employeePhone
      }
    }).then(res => {
      if (res.code === 1) {
        ElMessage.success(res.msg)
        courierDialogVisible.value = false
        getDeliveryOrders()
      }
    })
  }).catch(() => {
    // 取消操作
  })
}

// 订单送达
const completeDelivery = (orderId) => {
  ElMessageBox.confirm('你确定订单已送达吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'success'
  }).then(() => {
    request({
      url: `/order/completeDelivery/${orderId}`,
      method: 'put'
    }).then(res => {
      if (res.code === 1) {
        ElMessage.success(res.msg)
        getDeliveryOrders()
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
      detailDialogVisible.value = true
    }
  })
}

// 初始加载
onMounted(() => {
  getDeliveryOrders()
})
</script>

<style scoped>
.delivery-container {
  padding: 20px;
}

h2 {
  text-align: center;
  margin-bottom: 20px;
}

.el-button {
  margin: 0 5px;
}
</style>