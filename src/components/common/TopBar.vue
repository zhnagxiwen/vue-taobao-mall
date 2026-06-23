<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const props = defineProps({
  showLogin: { type: Boolean, default: true },
  showEnterprise: { type: Boolean, default: false },
  showTheme: { type: Boolean, default: false },
  leftExtra: { type: Array, default: () => [] }
})
function goTo(path) {
  if (path) router.push(path)
}
</script>

<template>
  <div class="top-bar">
    <div class="container top-bar-inner">
      <div class="top-bar-left">
        <span>中国大陆</span>
        <span v-if="showLogin" class="link orange" @click="goTo('/login')">亲，请登录</span>
        <span v-if="showLogin" class="link" @click="goTo('/login')">免费注册</span>
        <span class="link">网页无障碍</span>
        <span v-if="showEnterprise" class="link">切换企业版</span>
        <span v-if="showTheme" class="link">选择主题</span>
        <span v-for="item in leftExtra" :key="item.text" class="link" @click="goTo(item.path)">{{ item.text }}</span>
      </div>
      <div class="top-bar-right">
        <span class="link" @click="goTo('/taobao-home')">淘宝网首页</span>
        <span class="link" @click="goTo('/my-orders')">已买到的宝贝</span>
        <span class="link" @click="goTo('/my-orders')">我的淘宝</span>
        <span class="link" @click="goTo('/cart')">购物车</span>
        <div class="link favorite-dropdown">
          <span>收藏夹</span>
          <div class="dropdown-menu">
            <div @click="goTo('/favorite-items')">收藏的宝贝</div>
            <div @click="goTo('/follow-shops')">收藏的店铺</div>
          </div>
        </div>
        <span class="link">免费开店</span>
        <span class="link">千牛卖家中心</span>
        <span class="link">帮助中心</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.top-bar {
  height: 30px;
  background: var(--bg-page);
  line-height: 30px;
  font-size: 12px;
  color: var(--text-secondary);
}
.top-bar-inner {
  display: flex;
  justify-content: space-between;
}
.top-bar-left, .top-bar-right {
  display: flex;
  gap: 12px;
}
.top-bar-left span, .top-bar-right span { white-space: nowrap; }
.top-bar-left .link, .top-bar-right .link {
  cursor: pointer;
}
.top-bar-left .link:hover, .top-bar-right .link:hover { color: var(--taobao-orange); }
.orange { color: var(--taobao-orange); }
.favorite-dropdown {
  position: relative;
  cursor: pointer;
}
.favorite-dropdown:hover { color: var(--taobao-orange); }
.dropdown-menu {
  display: none;
  position: absolute;
  top: 100%;
  left: 0;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  z-index: 100;
  min-width: 100px;
}
.dropdown-menu div {
  padding: 8px 16px;
  cursor: pointer;
  white-space: nowrap;
}
.dropdown-menu div:hover { background: var(--bg-page); color: var(--taobao-orange); }
.favorite-dropdown:hover .dropdown-menu { display: block; }
</style>
