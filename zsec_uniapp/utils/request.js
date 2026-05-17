const BASE_URL = 'http://localhost:9090';

function request(options) {
  return new Promise((resolve, reject) => {
    const token = uni.getStorageSync('token');
    
    const header = {
      'Content-Type': 'application/json;charset=utf-8'
    };
    
    if (token) {
      header['Authorization'] = 'Bearer ' + token;
    }
    
    uni.request({
      url: BASE_URL + options.url,
      method: options.method || 'GET',
      data: options.data || {},
      header: header,
      success: (res) => {
        if (res.statusCode === 200) {
          resolve(res.data);
        } else if (res.statusCode === 401) {
          uni.removeStorageSync('token');
          uni.removeStorageSync('userInfo');
          uni.showToast({
            title: '登录已过期，请重新登录',
            icon: 'none'
          });
          setTimeout(() => {
            uni.reLaunch({
              url: '/pages/user/user'
            });
          }, 1500);
          reject(res);
        } else {
          reject(res);
        }
      },
      fail: (err) => {
        uni.showToast({
          title: '网络错误，请稍后重试',
          icon: 'none'
        });
        reject(err);
      }
    });
  });
}

export default {
  get(url, data) {
    return request({
      url,
      method: 'GET',
      data
    });
  },
  post(url, data) {
    return request({
      url,
      method: 'POST',
      data
    });
  },
  put(url, data) {
    return request({
      url,
      method: 'PUT',
      data
    });
  },
  delete(url, data) {
    return request({
      url,
      method: 'DELETE',
      data
    });
  }
};
