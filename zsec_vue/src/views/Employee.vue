<template>
  <div>
    <div class="card" style="margin-bottom: 5px; display: flex">
      <el-input style="width: 240px;box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);" v-model="data.name" placeholder="请输入员工姓名" prefix-icon="Search"></el-input>
      <el-button type="primary" style="margin-left: 5px;box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);" @click="load">查询</el-button>
      <div style="display: flex; margin-left: auto;padding-right: 5px">
        <el-button type="primary" @click="handleAdd" style="box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);">新增员工</el-button>
        <el-button type="warning" @click="delByIds" style="margin-left: 20px; margin-right:30px; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);">批量删除</el-button>
      </div>
    </div>
    <div class="card" style="margin-bottom: 5px">
      <el-table :data="data.tableData" stripe @selection-change="handleSelectionChange" max-height="calc(100vh - 254px)">
        <el-table-column type="selection" width="55" />
        <el-table-column label="姓名" prop="name" align="center" />
        <el-table-column label="性别" prop="sex" align="center" />
        <el-table-column label="电话" prop="phone" align="center" />
        <el-table-column label="身份证号码" prop="idCard" align="center" min-width="120" show-overflow-tooltip />
        <el-table-column label="个人介绍" prop="description" align="center" show-overflow-tooltip />
        <el-table-column label="职位" prop="position" align="center" min-width="60" />
        <el-table-column label="状态" prop="status" align="center" min-width="60" />
        <el-table-column fixed="right" label="操作" min-width="120" align="center">
          <template #default="scope">
            <el-button text type="primary" style="margin-left: 0;" :icon="Edit" @click="handleUpdate(scope.row)"> 编辑 </el-button>
            <el-button text type="danger" style="margin-left: 0;" :icon="Delete" @click="del(scope.row.id)"> 删除 </el-button>
          </template>
        </el-table-column>
      </el-table>
      <div style="margin-top: 20px;display: flex;justify-content: center" >
        <el-pagination
            @current-change="load"
            @size-change="load"
            v-model:current-page="data.pageNum"
            v-model:page-size="data.pageSize"
            :page-sizes="[5,10,20,30]"
            background
            layout="sizes, prev, pager, next, jumper"
            :total="data.total"
        />
      </div>
    </div>

    <el-dialog title="员工信息" v-model="data.formVisible" width="600" style="box-shadow: 0 12px 40px rgba(0, 0, 0, 0.6);" destroy-on-close>
      <el-form ref="formRef" :rules="data.rules" :model="data.form" label-width="120px" style="padding-right: 50px;padding-top: 10px">
        <el-form-item label="姓名：" prop="name">
          <el-input v-model="data.form.name" autocomplete="off" placeholder="请输入名称" />
        </el-form-item>
        <el-form-item label="性别：">
          <el-radio-group v-model="data.form.sex">
            <el-radio value="男" label="男"></el-radio>
            <el-radio value="女" label="女"></el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="电话号码：" prop="phone" >
          <el-input v-model="data.form.phone" autocomplete="off" placeholder="请输入电话号码（11位）" />
        </el-form-item>
        <el-form-item label="身份证号码：" prop="idCard" style="padding-top: 10px">
          <el-input v-model="data.form.idCard" autocomplete="off" placeholder="请输入身份证号码（18位）" />
        </el-form-item>
        <el-form-item label="职位：" style="padding-top: 10px">
          <el-select v-model="data.form.position" placeholder="请选择职位">
            <el-option label="厨师" value="厨师"></el-option>
            <el-option label="收银员" value="收银员"></el-option>
            <el-option label="保洁员" value="保洁员"></el-option>
            <el-option label="管理员" value="管理员"></el-option>
            <el-option label="配送员" value="配送员"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="个人介绍：" style="padding-top: 10px">
          <el-input :rows="3" type="textarea" v-model="data.form.description" autocomplete="off" placeholder="请输入个人介绍" />
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="data.formVisible = false">取消</el-button>
          <el-button type="primary" @click="save">
            保存
          </el-button>
        </div>
      </template>
    </el-dialog>

  </div>
</template>



<script setup>
import { reactive,ref } from "vue";
import {Edit, Delete,Search} from "@element-plus/icons-vue";
import request from "@/utils/request";
import {ElMessage, ElMessageBox} from "element-plus";

const data = reactive({
  name: null,//模糊搜索
  pageNum: 1,
  pageSize: 20,
  total:0,
  tableData: [],//展示表格数据
  formVisible: false,//新增/编辑弹窗
  form: {},
  ids: [],
  rules:{
    name:[
        { required: true, message: '请输入员工姓名', trigger: 'blur' }
    ],
    phone:[
        { required: true, message: '请输入电话号码', trigger: 'blur' }
    ],
    idCard:[
        { required: true, message: '请输入身份证号码', trigger: 'blur' }
    ]
  }
})

const formRef = ref()

const load = () => {
  request.get('/employee/selectPage', {
    params: {
      pageNum: data.pageNum,
      pageSize: data.pageSize,
      name: data.name
    }
  }).then(res => {
    console.log(res.data)
    data.tableData = res.data.list
    data.total = res.data.total
  })
}

const handleAdd = () => {
  data.formVisible = true
  data.form = {}
}

const save = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      data.form.id ? update() : add()
      data.formVisible = false
    }
  })
}

const add = () => {
  request.post('/employee/add', data.form).then(res => {
    if (res.code === 1) {
      ElMessage.success('保存成功')
      load()
    }else {
      ElMessage.error(res.msg)
    }
  })
}

const update = () => {
  request.put('/employee/update', data.form).then(res => {
    if (res.code === 1) {
      ElMessage.success('保存成功')
      load()
    }else {
      ElMessage.error(res.msg)
    }
  })
}

const handleUpdate = (row) => {
  data.form = JSON.parse(JSON.stringify(row))
  data.formVisible = true
}

const del = (id) => {
  ElMessageBox.confirm('此操作将永久删除该员工, 是否继续?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    request.delete('/employee/deleteById/' + id).then(res => {
      if (res.code === 1) {
        ElMessage.success('删除成功')
        load()
      }else {
        ElMessage.error(res.msg)
      }
    })
  }).catch()
}

const handleSelectionChange = (rows) => {
  console.log(rows)
  data.ids = rows.map(row => row.id)
  console.log(data.ids)
}

const delByIds = () => {
  if(data.ids.length === 0){
    ElMessage.warning('请选择要删除的数据')
    return
  }
  ElMessageBox.confirm('此操作将永久删除该员工, 是否继续?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    request.delete('/employee/deleteByIds', {data: data.ids}).then(res => {
      if (res.code === 1) {
        ElMessage.success('删除成功')
        load()
      }else {
        ElMessage.error(res.msg)
      }
    })
  }).catch()
}

load()
</script>
