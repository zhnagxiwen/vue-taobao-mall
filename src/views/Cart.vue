<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import TopBar from '@/components/common/TopBar.vue'
import FloatToolbar from '@/components/common/FloatToolbar.vue'
import FooterBar from '@/components/common/FooterBar.vue'

const router = useRouter()
const allChecked = ref(true)
const items = ref([
  {
    id: 1,
    shop: '公牛迪维普专卖店',
    checked: true,
    img: 's1.png',
    title: '公牛桌面充电站拓展电源工作站手机插排快充 67W 电竞 多功能插座',
    payTag: '信用卡支付',
    services: ['直降22元', '退货宝', '15天价保', '假一赔四', '7天无理由退换'],
    specs: ['【7插位67W快充】深空灰 - 笔记本可直充（带usb typec）', '全长1.5米'],
    price: 119.9,
    originalPrice: 141.9,
    qty: 1
  }
])
const guessProducts = [
  { img: 'p1.png', title: 'Asus / 华硕 天选 7 Pro 酷睿版 16 英', tag: '百亿补贴官方', tags: ['官方精选', '补贴低价', '售后无忧'], desc: '酷睿 Ultra7-255HX / RTX5060/5070 显卡 / 2.5K 300Hz 高刷', rank: '华硕笔记本电脑热销榜 - 第1名', price: 8799, sales: '1000+人购买' },
  { img: 'p2.png', title: '公牛魔方多功能接线板', tag: '带线款', desc: '全长5M / 型号U303U / 尺寸60x60x58mm / 功率2500W', specs: '3USB口+3插座口', tags: ['退货宝', '包邮'], price: 31.96, sales: '500+人购买' },
  { img: 'p3.png', title: '红牛牛磺酸维生素风味饮料', tag: '牛磺酸 烟酰胺 维生素B6 维生素B12 肌醇', desc: '', tags: ['2小时下单100+人'], price: 0.01, sales: '5万+人购买', verticalTags: ['牛磺酸', '烟酰胺', '维生素B6', '维生素B12', '肌醇'] },
  { img: 'p4.png', title: '电脑椅人体工学家用午休办公椅宿舍学', tag: '现货速发', desc: '', tags: ['超级立减20%', '30天价保', '包邮'], footerTags: ['养猫人士优选', '下单赠送清洁坐垫'], price: 97.75, sales: '9人购买' }
]
const filterTab = ref('all')
const activeTab = ref('all')

const total = computed(() => {
  return items.value.filter(i => i.checked).reduce((s, i) => s + i.price * i.qty, 0)
})
const hasChecked = computed(() => items.value.some(i => i.checked))

function toggleAll() {
  const v = allChecked.value
  items.value.forEach(i => i.checked = !v)
  allChecked.value = !v
}
function toggleItem(id) {
  const item = items.value.find(i => i.id === id)
  if (item) item.checked = !item.checked
  allChecked.value = items.value.every(i => i.checked)
}
function changeQty(id, delta) {
  const item = items.value.find(i => i.id === id)
  if (item) {
    item.qty = Math.max(1, item.qty + delta)
  }
}
function removeItem(id) {
  items.value = items.value.filter(i => i.id !== id)
}
function goTo(path) {
  router.push(path)
}
</script>

