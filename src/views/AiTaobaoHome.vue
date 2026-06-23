<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import TopBar from '@/components/common/TopBar.vue'

const router = useRouter()
const slides = ['b1.png', 'b2.png']
const currentSlide = ref(0)
let timer = null
function startCarousel() {
  timer = setInterval(() => {
    currentSlide.value = (currentSlide.value + 1) % slides.length
  }, 3000)
}
function goToSlide(idx) {
  currentSlide.value = idx
}
onMounted(startCarousel)
onUnmounted(() => clearInterval(timer))
const searchHot = ['聚划算', '平板电脑', '零食', '鞋架', '沐浴露', '保鲜袋', '玩具', '拖鞋', '保温杯', '洗衣液']
const categories = [
  {
    name: '女人',
    icon: '',
    rows: [
      ['连衣裙冬', '拖鞋', '凉鞋', '半身裙', '内裤'],
      ['高跟鞋', '牛仔裤', '鞋子']
    ]
  },
  {
    name: '男人',
    icon: '',
    rows: [
      ['T恤', '牛仔裤', '潮男鞋', '男鞋', '套装'],
      ['电动车', '打火机', '眼镜']
    ]
  },
  {
    name: '数码',
    icon: '',
    rows: [
      ['手机', '耳机', '空调', '冰箱', '洗衣机'],
      ['华为', '键盘', '华为手表']
    ]
  },
  {
    name: '母婴',
    icon: '',
    rows: [
      ['笔袋', '奶粉', '饼干', '羽绒服', '餐椅'],
      ['米粉', '护膝', '草帽子']
    ]
  }
]
const quickEntries = [
  { name: '天猫', cls: 'red' },
  { name: '淘宝网', cls: 'orange' },
  { name: '聚划算', cls: 'red' },
  { name: '超级U选', cls: 'orange' },
  { name: '9块9', cls: 'orange' },
  { name: '天猫国际官方直营', cls: 'purple', lines: ['天猫国际', '官方直营'] },
  { name: '天猫超市', cls: 'red' },
  { name: '阿里健康大药房', cls: 'blue-orange', lines: ['阿里健康','大药房']}
]
const products = [
  { title: '蒙牛特仑苏纯牛奶 250ml', tag: '超十万人种草', price: '47.9', sales: '100万+', link: '/product-detail' },
  { title: '连续包月腾讯视频VIP', tag: '今日热销4万+', price: '25', sales: '100万+' },
  { title: 'Tempo得宝软抽纸巾', tag: '回头客3万+', price: '61.9', sales: '30万+' },
  { title: '丝塔芙大白罐保湿霜', tag: '今日热销9百+', price: '89', sales: '', coupon: true },
  { title: '红卫羊脂皂', tag: '超十万人种草', price: '29.9', sales: '100万+' }
]
function goTo(path) {
  router.push(path)
}
</script>

