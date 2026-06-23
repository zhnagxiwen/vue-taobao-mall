<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import TopBar from '@/components/common/TopBar.vue'
import FloatToolbar from '@/components/common/FloatToolbar.vue'

const router = useRouter()
const slides = ['b1.png', 'b2.png', 'b3.png']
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
const functionEntries = [
  { name: '天猫', cls: 'red', icon: 'T' },
  { name: '淘宝直播', cls: 'red', icon: '▶' },
  { name: '淘宝企业购', cls: 'blue', icon: '企' },
  { name: '司法拍卖', cls: 'pink', icon: '法' },
  { name: '天猫超市', cls: 'green', icon: '超' },
  { name: '国家补贴', cls: 'green', icon: '补' },
  { name: '领券中心', cls: 'red', icon: '券' },
  { name: '超级立减', cls: 'red', icon: '减' },
  { name: '全部频道', cls: 'orange', icon: '全' }
]
const leftCategories = [
  { name: '电脑/配件/办公/文具', icon: '' },
  { name: '工业品/商业/农业/定制', icon: '' },
  { name: '家电/手机/通信/数码', icon: '' },
  { name: '家具/家装/家居/厨具', icon: '' },
  { name: '女装/男装/内衣/配饰', icon: '' },
  { name: '女鞋/男鞋/运动/户外', icon: '' },
  { name: '汽车/珠宝/文玩/箱包', icon: '' },
  { name: '食品/鲜花/酒水/健康', icon: '' },
  { name: '母婴/童装/玩具/宠物', icon: '' }
]
const bargainItems = [
  { name: '沙发', price: '¥1000' },
  { name: '冰箱', price: '¥2000' },
  { name: '洗碗机', price: '¥888' },
  { name: '笔记本', price: '¥9999' }
]
const recommendProducts = [
  { title: '纯顿鸡蛋干蛋糕', price:'¥30', tag: '不好吃 鸡蛋添加量40%' },
  { title: '爱奇艺会员年卡', price:'¥15',tag: '官方直充', tag2: '24小时自动充值 实时到账', cls: 'green' },
  { title: '芒果TV会员月卡', price: '¥13', tag: '秒到账 无延迟' },
  { title: '小黄鸭婴儿湿巾',price:'¥10',tag:'孩子直说好' },
  { title: '白色插排' ,price:'¥25'},
  { title: '心相印厨房纸巾',price:'¥20', tag: '满3单发2包', cls: 'red' }
]
function goTo(path) {
  router.push(path)
}
</script>