<template>
  <div class="cart-page">
    <TopBar />

    <div class="cart-header">
      <div class="container cart-header-inner">
        <div class="cart-logo">
          <img :src="'/images/common/logo.png'" alt="淘宝" class="cart-logo-img" />
          <span class="logo-cart">购物车</span>
        </div>
      </div>
    </div>

    <div class="header-search-row">
      <div class="container header-search-inner">
        <div class="cart-search">
          <input type="text" class="cart-search-input" placeholder="带线魔方插座" />
          <button class="cart-search-btn">搜淘宝</button>
          <button class="search-image-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
          </button>
        </div>
      </div>
    </div>

    <div class="container main-layout">
      <div class="cart-left">
        <div class="cart-tabs">
          <div class="tab-left">
            <span class="cart-tab active" @click="activeTab='all'">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/></svg>
              全部商品 ({{ items.length }})
            </span>
            <span class="cart-tab" @click="activeTab='discount'">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
              降价
            </span>
          </div>
        </div>

        <div class="toolbar-row">
          <div class="toolbar-left">
            <span class="checkbox" :class="{ checked: allChecked }" @click="toggleAll">
              <svg v-if="allChecked" width="12" height="12" viewBox="0 0 24 24" fill="white"><path d="M20.285 2l-11.285 11.567-5.286-5.011-3.714 3.716 9 8.728 15-15.285z"/></svg>
            </span>
            <span class="toolbar-text">全选</span>
            <span class="toolbar-btn">移入收藏</span>
            <span class="toolbar-btn">删除</span>
          </div>
          <div class="toolbar-right">
            <span class="toolbar-select">分类 ▾</span>
            <span class="toolbar-select">状态 ▾</span>
            <div class="toolbar-search">
              <input type="text" placeholder="搜索购物车内商品" />
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            </div>
          </div>
        </div>

        <div v-for="item in items" :key="item.id" class="shop-section">
          <div class="shop-header">
            <span class="checkbox" :class="{ checked: item.checked }" @click="toggleItem(item.id)">
              <svg v-if="item.checked" width="12" height="12" viewBox="0 0 24 24" fill="white"><path d="M20.285 2l-11.285 11.567-5.286-5.011-3.714 3.716 9 8.728 15-15.285z"/></svg>
            </span>
            <span class="shop-badge">天猫</span>
            <span class="shop-name">{{ item.shop }}</span>
            <span class="shop-rating">🟦</span>
          </div>

          <div class="item-row">
            <span class="checkbox" :class="{ checked: item.checked }" @click="toggleItem(item.id)">
              <svg v-if="item.checked" width="12" height="12" viewBox="0 0 24 24" fill="white"><path d="M20.285 2l-11.285 11.567-5.286-5.011-3.714 3.716 9 8.728 15-15.285z"/></svg>
            </span>
            <div class="item-img" @click="goTo('/product-detail')">
              <img :src="'/images/cart/' + item.img" :alt="item.title" class="item-img-tag" />
            </div>
            <div class="item-info">
              <div class="item-title">{{ item.title }}</div>
              <div class="item-pay-tag">{{ item.payTag }}</div>
              <div class="item-services">
                <span v-for="sv in item.services" :key="sv" class="sv-tag" :class="{ orange: sv.includes('直降') || sv.includes('价保') }">{{ sv }}</span>
              </div>
              <div class="item-specs">
                <div v-for="(sp, i) in item.specs" :key="i" class="spec-line">{{ sp }}</div>
              </div>
              <div class="item-fav-icon">♡</div>
            </div>
            <div class="item-price-col">
              <div class="item-price">券后价 ¥{{ item.price }}</div>
              <div class="item-original-price">¥{{ item.originalPrice }}</div>
            </div>
            <div class="item-qty-col">
              <div class="qty-control">
                <span class="qty-btn" @click="changeQty(item.id, -1)">−</span>
                <span class="qty-num">{{ item.qty }}</span>
                <span class="qty-btn" @click="changeQty(item.id, 1)">+</span>
              </div>
              <div class="item-actions">
                <span class="act-link" @click="removeItem(item.id)">删除</span>
                <span class="act-link">移入收藏</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="cart-right">
        <div class="summary-card">
          <div class="summary-title">结算明细</div>
          <div class="summary-empty">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#ddd" stroke-width="1.5"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
            <span class="empty-badge">空</span>
          </div>
          <div class="summary-hint">选择商品查看实际支付价格</div>
          <div class="summary-total">
            <span class="total-label">合计:</span>
            <span class="total-price">¥ {{ total.toFixed(2) }}</span>
          </div>
          <button class="checkout-btn" :class="{ disabled: !hasChecked }">
            结算
          </button>
        </div>
      </div>
    </div>

    <div class="container guess-section">
      <div class="guess-title">猜你喜欢</div>
      <div class="guess-grid">
        <div v-for="(p, idx) in guessProducts" :key="idx" class="prod-card" @click="goTo('/product-detail')">
          <div v-if="p.tag && idx === 0" class="prod-tag top-left">{{ p.tag }}</div>
          <div v-if="p.tag && idx === 1" class="prod-tag top-right">{{ p.tag }}</div>
          <div class="prod-img">
            <img :src="'/images/cart/' + p.img" :alt="p.title" class="prod-img-tag" />
          </div>
          <div v-if="p.tags && p.tags.length" class="prod-tags">
            <span v-for="t in p.tags" :key="t" class="prod-tag-item">{{ t }}</span>
          </div>
          <div v-if="p.footerTags" class="footer-tags">
            <span v-for="ft in p.footerTags" :key="ft">{{ ft }}</span>
          </div>
          <div class="prod-title">{{ p.title }}</div>
          <div v-if="p.rank" class="prod-rank">{{ p.rank }}</div>
          <div class="prod-price-row">
            <span class="prod-price">¥{{ p.price }}</span>
            <span class="prod-sales">{{ p.sales }}</span>
          </div>
        </div>
      </div>
    </div>

    <FooterBar />
    <FloatToolbar />
  </div>
