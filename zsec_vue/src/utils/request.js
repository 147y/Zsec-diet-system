import axios from "axios";
import {ElMessage} from "element-plus";

const request = axios.create({
  baseURL: "http://localhost:9090",
  timeout: 30000,
});

request.interceptors.request.use(config => {
    config.headers['Content-Type'] = 'application/json;charset=utf-8';
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = 'Bearer ' + token;
    }
    return config
    }, error => {
    return Promise.reject(error)
});

request.interceptors.response.use(
    response => {
        let res = response.data;
        if (typeof res === 'string') {
            res = res ? JSON.parse(res): res;
        }
        return res;
    },
    error => {
        if(error.response && error.response.status === 401){
          ElMessage.error('未登录或登录已过期，请重新登录')
          localStorage.removeItem('token')
          localStorage.removeItem('user')
          window.location.href = '/login'
        }else if(error.response && error.response.status === 404){
          ElMessage.error('未找到请求接口')
        }else if(error.response && error.response.status === 500){
          ElMessage.error('系统服务器错误')
        }else{
          ElMessage.error(error.message)
        }
        return Promise.reject(error)
    }
)

export default request;