<template>
  <div>
    <div class="card" style="margin-bottom: 5px; display: flex">
      <el-input style="width: 240px;box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);" v-model="data.name" placeholder="请输入菜品姓名" prefix-icon="Search"></el-input>
      <el-button type="primary" style="margin-left: 5px;box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);" @click="load">查询</el-button>
      <div style="display: flex; margin-left: auto;padding-right: 5px">
        <el-button type="primary" @click="handleAdd" style="box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);">新增菜品</el-button>
        <el-button type="warning" @click="delByIds" style="margin-left: 20px; margin-right:30px; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);">批量删除</el-button>
      </div>
    </div>
    <div class="card" style="margin-bottom: 5px">
      <el-table :data="data.tableData" stripe @selection-change="handleSelectionChange" max-height="calc(100vh - 254px)">
        <el-table-column type="selection" width="55" />
        <el-table-column label="菜品图片" align="center" >
          <template #default="scope">
            <el-popover placement="right" width="280" trigger="hover">
              <template #reference>
                <img :src="scope.row.imgUrl" style="width: 100px; height: 100px; border-radius: 5px; filter: drop-shadow(-8px 8px 1px rgba(0, 0, 0, 0.6));" />
              </template>
              <div style="padding:8px;">
                <div style="font-size:14px;font-weight:bold;text-align:center;margin-bottom:8px;color:#303133;">{{scope.row.name}} 营养成分</div>
                <el-table :data="[{n:'蛋白质',v:scope.row.protein||0,u:'g/份'},{n:'碳水',v:scope.row.carbohydrate||0,u:'g/份'},{n:'糖分',v:scope.row.fat||0,u:'g/份'},{n:'热量',v:scope.row.calorie||0,u:'kcal/份'}]" border size="small" style="width:100%;font-size:12px;">
                  <el-table-column label="成分" prop="n" align="center" width="80" style="font-size:12px;"/>
                  <el-table-column label="含量" prop="v" align="center" width="80" style="font-size:12px;"/>
                  <el-table-column label="单位" prop="u" align="center" style="font-size:12px;"/>
                </el-table>
              </div>
            </el-popover>
          </template>
        </el-table-column>
        <el-table-column label="菜品名称" prop="name" align="center" />
        <el-table-column label="价格" prop="price" align="center" />
        <el-table-column label="蛋白质（g）" prop="protein" align="center" min-width="80"/>
        <el-table-column label="碳水(g)" prop="carbohydrate" align="center" min-width="60" />
        <el-table-column label="糖分(g)" prop="fat" align="center" min-width="60" />
        <el-table-column label="热量(kcal)" prop="calorie" align="center" min-width="60" />
        <el-table-column label="状态" prop="status" align="center" min-width="60" />
        <el-table-column label="个人介绍" prop="description" align="center" show-overflow-tooltip />
        <el-table-column fixed="right" label="操作" min-width="120" align="center">
          <template #default="scope">
            <el-button text type="primary" style="margin-left: 0;" :icon="Edit" @click="handleUpdate(scope.row)"> 编辑 </el-button>
            <el-button 
              text 
              :type="scope.row.status === '在售' ? 'warning' : 'success'" 
              style="margin-left: 0;" 
              :icon="scope.row.status === '在售' ? SoldOut : Sell"
              @click="updateStatus(scope.row.id, scope.row.status === '在售' ? '停售' : '在售')"
            > 
              {{ scope.row.status === '在售' ? '点击停售' : '点击出售' }} 
            </el-button>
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

    <el-dialog title="菜品信息" v-model="data.formVisible" width="600" style="box-shadow: 0 12px 40px rgba(0, 0, 0, 0.6);">
      <el-form :model="data.form" label-width="120px" style="padding-right: 50px;padding-top: 10px">
        <el-form-item label="菜品名称：">
          <el-input v-model="data.form.name" autocomplete="off" placeholder="请输入菜品名称" />
        </el-form-item>
        <el-form-item label="图片：">
          <el-upload
              class="avatar-uploader"
              action="http://localhost:9090/files/upload"
              :show-file-list="false"
              :on-success="handleAvatarSuccess"
          >
            <img v-if="data.form.imgUrl" :src="data.form.imgUrl" class="avatar" />
            <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
          </el-upload>
        </el-form-item>

        <el-form-item label="菜品价格：">
          <el-input v-model="data.form.price" autocomplete="off" placeholder="请输入菜品价格" />
        </el-form-item>
        <el-form-item label="蛋白质：">
          <el-input v-model="data.form.protein" autocomplete="off" placeholder="请输入菜品的蛋白质量（单份）" />
        </el-form-item>
        <el-form-item label="碳水：">
          <el-input v-model="data.form.carbohydrate" autocomplete="off" placeholder="请输入菜品的碳水量（单份）" />
        </el-form-item>
        <el-form-item label="糖：">
          <el-input v-model="data.form.fat" autocomplete="off" placeholder="请输入菜品的含糖量（单份）" />
        </el-form-item>
        <el-form-item label="热量：">
          <el-input v-model="data.form.calorie" autocomplete="off" placeholder="请输入菜品的惹量（单份）" />
        </el-form-item>
        <el-form-item label="饮食目标：">
          <el-radio-group v-model="data.form.goal">
            <el-radio value="增肌" label="增肌"></el-radio>
            <el-radio value="减脂" label="减脂"></el-radio>
          </el-radio-group>
        </el-form-item >
        <el-form-item label="主风味：">
            <el-radio-group v-model="data.form.taste">
              <el-radio value="酸" label="酸"></el-radio>
              <el-radio value="甜" label="甜"></el-radio>
              <el-radio value="苦" label="苦"></el-radio>
              <el-radio value="辣" label="辣"></el-radio>
              <el-radio value="咸" label="咸"></el-radio>
              <el-radio value="淡" label="淡"></el-radio>
            </el-radio-group>
        </el-form-item>
        <el-form-item label="忌口：">
          <el-checkbox-group v-model="data.form.taboo" :min="0" :max="4">
            <el-checkbox label="豆类" value="豆类"></el-checkbox>
            <el-checkbox label="海鲜类" value="海鲜类"></el-checkbox>
            <el-checkbox label="坚果类" value="坚果类"></el-checkbox>
            <el-checkbox label="蛋类" value="蛋类"></el-checkbox>
          </el-checkbox-group>
        </el-form-item>

        <el-form-item label="口味规格：">
          <el-button type="primary" size="small" icon="Plus" @click="addFlavor">
            增加口味规格
          </el-button>
          <div v-for="(flavor, index) in data.form.flavors" :key="index" style="margin-top: 10px; display: flex; align-items: center; gap: 10px;">
            <el-input
                v-model="flavor.name"
                placeholder="口味类型（如：辣度）"
                style="width: 157px;"
            />
            <el-input
                v-model="flavor.type"
                placeholder="口味参数（如：不辣/微辣/中辣）"
                style="width: 230px;"
            />
            <el-button type="danger" size="small" icon="Delete" @click="deleteFlavor(index)">
            </el-button>
          </div>
        </el-form-item>

        <el-form-item label="菜品介绍：">
          <el-input :rows="3" type="textarea" v-model="data.form.description" autocomplete="off" placeholder="请输入菜品介绍或备注" />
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
import { reactive } from "vue";
import {Edit, Delete, Search, Plus, Sell, SoldOut} from "@element-plus/icons-vue";
import request from "@/utils/request";
import {ElMessage, ElMessageBox} from "element-plus";

