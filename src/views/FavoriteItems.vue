<script setup>
import { useRouter } from 'vue-router'
import TopBar from '@/components/common/TopBar.vue'
import SidebarMy from '@/components/common/SidebarMy.vue'
import FloatToolbar from '@/components/common/FloatToolbar.vue'

const router = useRouter()
function goTo(path) {
  router.push(path)
}
</script>

<template>
  <div class="fav-page">
    <TopBar :showEnterprise="true" :showTheme="true" />

    <div class="my-header">
      <div class="container my-header-inner">
        <div class="my-logo">
          <img :src="'/images/common/logo.png'" alt="淘宝" class="my-logo-img" />
          <span class="logo-my">我的淘宝</span>
        </div>
        <div class="my-search">
          <input type="text" class="my-search-input" placeholder="浴霸" />
          <button class="my-search-btn">搜索</button>
        </div>
        <div class="my-header-links">
          <span class="link">已买到的宝贝</span>
          <span class="link">购物车</span>
          <span class="link">收藏夹</span>
        </div>
      </div>
    </div>

    <div class="container main-layout">
      <SidebarMy />
      <div class="content-area">
        <h1 class="page-title">我的收藏</h1>

        <div class="fav-tabs">
          <span class="fav-tab active">全部宝贝</span>
          <span class="fav-tab">宝贝清单</span>
          <span class="fav-tab">同店宝贝</span>
        </div>

        <div class="fav-filter">
          <span class="filter-link active">有降价</span>
          <span class="filter-link">宝贝分类 ▾</span>
          <span class="filter-link">宝贝状态 ▾</span>
          <span class="filter-link">收藏时间 ▾</span>
          <span class="filter-link">宝贝排序 ▾</span>
          <div class="filter-right-actions">
            <span class="batch-btn">批量管理</span>
            <div class="fav-search">
              <input type="text" placeholder="搜索" />
            </div>
          </div>
        </div>

        <div class="fav-list">
          <div class="fav-item">
            <div class="fav-item-img">
              <img :src="'/images/favorite-items/item.jpg'" alt="商品" class="fav-img-tag" />
              <div class="img-actions">
                <span class="img-action">进入店铺</span>
                <span class="img-action">按图找相似</span>
              </div>
            </div>
            <div class="fav-item-info">
              <div class="fav-item-title">鲜花饼云南特产正宗现烤玫瑰饼糕点零食抹茶小吃食品玫瑰花整箱</div>
              <div class="fav-item-tag">1000+人收藏</div>
              <div class="fav-item-status">宝贝失效了</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <FloatToolbar />
  </div>
</template>

<style scoped>
.fav-page { min-height: 100vh; background: var(--bg-page); }
.my-header {
  background: var(--bg-card);
  border-bottom: 2px solid var(--taobao-orange);
}
.my-header-inner {
  display: flex;
  align-items: center;
  padding: 12px 0;
  gap: 20px;
}
.my-logo { display: flex; align-items: center; gap: 8px; cursor: pointer; }
.my-logo-img { height: 32px; width: auto; }
.logo-my { font-size: 22px; font-weight: bold; color: var(--text-primary); }
.my-search { display: flex; height: 36px; flex: 1; max-width: 300px; }
.my-search-input {
  flex: 1;
  border: 1px solid var(--border-color);
  border-right: none;
  border-radius: 4px 0 0 4px;
  padding: 0 12px;
  font-size: 12px;
  outline: none;
}
.my-search-input::placeholder { color: #ccc; }
.my-search-btn {
  width: 60px;
  background: var(--taobao-orange);
  color: white;
  border: none;
  border-radius: 0 4px 4px 0;
  cursor: pointer;
  font-size: 12px;
}
.my-search-btn:hover { background: #e63e00; }
.my-header-links {
  margin-left: auto;
  display: flex;
  gap: 16px;
}
.my-header-links .link {
  font-size: 12px;
  color: var(--text-secondary);
  cursor: pointer;
}
.my-header-links .link:hover { color: var(--taobao-orange); }
.main-layout {
  display: flex;
  gap: 16px;
  margin-top: 16px;
  padding-bottom: 40px;
}
.content-area { flex: 1; }
.page-title {
  font-size: 20px;
  font-weight: bold;
  margin-bottom: 16px;
}
.fav-tabs {
  display: flex;
  gap: 16px;
  margin-bottom: 12px;
  border-bottom: 1px solid var(--border-color);
  padding-bottom: 8px;
}
.fav-tab {
  font-size: 13px;
  color: var(--text-secondary);
  cursor: pointer;
  padding: 4px 0;
}
.fav-tab.active { color: var(--taobao-orange); font-weight: bold; border-bottom: 2px solid var(--taobao-orange); }
.fav-filter {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}
.filter-link {
  font-size: 12px;
  color: var(--text-secondary);
  cursor: pointer;
  padding: 4px 8px;
  border: 1px solid var(--border-color);
  border-radius: 4px;
}
.filter-link:hover { border-color: var(--taobao-orange); color: var(--taobao-orange); }
.filter-link.active { color: var(--taobao-orange); }
.filter-right-actions {
  margin-left: auto;
  display: flex;
  gap: 8px;
  align-items: center;
}
.batch-btn {
  font-size: 12px;
  color: var(--text-secondary);
  cursor: pointer;
  padding: 4px 12px;
  border: 1px solid var(--border-color);
  border-radius: 4px;
}
.batch-btn:hover { border-color: var(--taobao-orange); color: var(--taobao-orange); }
.fav-search input {
  height: 28px;
  border: 1px solid var(--border-color);
  border-radius: 4px;
  padding: 0 8px;
  font-size: 12px;
  width: 160px;
  outline: none;
}
.fav-search input::placeholder { color: #ccc; }
.fav-list {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}
.fav-item {
  display: flex;
  flex-direction: column;
  background: var(--bg-card);
  border-radius: 8px;
  padding: 16px;
  width: 200px;
}
.fav-item-img { width: 100%; }
.fav-img-tag {
  width: 100%;
  aspect-ratio: 4/3;
  object-fit: cover;
  border-radius: 6px;
}
.img-actions { display: flex; gap: 8px; margin-top: 8px; }
.img-action {
  flex: 1;
  text-align: center;
  padding: 4px 0;
  font-size: 11px;
  border: 1px solid var(--border-color);
  border-radius: 4px;
  cursor: pointer;
  color: var(--text-secondary);
}
.img-action:hover { border-color: var(--taobao-orange); color: var(--taobao-orange); }
.fav-item-info { flex: 1; }
.fav-item-title {
  font-size: 14px;
  color: var(--text-primary);
  line-height: 1.4;
  margin-bottom: 8px;
}
.fav-item-tag {
  display: inline-block;
  font-size: 11px;
  color: var(--tmall-red);
  background: #fff0ed;
  padding: 2px 8px;
  border-radius: 2px;
  margin-bottom: 6px;
}
.fav-item-status {
  font-size: 12px;
  color: var(--text-auxiliary);
}
</style>
