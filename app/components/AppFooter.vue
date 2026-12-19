<template>
  <footer class="site-footer">
    <div class="shuntai-container">
      <div class="footer-grid">
        <!-- Col 1: Brand Positioning -->
        <div>
          <div class="footer-brand">
            <div class="footer-brand-mark" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="1.8">
                <path d="M4 8.5L12 4l8 4.5v7L12 20l-8-4.5v-7z" />
                <path d="M12 12.5V20M12 12.5L20 8.5M12 12.5L4 8.5" />
              </svg>
            </div>
            <div>
              <div class="footer-brand-zh">{{ COMPANY_FULL_NAME }}</div>
              <div class="footer-brand-en mono-num">{{ BRAND_EN }} · EST. {{ FOUNDED_YEAR }}</div>
            </div>
          </div>
          <p class="footer-intro">
            30 年源头包装材料生产厂家，专注工业级缓冲、粘接、捆扎、防护与定制制袋五大防护体系。{{ SERVICE_REGION }}。
          </p>
        </div>

        <!-- Col 2: 5 Product Categories -->
        <div class="footer-col">
          <h4>五大产品分类</h4>
          <ul class="footer-links">
            <li v-for="cat in footerCategories" :key="cat.category">
              <NuxtLink :to="{ path: '/products', query: { category: cat.category } }">
                {{ cat.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Col 3: Quick Nav -->
        <div class="footer-col">
          <h4>快速导航</h4>
          <ul class="footer-links">
            <li><NuxtLink to="/products">全部 15 款核心产品</NuxtLink></li>
            <li><NuxtLink to="/about">源头工厂与 30 年历程</NuxtLink></li>
            <li><NuxtLink to="/news">包装选型与降本指南</NuxtLink></li>
            <li><NuxtLink to="/contact">预约打样与工厂导航</NuxtLink></li>
          </ul>
        </div>

        <!-- Col 4: Direct Contact + Compact WeCom -->
        <div class="footer-col">
          <h4>直接联系工厂</h4>
          <div class="footer-contact-list">
            <div>
              直拨座机：<a :href="`tel:${COMPANY_PHONE_TEL}`" class="footer-phone mono-num">{{ COMPANY_PHONE }}</a>
            </div>
            <div>营业时间：{{ BUSINESS_HOURS }}</div>
            <div>电子邮箱：<span class="mono-num">{{ COMPANY_EMAIL }}</span></div>
            <div>工厂地址：{{ COMPANY_ADDRESS }}</div>
            <div class="footer-qq-note">备用 QQ 号：{{ BACKUP_QQ_TEXT }}（仅作次要文字备注）</div>
          </div>

          <div class="mt-3">
            <WeComQrCard
              variant="compact"
              badge-text="企业微信直连"
              title="企微联系顺泰业务"
              description="发尺寸快速核算厂价"
              :show-direct-actions="false"
              :show-form-link="false"
              class="footer-wecom-override"
            />
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <div>© {{ FOUNDED_YEAR }}–{{ currentYear }} {{ COMPANY_FULL_NAME }} 版权所有</div>
        <div>
          <a :href="ICP_URL" target="_blank" rel="noopener noreferrer">{{ ICP_NUMBER }}</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import {
  BACKUP_QQ_TEXT,
  BRAND_EN,
  BUSINESS_HOURS,
  COMPANY_ADDRESS,
  COMPANY_EMAIL,
  COMPANY_FULL_NAME,
  COMPANY_PHONE,
  COMPANY_PHONE_TEL,
  FOUNDED_YEAR,
  ICP_NUMBER,
  ICP_URL,
  SERVICE_REGION
} from '~/utils/contactInfo'

const currentYear = new Date().getFullYear()

const footerCategories = [
  { category: '缓冲材料', label: '缓冲材料（珍珠棉 / 泡沫棉 / EVA）' },
  { category: '粘接材料', label: '粘接材料（透明胶 / 双面胶 / 美纹纸）' },
  { category: '捆扎材料', label: '捆扎材料（PP带 / PET塑钢带 / 缠绕膜）' },
  { category: '防护材料', label: '防护材料（PE保护膜 / 海绵条 / 气泡膜）' },
  { category: '定制制袋', label: '定制制袋（复合袋 / 自立袋 / 防静电袋）' }
]
</script>

<style scoped>
.site-footer {
  background-color: var(--bg-dark-anchor);
  color: #CBD5E1;
  padding: 56px 0 28px;
  border-top: 1px solid #26343C;
}

.footer-grid {
  display: grid;
  grid-template-columns: 1.35fr 1fr 0.8fr 1.35fr;
  gap: 36px;
  padding-bottom: 36px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

@media (max-width: 1023px) {
  .footer-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 28px;
  }
}

@media (max-width: 639px) {
  .footer-grid {
    grid-template-columns: 1fr;
    gap: 26px;
  }
}

.footer-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
}

.footer-brand-mark {
  width: 34px;
  height: 34px;
  border-radius: var(--radius-sm);
  background-color: #175254;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  flex-shrink: 0;
}

.footer-brand-mark::after {
  content: '';
  position: absolute;
  right: 4px;
  top: 4px;
  width: 5px;
  height: 5px;
  background-color: var(--accent-signal);
  border-radius: 1px;
}

.footer-brand-zh {
  color: #FFFFFF;
  font-weight: 700;
  font-size: 16px;
  line-height: 1.25;
}

.footer-brand-en {
  font-size: 10px;
  color: #94A3B8;
  letter-spacing: 0.1em;
}

.footer-intro {
  font-size: 13.5px;
  color: #94A3B8;
  line-height: 1.7;
  margin: 0;
}

.footer-col h4 {
  color: #FFFFFF;
  font-size: 14px;
  font-weight: 600;
  margin: 0 0 14px;
}

.footer-links {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 9px;
  font-size: 13.5px;
}

.footer-links a {
  color: #94A3B8;
  text-decoration: none;
  transition: color 150ms var(--ease-industrial);
}

.footer-links a:hover {
  color: #FFFFFF;
}

.footer-contact-list {
  font-size: 13.5px;
  display: grid;
  gap: 7px;
  color: #CBD5E1;
}

.footer-phone {
  color: #FFFFFF;
  font-weight: 700;
  text-decoration: none;
}

.footer-phone:hover {
  text-decoration: underline;
}

.footer-qq-note {
  font-size: 12px;
  color: #64748B;
}

.footer-wecom-override {
  background-color: rgba(255, 255, 255, 0.05);
  border-color: rgba(255, 255, 255, 0.14);
  color: #FFFFFF;
}

.footer-wecom-override :deep(.wecom-desc) {
  color: #94A3B8;
  margin-bottom: 0;
}

.footer-wecom-override :deep(.wecom-status-note) {
  color: #8DE0DD;
}

.footer-wecom-override :deep(.wecom-channel-icon) {
  background-color: rgba(127, 209, 206, 0.14);
  color: #7FD1CE;
}

.footer-bottom {
  padding-top: 20px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-size: 12.5px;
  color: #94A3B8;
}

.footer-bottom a {
  color: #CBD5E1;
  text-decoration: none;
}

.footer-bottom a:hover {
  text-decoration: underline;
  color: #FFFFFF;
}
</style>