const data = reactive({
  name: null,//模糊搜索
  pageNum: 1,
  pageSize: 20,
  total:0,
  tableData: [],//展示表格数据
  formVisible: false,//新增/编辑弹窗
  form: {
    flavors: [],
    taboo: []
  },
  ids: []
})


const load = () => {
  request.get('/dish/selectPage', {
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
  data.form = {
    flavors: [],
    taboo: []
  }
}

const save = () => {
  data.form.id ? update() : add()
  data.formVisible = false
}

const add = () => {
  if (data.form.taboo && data.form.taboo.length > 0) {
    data.form.taboo = data.form.taboo.join('/')
  } else {
    data.form.taboo = null 
  }
  request.post('/dish/add', data.form).then(res => {
    if (res.code === 1) {
      ElMessage.success('保存成功')
      load()
    }else {
      ElMessage.error(res.msg)
    }
  })
}

const update = () => {
  if (data.form.taboo && data.form.taboo.length > 0) {
    data.form.taboo = data.form.taboo.join('/')
  } else {
    data.form.taboo = null 
  }
  request.put('/dish/update', data.form).then(res => {
    if (res.code === 1) {
      ElMessage.success('保存成功')
      load()
    }else {
      ElMessage.error(res.msg)
    }
  })
}

const handleUpdate = (row) => {
  request.get('/dish/selectById/' + row.id).then(res => {
    if (res.code === 1) {
      data.form = res.data;
      if (!data.form.flavors) {
        data.form.flavors = [];
      }
      if (data.form.taboo) {
        data.form.taboo = data.form.taboo.split('/')
      } else {
        data.form.taboo = [];
      }
      data.formVisible = true
    } else {
      ElMessage.error('获取菜品信息失败')
    }
  })
}

const handleAvatarSuccess = (res) => {
  console.log(res)
  data.form.imgUrl = res.data
}

const addFlavor = () => {
  data.form.flavors.push({
    name: '',
    type: ''
  })
}

const deleteFlavor = (index) => {
  data.form.flavors.splice(index, 1)
}

const updateStatus = (id, status) => {
  request.put(`/dish/updateStatus?id=${id}&status=${status}`).then(res => {
    if (res.code === 1) {
      ElMessage.success(status === '在售' ? '出售成功' : '停售成功')
      load()
    }else {
      ElMessage.error(res.msg)
    }
  })
}

const del = (id) => {
  ElMessageBox.confirm('此操作将永久删除该菜品, 是否继续?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    request.delete('/dish/deleteById/' + id).then(res => {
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
    request.delete('/dish/deleteByIds', {data: data.ids}).then(res => {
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

<style scoped>
.avatar-uploader .avatar {
  width: 120px;
  height: 120px;
  display: block;
}
</style>

<style>
.avatar-uploader .el-upload {
  border: 1px dashed var(--el-border-color);
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: var(--el-transition-duration-fast);
}

.avatar-uploader .el-upload:hover {
  border-color: var(--el-color-primary);
}

.el-icon.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 120px;
  height: 120px;
  text-align: center;
}
</style>
