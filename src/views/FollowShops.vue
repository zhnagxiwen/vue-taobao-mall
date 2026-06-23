<script setup>
import TopBar from '@/components/common/TopBar.vue'
import SidebarMy from '@/components/common/SidebarMy.vue'
import FloatToolbar from '@/components/common/FloatToolbar.vue'
</script>

<template>
  <div class="follow-page">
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
        <div class="follow-tabs">
          <span class="follow-tab active">全部</span>
          <span class="follow-tab">常逛</span>
          <span class="follow-tab">买过</span>
        </div>
        <div class="follow-sub-tabs">
          <span class="sub-tab active">最近关注</span>
          <span class="sub-tab">特别关注</span>
          <span class="sub-tab">有上新</span>
          <span class="sub-tab filter">筛选 ▾</span>
        </div>

        <div class="empty-state">
          <div class="empty-icon">
            <img :src="'/images/follow-shops/empty.png'" alt="" class="empty-img" />
            <div class="arrow-icon"></div>
          </div>
          <div class="empty-text"></div>
        </div>
      </div>
    </div>

    <FloatToolbar />
  </div>
</template>

<style scoped>
.follow-page { min-height: 100vh; background: var(--bg-page); }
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
.follow-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
}
.follow-tab {
  font-size: 13px;
  color: var(--text-secondary);
  cursor: pointer;
  padding: 6px 16px;
  border-radius: 4px;
}
.follow-tab:hover { color: var(--taobao-orange); }
.follow-tab.active { background: var(--taobao-orange); color: white; }
.follow-sub-tabs {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
  border-bottom: 1px solid var(--border-color);
  padding-bottom: 8px;
}
.sub-tab {
  font-size: 12px;
  color: var(--text-secondary);
  cursor: pointer;
  padding: 4px 0;
}
.sub-tab.active { color: var(--taobao-orange); font-weight: bold; border-bottom: 2px solid var(--taobao-orange); }
.sub-tab.filter { margin-left: auto; }
.empty-state {
  text-align: center;
  padding: 80px 0;
}
.empty-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  margin-bottom: 16px;
}
.empty-img { width: 120px; height: auto; }
.arrow-icon { font-size: 40px; color: var(--text-auxiliary); }
.empty-text {
  font-size: 14px;
  color: var(--text-auxiliary);
}
</style>
