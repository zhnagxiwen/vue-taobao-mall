# 淘宝商城前端克隆 / Taobao Mall Frontend Clone

基于 Vue 3 + Vue Router 4 构建的淘宝系前端页面 1:1 还原项目。  
A 1:1 recreation of Taobao-style frontend pages built with Vue 3 + Vue Router 4.

---

## 页面 / Pages

| 路由 / Route | 页面 / Page |
|---|---|
| `/` | 爱淘宝首页 / Ai Taobao Home |
| `/taobao-home` | 淘宝网首页 / Taobao Home |
| `/product-detail` | 商品详情页 / Product Detail |
| `/login` | 登录页 / Login |
| `/my-orders` | 已买到的宝贝 / My Orders |
| `/favorite-items` | 收藏的宝贝 / Favorite Items |
| `/follow-shops` | 关注店铺 / Follow Shops |
| `/cart` | 购物车 / Shopping Cart |

---

## 技术栈 / Tech Stack

- **框架 / Framework**: Vue 3 (Composition API)
- **路由 / Router**: Vue Router 4
- **构建 / Build**: Vite
- **样式 / Style**: CSS (CSS Custom Properties)

---

## 快速开始 / Quick Start

```sh
npm install
npm run dev
```

浏览器打开 `http://localhost:5173` 即可查看。  
Open `http://localhost:5173` in your browser.

---


## 项目结构 / Project Structure

```
src/
├── assets/styles/        # 全局样式 / Global Styles
├── components/common/    # 公共组件 / Shared Components
│   ├── TopBar.vue        # 顶部导航 / Top Navigation
│   ├── SidebarMy.vue     # 我的淘宝侧边栏 / My Taobao Sidebar
│   ├── FloatToolbar.vue  # 右侧悬浮工具栏 / Floating Toolbar
│   └── FooterBar.vue     # 底部页脚 / Footer
├── router/               # 路由配置 / Router Config
├── views/                # 8 个页面组件 / 8 Page Components
│   ├── AiTaobaoHome.vue
│   ├── TaobaoHome.vue
│   ├── ProductDetail.vue
│   ├── Login.vue
│   ├── MyOrders.vue
│   ├── FavoriteItems.vue
│   ├── FollowShops.vue
│   └── Cart.vue
├── App.vue
└── main.js
public/images/            # 图片资源 / Image Assets
```

---