<template>
  <div class="tb-home">
    <TopBar :showEnterprise="true" :showTheme="true" />

    <div class="header-area">
      <div class="container header-inner">
        <div class="logo-area" @click="goTo('/taobao-home')">
          <img :src="'/images/common/logo.png'" alt="淘宝" class="logo-img" />
        </div>
        <div class="search-area">
          <div class="search-box">
            <div class="search-type">
              <span>宝贝</span>
              <span class="arrow">▾</span>
            </div>
            <input type="text" class="search-input" placeholder="马登女装官方" />
            <button class="search-btn">搜索</button>
            <button class="search-image-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
              搜同款
            </button>
          </div>
          <div class="search-tags">
            夏季降温好物 减脂食谱 白色插头 便携式小黄鸭湿巾 白色插拔式接线端子 白色智能插座 多口插头usb充电器 十字螺丝刀
          </div>
        </div>
      </div>
    </div>

    <div class="function-bar">
      <div class="container function-bar-inner">
        <div v-for="(entry, idx) in functionEntries" :key="entry.name" class="func-item" :class="entry.cls">
          <img :src="'/images/taobao-home/i' + (idx + 1) + '.png'" :alt="entry.name" class="func-icon-img" />
          <span>{{ entry.name }}</span>
        </div>
      </div>
    </div>

    <div class="container main-area">
      <div class="left-categories">
        <div class="super-deal">
          <span class="fire">🔥</span> 超级立减 / 抢省钱补贴
        </div>
        <div v-for="cat in leftCategories" :key="cat.name" class="cat-item">
          <span class="cat-icon">{{ cat.icon }}</span>
          {{ cat.name }}
        </div>
      </div>

      <div class="middle-content">
        <div class="top-row">
          <div class="carousel-area">
            <div class="carousel-track" :style="{ transform: 'translateX(-' + currentSlide * 100 + '%)' }">
              <div v-for="(s, i) in slides" :key="i" class="carousel-slide">
                <img :src="'/images/taobao-home/' + s" alt="banner" class="carousel-img" />
              </div>
            </div>
            <div class="carousel-dots">
              <span v-for="(_, i) in slides" :key="i" class="dot" :class="{ active: currentSlide === i }" @click="goToSlide(i)"></span>
            </div>
          </div>

          <div class="bargain-area">
            <div class="bargain-header">
              <span class="bargain-title">百亿补贴 · 买贵必赔</span>
              <span class="new-tag">新人</span>
            </div>
            <div class="bargain-grid">
              <div v-for="(item, idx) in bargainItems" :key="idx" class="bargain-item">
                <div class="bargain-img">
                  <img :src="'/images/taobao-home/bargain' + (idx + 1) + '.jpg'" alt="商品" class="bargain-img-tag" />
                </div>
                <div class="bargain-name">{{ item.name }}</div>
                <div class="bargain-price">{{ item.price }}</div>
              </div>
            </div>
          </div>
        </div>

        <div class="card-row">
          <div class="info-card">
            <div class="card-tag">国家补贴</div>
            <div class="card-product">
              <img :src="'/images/taobao-home/card1.jpg'" alt="" class="card-img-tag" />
              <div class="card-price">¥202.85</div>
            </div>
          </div>
          <div class="info-card">
            <div class="card-tag">淘宝直播 <span class="red-tag">搜索升级</span></div>
            <div class="card-product-row">
              <div class="mini-product">
                <img :src="'/images/taobao-home/card2a.jpg'" alt="" class="mini-img-tag" />
                <div class="mini-label">好物推荐</div>
              </div>
              <div class="mini-product">
                <img :src="'/images/taobao-home/card2b.jpg'" alt="" class="mini-img-tag" />
                <div class="mini-label">好物推荐</div>
              </div>
            </div>
          </div>
          <div class="info-card">
            <div class="card-tag">国家补贴</div>
            <div class="card-product">
              <img :src="'/images/taobao-home/card3.jpg'" alt="" class="card-img-tag" />
              <div class="card-price">¥16299</div>
            </div>
          </div>
          <div class="info-card">
            <div class="card-tag">淘宝秒杀 <span class="red-tag">超低价</span></div>
            <div class="card-product">
              <img :src="'/images/taobao-home/card4.jpg'" alt="" class="card-img-tag" />
              <div class="card-price">¥788</div>
            </div>
          </div>
        </div>
      </div>

      <div class="right-user-panel">
        <div class="user-greeting">
          <img :src="'/images/taobao-home/Avatar.png'" alt="头像" class="user-avatar" />
          <div class="greeting-text">晚上好</div>
          <div class="register-text">注册 开店</div>
        </div>
        <button class="login-btn" @click="goTo('/login')">立即登录</button>
        <div class="user-actions">
          <div class="action-item" @click="goTo('/my-orders')">已买到</div>
          <div class="action-item" @click="goTo('/favorite-items')">收藏夹</div>
          <div class="action-item">买过的店</div>
          <div class="action-item">足迹</div>
        </div>
        <div class="gold-area">
          <div class="gold-header">
            <span class="gold-icon"></span> 淘金币
          </div>
          <div class="gold-text">购物抵钱用 100金币抵1元</div>
          <button class="gold-btn">立即领取 <span class="gold-coin">🪙</span></button>
        </div>
      </div>
    </div>

    <div class="container guess-section">
      <div class="guess-tabs">
        <span class="guess-tab active"><span class="heart-icon">🧡</span> 猜你喜欢</span>
        <span class="guess-tab">运动户外</span>
        <span class="guess-tab">馋嘴零食</span>
        <span class="guess-tab">潮电数码</span>
        <span class="guess-tab">服饰时尚</span>
        <span class="guess-tab">家装建材</span>
        <span class="guess-tab">办公文具</span>
        <span class="guess-tab">健康保健</span>
      </div>
      <div class="guess-grid">
        <div v-for="(p, idx) in recommendProducts" :key="idx" class="prod-card" @click="goTo('/product-detail')">
          <div class="prod-img">
            <img :src="'/images/taobao-home/p' + (idx + 1) + '.jpg'" :alt="p.title" class="prod-img-tag" />
            <div v-if="p.cls === 'green'" class="prod-tag green">官方直充</div>
            <div v-if="p.cls === 'red'" class="prod-tag red-tag-bg">满3单发2包</div>
          </div>
          <div class="prod-title">{{ p.title }}</div>
          <div v-if="p.tag" class="prod-desc" :class="p.cls || ''">{{ p.tag }}</div>
          <div v-if="p.tag2" class="prod-desc desc2">{{ p.tag2 }}</div>
          <div v-if="p.price" class="prod-price">{{ p.price }}</div>
        </div>
      </div>
    </div>

    <FloatToolbar />
  </div>
