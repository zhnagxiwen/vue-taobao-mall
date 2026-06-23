<script setup>
import { useRouter } from 'vue-router'
import TopBar from '@/components/common/TopBar.vue'
import FloatToolbar from '@/components/common/FloatToolbar.vue'

const router = useRouter()
const thumbnails = Array(6).fill('')
const paramRows = [
  ['牛奶种类', '纯牛奶', '钙含量', '120mg/100mL', '脂肪', '4.4g/100mL'],
  ['储存条件', '常温', '蛋白质含量', '3.6g/100mL', '成分特色', '全脂'],
  ['单件净含量', '250ml', '包装方式', '箱装', '城市', '呼和浩特市']
]
const detailParams = [
  ['品牌', '特仑苏'],
  ['产地', '中国大陆'],
  ['是否进口', '国产'],
  ['适用对象', '通用'],
  ['省份', '内蒙古自治区'],
  ['系列', '特仑苏']
]
function goTo(path) {
  router.push(path)
}
</script>

<template>
  <div class="pd-page">
    <TopBar :showEnterprise="true" :showTheme="true" />

    <div class="container pd-main">
      <div class="left-thumbs">
        <div v-for="(_, idx) in thumbnails" :key="idx" class="thumb-item">
          <img :src="'/images/product-detail/t' + (idx + 1) + '.jpg'" alt="缩略图" class="thumb-img-tag" />
        </div>
        <div class="param-btn">参数</div>
      </div>

      <div class="middle-detail">
        <div class="detail-tabs">
          <span class="tab">视频</span>
          <span class="tab">图集</span>
          <span class="tab active">参数</span>
        </div>

        <div class="core-params">
          <div v-for="row in paramRows" :key="row[0]" class="param-row">
            <div v-for="i in 3" :key="i" class="param-cell">
              <span class="param-label">{{ row[(i-1)*2] }}</span>
              <span class="param-value">{{ row[(i-1)*2 + 1] }}</span>
            </div>
          </div>
        </div>

        <div class="detail-params">
          <div v-for="(p, idx) in detailParams" :key="idx" class="detail-row">
            <span class="dp-label">{{ p[0] }}</span>
            <span class="dp-value">{{ p[1] }}</span>
          </div>
        </div>

        <button class="all-params-btn">全部参数</button>

        <div class="bottom-tabs">
          <span class="btab active">用户评价</span>
          <span class="btab">参数信息</span>
          <span class="btab">图文详情</span>
          <span class="btab">本店推荐</span>
          <span class="btab">看了又看</span>
        </div>
      </div>

      <div class="right-purchase">
        <h1 class="pd-title">采购优选 特仑苏纯牛奶 250ml*16包 原生高钙低脂生活严格检验营养牛奶整箱</h1>
        <div class="pd-sales">已售100万+ | 可开发票 | 超49万回头客 | 超39万人加购</div>
        <div class="pd-price-bar">
          <div class="price-left">
            <div class="price-main"><span class="symbol">秒杀价 ¥</span>39.9</div>
            <div class="price-original">原价 ¥86</div>
          </div>
          <div class="price-right">
            <span class="fire-icon">🔥</span> 超级爆款 官方推荐 爆款好价
          </div>
        </div>
        <div class="coupon-tags">
          <span class="coupon-tag">超市补贴8元</span>
          <span class="coupon-tag">直降38.1元</span>
        </div>
        <div class="delivery-info">
          <span class="delivery-label">配送</span>
          <span class="delivery-value">昆明市 呈贡区 ▾</span>
          <span class="delivery-text">单品包邮 24:00前付款，预计24小时内发货，6月24日送达，可选送货时间</span>
          <span class="delivery-rule">配送规则</span>
        </div>
        <div class="service-info">
          <span class="service-label">服务</span>
          <span class="service-tag">退货运费险</span>
          <span class="service-tag">破损包退</span>
          <span class="service-tag">极速退款</span>
          <span class="service-tag">上门取退</span>
          <span class="service-tag">30天放心退</span>
          <span class="service-tag">假一赔十</span>
          <span class="service-tag">上门换新</span>
          <span class="service-more">▾</span>
        </div>
        <div class="payment-info">
          <span class="payment-label">支付</span>
          <span class="payment-value">信用卡支付</span>
          <span class="payment-help">?</span>
        </div>
        <div class="spec-row">
          <div class="spec-item">
            <span class="spec-label">重量</span>
            <span class="spec-value">4.55kg</span>
          </div>
          <div class="spec-item">
            <span class="spec-label">口味</span>
            <span class="spec-value active">原味 <span class="hot-tag">万人加购</span></span>
            <span class="spec-mode">切换大图模式</span>
          </div>
        </div>
        <div class="qty-row">
          <span class="qty-label">数量</span>
          <div class="qty-control">
            <span class="qty-btn">−</span>
            <span class="qty-num">1</span>
            <span class="qty-btn">+</span>
          </div>
          <span class="qty-unit">件</span>
        </div>
        <div class="action-row">
          <button class="cart-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
            加入购物车
          </button>
          <button class="buy-btn">领券购买</button>
          <button class="fav-btn">☆</button>
        </div>
      </div>
    </div>

    <FloatToolbar />
  </div>
