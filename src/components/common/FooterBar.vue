<script setup>
</script>

<template>
  <div class="footer">
    <div class="container">
      <div class="footer-links">
        <div class="footer-col">
          <div class="footer-col-title">规则协议</div>
          <div class="footer-col-item">淘宝规则</div>
          <div class="footer-col-item">平台服务协议</div>
        </div>
        <div class="footer-col">
          <div class="footer-col-title">新手上路</div>
          <div class="footer-col-item">0元开店</div>
          <div class="footer-col-item">天猫开店</div>
          <div class="footer-col-item">商家服务</div>
        </div>
        <div class="footer-col">
          <div class="footer-col-title">付款方式</div>
          <div class="footer-col-item">快捷支付</div>
          <div class="footer-col-item">余额宝</div>
          <div class="footer-col-item">蚂蚁花呗</div>
        </div>
        <div class="footer-col">
          <div class="footer-col-title">淘宝特色</div>
          <div class="footer-col-item">阿里旺旺</div>
          <div class="footer-col-item">官方客服</div>
        </div>
      </div>
      <div class="footer-brands">
        阿里巴巴集团 淘宝 天猫 1688 一淘 阿里健康 全球速卖通 阿里巴巴国际站 高德 飞猪 优酷 大麦 阿里影业 钉钉 支付宝 阿里妈妈 阿里云 TAO
      </div>
      <div class="footer-copyright">
        关于淘宝 营销中心 廉政举报 开放平台 诚征英才 隐私权政策 法律声明 知识产权
        <br>
        © 2003 - 现在 Taobao.com 版权所有
        <br>
        增值电信业务经营许可证：浙B2-20080224 跨地区B2-20150210 浙网文〔2025〕0051-019号
      </div>
    </div>
  </div>
</template>

<style scoped>
.footer {
  background: #f0f0f0;
  padding: 30px 0 20px;
  margin-top: 40px;
  font-size: 12px;
  color: var(--text-secondary);
}
.footer-links {
  display: flex;
  justify-content: space-around;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--border-color);
}
.footer-col-title {
  font-weight: bold;
  color: var(--text-primary);
  margin-bottom: 8px;
}
.footer-col-item {
  cursor: pointer;
  line-height: 2;
}
.footer-col-item:hover { color: var(--taobao-orange); }
.footer-brands {
  text-align: center;
  padding: 20px 0;
  line-height: 2;
  color: var(--text-auxiliary);
}
.footer-copyright {
  text-align: center;
  line-height: 2;
  color: var(--text-auxiliary);
}
</style>
