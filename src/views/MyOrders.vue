<script setup>
import TopBar from '@/components/common/TopBar.vue'
import SidebarMy from '@/components/common/SidebarMy.vue'
import FloatToolbar from '@/components/common/FloatToolbar.vue'

const orders = [
  {
    date: '2024-12-22',
    orderNo: '241222...',
    shop: '狼途数码旗舰店',
    shopIcon: 'T',
    isTmall: true,
    status: '交易成功',
    items: [
      {
        img: '',
        title: '【活动价】狼途有线静音键盘高颜值机械手感背光平板笔记本电脑打字女生办公',
        spec: '颜色：绿色',
        services: '七天退换 运费险',
        gifts: '赠品2件',
        originalPrice: '¥86.00',
        payPrice: '¥64.90',
        freight: '¥0.00'
      }
    ]
  },
  {
    date: '2024-10-11',
    orderNo: '241011...',
    shop: '琳琅全球百货精选',
    shopIcon: '淘',
    isTmall: false,
    status: '交易成功',
    items: [
      {
        img: '',
        title: '绵绵巧克力豆',
        spec: '【三袋】黑巧味绵绵豆独立装大颗（买二送一）',
        services: '7天无理由退货',
        gifts: '',
        originalPrice: '',
        payPrice: '¥39.90',
        freight: '¥0.00'
      }
    ]
  },
  {
    date: '2024-09-20',
    orderNo: '240920...',
    shop: '信能旗舰店',
    shopIcon: 'T',
    isTmall: true,
    status: '交易成功',
    items: [
      {
        img: '',
        title: '【上新价】网球拍初学者大学生新手一个人回弹训练器全碳素超轻成人带线女生 [交易快照]',
        spec: '【单拍】蓝遇白-碳素成人【送原装豪华套餐】',
        services: '退货宝 7天无理由退换',
        gifts: '',
        originalPrice: '',
        payPrice: '¥109.00',
        freight: '¥0.00'
      }
    ]
  },
  {
    date: '2024-08-15',
    orderNo: '240815...',
    shop: '爱因斯坦的脑子无敌店',
    shopIcon: 'T',
    isTmall: true,
    status: '交易成功',
    items: [
      {
        img: '',
        title: '爱因斯坦的脑子加强版。拍下后自动长到你大脑上。买过的都说好用 [交易快照]',
        spec: '',
        services: '',
        gifts: '',
        originalPrice: '',
        payPrice: '¥99999999',
        freight: '¥0.00'
      }
    ]
  }
]
</script>

<template>
  <div class="orders-page">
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
        <div class="order-tabs">
          <span class="order-tab active">所有订单</span>
          <span class="order-tab">待付款</span>
          <span class="order-tab">待发货</span>
          <span class="order-tab">待收货</span>
          <span class="order-tab">待评价</span>
          <span class="order-tab">分阶段</span>
          <span class="order-tab">回收站</span>
          <span class="switch-old">切回旧版</span>
        </div>

        <div class="order-filter">
          <div class="filter-left">
            <span class="filter-all active">全部</span>
            <div class="filter-search">
              <input type="text" placeholder="商品标题/订单号/店铺名/快递单..." />
            </div>
            <span class="filter-btn">筛选</span>
            <span class="filter-btn new-badge">导出订单</span>
            <span class="filter-btn">打印</span>
          </div>
          <div class="filter-right">
            <span class="page-btn">上一页</span>
            <span class="page-btn">下一页</span>
          </div>
        </div>

        <div v-for="(order, oi) in orders" :key="oi" class="order-card">
          <div class="order-header">
            <span class="order-date">{{ order.date }}</span>
            <span class="order-no">订单号：{{ order.orderNo }}</span>
            <span v-if="order.isTmall" class="shop-badge tmall">T</span>
            <span class="shop-name">{{ order.shop }}</span>
            <span class="order-detail-link">订单详情 &gt;</span>
            <span class="order-status orange">{{ order.status }}</span>
            <span class="delete-icon">🗑️</span>
          </div>
          <div v-for="(item, ii) in order.items" :key="ii" class="order-body">
            <div class="order-item">
              <div class="item-img">
                <img :src="'/images/my-orders/order' + (oi + 1) + '.jpg'" alt="商品" class="item-img-tag" />
              </div>
              <div class="item-info">
                <div class="item-title">{{ item.title }}</div>
                <div v-if="item.spec" class="item-spec">{{ item.spec }}</div>
                <div v-if="item.services" class="item-services">{{ item.services }}</div>
                <div v-if="item.gifts" class="item-gifts">{{ item.gifts }}</div>
                <div v-if="item.originalPrice" class="item-after-sale">
                  <span class="after-sale-btn">加入购物车</span>
                  <span class="after-sale-btn">申请售后</span>
                </div>
              </div>
              <div class="item-price-col">
                <div v-if="item.originalPrice" class="item-original-price">{{ item.originalPrice }}</div>
                <div class="item-pay-price">实付款 {{ item.payPrice }}</div>
                <div v-if="item.freight" class="item-freight">含运费 {{ item.freight }}</div>
              </div>
              <div class="item-actions">
                <button class="action-btn primary">再买一单</button>
                <button class="action-btn">加入购物车</button>
                <button class="action-btn">申请开票</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <FloatToolbar />
  </div>
