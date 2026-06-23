<script setup>
</script>

<template>
  <div class="login-page">
    <div class="login-header container">
      <div class="login-logo">
        <img :src="'/images/common/logo.png'" alt="淘宝" class="login-logo-img" />
      </div>
      <div class="login-header-right">
        <span class="access-link">网页无障碍</span>
        <span class="feedback-badge">
          <span class="fb-orange">ⓘ</span>
          "登录页面" 改进建议
        </span>
      </div>
    </div>

    <div class="login-card container">
      <div class="qr-section">
        <div class="section-title">手机扫码登录</div>
        <div class="qr-code">
          <div class="qr-inner">
            <img :src="'/images/login/qrcode.png'" alt="二维码" class="qr-img" />
          </div>
        </div>
        <div class="qr-tip">打开淘宝APP — 点击左上角扫一扫</div>
        <div class="qr-help">怎么扫码登录？</div>
      </div>

      <div class="divider"></div>

      <div class="password-section">
        <div class="login-tabs">
          <span class="login-tab active">密码登录</span>
          <span class="login-tab">短信登录</span>
        </div>
        <div class="input-group">
          <input type="text" class="login-input" placeholder="账号名 / 邮箱 / 手机号" />
        </div>
        <div class="input-group">
          <input type="password" class="login-input" placeholder="请输入登录密码" />
          <span class="forget-pwd">忘记密码</span>
        </div>
        <button class="login-submit">登录</button>
        <div class="third-party">
          <img :src="'/images/login/icon-wechat.png'" alt="微信" class="third-img" />
          <img :src="'/images/login/icon-alipay.png'" alt="支付宝" class="third-img" />
          <span class="third-links">忘记账号 | 免费注册</span>
        </div>
        <div class="agreement">
          <span class="radio-circle"></span>
          <span class="agree-text">* 已阅读并同意以下协议:</span>
          <span class="agree-links">淘宝平台服务协议、隐私权政策、法律声明、支付宝及客户端服务协议</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.login-page {
  min-height: 100vh;
  background: var(--bg-page);
}
.login-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 0;
}
.login-logo {
  display: flex;
  align-items: baseline;
  gap: 6px;
}
.login-logo-img { height: 40px; width: auto; }
.login-header-right {
  display: flex;
  align-items: center;
  gap: 16px;
}
.access-link {
  font-size: 12px;
  color: var(--text-auxiliary);
  cursor: pointer;
}
.access-link:hover { color: var(--taobao-orange); }
.feedback-badge {
  font-size: 12px;
  color: var(--text-auxiliary);
  cursor: pointer;
}
.feedback-badge .fb-orange { color: var(--taobao-orange); margin-right: 4px; }
.qr-img {
  width: 200px;
  height: 200px;
  object-fit: contain;
}
.third-img {
  width: 32px;
  height: 32px;
  border-radius: 16px;
  cursor: pointer;
}
.login-card {
  display: flex;
  background: var(--bg-card);
  border-radius: 12px;
  padding: 40px;
  margin-top: 20px;
  justify-content: center;
  align-items: flex-start;
  gap: 60px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.06);
}
.qr-section {
  text-align: center;
  width: 280px;
}
.section-title {
  font-size: 18px;
  font-weight: bold;
  color: var(--text-primary);
  margin-bottom: 20px;
}
.qr-code {
  display: flex;
  justify-content: center;
  margin-bottom: 16px;
}
.qr-inner {
  width: 200px;
  height: 200px;
  border: 2px solid var(--border-color);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}
.qr-pattern {
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.qr-row {
  display: flex;
  gap: 3px;
}
.qr-dot {
  width: 22px;
  height: 22px;
  border-radius: 2px;
  background: var(--border-color);
}
.qr-dot.filled { background: var(--text-primary); }
.qr-logo {
  position: absolute;
  width: 44px;
  height: 44px;
  background: var(--taobao-orange);
  color: white;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: bold;
}
.qr-tip {
  font-size: 12px;
  color: var(--text-auxiliary);
  margin-bottom: 8px;
}
.qr-help {
  font-size: 12px;
  color: var(--taobao-orange);
  cursor: pointer;
}
.divider {
  width: 1px;
  height: 320px;
  background: var(--border-color);
}
.password-section {
  width: 320px;
}
.login-tabs {
  display: flex;
  gap: 24px;
  margin-bottom: 24px;
  border-bottom: 1px solid var(--border-color);
  padding-bottom: 8px;
}
.login-tab {
  font-size: 16px;
  color: var(--text-auxiliary);
  cursor: pointer;
  padding: 4px 0;
}
.login-tab.active { color: var(--taobao-orange); font-weight: bold; border-bottom: 2px solid var(--taobao-orange); }
.input-group {
  position: relative;
  margin-bottom: 16px;
}
.login-input {
  width: 100%;
  height: 44px;
  background: #f5f5f5;
  border: 1px solid transparent;
  border-radius: 6px;
  padding: 0 16px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s;
}
.login-input:focus { border-color: var(--taobao-orange); background: white; }
.login-input::placeholder { color: #ccc; }
.forget-pwd {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 12px;
  color: var(--text-auxiliary);
  cursor: pointer;
}
.forget-pwd:hover { color: var(--taobao-orange); }
.login-submit {
  width: 100%;
  height: 44px;
  background: var(--taobao-orange);
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  cursor: pointer;
  margin-bottom: 16px;
}
.login-submit:hover { background: #e63e00; }
.third-party {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 20px;
}
.third-icon {
  width: 32px;
  height: 32px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  color: white;
  cursor: pointer;
}
.third-icon.wechat { background: #07c160; }
.third-icon.alipay { background: #1677ff; }
.third-links {
  margin-left: auto;
  font-size: 12px;
  color: var(--text-auxiliary);
  cursor: pointer;
}
.third-links:hover { color: var(--taobao-orange); }
.agreement {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  font-size: 11px;
  color: var(--text-auxiliary);
  line-height: 1.6;
}
.radio-circle {
  width: 14px;
  height: 14px;
  border: 1px solid var(--border-color);
  border-radius: 7px;
  flex-shrink: 0;
  margin-top: 2px;
}
.agree-links {
  color: var(--taobao-orange);
  cursor: pointer;
}
</style>