</template>

<style scoped>
.pd-page { min-height: 100vh; background: var(--bg-page); }
.pd-main {
  display: flex;
  gap: 20px;
  margin-top: 16px;
  padding-bottom: 40px;
}
.left-thumbs {
  width: 80px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.thumb-item { cursor: pointer; }
.thumb-img {
  width: 72px;
  height: 72px;
  background: #f5f5f5;
  border-radius: 6px;
  border: 1px solid var(--border-color);
  overflow: hidden;
}
.thumb-img-tag {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.thumb-img:hover { border-color: var(--taobao-orange); }
.param-btn {
  background: var(--taobao-orange);
  color: white;
  text-align: center;
  padding: 6px;
  border-radius: 4px;
  font-size: 12px;
  cursor: pointer;
}
.middle-detail { flex: 1; }
.detail-tabs {
  display: flex;
  gap: 16px;
  margin-bottom: 12px;
  border-bottom: 1px solid var(--border-color);
  padding-bottom: 8px;
}
.tab {
  font-size: 14px;
  color: var(--text-secondary);
  cursor: pointer;
  padding: 4px 0;
}
.tab.active { color: var(--text-primary); font-weight: bold; border-bottom: 2px solid var(--text-primary); }
.core-params {
  background: var(--bg-card);
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 16px;
}
.param-row {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 12px;
  margin-bottom: 10px;
}
.param-row:last-child { margin-bottom: 0; }
.param-cell {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.param-label { font-size: 11px; color: var(--text-auxiliary); }
.param-value { font-size: 13px; color: var(--text-primary); }
.detail-params {
  background: var(--bg-card);
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 12px;
}
.detail-row {
  display: flex;
  padding: 6px 0;
  border-bottom: 1px solid var(--border-color);
}
.detail-row:last-child { border-bottom: none; }
.dp-label { width: 100px; font-size: 12px; color: var(--text-auxiliary); }
.dp-value { font-size: 12px; color: var(--text-primary); }
.all-params-btn {
  display: block;
  margin: 0 auto 20px;
  padding: 8px 24px;
  background: white;
  border: 1px solid var(--border-color);
  border-radius: 4px;
  color: var(--text-secondary);
  cursor: pointer;
}
.all-params-btn:hover { border-color: var(--taobao-orange); color: var(--taobao-orange); }
.bottom-tabs {
  display: flex;
  gap: 24px;
  border-top: 1px solid var(--border-color);
  padding-top: 12px;
}
.btab {
  font-size: 13px;
  color: var(--text-secondary);
  cursor: pointer;
  padding: 4px 0;
}
.btab.active { color: var(--taobao-orange); font-weight: bold; border-bottom: 2px solid var(--taobao-orange); }
.right-purchase {
  width: 340px;
  flex-shrink: 0;
  background: var(--bg-card);
  border-radius: 8px;
  padding: 20px;
}
.pd-title {
  font-size: 16px;
  font-weight: bold;
  color: var(--text-primary);
  line-height: 1.4;
  margin-bottom: 8px;
}
.pd-sales {
  font-size: 12px;
  color: var(--text-auxiliary);
  margin-bottom: 12px;
}
.pd-price-bar {
  background: linear-gradient(135deg, var(--tmall-red), #ff4d6a);
  border-radius: 8px;
  padding: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}
.price-main {
  font-size: 32px;
  font-weight: bold;
  color: white;
}
.price-main .symbol { font-size: 14px; }
.price-original {
  font-size: 12px;
  color: rgba(255,255,255,0.6);
  text-decoration: line-through;
  margin-top: 2px;
}
.price-right {
  font-size: 12px;
  color: white;
  text-align: right;
}
.price-right .fire-icon { margin-right: 4px; }
.coupon-tags {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
}
.coupon-tag {
  background: #fff0ed;
  color: var(--taobao-orange);
  padding: 3px 8px;
  font-size: 11px;
  border-radius: 2px;
}
.delivery-info {
  font-size: 12px;
  margin-bottom: 12px;
  line-height: 1.6;
}
.delivery-label { color: var(--text-auxiliary); margin-right: 4px; }
.delivery-value { color: var(--text-primary); margin-right: 8px; cursor: pointer; }
.delivery-text { color: var(--text-secondary); }
.delivery-rule { color: var(--taobao-orange); cursor: pointer; margin-left: 4px; }
.service-info {
  font-size: 12px;
  margin-bottom: 12px;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
}
.service-label { color: var(--text-auxiliary); }
.service-tag {
  background: #f5f5f5;
  padding: 2px 6px;
  border-radius: 2px;
  color: var(--text-secondary);
  cursor: pointer;
}
.service-more { cursor: pointer; color: var(--text-auxiliary); }
.payment-info {
  font-size: 12px;
  margin-bottom: 12px;
}
.payment-label { color: var(--text-auxiliary); margin-right: 8px; }
.payment-value { color: var(--text-primary); }
.payment-help {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  border-radius: 8px;
  background: var(--border-color);
  color: white;
  font-size: 10px;
  margin-left: 4px;
  cursor: pointer;
}
.spec-row { margin-bottom: 12px; }
.spec-item {
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.spec-label { font-size: 12px; color: var(--text-auxiliary); min-width: 40px; }
.spec-value {
  font-size: 12px;
  color: var(--text-primary);
  padding: 4px 12px;
  border: 1px solid var(--border-color);
  border-radius: 4px;
  cursor: pointer;
}
.spec-value.active { border-color: var(--tmall-red); color: var(--tmall-red); }
.hot-tag {
  background: var(--tmall-red);
  color: white;
  padding: 1px 4px;
  font-size: 10px;
  border-radius: 2px;
  margin-left: 4px;
}
.spec-mode {
  margin-left: auto;
  font-size: 11px;
  color: var(--taobao-orange);
  cursor: pointer;
}
.qty-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
}
.qty-label { font-size: 12px; color: var(--text-auxiliary); }
.qty-control {
  display: flex;
  border: 1px solid var(--border-color);
  border-radius: 4px;
}
.qty-btn, .qty-num {
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
}
.qty-btn { cursor: pointer; }
.qty-btn:hover { background: #f5f5f5; }
.qty-num { border-left: 1px solid var(--border-color); border-right: 1px solid var(--border-color); }
.qty-unit { font-size: 12px; color: var(--text-auxiliary); }
.action-row { display: flex; gap: 8px; }
.cart-btn, .buy-btn {
  flex: 1;
  height: 44px;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
}
.cart-btn {
  background: linear-gradient(135deg, #ffb800, var(--taobao-orange));
  color: white;
}
.cart-btn:hover { opacity: 0.9; }
.buy-btn {
  background: var(--taobao-orange);
  color: white;
}
.buy-btn:hover { background: #e63e00; }
.fav-btn {
  width: 44px;
  height: 44px;
  border: 1px solid var(--border-color);
  border-radius: 4px;
  background: white;
  font-size: 20px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}
.fav-btn:hover { border-color: var(--taobao-orange); color: var(--taobao-orange); }
</style>
