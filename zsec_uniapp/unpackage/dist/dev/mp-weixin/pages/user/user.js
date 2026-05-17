"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
if (!Array) {
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  _easycom_uni_icons2();
}
const _easycom_uni_icons = () => "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
if (!Math) {
  _easycom_uni_icons();
}
const _sfc_main = {
  __name: "user",
  setup(__props) {
    const isLoggedIn = common_vendor.ref(false);
    const loginModalVisible = common_vendor.ref(false);
    const registerModalVisible = common_vendor.ref(false);
    const profileModalVisible = common_vendor.ref(false);
    const addressModalVisible = common_vendor.ref(false);
    const addAddressModalVisible = common_vendor.ref(false);
    const isEditMode = common_vendor.ref(false);
    const loading = common_vendor.ref(false);
    const loginForm = common_vendor.ref({
      userAccount: "",
      userPassword: ""
    });
    const registerForm = common_vendor.ref({
      userAccount: "",
      userPassword: "",
      confirmPassword: "",
      userName: "",
      phone: ""
    });
    const userInfo = common_vendor.ref({});
    const profileForm = common_vendor.ref({
      userName: "",
      sex: "",
      phone: "",
      weight: "",
      height: "",
      birthDate: "",
      taste: "",
      selectedTaboo: [],
      goal: "",
      userImg: ""
    });
    const sexOptions = ["男", "女"];
    const sexIndex = common_vendor.ref(0);
    const tabooOptions = ["海鲜类", "豆类", "蛋类", "坚果类"];
    const tasteOptions = ["酸", "甜", "苦", "辣", "咸", "淡"];
    const goalOptions = ["增肌", "减脂"];
    const addressList = common_vendor.ref([]);
    const regionValue = common_vendor.ref([]);
    const addressForm = common_vendor.ref({
      id: null,
      userId: null,
      userName: "",
      userPhone: "",
      province: "",
      city: "",
      district: "",
      detailAddress: "",
      isDefault: 0
    });
    function showLoginModal() {
      loginModalVisible.value = true;
    }
    function closeLoginModal() {
      clearLoginForm();
      loginModalVisible.value = false;
    }
    function login() {
      if (!loginForm.value.userAccount || !loginForm.value.userPassword) {
        common_vendor.index.showToast({ title: "请输入账号和密码", icon: "none" });
        return;
      }
      loading.value = true;
      common_vendor.index.request({
        url: "http://localhost:9090/user/login",
        method: "POST",
        data: loginForm.value,
        success: (res) => {
          loading.value = false;
          common_vendor.index.__f__("log", "at pages/user/user.vue:416", "登录响应:", res.data);
          if (res.data.code === 1) {
            isLoggedIn.value = true;
            userInfo.value = res.data.data.user;
            common_vendor.index.setStorageSync("userInfo", res.data.data.user);
            common_vendor.index.setStorageSync("token", res.data.data.token);
            clearLoginForm();
            closeLoginModal();
            setTimeout(() => {
              common_vendor.index.reLaunch({
                url: "/pages/user/user"
              });
            }, 800);
            common_vendor.index.showToast({ title: "登录成功", icon: "success" });
          } else {
            common_vendor.index.showToast({ title: res.data.msg || "登录失败", icon: "none" });
          }
        },
        fail: (err) => {
          loading.value = false;
          common_vendor.index.__f__("error", "at pages/user/user.vue:436", "登录失败:", err);
          common_vendor.index.showToast({ title: "网络错误，请稍后重试", icon: "none" });
        }
      });
    }
    function switchToRegister() {
      clearLoginForm();
      loginModalVisible.value = false;
      registerModalVisible.value = true;
    }
    function switchToLogin() {
      clearRegisterForm();
      registerModalVisible.value = false;
      loginModalVisible.value = true;
    }
    function closeRegisterModal() {
      clearRegisterForm();
      registerModalVisible.value = false;
    }
    function clearRegisterForm() {
      registerForm.value = {
        userAccount: "",
        userPassword: "",
        confirmPassword: "",
        userName: "",
        phone: ""
      };
    }
    function clearLoginForm() {
      loginForm.value = {
        userAccount: "",
        userPassword: ""
      };
    }
    function showProfileModal() {
      if (!isLoggedIn.value) {
        common_vendor.index.showToast({ title: "请先登录", icon: "none" });
        return;
      }
      profileForm.value = {
        userName: userInfo.value.userName || "",
        sex: userInfo.value.sex || "",
        phone: userInfo.value.phone || "",
        weight: userInfo.value.weight || "",
        height: userInfo.value.height || "",
        birthDate: userInfo.value.birthDate ? userInfo.value.birthDate.split("T")[0] : "",
        taste: userInfo.value.taste || "",
        selectedTaboo: userInfo.value.taboo ? userInfo.value.taboo.split("/") : [],
        goal: userInfo.value.goal || "",
        userImg: userInfo.value.userImg || ""
      };
      sexIndex.value = sexOptions.indexOf(userInfo.value.sex);
      if (sexIndex.value === -1)
        sexIndex.value = 0;
      profileModalVisible.value = true;
    }
    function closeProfileModal() {
      profileModalVisible.value = false;
    }
    function onSexChange(e) {
      sexIndex.value = e.detail.value;
      profileForm.value.sex = sexOptions[e.detail.value];
    }
    function onBirthDateChange(e) {
      profileForm.value.birthDate = e.detail.value;
    }
    function toggleTaboo(item) {
      const index = profileForm.value.selectedTaboo.indexOf(item);
      if (index > -1) {
        profileForm.value.selectedTaboo.splice(index, 1);
      } else {
        profileForm.value.selectedTaboo.push(item);
      }
    }
    function selectTaste(item) {
      if (profileForm.value.taste === item) {
        profileForm.value.taste = "";
      } else {
        profileForm.value.taste = item;
      }
    }
    function selectGoal(item) {
      if (profileForm.value.goal === item) {
        profileForm.value.goal = "";
      } else {
        profileForm.value.goal = item;
      }
    }
    function updateProfile() {
      if (!profileForm.value.userName) {
        common_vendor.index.showToast({ title: "请输入用户名", icon: "none" });
        return;
      }
      if (profileForm.value.phone) {
        const phoneRegex = /^1[3-9]\d{9}$/;
        if (!phoneRegex.test(profileForm.value.phone)) {
          common_vendor.index.showToast({ title: "请输入正确的手机号", icon: "none" });
          return;
        }
      }
      const tabooStr = profileForm.value.selectedTaboo.length > 0 ? profileForm.value.selectedTaboo.join("/") : "";
      const updateData = {
        id: userInfo.value.id,
        userName: profileForm.value.userName,
        sex: profileForm.value.sex,
        phone: profileForm.value.phone,
        weight: profileForm.value.weight ? Number(profileForm.value.weight) : null,
        height: profileForm.value.height ? Number(profileForm.value.height) : null,
        birthDate: profileForm.value.birthDate,
        taste: profileForm.value.taste,
        taboo: tabooStr,
        goal: profileForm.value.goal,
        userImg: profileForm.value.userImg
      };
      loading.value = true;
      const token = common_vendor.index.getStorageSync("token");
      common_vendor.index.request({
        url: "http://localhost:9090/user/update",
        method: "POST",
        header: {
          "Authorization": `Bearer ${token}`
        },
        data: updateData,
        success: (res) => {
          loading.value = false;
          common_vendor.index.__f__("log", "at pages/user/user.vue:594", "更新个人信息响应:", res.data);
          if (res.data.code === 1) {
            userInfo.value = { ...userInfo.value, ...updateData };
            common_vendor.index.setStorageSync("userInfo", userInfo.value);
            closeProfileModal();
            common_vendor.index.showToast({ title: "更新成功", icon: "success" });
          } else {
            common_vendor.index.showToast({ title: res.data.msg || "更新失败", icon: "none" });
          }
        },
        fail: (err) => {
          loading.value = false;
          common_vendor.index.__f__("error", "at pages/user/user.vue:609", "更新个人信息失败:", err);
          common_vendor.index.showToast({ title: "网络错误，请稍后重试", icon: "none" });
        }
      });
    }
    function chooseAvatar() {
      common_vendor.index.chooseImage({
        count: 1,
        sizeType: ["compressed"],
        sourceType: ["album", "camera"],
        success: (res) => {
          const tempFilePaths = res.tempFilePaths;
          uploadAvatar(tempFilePaths[0]);
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/user/user.vue:626", "选择图片失败:", err);
          common_vendor.index.showToast({ title: "选择图片失败", icon: "none" });
        }
      });
    }
    function uploadAvatar(filePath) {
      common_vendor.index.showLoading({ title: "上传中..." });
      const token = common_vendor.index.getStorageSync("token");
      common_vendor.index.uploadFile({
        url: "http://localhost:9090/user/uploadAvatar",
        filePath,
        name: "file",
        header: {
          "Authorization": `Bearer ${token}`
        },
        formData: {
          userId: userInfo.value.id
        },
        success: (res) => {
          common_vendor.index.hideLoading();
          common_vendor.index.__f__("log", "at pages/user/user.vue:649", "上传头像响应:", res);
          if (res.statusCode === 200) {
            const data = JSON.parse(res.data);
            if (data.code === 1) {
              profileForm.value.userImg = data.data;
              common_vendor.index.showToast({ title: "头像上传成功", icon: "success" });
            } else {
              common_vendor.index.showToast({ title: data.msg || "上传失败", icon: "none" });
            }
          } else {
            common_vendor.index.showToast({ title: "上传失败", icon: "none" });
          }
        },
        fail: (err) => {
          common_vendor.index.hideLoading();
          common_vendor.index.__f__("error", "at pages/user/user.vue:665", "上传头像失败:", err);
          common_vendor.index.showToast({ title: "网络错误，请稍后重试", icon: "none" });
        }
      });
    }
    function register() {
      if (!registerForm.value.userAccount || !registerForm.value.userPassword || !registerForm.value.confirmPassword || !registerForm.value.userName || !registerForm.value.phone) {
        common_vendor.index.showToast({ title: "请填写完整信息", icon: "none" });
        return;
      }
      if (registerForm.value.userPassword !== registerForm.value.confirmPassword) {
        common_vendor.index.showToast({ title: "两次密码不一致", icon: "none" });
        return;
      }
      const phoneRegex = /^1[3-9]\d{9}$/;
      if (!phoneRegex.test(registerForm.value.phone)) {
        common_vendor.index.showToast({ title: "请输入正确的手机号", icon: "none" });
        return;
      }
      loading.value = true;
      const registerData = {
        userAccount: registerForm.value.userAccount,
        userPassword: registerForm.value.userPassword,
        userName: registerForm.value.userName,
        phone: registerForm.value.phone
      };
      common_vendor.index.request({
        url: "http://localhost:9090/user/register",
        method: "POST",
        data: registerData,
        success: (res) => {
          loading.value = false;
          common_vendor.index.__f__("log", "at pages/user/user.vue:706", "注册响应:", res.data);
          if (res.data.code === 1) {
            clearRegisterForm();
            closeRegisterModal();
            common_vendor.index.showToast({
              title: "注册成功",
              icon: "success",
              duration: 1500
            });
            setTimeout(() => {
              switchToLogin();
            }, 1500);
          } else {
            common_vendor.index.showToast({ title: res.data.msg || "注册失败", icon: "none" });
          }
        },
        fail: (err) => {
          loading.value = false;
          common_vendor.index.__f__("error", "at pages/user/user.vue:727", "注册失败:", err);
          common_vendor.index.showToast({ title: "网络错误，请稍后重试", icon: "none" });
        }
      });
    }
    function logout() {
      common_vendor.index.showModal({
        title: "确认退出",
        content: "确定退出登录吗？",
        showCancel: true,
        cancelText: "取消",
        confirmText: "确定",
        success: function(res) {
          if (res.confirm) {
            isLoggedIn.value = false;
            userInfo.value = {};
            common_vendor.index.removeStorageSync("userInfo");
            common_vendor.index.removeStorageSync("token");
            setTimeout(() => {
              common_vendor.index.reLaunch({
                url: "/pages/user/user"
              });
            }, 800);
            common_vendor.index.showToast({ title: "退出登录成功", icon: "success" });
          }
        }
      });
    }
    function showAddressModal() {
      if (!isLoggedIn.value) {
        common_vendor.index.showToast({ title: "请先登录", icon: "none" });
        return;
      }
      loadAddressList();
      addressModalVisible.value = true;
    }
    function closeAddressModal() {
      addressModalVisible.value = false;
    }
    function loadAddressList() {
      const token = common_vendor.index.getStorageSync("token");
      common_vendor.index.request({
        url: `http://localhost:9090/userAddress/selectAll/${userInfo.value.id}`,
        method: "GET",
        header: {
          "Authorization": `Bearer ${token}`
        },
        success: (res) => {
          if (res.data.code === 1) {
            addressList.value = res.data.data;
          } else {
            common_vendor.index.showToast({ title: res.data.msg || "加载地址失败", icon: "none" });
          }
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/user/user.vue:809", "加载地址失败:", err);
          common_vendor.index.showToast({ title: "网络错误，请稍后重试", icon: "none" });
        }
      });
    }
    function showAddAddressModal() {
      isEditMode.value = false;
      addressForm.value = {
        id: null,
        userId: userInfo.value.id,
        userName: "",
        userPhone: "",
        province: "",
        city: "",
        district: "",
        detailAddress: "",
        isDefault: 0
      };
      regionValue.value = [];
      addAddressModalVisible.value = true;
    }
    function editAddress(item) {
      isEditMode.value = true;
      addressForm.value = {
        id: item.id,
        userId: item.userId,
        userName: item.userName,
        userPhone: item.userPhone,
        province: item.province,
        city: item.city,
        district: item.district,
        detailAddress: item.detailAddress,
        isDefault: item.isDefault
      };
      regionValue.value = [item.province, item.city, item.district];
      addAddressModalVisible.value = true;
    }
    function onRegionChange(e) {
      const value = e.detail.value;
      regionValue.value = value;
      addressForm.value.province = value[0];
      addressForm.value.city = value[1];
      addressForm.value.district = value[2];
    }
    function closeAddAddressModal() {
      addAddressModalVisible.value = false;
    }
    function saveAddress() {
      if (!addressForm.value.userName || !addressForm.value.userPhone || !addressForm.value.province || !addressForm.value.city || !addressForm.value.district || !addressForm.value.detailAddress) {
        common_vendor.index.showToast({ title: "请填写完整地址信息", icon: "none" });
        return;
      }
      const phoneRegex = /^1[3-9]\d{9}$/;
      if (!phoneRegex.test(addressForm.value.userPhone)) {
        common_vendor.index.showToast({ title: "请输入正确的手机号", icon: "none" });
        return;
      }
      loading.value = true;
      const url = isEditMode.value ? "http://localhost:9090/userAddress/update" : "http://localhost:9090/userAddress/add";
      const method = isEditMode.value ? "PUT" : "POST";
      const token = common_vendor.index.getStorageSync("token");
      common_vendor.index.request({
        url,
        method,
        header: {
          "Authorization": `Bearer ${token}`
        },
        data: addressForm.value,
        success: (res) => {
          loading.value = false;
          if (res.data.code === 1) {
            common_vendor.index.showToast({ title: isEditMode.value ? "更新成功" : "添加成功", icon: "success" });
            closeAddAddressModal();
            loadAddressList();
          } else {
            common_vendor.index.showToast({ title: res.data.msg || "操作失败", icon: "none" });
          }
        },
        fail: (err) => {
          loading.value = false;
          common_vendor.index.__f__("error", "at pages/user/user.vue:906", "保存地址失败:", err);
          common_vendor.index.showToast({ title: "网络错误，请稍后重试", icon: "none" });
        }
      });
    }
    function setDefaultAddress(id) {
      const token = common_vendor.index.getStorageSync("token");
      common_vendor.index.request({
        url: `http://localhost:9090/userAddress/setDefault/${id}`,
        method: "PUT",
        header: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        data: {
          userId: userInfo.value.id
        },
        success: (res) => {
          if (res.data.code === 1) {
            common_vendor.index.showToast({ title: "设置默认地址成功", icon: "success" });
            loadAddressList();
          } else {
            common_vendor.index.showToast({ title: res.data.msg || "设置失败", icon: "none" });
          }
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/user/user.vue:934", "设置默认地址失败:", err);
          common_vendor.index.showToast({ title: "网络错误，请稍后重试", icon: "none" });
        }
      });
    }
    function deleteAddress(id) {
      common_vendor.index.showModal({
        title: "确认删除",
        content: "确定删除该地址吗？",
        showCancel: true,
        cancelText: "取消",
        confirmText: "确定",
        success: function(res) {
          if (res.confirm) {
            const token = common_vendor.index.getStorageSync("token");
            common_vendor.index.request({
              url: `http://localhost:9090/userAddress/deleteById/${id}`,
              method: "DELETE",
              header: {
                "Authorization": `Bearer ${token}`
              },
              success: (res2) => {
                if (res2.data.code === 1) {
                  common_vendor.index.showToast({ title: "删除成功", icon: "success" });
                  loadAddressList();
                } else {
                  common_vendor.index.showToast({ title: res2.data.msg || "删除失败", icon: "none" });
                }
              },
              fail: (err) => {
                common_vendor.index.__f__("error", "at pages/user/user.vue:966", "删除地址失败:", err);
                common_vendor.index.showToast({ title: "网络错误，请稍后重试", icon: "none" });
              }
            });
          }
        }
      });
    }
    common_vendor.onMounted(() => {
      const storedUserInfo = common_vendor.index.getStorageSync("userInfo");
      if (storedUserInfo) {
        isLoggedIn.value = true;
        userInfo.value = storedUserInfo;
      }
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: !isLoggedIn.value
      }, !isLoggedIn.value ? {
        b: common_assets._imports_0$1,
        c: common_vendor.o(showLoginModal)
      } : {
        d: userInfo.value.userImg || "/static/DefaultUser.png"
      }, {
        e: isLoggedIn.value
      }, isLoggedIn.value ? {
        f: common_vendor.t(userInfo.value.userName || "用户昵称")
      } : {}, {
        g: common_vendor.p({
          type: "right",
          size: "14"
        }),
        h: common_vendor.o(showProfileModal),
        i: common_vendor.p({
          type: "right",
          size: "14"
        }),
        j: common_vendor.o(showAddressModal),
        k: common_vendor.p({
          type: "right",
          size: "14"
        }),
        l: common_vendor.p({
          type: "right",
          size: "14"
        }),
        m: common_vendor.p({
          type: "right",
          size: "14"
        }),
        n: isLoggedIn.value
      }, isLoggedIn.value ? {
        o: common_vendor.o(logout)
      } : {}, {
        p: loginModalVisible.value
      }, loginModalVisible.value ? {
        q: loginForm.value.userAccount,
        r: common_vendor.o(($event) => loginForm.value.userAccount = $event.detail.value),
        s: loginForm.value.userPassword,
        t: common_vendor.o(($event) => loginForm.value.userPassword = $event.detail.value),
        v: common_vendor.o(switchToRegister),
        w: common_vendor.o(closeLoginModal),
        x: common_vendor.o(login)
      } : {}, {
        y: registerModalVisible.value
      }, registerModalVisible.value ? {
        z: registerForm.value.userAccount,
        A: common_vendor.o(($event) => registerForm.value.userAccount = $event.detail.value),
        B: registerForm.value.userPassword,
        C: common_vendor.o(($event) => registerForm.value.userPassword = $event.detail.value),
        D: registerForm.value.confirmPassword,
        E: common_vendor.o(($event) => registerForm.value.confirmPassword = $event.detail.value),
        F: registerForm.value.userName,
        G: common_vendor.o(($event) => registerForm.value.userName = $event.detail.value),
        H: registerForm.value.phone,
        I: common_vendor.o(($event) => registerForm.value.phone = $event.detail.value),
        J: common_vendor.o(switchToLogin),
        K: common_vendor.o(closeRegisterModal),
        L: common_vendor.o(register)
      } : {}, {
        M: profileModalVisible.value
      }, profileModalVisible.value ? {
        N: profileForm.value.userImg || userInfo.value.userImg || "/static/DefaultUser.png",
        O: common_vendor.o(chooseAvatar),
        P: profileForm.value.userName,
        Q: common_vendor.o(($event) => profileForm.value.userName = $event.detail.value),
        R: common_vendor.t(sexOptions[sexIndex.value] || "请选择性别"),
        S: sexOptions,
        T: common_vendor.o(onSexChange),
        U: profileForm.value.phone,
        V: common_vendor.o(($event) => profileForm.value.phone = $event.detail.value),
        W: profileForm.value.weight,
        X: common_vendor.o(($event) => profileForm.value.weight = $event.detail.value),
        Y: profileForm.value.height,
        Z: common_vendor.o(($event) => profileForm.value.height = $event.detail.value),
        aa: common_vendor.t(profileForm.value.birthDate || "请选择生日"),
        ab: common_vendor.o(onBirthDateChange),
        ac: common_vendor.f(tabooOptions, (item, index, i0) => {
          return {
            a: common_vendor.t(item),
            b: index,
            c: profileForm.value.selectedTaboo.includes(item) ? "#263978" : "white",
            d: profileForm.value.selectedTaboo.includes(item) ? "white" : "#333",
            e: common_vendor.o(($event) => toggleTaboo(item), index)
          };
        }),
        ad: common_vendor.f(tasteOptions, (item, index, i0) => {
          return {
            a: common_vendor.t(item),
            b: index,
            c: profileForm.value.taste === item ? "#263978" : "white",
            d: profileForm.value.taste === item ? "white" : "#333",
            e: common_vendor.o(($event) => selectTaste(item), index)
          };
        }),
        ae: common_vendor.f(goalOptions, (item, index, i0) => {
          return {
            a: common_vendor.t(item),
            b: index,
            c: profileForm.value.goal === item ? "#263978" : "white",
            d: profileForm.value.goal === item ? "white" : "#333",
            e: common_vendor.o(($event) => selectGoal(item), index)
          };
        }),
        af: common_vendor.o(closeProfileModal),
        ag: common_vendor.o(updateProfile)
      } : {}, {
        ah: addressModalVisible.value
      }, addressModalVisible.value ? common_vendor.e({
        ai: addressList.value.length > 0
      }, addressList.value.length > 0 ? {
        aj: common_vendor.f(addressList.value, (item, index, i0) => {
          return common_vendor.e({
            a: common_vendor.t(item.userName),
            b: common_vendor.t(item.userPhone),
            c: item.isDefault === 1
          }, item.isDefault === 1 ? {} : {}, {
            d: common_vendor.t(item.province),
            e: common_vendor.t(item.city),
            f: common_vendor.t(item.district),
            g: common_vendor.t(item.detailAddress),
            h: item.isDefault !== 1
          }, item.isDefault !== 1 ? {
            i: common_vendor.o(($event) => setDefaultAddress(item.id), item.id)
          } : {}, {
            j: common_vendor.o(($event) => editAddress(item), item.id),
            k: common_vendor.o(($event) => deleteAddress(item.id), item.id),
            l: item.id
          });
        })
      } : {}, {
        ak: common_vendor.o(closeAddressModal),
        al: common_vendor.o(showAddAddressModal)
      }) : {}, {
        am: addAddressModalVisible.value
      }, addAddressModalVisible.value ? {
        an: common_vendor.t(isEditMode.value ? "编辑地址" : "添加地址"),
        ao: addressForm.value.userName,
        ap: common_vendor.o(($event) => addressForm.value.userName = $event.detail.value),
        aq: addressForm.value.userPhone,
        ar: common_vendor.o(($event) => addressForm.value.userPhone = $event.detail.value),
        as: common_vendor.t(addressForm.value.province && addressForm.value.city && addressForm.value.district ? addressForm.value.province + " " + addressForm.value.city + " " + addressForm.value.district : "请选择省市区"),
        at: regionValue.value,
        av: common_vendor.o(onRegionChange),
        aw: addressForm.value.detailAddress,
        ax: common_vendor.o(($event) => addressForm.value.detailAddress = $event.detail.value),
        ay: addressForm.value.isDefault === 1 ? "20px" : "2px",
        az: common_vendor.o(($event) => addressForm.value.isDefault = addressForm.value.isDefault === 1 ? 0 : 1),
        aA: addressForm.value.isDefault === 1 ? "#263978" : "#ddd",
        aB: common_vendor.o(closeAddAddressModal),
        aC: common_vendor.o(saveAddress)
      } : {});
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/user/user.js.map
