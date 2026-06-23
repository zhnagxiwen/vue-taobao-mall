<script setup>
import { useRouter, useRoute } from 'vue-router'
const router = useRouter()
const route = useRoute()
function goTo(path) {
  router.push(path)
}
</script>

<template>
  <div class="sidebar">
    <div class="sidebar-title">我的淘宝</div>
    <div class="menu-item" @click="goTo('/cart')">
      <span class="arrow">▸</span> 我的购物车
    </div>
    <div class="menu-group">
      <div class="menu-group-title">
        <span class="arrow-down">▾</span> 我的订单
      </div>
      <div class="sub-menu">
        <div class="sub-item" :class="{ active: route.path === '/my-orders' }" @click="goTo('/my-orders')">已买到的宝贝</div>
        <div class="sub-item">我的拍卖</div>
        <div class="sub-item">官方集运</div>
      </div>
    </div>
    <div class="menu-item">我的卡券包</div>
    <div class="menu-item" :class="{ active: route.path === '/favorite-items' }" @click="goTo('/favorite-items')">宝贝收藏</div>
    <div class="menu-item" :class="{ active: route.path === '/follow-shops' }" @click="goTo('/follow-shops')">关注店铺</div>
    <div class="menu-item">我的足迹</div>
    <div class="menu-item">购买过的店铺</div>
    <div class="menu-group">
      <div class="menu-group-title">我的发票 <span class="arrow">▸</span></div>
    </div>
    <div class="menu-item">评价管理</div>
    <div class="menu-group">
      <div class="menu-group-title">退款维权 <span class="arrow">▸</span></div>
    </div>
    <div class="menu-group">
      <div class="menu-group-title">账户设置 <span class="arrow">▸</span></div>
    </div>
    <div class="menu-group">
      <div class="menu-group-title">企业工具 <span class="arrow">▸</span></div>
    </div>
  </div>
</template>

<style scoped>
.sidebar {
  width: 200px;
  background: var(--bg-card);
  border-radius: 4px;
  padding: 12px 0;
  flex-shrink: 0;
}
.sidebar-title {
  font-size: 16px;
  font-weight: bold;
  padding: 12px 20px;
  color: var(--text-primary);
  border-bottom: 1px solid var(--border-color);
  margin-bottom: 8px;
}
.menu-item, .menu-group-title {
  padding: 10px 20px;
  cursor: pointer;
  font-size: 12px;
  color: var(--text-secondary);
  display: flex;
  align-items: center;
  gap: 4px;
}
.menu-item:hover, .menu-group-title:hover { color: var(--taobao-orange); }
.menu-item.active, .menu-group-title.active {
  background: var(--taobao-orange);
  color: white;
}
.arrow { font-size: 10px; }
.arrow-down { font-size: 10px; color: var(--taobao-orange); }
.sub-menu {
  padding-left: 20px;
}
.sub-item {
  padding: 8px 20px;
  cursor: pointer;
  font-size: 12px;
  color: var(--text-secondary);
}
.sub-item:hover { color: var(--taobao-orange); }
.sub-item.active {
  background: var(--taobao-orange);
  color: white;
}
</style>