</template>

<style scoped>
.tb-home { min-height: 100vh; background: var(--bg-page); }
.header-area {
  background: var(--bg-card);
  padding: 16px 0;
}
.header-inner {
  display: flex;
  align-items: center;
  gap: 30px;
}
.logo-area {
  cursor: pointer;
}
.logo-img { height: 40px; width: auto; display: block; }
.search-area { flex: 1; }
.search-box { display: flex; height: 40px; }
.search-type {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 0 12px;
  background: #f5f5f5;
  border: 2px solid var(--taobao-orange);
  border-right: none;
  border-radius: 4px 0 0 4px;
  font-size: 12px;
  color: var(--text-secondary);
  cursor: pointer;
}
.search-type .arrow { font-size: 10px; }
.search-input {
  flex: 1;
  border: 2px solid var(--taobao-orange);
  border-right: none;
  border-left: none;
  padding: 0 12px;
  font-size: 12px;
  outline: none;
}
.search-input::placeholder { color: #ccc; }
.search-btn {
  width: 80px;
  background: var(--taobao-orange);
  color: white;
  border: none;
  font-size: 14px;
  cursor: pointer;
}
.search-btn:hover { background: #e63e00; }
.search-image-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 0 12px;
  background: white;
  border: 2px solid var(--taobao-orange);
  border-left: none;
  border-radius: 0 4px 4px 0;
  font-size: 12px;
  color: var(--text-secondary);
  cursor: pointer;
  white-space: nowrap;
}
.search-image-btn:hover { color: var(--taobao-orange); }
.search-tags {
  margin-top: 6px;
  font-size: 12px;
  color: var(--text-auxiliary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.function-bar {
  background: var(--bg-card);
  border-bottom: 1px solid var(--border-color);
}
.function-bar-inner {
  display: flex;
  gap: 4px;
  padding: 8px 0;
}
.func-item {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 12px;
  cursor: pointer;
  font-size: 12px;
  border-radius: 4px;
}
.func-item:hover { background: #f5f5f5; }
.func-icon-img { width: 24px; height: 24px; border-radius: 4px; object-fit: contain; }
.main-area {
  display: flex;
  gap: 16px;
  margin-top: 16px;
}
.left-categories {
  width: 200px;
  background: var(--bg-card);
  border-radius: 4px;
  padding: 8px 0;
  flex-shrink: 0;
}
.super-deal {
  padding: 10px 16px;
  font-size: 12px;
  color: var(--taobao-orange);
  font-weight: bold;
  border-bottom: 1px solid var(--border-color);
  margin-bottom: 4px;
}
.super-deal .fire { margin-right: 4px; }
.cat-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  font-size: 12px;
  color: var(--text-secondary);
  cursor: pointer;
}
.cat-item:hover { color: var(--taobao-orange); background: #fff8f5; }
.cat-item .cat-icon { font-size: 16px; }
.middle-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.top-row {
  display: flex;
  gap: 12px;
}
.carousel-area {
  border-radius: 8px;
  overflow: hidden;
  position: relative;
  display: flex;
  height: 220px;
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
.bargain-area {
  background: var(--bg-card);
  border-radius: 8px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
}
.bargain-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}
.bargain-title {
  font-size: 14px;
  font-weight: bold;
  color: var(--taobao-orange);
}
.new-tag {
  background: var(--tmall-red);
  color: white;
  padding: 1px 6px;
  font-size: 10px;
  border-radius: 2px;
}
.bargain-grid {
  display: flex;
  gap: 8px;
  flex: 1;
  min-height: 0;
}
.bargain-item { padding: 8px; cursor: pointer; flex: 1; display: flex; flex-direction: column; min-height: 0; }
.bargain-item:hover { background: #fafafa; }
.bargain-img {
  width: 100%;
  flex: 1;
  background: #f5f5f5;
  border-radius: 4px;
  overflow: hidden;
  min-height: 0;
}
.bargain-name {
  font-size: 12px;
  color: var(--text-secondary);
  margin-top: 4px;
}
.bargain-price {
  font-size: 14px;
  color: var(--taobao-orange);
  font-weight: bold;
}
.card-row {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  gap: 8px;
}
.info-card {
  background: var(--bg-card);
  border-radius: 8px;
  padding: 12px;
  cursor: pointer;
}
.info-card:hover { box-shadow: 0 2px 8px rgba(0,0,0,0.08); }
.card-tag {
  font-size: 12px;
  font-weight: bold;
  color: var(--text-primary);
  margin-bottom: 8px;
}
.red-tag {
  background: var(--tmall-red);
  color: white;
  padding: 1px 4px;
  font-size: 10px;
  border-radius: 2px;
}
.card-product {
  display: flex;
  align-items: center;
  gap: 8px;
}
.card-img-placeholder {
  width: 60px;
  height: 60px;
  background: #f5f5f5;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
}
.card-price {
  font-size: 16px;
  font-weight: bold;
  color: var(--taobao-orange);
}
.card-product-row { display: flex; gap: 8px; }
.mini-product { flex: 1; text-align: center; }
.mini-img {
  width: 48px;
  height: 48px;
  background: #f5f5f5;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  margin: 0 auto 4px;
}
.mini-label { font-size: 10px; color: var(--text-auxiliary); }
.right-user-panel {
  width: 250px;
  flex-shrink: 0;
  background: var(--bg-card);
  border-radius: 8px;
  padding: 16px;
}
.user-greeting {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}
.user-avatar { width: 36px; height: 36px; border-radius: 50%; object-fit: cover; }
.greeting-text { font-size: 14px; color: var(--text-primary); }
.register-text {
  font-size: 11px;
  color: var(--text-auxiliary);
  margin-left: auto;
}
.login-btn {
  width: 100%;
  padding: 10px;
  background: var(--taobao-orange);
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  margin-bottom: 12px;
}
.login-btn:hover { background: #e63e00; }
.user-actions {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  gap: 8px;
  margin-bottom: 12px;
}
.action-item {
  text-align: center;
  padding: 8px 4px;
  font-size: 11px;
  color: var(--text-secondary);
  cursor: pointer;
  border-radius: 4px;
}
.action-item:hover { background: #f5f5f5; color: var(--taobao-orange); }
.gold-area {
  background: #fff8e1;
  border-radius: 8px;
  padding: 12px;
}
.gold-header {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  font-weight: bold;
  color: #b8860b;
  margin-bottom: 6px;
}
.gold-text {
  font-size: 11px;
  color: var(--text-auxiliary);
  margin-bottom: 8px;
}
.gold-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px 16px;
  background: linear-gradient(135deg, #ff8c00, #ffa500);
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 12px;
  cursor: pointer;
}
.gold-btn:hover { opacity: 0.9; }
.guess-section {
  margin-top: 24px;
  padding-bottom: 40px;
}
.guess-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}
.guess-tab {
  padding: 6px 16px;
  font-size: 13px;
  color: var(--text-secondary);
  cursor: pointer;
  border-radius: 4px;
}
.guess-tab:hover { color: var(--taobao-orange); }
.guess-tab.active {
  color: var(--taobao-orange);
  font-weight: bold;
}
.guess-tab.active .heart-icon { margin-right: 4px; }
.guess-grid { display: flex; gap: 12px; }
.prod-card {
  flex: 1;
  background: var(--bg-card);
  border-radius: 8px;
  padding: 10px;
  cursor: pointer;
  transition: all 0.3s;
}
.prod-card:hover { box-shadow: 0 4px 16px rgba(0,0,0,0.1); transform: translateY(-2px); }
.prod-img {
  width: 100%;
  aspect-ratio: 1;
  background: #f5f5f5;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}
.bargain-img-tag, .prod-img-tag, .card-img-tag, .mini-img-tag {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.mini-img-tag {
  width: 48px;
  height: 48px;
  border-radius: 4px;
}
.card-img-tag {
  width: 60px;
  height: 60px;
  border-radius: 4px;
}
.prod-tag {
  position: absolute;
  top: 4px;
  left: 4px;
  padding: 2px 6px;
  font-size: 10px;
  border-radius: 2px;
  color: white;
}
.prod-tag.green { background: #16a34a; }
.prod-tag.red-tag-bg { background: var(--tmall-red); }
.prod-title {
  margin-top: 8px;
  font-size: 12px;
  color: var(--text-primary);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.4;
}
.prod-desc {
  margin-top: 4px;
  font-size: 11px;
  color: var(--text-auxiliary);
}
.prod-desc.green { color: #16a34a; }
.prod-desc.red { color: var(--tmall-red); }
.desc2 { margin-top: 0; }
.prod-price {
  margin-top: 6px;
  font-size: 16px;
  font-weight: bold;
  color: var(--taobao-orange);
}
</style>