</template>

<style scoped>
.orders-page { min-height: 100vh; background: var(--bg-page); }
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
.order-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
  border-bottom: 1px solid var(--border-color);
  padding-bottom: 8px;
  align-items: center;
}
.order-tab {
  font-size: 12px;
  color: var(--text-secondary);
  cursor: pointer;
  padding: 4px 12px;
  border-radius: 4px;
}
.order-tab:hover { color: var(--taobao-orange); }
.order-tab.active { color: var(--taobao-orange); font-weight: bold; }
.switch-old {
  margin-left: auto;
  font-size: 12px;
  color: var(--text-auxiliary);
  cursor: pointer;
}
.switch-old:hover { color: var(--taobao-orange); }
.order-filter {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}
.filter-left {
  display: flex;
  gap: 8px;
  align-items: center;
}
.filter-all {
  font-size: 12px;
  color: var(--text-secondary);
  cursor: pointer;
  padding: 4px 8px;
}
.filter-all.active { color: var(--taobao-orange); font-weight: bold; }
.filter-search input {
  height: 28px;
  border: 1px solid var(--border-color);
  border-radius: 4px;
  padding: 0 8px;
  font-size: 12px;
  width: 240px;
  outline: none;
}
.filter-search input::placeholder { color: #ccc; }
.filter-btn {
  font-size: 12px;
  color: var(--text-secondary);
  cursor: pointer;
  padding: 4px 8px;
  border: 1px solid var(--border-color);
  border-radius: 4px;
  position: relative;
}
.filter-btn:hover { border-color: var(--taobao-orange); color: var(--taobao-orange); }
.new-badge::after {
  content: '新';
  position: absolute;
  top: -8px;
  right: -8px;
  background: var(--tmall-red);
  color: white;
  font-size: 10px;
  padding: 1px 4px;
  border-radius: 2px;
}
.filter-right { display: flex; gap: 8px; }
.page-btn {
  font-size: 12px;
  color: var(--text-secondary);
  cursor: pointer;
  padding: 4px 8px;
  border: 1px solid var(--border-color);
  border-radius: 4px;
}
.page-btn:hover { border-color: var(--taobao-orange); color: var(--taobao-orange); }
.order-card {
  background: var(--bg-card);
  border-radius: 4px;
  margin-bottom: 12px;
}
.order-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 16px;
  border-bottom: 1px solid var(--border-color);
  font-size: 12px;
}
.order-date { color: var(--text-secondary); }
.order-no { color: var(--text-auxiliary); }
.shop-badge {
  width: 18px;
  height: 18px;
  border-radius: 3px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  font-weight: bold;
  color: white;
}
.shop-badge.tmall { background: var(--tmall-red); }
.shop-name { color: var(--text-primary); cursor: pointer; }
.shop-name:hover { color: var(--taobao-orange); }
.order-detail-link { color: var(--taobao-orange); cursor: pointer; margin-left: auto; }
.order-status.orange { color: var(--taobao-orange); }
.delete-icon { cursor: pointer; }
.order-body { padding: 16px; }
.order-item { display: flex; gap: 12px; }
.item-img {
  width: 80px;
  height: 80px;
  background: #f5f5f5;
  border-radius: 4px;
  flex-shrink: 0;
  overflow: hidden;
}
.item-img-tag {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.item-info { flex: 1; }
.item-title {
  font-size: 12px;
  color: var(--text-primary);
  line-height: 1.4;
  margin-bottom: 4px;
}
.item-spec, .item-services {
  font-size: 11px;
  color: var(--text-auxiliary);
  margin-bottom: 2px;
}
.item-gifts {
  font-size: 11px;
  color: var(--taobao-orange);
  cursor: pointer;
  margin-bottom: 4px;
}
.item-after-sale { display: flex; gap: 8px; }
.after-sale-btn {
  font-size: 11px;
  color: var(--text-auxiliary);
  cursor: pointer;
  border: 1px solid var(--border-color);
  padding: 2px 6px;
  border-radius: 2px;
}
.after-sale-btn:hover { border-color: var(--taobao-orange); color: var(--taobao-orange); }
.item-price-col {
  text-align: right;
  width: 120px;
  flex-shrink: 0;
}
.item-original-price {
  font-size: 11px;
  color: var(--text-auxiliary);
  text-decoration: line-through;
}
.item-pay-price {
  font-size: 14px;
  font-weight: bold;
  color: var(--text-primary);
}
.item-freight { font-size: 11px; color: var(--text-auxiliary); }
.item-actions {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100px;
  flex-shrink: 0;
}
.action-btn {
  padding: 6px 0;
  font-size: 12px;
  border: 1px solid var(--border-color);
  border-radius: 4px;
  background: white;
  cursor: pointer;
  text-align: center;
  color: var(--text-secondary);
}
.action-btn:hover { border-color: var(--taobao-orange); color: var(--taobao-orange); }
.action-btn.primary {
  background: var(--taobao-orange);
  color: white;
  border-color: var(--taobao-orange);
}
.action-btn.primary:hover { background: #e63e00; }
</style>
