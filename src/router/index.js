import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'AiTaobaoHome', component: () => import('@/views/AiTaobaoHome.vue') },
  { path: '/taobao-home', name: 'TaobaoHome', component: () => import('@/views/TaobaoHome.vue') },
  { path: '/product-detail', name: 'ProductDetail', component: () => import('@/views/ProductDetail.vue') },
  { path: '/login', name: 'Login', component: () => import('@/views/Login.vue') },
  { path: '/my-orders', name: 'MyOrders', component: () => import('@/views/MyOrders.vue') },
  { path: '/favorite-items', name: 'FavoriteItems', component: () => import('@/views/FavoriteItems.vue') },
  { path: '/follow-shops', name: 'FollowShops', component: () => import('@/views/FollowShops.vue') },
  { path: '/cart', name: 'Cart', component: () => import('@/views/Cart.vue') },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
