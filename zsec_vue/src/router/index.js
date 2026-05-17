import { createRouter, createWebHistory } from 'vue-router'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
      {path: '/', redirect: '/login'},
      {path: '/login', name: 'login', component: () => import('@/views/Login.vue')},
      {path: '/manager', name: 'manager', component: () => import('@/views/Manager.vue'), children: [
          {path: 'customer', name: 'customer', component: () => import('@/views/Customer.vue')},
          {path: 'dish', name: 'dish', component: () => import('@/views/Dish.vue')},
          {path: 'order', name: 'order', component: () => import('@/views/Order.vue')},
          {path: 'delivery', name: 'delivery', component: () => import('@/views/Delivery.vue')},
          {path: 'staff', name: 'staff', component: () => import('@/views/Employee.vue')},
          {path: 'test', name: 'test', component: () => import('@/views/Test.vue')},
          ]},
      {path: '/404', name: 'NotFound', component: () => import('@/views/404.vue')},
      {path: '/:pathMatch(.*)*', redirect: '/404'},
  ]
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token');
  
  if (to.path === '/login') {
    if (token) {
      next('/manager/dish');
    } else {
      next();
    }
  } else {
    if (token) {
      next();
    } else {
      next('/login');
    }
  }
})

export default router
