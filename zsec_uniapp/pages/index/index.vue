<template>
	<!-- 最外层容器：占满屏幕高度，垂直flex布局 -->
	<view style="display: flex; flex-direction: column; min-height: 93vh; overflow: hidden;">

		<!-- 1. 顶部导航区（固定高度，作为背景层） -->
		<view style="height: 150px; position: relative;">
			<image
				style="width: 100%; height: 100%; object-fit: cover;"
				src="/static/background.png"
				mode="scaleToFill"
			></image>
		</view>

		<!-- 2. 悬浮头部卡片（与导航区重叠，核心悬浮效果） -->
		<view style="padding-top: 0; background-color: #efefef;">
			<!-- 商家信息卡片 -->
			<view style="margin: -70px 10px 12px; height: 130px; z-index: 10; position: relative; border-radius: 10px; background: #263978; padding: 20px 15px; box-sizing: border-box; display: flex; flex-direction: column; justify-content: flex-start; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);">
				<image 
					src="/static/logo.png" 
					style="position: absolute; top: 16px; right: 16px; width: 60px; height: 60px; border-radius: 8px; background: #263978; padding: 6px; box-shadow: 0 0 5px 4px rgba(0, 0, 0, 0.2); z-index: 11;"
					mode="aspectFit"
				/>
				<text style="color: white; font-size: 20px; font-weight: bold; margin-bottom: 12px; display: block;">个性化膳食</text>
				<view style="margin-bottom: 5%; display: flex; align-items: center; margin-bottom: 8px;">
					<view style="display: flex; align-items: center; margin-right: 15px;">
						<text style="color: #acacac; font-size: 12px;">评分：</text>
						<text style="color: #ffd700; font-size: 16px; margin-right: 4px;">★</text>
						<text style="color: white; font-size: 16px;">4.8</text>
					</view>
					<text style="color: #acacac; font-size: 12px;">月销：</text>
					<text style="color: #e0e0e0; font-size: 14px;">999+</text>
				</view>
				<text style="margin-bottom: 5%; color: #acacac; font-size: 14px; line-height: 2; display: block;">广式茶点 | 老字号 | 免费停车</text>
			</view>
		</view>

		<!-- 3. 中间内容区（分类菜单 + 商品列表） -->
		<view style="flex: 1; display: flex; overflow: hidden;">
			<!-- 左侧分类菜单 -->
			<view style="width: 85px; background-color: #efefef; display: flex; flex-direction: column;">
				<scroll-view style="flex: 1;" scroll-y>
					<view 
						v-for="category in categories" 
						:key="category.id"
						:style="{
							padding: '12px', 
							fontSize: '14px',
							fontWeight: activeCategory.id === category.id ? 'bold' : 'normal',
							color: activeCategory.id === category.id ? '#263978' : '#666',
							backgroundColor: activeCategory.id === category.id ? '#fff' : 'transparent'
						}"
						@click="handleCategoryClick(category)"
					>
						{{ category.name }}
					</view>
				</scroll-view>
			</view>

			<!-- 右侧商品列表 -->
			<scroll-view style="flex: 1; background-color: #fff; padding: 10px; border-radius: 8px;height: calc(100vh - 300px);" scroll-y>
				<!-- 商品项 -->
				<view ><!-- 增加底部padding，避免商品被结算栏遮挡 -->
					<view v-if="dishes.length > 0">
					<view v-for="dish in dishes" :key="dish.id" 
						:style="{
							marginBottom: '15px', 
							borderBottom: '1px solid #f0f0f0', 
							paddingBottom: '15px',
							backgroundColor: dish.isRecommended ? '#f0f8ff' : 'transparent',
							padding: dish.isRecommended ? '10px' : '0',
							borderRadius: dish.isRecommended ? '8px' : '0'
						}">
						<view style="display: flex; margin-bottom: 0;">
							<image :src="dish.imgUrl || 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=delicious%20food%20dish&image_size=square'" style="width: 80px; height: 80px; border-radius: 8px; box-shadow: 0 10px 8px rgba(0, 0, 0, 0.5);" mode="aspectFill"></image>
							<view style="flex: 1; margin-left: 10px; display: flex; flex-direction: column; justify-content: space-between;">
								<view>
									<view style="display: flex; align-items: center; margin-bottom: 4px;">
										<text style="font-size: 14px; font-weight: bold; color: #333; display: block; margin-bottom: 4px;">{{ dish.name }}</text>
										<text v-if="dish.isRecommended" style="font-size: 10px; background-color: #ff6b6b; color: white; padding: 2px 6px; border-radius: 3px; margin-left: 8px;">推荐</text>
									</view>
									<text style="font-size: 12px; color: #999; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; line-height: 1.4;">{{ dish.description || '暂无描述' }}</text>
									<!-- 营养数据 -->
									<view style="font-size: 11px; color: #666; margin-top: 4px; display: flex; flex-wrap: wrap; gap: 8px;">
										<text>蛋白质: {{ dish.protein || 0 }}g</text>
										<text>碳水: {{ dish.carbohydrate || 0 }}g</text>
										<text>脂肪: {{ dish.fat || 0 }}g</text>
										<text>卡路里: {{ dish.calorie || 0 }}kcal</text>
									</view>
								</view>
								<view style="display: flex; justify-content: flex-end; align-items: center; gap: 10px; margin-top: 5px;">
									<text style="font-size: 14px; font-weight: bold; color: #ff6b6b;">¥{{ dish.price }}</text>
									<view style="background-color: #263978; color: white; font-size: 12px; padding: 5px 10px; border-radius: 15px;" @click="handleSelectSpec(dish)">
										选规格
									</view>
								</view>
							</view>
						</view>
					</view>
				</view>
					<view v-else style="display: flex; align-items: center; justify-content: center; height: 450px; color: #999;">
						暂无菜品
					</view>
				</view>
			</scroll-view>
		</view>
		<!-- 4. 底部结算栏 -->
		<view style="background-color: #fff; border-top: 1px solid #eee; padding: 8px 15px; position: fixed; bottom: 0; left: 0; right: 0; z-index: 999; border-bottom: 1px solid #eee;">
			<!-- 营养数据总和 -->
			<view style="font-size: 11px; color: #666; display: flex; justify-content: space-between; margin-bottom: 5px;">
				<view style="display: flex; gap: 12px;">
					<text>蛋白质: {{ totalNutrition.protein.toFixed(1) }}g</text>
					<text>碳水: {{ totalNutrition.carbohydrate.toFixed(1) }}g</text>
					<text>脂肪: {{ totalNutrition.fat.toFixed(1) }}g</text>
				</view>
				<text style="font-weight: bold;">卡路里: {{ totalNutrition.calorie.toFixed(1) }}kcal</text>
			</view>
			<!-- 价格和按钮 -->
			<view style="display: flex; align-items: center; justify-content: space-between;">
				<view style="display: flex; align-items: center;">
					<uni-icons type="cart" size="20" style="margin-right: 10px;" @click="showCart"></uni-icons>
					<view style="display: flex; align-items: center;">
						<text style="font-size: 14px; font-weight: bold; color: #333; margin-right: 15px;">¥{{ totalPrice.toFixed(2) }}</text>
						<text style="font-size: 12px; color: #999;">共{{ totalCount }}件商品</text>
					</view>
				</view>
				<view style="background-color: #FF6B6B; color: white; font-size: 12px; padding: 6px 12px; border-radius: 16px;" @click="goToSettlement">
					去结算
				</view>
			</view>
		</view>
		
		<!-- 5. 规格选择弹窗 -->
		<view v-if="showSpecModal" style="position: fixed; top: 0; left: 0; right: 0; bottom: 0; background-color: rgba(0, 0, 0, 0.5); z-index: 9999; display: flex; justify-content: flex-end; align-items: flex-end;">
			<view style="background-color: #fff; border-top-left-radius: 20px; border-top-right-radius: 20px; width: 100%; max-height: 80vh; padding: 20px;">
				<!-- 弹窗头部 -->
				<view style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
					<text style="font-size: 18px; font-weight: bold; color: #333;">选择规格</text>
					<uni-icons type="close" size="24" @click="closeSpecModal"></uni-icons>
				</view>
		
				<!-- 菜品信息 -->
					<view v-if="currentDish" style="display: flex; margin-bottom: 20px; padding-bottom: 20px; border-bottom: 1px solid #f0f0f0;">
						<image :src="currentDish.imgUrl || 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=delicious%20food%20dish&image_size=square'" style="width: 80px; height: 80px; border-radius: 8px;" mode="aspectFill"></image>
						<view style="flex: 1; margin-left: 10px;">
							<text style="font-size: 16px; font-weight: bold; color: #333; display: block; margin-bottom: 8px;">{{ currentDish.name }}</text>
							<text style="font-size: 16px; font-weight: bold; color: #ff6b6b;">¥{{ currentDish.price }}</text>
							<!-- 营养数据 -->
							<view style="font-size: 11px; color: #666; margin-top: 6px; display: flex; flex-wrap: wrap; gap: 8px;">
								<text>蛋白质: {{ currentDish.protein || 0 }}g</text>
								<text>碳水: {{ currentDish.carbohydrate || 0 }}g</text>
								<text>脂肪: {{ currentDish.fat || 0 }}g</text>
								<text>卡路里: {{ currentDish.calorie || 0 }}kcal</text>
							</view>
						</view>
					</view>
		
				<!-- 规格选择 -->
				<view style="margin-bottom: 20px;">
					<view v-for="(specGroup, index) in specGroups" :key="index" style="margin-bottom: 15px;">
						<text style="font-size: 14px; color: #333; display: block; margin-bottom: 10px;">{{ specGroup.name }}</text>
						<view style="display: flex; flex-wrap: wrap; gap: 10px;">
							<view 
								v-for="(option, optionIndex) in specGroup.options" 
								:key="optionIndex"
								:style="{
									padding: '8px 16px',
									border: selectedSpecs[specGroup.name] === option ? '1px solid #263978' : '1px solid #ddd',
									borderRadius: '16px',
									fontSize: '14px',
									color: selectedSpecs[specGroup.name] === option ? '#263978' : '#666',
									backgroundColor: selectedSpecs[specGroup.name] === option ? '#e6f0ff' : '#fff'
								}"
								@click="selectSpec(specGroup.name, option)"
							>
								{{ option }}
							</view>
						</view>
					</view>
				</view>
		
				<!-- 数量选择 -->
				<view style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 30px;">
					<text style="font-size: 14px; color: #333;">数量</text>
					<view style="display: flex; align-items: center;">
						<view style="width: 30px; height: 30px; border: 1px solid #ddd; border-radius: 4px; display: flex; align-items: center; justify-content: center;" @click="decreaseQuantity">-</view>
						<view style="width: 50px; text-align: center; margin: 0 10px;">{{ quantity }}</view>
						<view style="width: 30px; height: 30px; border: 1px solid #ddd; border-radius: 4px; display: flex; align-items: center; justify-content: center;" @click="increaseQuantity">+</view>
					</view>
				</view>
		
				<!-- 加入购物车按钮 -->
				<view style="background-color: #FF6B6B; color: white; font-size: 16px; padding: 12px; border-radius: 24px; text-align: center; font-weight: bold;" @click="addToCart">
					加入购物车
				</view>
			</view>
		</view>
		
		<!-- 6. 购物车弹窗 -->
		<view v-if="showCartModal" style="position: fixed; top: 0; left: 0; right: 0; bottom: 0; background-color: rgba(0, 0, 0, 0.5); z-index: 9999; display: flex; justify-content: flex-end; align-items: flex-end;">
			<view style="background-color: #fff; border-top-left-radius: 20px; border-top-right-radius: 20px; width: 100%; max-height: 80vh; padding: 20px;">
				<!-- 弹窗头部 -->
				<view style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
					<text style="font-size: 18px; font-weight: bold; color: #333;">购物车</text>
					<uni-icons type="close" size="24" @click="closeCartModal"></uni-icons>
				</view>
		
				<!-- 购物车商品 -->
				<scroll-view style="flex: 1; max-height: 400px;" scroll-y>
					<view v-if="cart.length > 0">
						<view v-for="(item, index) in cart" :key="index" style="display: flex; margin-bottom: 15px; padding-bottom: 15px; border-bottom: 1px solid #f0f0f0;">
						<image :src="item.imgUrl || 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=delicious%20food%20dish&image_size=square'" style="width: 60px; height: 60px; border-radius: 8px;" mode="aspectFill"></image>
						<view style="flex: 1; margin-left: 10px; display: flex; flex-direction: column;">
							<!-- 菜名、规格和营养数据 -->
							<view style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 5px;">
								<view style="flex: 1; margin-right: 10px;">
									<text style="font-size: 14px; color: #333; display: block; margin-bottom: 3px;">{{ item.name }}</text>
									<text style="font-size: 12px; color: #999; display: block;">{{ item.spec }}</text>
								</view>
								<!-- 营养数据 -->
								<view style="font-size: 10px; color: #666; text-align: right;">
									<view style="margin-bottom: 3px;">蛋白质: {{ ((item.protein || 0) * item.quantity).toFixed(1) }}g 碳水: {{ ((item.carbohydrate || 0) * item.quantity).toFixed(1) }}g</view>
									<view>脂肪: {{ ((item.fat || 0) * item.quantity).toFixed(1) }}g 卡路里: {{ ((item.calorie || 0) * item.quantity).toFixed(1) }}kcal</view>
								</view>
							</view>
							<!-- 价格和数量 -->
							<view style="display: flex; justify-content: space-between; align-items: center;">
								<text style="font-size: 14px; font-weight: bold; color: #ff6b6b;">¥{{ item.price }}</text>
								<view style="display: flex; align-items: center;">
									<view style="width: 24px; height: 24px; border: 1px solid #ddd; border-radius: 4px; display: flex; align-items: center; justify-content: center;" @click="decreaseCartItem(index)">-</view>
									<view style="width: 40px; text-align: center; margin: 0 8px;">{{ item.quantity }}</view>
									<view style="width: 24px; height: 24px; border: 1px solid #ddd; border-radius: 4px; display: flex; align-items: center; justify-content: center;" @click="increaseCartItem(index)">+</view>
								</view>
							</view>
						</view>
					</view>
					</view>
					<view v-else style="display: flex; align-items: center; justify-content: center; height: 200px; color: #999;">
						购物车为空
					</view>
				</scroll-view>
		
				<!-- 底部合计 -->
				<view>
					<view style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
						<text style="font-size: 14px; color: #333;">合计</text>
						<text style="font-size: 16px; font-weight: bold; color: #ff6b6b;">¥{{ totalPrice.toFixed(2) }}</text>
					</view>
					<!-- 结算按钮 -->
					<view style="width: 100%; height: 40px; background-color: #ff6b6b; border-radius: 20px; display: flex; align-items: center; justify-content: center; color: white; font-size: 14px; font-weight: bold;" @click="goToSettlement">
						去结算
					</view>
				</view>
			</view>
		</view>
	</view>