<template>
  <div class="ai-home">
    <TopBar />

    <div class="header-area">
      <div class="container header-inner">
        <div class="logo-area" @click="goTo('/')">
          <img :src="'/images/ai-taobao-home/logo.png'" alt="爱淘宝" class="logo-img" />
        </div>
        <div class="search-area">
          <div class="search-box">
            <input type="text" class="search-input" placeholder="牛奶" />
            <button class="search-btn" @click="goTo('/taobao-home')">搜索</button>
          </div>
          <div class="search-tags">
            <span v-for="tag in searchHot" :key="tag">{{ tag }}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="container main-area">
      <div class="category-panel">
        <div v-for="cat in categories" :key="cat.name" class="cat-module">
          <div class="cat-name">{{ cat.name }}</div>
          <div class="cat-rows">
            <div v-for="(row, idx) in cat.rows" :key="idx" class="cat-row">
              <span v-for="item in row" :key="item" class="cat-item" :class="{ red: item === '华为' }">{{ item }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="banner-area">
        <div class="carousel-track" :style="{ transform: 'translateX(-' + currentSlide * 100 + '%)' }">
          <div v-for="(s, i) in slides" :key="i" class="carousel-slide">
            <img :src="'/images/ai-taobao-home/' + s" alt="banner" class="carousel-img" />
          </div>
        </div>
        <div class="carousel-dots">
          <span v-for="(_, i) in slides" :key="i" class="dot" :class="{ active: currentSlide === i }" @click="goToSlide(i)"></span>
        </div>
      </div>

      <div class="quick-entry-panel">
        <div class="quick-header">
          <span class="star"></span>我的淘宝
        </div>
        <div class="quick-grid">
          <div v-for="(entry, idx) in quickEntries" :key="idx" class="quick-item" :class="entry.cls">
            <template v-if="entry.lines">
              <div v-for="(line, li) in entry.lines" :key="li" class="quick-name">{{ line }}</div>
            </template>
            <template v-else>
              <div class="quick-name">{{ entry.name }}</div>
              <div v-if="entry.sub" class="quick-sub">{{ entry.sub }}</div>
            </template>
          </div>
        </div>
      </div>
    </div>

    <div class="container guess-section">
      <div class="guess-title">猜你喜欢</div>
      <div class="guess-grid">
        <div v-for="(p, idx) in products" :key="idx" class="product-card" @click="p.link && goTo(p.link)">
          <div class="product-img">
            <img :src="'/images/ai-taobao-home/p' + (idx + 1) + '.jpg'" :alt="p.title" class="product-img-tag" />
            <div v-if="p.coupon" class="coupon-badge">¥19 领取</div>
          </div>
          <div class="product-title">{{ p.title }}</div>
          <div class="product-tag">{{ p.tag }}</div>
          <div class="product-price">
            <span class="price-symbol">¥</span>{{ p.price }}
          </div>
          <div v-if="p.sales" class="product-sales">已售{{ p.sales }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ai-home {
  min-height: 100vh;
  background: var(--bg-page);
}
.header-area {
  background: var(--bg-card);
  padding: 20px 0;
  border-bottom: 2px solid var(--ai-red);
}
.header-inner {
  display: flex;
  align-items: center;
  gap: 40px;
}
.logo-area {
  cursor: pointer;
}
.logo-img {
  height: 50px;
  width: auto;
}
.search-area { flex: 1; }
.search-box { display: flex; height: 44px; }
.search-input {
  flex: 1;
  border: 2px solid var(--ai-red);
  border-right: none;
  border-radius: 8px 0 0 8px;
  padding: 0 16px;
  font-size: 14px;
  outline: none;
  background: var(--bg-card);
}
.search-input::placeholder { color: #ccc; }
.search-btn {
  width: 100px;
  background: linear-gradient(135deg, var(--ai-red), #ff6a3d);
  color: white;
  border: none;
  border-radius: 0 8px 8px 0;
  font-size: 16px;
  cursor: pointer;
}
.search-btn:hover { opacity: 0.9; }
.search-tags {
  margin-top: 8px;
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
}
.search-tags span {
  color: var(--text-auxiliary);
  font-size: 12px;
  cursor: pointer;
}
.search-tags span:hover { color: var(--ai-red); }
.main-area {
  height: 250px;
  display: flex;
  gap: 20px;
  margin-top: 16px;
}
.category-panel {
  width: 300px;
  background: var(--bg-card);
  border-radius: 4px;
  padding: 10px;
  flex-shrink: 0;
  height: 250px;
}
.cat-module {
  margin-bottom: 6px;
  display: flex;
  gap: 6px;
}
.cat-module {
  margin-bottom: 12px;
  display: flex;
  gap: 6px;
}
.cat-name {
  font-weight: bold;
  font-size: 13px;
  color: var(--text-primary);
  white-space: nowrap;
  line-height: 1.8;
}
.cat-rows { flex: 1; }
.cat-row {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-bottom: 2px;
}
.cat-item {
  color: var(--text-secondary);
  font-size: 12px;
  cursor: pointer;
  padding: 2px 6px;
}
.cat-item:hover { color: var(--taobao-orange); }
.cat-item.red { color: var(--tmall-red); font-weight: bold; }
.banner-area {
  width:609px;
  border-radius: 12px;
  position: relative;
  overflow: hidden;
  border: 2px solid rgba(255,255,255,0.2);
  display: flex;

}
.carousel-track {
  display: flex;
  transition: transform 0.5s ease-in-out;
  width: 100%;
}
.carousel-slide {
  min-width: 100%;
  line-height: 0;
}
.carousel-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.carousel-dots {
  position: absolute;
  bottom: 12px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 8px;
  z-index: 3;
}
.carousel-dots .dot {
  width: 8px;
  height: 8px;
  border-radius: 4px;
  background: rgba(255,255,255,0.5);
  cursor: pointer;
  transition: all 0.3s;
}
.carousel-dots .dot.active {
  width: 24px;
  background: white;
}
.quick-entry-panel {
  width: 280px;
  background: var(--bg-card);
  border-radius: 4px;
  padding: 10px;
  flex-shrink: 0;
}
.quick-header {
  font-size: 14px;
  color: var(--ai-red);
  font-weight: bold;
  margin-bottom: 6px;
  text-align: center;
}
.quick-header .star { margin-right: 4px; }
.quick-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4px;
}
.quick-item {
  padding: 8px 6px;
  text-align: center;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
  background: #fafafa;
  transition: all 0.2s;
}
.quick-item:hover { transform: translateY(-2px); box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
.quick-item .quick-name { font-weight: bold; }
.quick-item.purple .quick-name:first-child { color: #7c3aed; }
.quick-item.purple .quick-name:last-child { color: #e1251b; }
.quick-item .quick-sub { font-size: 10px; margin-top: 2px; opacity: 0.8; }
.quick-item.red { color: var(--tmall-red); }
.quick-item.orange { color: var(--taobao-orange); }
.quick-item.purple { color: #7c3aed; }
.quick-item.blue-orange { color: #2563eb; }
.quick-item.blue-orange .quick-name:first-child { color: rgba(37, 235, 205, 0.82); }
.quick-item.blue-orange .quick-name:last-child { color: var(--taobao-orange); }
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
.guess-grid { display: flex; gap: 16px; }
.product-card {
  flex: 1;
  background: var(--bg-card);
  border-radius: 8px;
  padding: 12px;
  cursor: pointer;
  transition: all 0.3s;
}
.product-card:hover { box-shadow: 0 4px 16px rgba(0,0,0,0.1); transform: translateY(-2px); }
.product-img {
  width: 100%;
  aspect-ratio: 1;
  background: linear-gradient(135deg, #f5f5f5, #e8e8e8);
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  color: var(--text-auxiliary);
  position: relative;
  overflow: hidden;
}
.product-img-tag {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.coupon-badge {
  position: absolute;
  bottom: 0;
  right: 0;
  background: var(--tmall-red);
  color: white;
  padding: 2px 8px;
  font-size: 11px;
  border-radius: 4px 0 0 0;
}
.product-title {
  margin-top: 8px;
  font-size: 12px;
  color: var(--text-primary);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.4;
  min-height: 33px;
}
.product-tag {
  display: inline-block;
  margin-top: 6px;
  padding: 1px 6px;
  background: #fff0ed;
  color: var(--ai-red);
  font-size: 10px;
  border-radius: 2px;
}
.product-price {
  margin-top: 6px;
  font-size: 18px;
  font-weight: bold;
  color: var(--ai-red);
}
.price-symbol { font-size: 12px; }
.product-sales {
  font-size: 11px;
  color: var(--text-auxiliary);
  margin-top: 4px;
}
</style>
