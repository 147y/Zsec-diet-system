"use strict";
const common_vendor = require("../common/vendor.js");
const BASE_URL = "http://localhost:9090";
function request(options) {
  return new Promise((resolve, reject) => {
    const token = common_vendor.index.getStorageSync("token");
    const header = {
      "Content-Type": "application/json;charset=utf-8"
    };
    if (token) {
      header["Authorization"] = "Bearer " + token;
    }
    common_vendor.index.request({
      url: BASE_URL + options.url,
      method: options.method || "GET",
      data: options.data || {},
      header,
      success: (res) => {
        if (res.statusCode === 200) {
          resolve(res.data);
        } else if (res.statusCode === 401) {
          common_vendor.index.removeStorageSync("token");
          common_vendor.index.removeStorageSync("userInfo");
          common_vendor.index.showToast({
            title: "登录已过期，请重新登录",
            icon: "none"
          });
          setTimeout(() => {
            common_vendor.index.reLaunch({
              url: "/pages/user/user"
            });
          }, 1500);
          reject(res);
        } else {
          reject(res);
        }
      },
      fail: (err) => {
        common_vendor.index.showToast({
          title: "网络错误，请稍后重试",
          icon: "none"
        });
        reject(err);
      }
    });
  });
}
const request$1 = {
  get(url, data) {
    return request({
      url,
      method: "GET",
      data
    });
  },
  post(url, data) {
    return request({
      url,
      method: "POST",
      data
    });
  },
  put(url, data) {
    return request({
      url,
      method: "PUT",
      data
    });
  },
  delete(url, data) {
    return request({
      url,
      method: "DELETE",
      data
    });
  }
};
exports.request = request$1;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/request.js.map