</template>

<script setup>
	import { ref, onMounted, computed } from 'vue';
	import { onShow, onTabItemTap} from '@dcloudio/uni-app';
	import request from '@/utils/request';

	// 分类列表
	const categories = [
		{ id: 1, name: '推荐', type: 'recommend' },
		{ id: 2, name: '全部', type: 'all' },
		{ id: 3, name: '清新微酸', type: 'taste', value: '酸' },
		{ id: 4, name: '蜜意甜香', type: 'taste', value: '甜' },
		{ id: 5, name: '苦韵萦绕', type: 'taste', value: '苦' },
		{ id: 6, name: '劲爽辛香', type: 'taste', value: '辣' },
		{ id: 7, name: '鲜咸入味', type: 'taste', value: '咸' },
		{ id: 8, name: '清淡本味', type: 'taste', value: '淡' },
		{ id: 9, name: '增肌', type: 'goal', value: '增肌' },
		{ id: 10, name: '减脂', type: 'goal', value: '减脂' }
	];

	// 当前选中的分类
	const activeCategory = ref(categories[0]);
	// 菜品数据
	const dishes = ref([]);
	// 当前用户信息
	const userInfo = ref({});
	// 用户忌口列表
	const userTabooList = ref([]);

	// 规格选择弹窗相关
	const showSpecModal = ref(false);
	const currentDish = ref(null);
	const specGroups = ref([
		{ name: '甜度', options: ['半糖', '全糖'] },
		{ name: '分量', options: ['小份', '中份', '大份'] }
	]);
	const selectedSpecs = ref({});
	const quantity = ref(1);

	// 购物车相关
	const showCartModal = ref(false);
	const cart = ref([]);

	// 计算属性：购物车总价
	const totalPrice = computed(() => {
		return cart.value.reduce((sum, item) => sum + item.price * item.quantity, 0);
	});

	// 计算属性：购物车总数量
	const totalCount = computed(() => {
		return cart.value.reduce((sum, item) => sum + item.quantity, 0);
	});

	// 计算属性：购物车营养数据总和
	const totalNutrition = computed(() => {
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

	// 导航到用户页面
	function navigateToUser() {
		uni.navigateTo({
			url: '/pages/user/user'
		});
	}

	// 分类点击事件
	function handleCategoryClick(category) {
		activeCategory.value = category;
		// 根据分类获取菜品
		getDishesByCategory(category);
	}

	// 根据分类获取菜品
	async function getDishesByCategory(category) {
		try {
			if (category.type === 'recommend') {
				const allRes = await request.get('/dish/selectAll', {});

				if (allRes.code === 1) {
					let allDishes = allRes.data;
					allDishes = filterDishesByTaboo(allDishes);

					const recommendedDishes = [];
					const nonRecommendedDishes = [];

					allDishes.forEach(dish => {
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
					console.error('获取菜品失败:', allRes.msg);
				}
			} else {
				let params = {};

				if (category.type === 'taste') {
					params.taste = category.value;
				} else if (category.type === 'goal') {
					params.goal = category.value;
				}

				const res = await request.get('/dish/selectAll', params);

				if (res.code === 1) {
					let allDishes = res.data;
					if (category.type !== 'all') {
						allDishes = filterDishesByTaboo(allDishes);
					}
					dishes.value = allDishes;
					dishes.value.forEach(dish => {
						dish.isRecommended = false;
					});
				} else {
					console.error('获取菜品失败:', res.msg);
				}
			}
		} catch (error) {
			console.error('请求失败:', error);
		}
	}

	// 根据用户忌口过滤菜品
	function filterDishesByTaboo(allDishes) {
		if (!userTabooList.value || userTabooList.value.length === 0) {
			return allDishes;
		}

		return allDishes.filter(dish => {
			if (!dish.taboo) {
				return true;
			}
			// 将菜品的忌口按/分割成数组
			const dishTabooList = dish.taboo.split('/');
			// 检查是否有任何忌口在用户的忌口列表中
			return !dishTabooList.some(taboo => userTabooList.value.includes(taboo));
		});
	}

	// 获取当前用户信息
	function loadUserInfo() {
		const storedUserInfo = uni.getStorageSync('userInfo');
		if (storedUserInfo) {
			userInfo.value = storedUserInfo;
			// 解析用户忌口
			if (storedUserInfo.taboo) {
				userTabooList.value = storedUserInfo.taboo.split('/');
			} else {
				userTabooList.value = [];
			}
		}
	}

	// 处理选规格点击
	async function handleSelectSpec(dish) {
		currentDish.value = dish;
		// 重置规格选择
		selectedSpecs.value = {};
		quantity.value = 1;
		// 获取菜品的规格数据
		await getDishFlavors(dish.id);
		// 显示规格选择弹窗（无论是否有规格，都显示弹窗让用户选择数量）
		showSpecModal.value = true;
	}

	// 获取菜品的规格数据
	async function getDishFlavors(dishId) {
		try {
			const res = await request.get(`/dishFlavor/selectByDishId/${dishId}`);

			if (res.code === 1 && res.data.length > 0) {
				const flavors = res.data;
				specGroups.value = flavors.map(flavor => ({
					name: flavor.name,
					options: flavor.type.split('/')
				}));
			} else {
				specGroups.value = [];
			}
		} catch (error) {
			console.error('获取规格数据失败:', error);
			specGroups.value = [];
		}
	}

	// 关闭规格选择弹窗
	function closeSpecModal() {
		showSpecModal.value = false;
		currentDish.value = null;
	}

	// 选择规格
	function selectSpec(groupName, option) {
		selectedSpecs.value[groupName] = option;
	}

	// 减少数量
	function decreaseQuantity() {
		if (quantity.value > 1) {
			quantity.value--;
		}
	}

	// 增加数量
	function increaseQuantity() {
		quantity.value++;
	}

	// 加入购物车
	function addToCart() {
		if (!currentDish.value) return;

		// 构建规格字符串（以/分隔）
		const specValues = Object.values(selectedSpecs.value);
		const specString = specValues.join('/');

		// 检查购物车中是否已有相同菜品和规格
		const existingItemIndex = cart.value.findIndex(item => 
			item.id === currentDish.value.id && item.spec === specString
		);

		if (existingItemIndex !== -1) {
			// 如果已存在，增加数量
			cart.value[existingItemIndex].quantity += quantity.value;
		} else {
			// 如果不存在，添加新项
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

		// 关闭弹窗（如果打开的话）
		if (showSpecModal.value) {
			closeSpecModal();
		}
		// 显示添加成功提示
		uni.showToast({ title: '已加入购物车', icon: 'success' });
	}

	// 显示购物车
	function showCart() {
		showCartModal.value = true;
	}

	// 关闭购物车弹窗
	function closeCartModal() {
		showCartModal.value = false;
	}

	// 减少购物车商品数量
	function decreaseCartItem(index) {
		if (cart.value[index].quantity > 1) {
			cart.value[index].quantity--;
		} else {
			// 如果数量为1，则从购物车移除
			cart.value.splice(index, 1);
		}
		// 更新本地存储
		uni.setStorageSync('cart', cart.value);
	}

	// 增加购物车商品数量
	function increaseCartItem(index) {
		cart.value[index].quantity++;
		// 更新本地存储
		uni.setStorageSync('cart', cart.value);
	}

	// 跳转到结算页面
	function goToSettlement() {
		if (cart.value.length === 0) {
			uni.showToast({ title: '购物车为空', icon: 'none' });
			return;
		}
		// 保存购物车数据到本地存储
		uni.setStorageSync('cart', cart.value);
		// 跳转到结算页面
		uni.navigateTo({
			url: '/pages/settlement/settlement'
		});
	}
	
	async function refreshPageData() {
	  // 1. 先加载用户信息（包含忌口）
	  loadUserInfo();
	  // 2. 重新获取当前分类的菜品（保证菜品是最新的）
	  await getDishesByCategory(activeCategory.value);
	  // 3. 重新读取本地购物车（提交订单后购物车会清空，这里同步更新）
	  const storedCart = uni.getStorageSync('cart');
	  cart.value = storedCart ? storedCart : [];
	}

	// 组件挂载时获取默认分类的菜品
	onMounted(() => {
	  refreshPageData(); // 页面第一次打开时，自动刷新数据
	});
	
	onShow(() => {
	  refreshPageData();
	});
	
	
</script>

<style>


</style>