</template>

<style scoped>
.cart-page { min-height: 100vh; background: var(--bg-page); }

.cart-header {
  background: var(--bg-card);
  border-bottom: 1px solid var(--border-color);
}
.cart-header-inner {
  display: flex;
  align-items: center;
  padding: 10px 0;
  gap: 20px;
}
.cart-logo { display: flex; align-items: center; gap: 8px; cursor: pointer; flex-shrink: 0; }
.cart-logo-img { height: 32px; width: auto; }
.logo-cart { font-size: 22px; font-weight: bold; color: var(--tmall-red); }

.header-search-row {
  background: var(--bg-card);
  border-bottom: 2px solid var(--taobao-orange);
}
.header-search-inner { padding: 10px 0; }
.cart-search { display: flex; height: 36px; max-width: 500px; }
.cart-search-input {
  flex: 1;
  border: 2px solid var(--taobao-orange);
  border-right: none;
  border-radius: 4px 0 0 4px;
  padding: 0 12px;
  font-size: 12px;
  outline: none;
}
.cart-search-input::placeholder { color: #ccc; }
.cart-search-btn {
  width: 70px;
  background: var(--taobao-orange);
  color: white;
  border: none;
  font-size: 12px;
  cursor: pointer;
}
.cart-search-btn:hover { background: #e63e00; }
.search-image-btn {
  width: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid var(--taobao-orange);
  border-left: none;
  border-radius: 0 4px 4px 0;
  background: white;
  cursor: pointer;
  color: var(--text-secondary);
}
.search-image-btn:hover { color: var(--taobao-orange); }

.main-layout {
  display: flex;
  gap: 16px;
  margin-top: 16px;
  padding-bottom: 20px;
  align-items: flex-start;
}
.cart-left { flex: 1; }
.cart-right { width: 300px; flex-shrink: 0; }

.cart-tabs {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}
.tab-left { display: flex; gap: 16px; }
.cart-tab {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  color: var(--text-secondary);
  cursor: pointer;
  padding: 6px 0;
  border-bottom: 2px solid transparent;
}
.cart-tab.active { color: var(--taobao-orange); font-weight: bold; border-bottom-color: var(--taobao-orange); }
.cart-tab svg { width: 16px; height: 16px; }

.toolbar-row {
  background: var(--bg-card);
  border-radius: 4px;
  padding: 10px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}
.toolbar-left { display: flex; align-items: center; gap: 8px; }
.checkbox {
  width: 18px;
  height: 18px;
  border: 1px solid #ccc;
  border-radius: 3px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  background: white;
}
.checkbox.checked { background: var(--taobao-orange); border-color: var(--taobao-orange); }
.toolbar-text { font-size: 12px; color: var(--text-secondary); }
.toolbar-btn {
  font-size: 12px;
  color: var(--text-secondary);
  cursor: pointer;
  padding: 4px 10px;
  border: 1px solid var(--border-color);
  border-radius: 4px;
}
.toolbar-btn:hover { border-color: var(--taobao-orange); color: var(--taobao-orange); }
.toolbar-right { display: flex; align-items: center; gap: 8px; }
.toolbar-select {
  font-size: 12px;
  color: var(--text-secondary);
  cursor: pointer;
  padding: 4px 8px;
  border: 1px solid var(--border-color);
  border-radius: 4px;
}
.toolbar-search {
  display: flex;
  align-items: center;
  gap: 4px;
  border: 1px solid var(--border-color);
  border-radius: 4px;
  padding: 0 8px;
}
.toolbar-search input {
  border: none;
  outline: none;
  font-size: 12px;
  height: 28px;
  width: 130px;
}
.toolbar-search input::placeholder { color: #ccc; }

.shop-section {
  background: var(--bg-card);
  border-radius: 4px;
  margin-bottom: 12px;
}
.shop-header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--border-color);
  font-size: 12px;
}
.shop-badge {
  background: var(--tmall-red);
  color: white;
  padding: 2px 4px;
  font-size: 10px;
  border-radius: 2px;
  font-weight: bold;
}
.shop-name { color: var(--text-primary); cursor: pointer; }
.shop-name:hover { color: var(--taobao-orange); }
.shop-rating { font-size: 14px; }

.item-row {
  display: flex;
  gap: 12px;
  padding: 16px;
  align-items: flex-start;
}
.item-row .checkbox { margin-top: 20px; }
.item-img {
  width: 100px;
  height: 100px;
  border-radius: 6px;
  overflow: hidden;
  flex-shrink: 0;
  cursor: pointer;
}
.item-img-tag { width: 100%; height: 100%; object-fit: cover; }
.item-info { flex: 1; min-width: 0; }
.item-title {
  font-size: 13px;
  color: var(--text-primary);
  line-height: 1.4;
  margin-bottom: 6px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.item-pay-tag {
  font-size: 11px;
  color: var(--text-auxiliary);
  margin-bottom: 6px;
}
.item-services {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-bottom: 8px;
}
.sv-tag {
  font-size: 10px;
  color: var(--text-auxiliary);
  padding: 1px 6px;
  border: 1px solid var(--border-color);
  border-radius: 2px;
}
.sv-tag.orange { color: var(--taobao-orange); border-color: var(--taobao-orange); }
.item-specs { margin-bottom: 4px; }
.spec-line {
  font-size: 11px;
  color: var(--text-auxiliary);
  line-height: 1.6;
}
.item-fav-icon {
  font-size: 16px;
  color: #ccc;
  cursor: pointer;
  margin-top: 4px;
}
.item-fav-icon:hover { color: var(--tmall-red); }
.item-price-col {
  text-align: right;
  width: 100px;
  flex-shrink: 0;
}
.item-price {
  font-size: 18px;
  font-weight: bold;
  color: var(--tmall-red);
}
.item-original-price {
  font-size: 12px;
  color: var(--text-auxiliary);
  text-decoration: line-through;
  margin-top: 2px;
}
.item-qty-col {
  width: 80px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}
.qty-control {
  display: flex;
  border: 1px solid var(--border-color);
  border-radius: 4px;
}
.qty-btn, .qty-num {
  width: 26px;
  height: 26px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
}
.qty-btn { cursor: pointer; background: white; }
.qty-btn:hover { background: #f5f5f5; }
.qty-num { border-left: 1px solid var(--border-color); border-right: 1px solid var(--border-color); }
.item-actions { display: flex; flex-direction: column; gap: 4px; align-items: center; }
.act-link {
  font-size: 11px;
  color: var(--text-auxiliary);
  cursor: pointer;
}
.act-link:hover { color: var(--taobao-orange); }

.summary-card {
  background: var(--bg-card);
  border-radius: 8px;
  padding: 20px;
}
.summary-title {
  font-size: 15px;
  font-weight: bold;
  color: var(--text-primary);
  margin-bottom: 16px;
}
.summary-empty {
  position: relative;
  display: flex;
  justify-content: center;
  margin-bottom: 8px;
}
.empty-badge {
  position: absolute;
  top: -4px;
  right: calc(50% - 30px);
  background: var(--taobao-orange);
  color: white;
  font-size: 10px;
  padding: 1px 5px;
  border-radius: 6px;
}
.summary-hint {
  text-align: center;
  font-size: 12px;
  color: var(--taobao-orange);
  margin-bottom: 20px;
}
.summary-total {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 16px;
}
.total-label { font-size: 14px; font-weight: bold; color: var(--text-primary); }
.total-price { font-size: 22px; font-weight: bold; color: var(--tmall-red); }
.checkout-btn {
  width: 100%;
  padding: 12px;
  border: none;
  border-radius: 6px;
  background: var(--taobao-orange);
  color: white;
  font-size: 16px;
  cursor: pointer;
}
.checkout-btn:hover { background: #e63e00; }
.checkout-btn.disabled { opacity: 0.5; cursor: not-allowed; }
.checkout-btn.disabled:hover { background: var(--taobao-orange); }

.guess-section {
  margin-top: 24px;
  padding-bottom: 40px;
}
.guess-title {
  font-size: 18px;
  font-weight: bold;
  color: var(--text-primary);
  margin-bottom: 16px;
}
.guess-grid { display: flex; gap: 12px; }
.prod-card {
  flex: 1;
  background: var(--bg-card);
  border-radius: 8px;
  padding: 10px;
  cursor: pointer;
  position: relative;
  transition: all 0.3s;
}
.prod-card:hover { box-shadow: 0 4px 16px rgba(0,0,0,0.1); transform: translateY(-2px); }
.prod-tag {
  position: absolute;
  z-index: 2;
  padding: 2px 8px;
  font-size: 10px;
  color: white;
  border-radius: 2px;
}
.top-left { top: 6px; left: 6px; background: var(--tmall-red); }
.top-right { top: 6px; right: 6px; background: var(--tmall-red); }
.prod-img {
  width: 100%;
  aspect-ratio: 1;
  background: #f5f5f5;
  border-radius: 6px;
  overflow: hidden;
  position: relative;
}
.prod-img-tag { width: 100%; height: 100%; object-fit: cover; }
.prod-tags {
  display: flex;
  gap: 4px;
  margin-top: 6px;
  flex-wrap: wrap;
}
.prod-tag-item {
  font-size: 10px;
  color: var(--tmall-red);
  border: 1px solid var(--tmall-red);
  padding: 1px 6px;
  border-radius: 2px;
}
.footer-tags {
  display: flex;
  gap: 4px;
  margin-top: 4px;
  flex-wrap: wrap;
}
.footer-tags span {
  font-size: 10px;
  color: var(--text-auxiliary);
  border: 1px solid var(--border-color);
  padding: 1px 6px;
  border-radius: 2px;
}
.prod-title {
  margin-top: 6px;
  font-size: 12px;
  color: var(--text-primary);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.4;
}
.prod-rank {
  font-size: 11px;
  color: var(--taobao-orange);
  margin-top: 4px;
}
.prod-price-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 6px;
}
.prod-price { font-size: 18px; font-weight: bold; color: var(--tmall-red); }
.prod-sales { font-size: 11px; color: var(--text-auxiliary); }
</style>
