"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const utils_request = require("../../utils/request.js");
if (!Array) {
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  _easycom_uni_icons2();
}
const _easycom_uni_icons = () => "../../uni_modules/uni-icons/components/uni-icons/uni-icons.js";
if (!Math) {
  _easycom_uni_icons();
}
const _sfc_main = {
  __name: "index",
  setup(__props) {
    const categories = [
      { id: 1, name: "推荐", type: "recommend" },
      { id: 2, name: "全部", type: "all" },
      { id: 3, name: "清新微酸", type: "taste", value: "酸" },
      { id: 4, name: "蜜意甜香", type: "taste", value: "甜" },
      { id: 5, name: "苦韵萦绕", type: "taste", value: "苦" },
      { id: 6, name: "劲爽辛香", type: "taste", value: "辣" },
      { id: 7, name: "鲜咸入味", type: "taste", value: "咸" },
      { id: 8, name: "清淡本味", type: "taste", value: "淡" },
      { id: 9, name: "增肌", type: "goal", value: "增肌" },
      { id: 10, name: "减脂", type: "goal", value: "减脂" }
    ];
    const activeCategory = common_vendor.ref(categories[0]);
    const dishes = common_vendor.ref([]);
    const userInfo = common_vendor.ref({});
    const userTabooList = common_vendor.ref([]);
    const showSpecModal = common_vendor.ref(false);
    const currentDish = common_vendor.ref(null);
    const specGroups = common_vendor.ref([
      { name: "甜度", options: ["半糖", "全糖"] },
      { name: "分量", options: ["小份", "中份", "大份"] }
    ]);
    const selectedSpecs = common_vendor.ref({});
    const quantity = common_vendor.ref(1);
    const showCartModal = common_vendor.ref(false);
    const cart = common_vendor.ref([]);
    const totalPrice = common_vendor.computed(() => {
      return cart.value.reduce((sum, item) => sum + item.price * item.quantity, 0);
    });
    const totalCount = common_vendor.computed(() => {
      return cart.value.reduce((sum, item) => sum + item.quantity, 0);
    });
    const totalNutrition = common_vendor.computed(() => {
      return cart.value.reduce((total, item) => {
        return {
          protein: total.protein + (item.protein || 0) * item.quantity,
          carbohydrate: total.carbohydrate + (item.carbohydrate || 0) * item.quantity,
          fat: total.fat + (item.fat || 0) * item.quantity,
          calorie: total.calorie + (item.calorie || 0) * item.quantity
        };
      }, {
        protein: 0,
        carbohydrate: 0,
        fat: 0,
        calorie: 0
      });
    });
    function handleCategoryClick(category) {
      activeCategory.value = category;
      getDishesByCategory(category);
    }
    async function getDishesByCategory(category) {
      try {
        if (category.type === "recommend") {
          const allRes = await utils_request.request.get("/dish/selectAll", {});
          if (allRes.code === 1) {
            let allDishes = allRes.data;
            allDishes = filterDishesByTaboo(allDishes);
            const recommendedDishes = [];
            const nonRecommendedDishes = [];
            allDishes.forEach((dish) => {
              let isRecommended = false;
              if (userInfo.value.taste && dish.taste === userInfo.value.taste) {
                isRecommended = true;
              }
              if (userInfo.value.goal && dish.goal === userInfo.value.goal) {
                isRecommended = true;
              }
              if (isRecommended) {
                dish.isRecommended = true;
                recommendedDishes.push(dish);
              } else {
                dish.isRecommended = false;
                nonRecommendedDishes.push(dish);
              }
            });
            dishes.value = [...recommendedDishes, ...nonRecommendedDishes];
          } else {
            common_vendor.index.__f__("error", "at pages/index/index.vue:377", "获取菜品失败:", allRes.msg);
          }
        } else {
          let params = {};
          if (category.type === "taste") {
            params.taste = category.value;
          } else if (category.type === "goal") {
            params.goal = category.value;
          }
          const res = await utils_request.request.get("/dish/selectAll", params);
          if (res.code === 1) {
            let allDishes = res.data;
            if (category.type !== "all") {
              allDishes = filterDishesByTaboo(allDishes);
            }
            dishes.value = allDishes;
            dishes.value.forEach((dish) => {
              dish.isRecommended = false;
            });
          } else {
            common_vendor.index.__f__("error", "at pages/index/index.vue:400", "获取菜品失败:", res.msg);
          }
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/index/index.vue:404", "请求失败:", error);
      }
    }
    function filterDishesByTaboo(allDishes) {
      if (!userTabooList.value || userTabooList.value.length === 0) {
        return allDishes;
      }
      return allDishes.filter((dish) => {
        if (!dish.taboo) {
          return true;
        }
        const dishTabooList = dish.taboo.split("/");
        return !dishTabooList.some((taboo) => userTabooList.value.includes(taboo));
      });
    }
    function loadUserInfo() {
      const storedUserInfo = common_vendor.index.getStorageSync("userInfo");
      if (storedUserInfo) {
        userInfo.value = storedUserInfo;
        if (storedUserInfo.taboo) {
          userTabooList.value = storedUserInfo.taboo.split("/");
        } else {
          userTabooList.value = [];
        }
      }
    }
    async function handleSelectSpec(dish) {
      currentDish.value = dish;
      selectedSpecs.value = {};
      quantity.value = 1;
      await getDishFlavors(dish.id);
      showSpecModal.value = true;
    }
    async function getDishFlavors(dishId) {
      try {
        const res = await utils_request.request.get(`/dishFlavor/selectByDishId/${dishId}`);
        if (res.code === 1 && res.data.length > 0) {
          const flavors = res.data;
          specGroups.value = flavors.map((flavor) => ({
            name: flavor.name,
            options: flavor.type.split("/")
          }));
        } else {
          specGroups.value = [];
        }
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/index/index.vue:466", "获取规格数据失败:", error);
        specGroups.value = [];
      }
    }
    function closeSpecModal() {
      showSpecModal.value = false;
      currentDish.value = null;
    }
    function selectSpec(groupName, option) {
      selectedSpecs.value[groupName] = option;
    }
    function decreaseQuantity() {
      if (quantity.value > 1) {
        quantity.value--;
      }
    }
    function increaseQuantity() {
      quantity.value++;
    }
    function addToCart() {
      if (!currentDish.value)
        return;
      const specValues = Object.values(selectedSpecs.value);
      const specString = specValues.join("/");
      const existingItemIndex = cart.value.findIndex(
        (item) => item.id === currentDish.value.id && item.spec === specString
      );
      if (existingItemIndex !== -1) {
        cart.value[existingItemIndex].quantity += quantity.value;
      } else {
        cart.value.push({
          id: currentDish.value.id,
          name: currentDish.value.name,
          imgUrl: currentDish.value.imgUrl,
          price: parseFloat(currentDish.value.price),
          spec: specString,
          quantity: quantity.value,
          // 营养数据
          protein: parseFloat(currentDish.value.protein || 0),
          carbohydrate: parseFloat(currentDish.value.carbohydrate || 0),
          fat: parseFloat(currentDish.value.fat || 0),
          calorie: parseFloat(currentDish.value.calorie || 0)
        });
      }
      if (showSpecModal.value) {
        closeSpecModal();
      }
      common_vendor.index.showToast({ title: "已加入购物车", icon: "success" });
    }
    function showCart() {
      showCartModal.value = true;
    }
    function closeCartModal() {
      showCartModal.value = false;
    }
    function decreaseCartItem(index) {
      if (cart.value[index].quantity > 1) {
        cart.value[index].quantity--;
      } else {
        cart.value.splice(index, 1);
      }
      common_vendor.index.setStorageSync("cart", cart.value);
    }
    function increaseCartItem(index) {
      cart.value[index].quantity++;
      common_vendor.index.setStorageSync("cart", cart.value);
    }
    function goToSettlement() {
      if (cart.value.length === 0) {
        common_vendor.index.showToast({ title: "购物车为空", icon: "none" });
        return;
      }
      common_vendor.index.setStorageSync("cart", cart.value);
      common_vendor.index.navigateTo({
        url: "/pages/settlement/settlement"
      });
    }
    async function refreshPageData() {
      loadUserInfo();
      await getDishesByCategory(activeCategory.value);
      const storedCart = common_vendor.index.getStorageSync("cart");
      cart.value = storedCart ? storedCart : [];
    }
    common_vendor.onMounted(() => {
      refreshPageData();
    });
    common_vendor.onShow(() => {
      refreshPageData();
    });
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: common_assets._imports_0,
        b: common_assets._imports_1,
        c: common_vendor.f(categories, (category, k0, i0) => {
          return {
            a: common_vendor.t(category.name),
            b: category.id,
            c: activeCategory.value.id === category.id ? "bold" : "normal",
            d: activeCategory.value.id === category.id ? "#263978" : "#666",
            e: activeCategory.value.id === category.id ? "#fff" : "transparent",
            f: common_vendor.o(($event) => handleCategoryClick(category), category.id)
          };
        }),
        d: dishes.value.length > 0
      }, dishes.value.length > 0 ? {
        e: common_vendor.f(dishes.value, (dish, k0, i0) => {
          return common_vendor.e({
            a: dish.imgUrl || "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=delicious%20food%20dish&image_size=square",
            b: common_vendor.t(dish.name),
            c: dish.isRecommended
          }, dish.isRecommended ? {} : {}, {
            d: common_vendor.t(dish.description || "暂无描述"),
            e: common_vendor.t(dish.protein || 0),
            f: common_vendor.t(dish.carbohydrate || 0),
            g: common_vendor.t(dish.fat || 0),
            h: common_vendor.t(dish.calorie || 0),
            i: common_vendor.t(dish.price),
            j: common_vendor.o(($event) => handleSelectSpec(dish), dish.id),
            k: dish.id,
            l: dish.isRecommended ? "#f0f8ff" : "transparent",
            m: dish.isRecommended ? "10px" : "0",
            n: dish.isRecommended ? "8px" : "0"
          });
        })
      } : {}, {
        f: common_vendor.t(totalNutrition.value.protein.toFixed(1)),
        g: common_vendor.t(totalNutrition.value.carbohydrate.toFixed(1)),
        h: common_vendor.t(totalNutrition.value.fat.toFixed(1)),
        i: common_vendor.t(totalNutrition.value.calorie.toFixed(1)),
        j: common_vendor.o(showCart),
        k: common_vendor.p({
          type: "cart",
          size: "20"
        }),
        l: common_vendor.t(totalPrice.value.toFixed(2)),
        m: common_vendor.t(totalCount.value),
        n: common_vendor.o(goToSettlement),
        o: showSpecModal.value
      }, showSpecModal.value ? common_vendor.e({
        p: common_vendor.o(closeSpecModal),
        q: common_vendor.p({
          type: "close",
          size: "24"
        }),
        r: currentDish.value
      }, currentDish.value ? {
        s: currentDish.value.imgUrl || "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=delicious%20food%20dish&image_size=square",
        t: common_vendor.t(currentDish.value.name),
        v: common_vendor.t(currentDish.value.price),
        w: common_vendor.t(currentDish.value.protein || 0),
        x: common_vendor.t(currentDish.value.carbohydrate || 0),
        y: common_vendor.t(currentDish.value.fat || 0),
        z: common_vendor.t(currentDish.value.calorie || 0)
      } : {}, {
        A: common_vendor.f(specGroups.value, (specGroup, index, i0) => {
          return {
            a: common_vendor.t(specGroup.name),
            b: common_vendor.f(specGroup.options, (option, optionIndex, i1) => {
              return {
                a: common_vendor.t(option),
                b: optionIndex,
                c: selectedSpecs.value[specGroup.name] === option ? "1px solid #263978" : "1px solid #ddd",
                d: selectedSpecs.value[specGroup.name] === option ? "#263978" : "#666",
                e: selectedSpecs.value[specGroup.name] === option ? "#e6f0ff" : "#fff",
                f: common_vendor.o(($event) => selectSpec(specGroup.name, option), optionIndex)
              };
            }),
            c: index
          };
        }),
        B: common_vendor.o(decreaseQuantity),
        C: common_vendor.t(quantity.value),
        D: common_vendor.o(increaseQuantity),
        E: common_vendor.o(addToCart)
      }) : {}, {
        F: showCartModal.value
      }, showCartModal.value ? common_vendor.e({
        G: common_vendor.o(closeCartModal),
        H: common_vendor.p({
          type: "close",
          size: "24"
        }),
        I: cart.value.length > 0
      }, cart.value.length > 0 ? {
        J: common_vendor.f(cart.value, (item, index, i0) => {
          return {
            a: item.imgUrl || "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=delicious%20food%20dish&image_size=square",
            b: common_vendor.t(item.name),
            c: common_vendor.t(item.spec),
            d: common_vendor.t(((item.protein || 0) * item.quantity).toFixed(1)),
            e: common_vendor.t(((item.carbohydrate || 0) * item.quantity).toFixed(1)),
            f: common_vendor.t(((item.fat || 0) * item.quantity).toFixed(1)),
            g: common_vendor.t(((item.calorie || 0) * item.quantity).toFixed(1)),
            h: common_vendor.t(item.price),
            i: common_vendor.o(($event) => decreaseCartItem(index), index),
            j: common_vendor.t(item.quantity),
            k: common_vendor.o(($event) => increaseCartItem(index), index),
            l: index
          };
        })
      } : {}, {
        K: common_vendor.t(totalPrice.value.toFixed(2)),
        L: common_vendor.o(goToSettlement)
      }) : {});
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/index.js.map
