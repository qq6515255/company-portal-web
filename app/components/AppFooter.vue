<template>
  <footer class="site-footer">
    <div class="shuntai-container">
      <div class="footer-grid">
        <!-- Col 1: Brand Positioning -->
        <div>
          <div class="footer-brand">
            <img
              :src="brandLogoOndarkSrc"
              :alt="`${COMPANY_FULL_NAME}商标`"
              width="44"
              height="44"
              loading="lazy"
              decoding="async"
              class="footer-brand-logo"
            >
            <div>
              <div class="footer-brand-zh">{{ COMPANY_FULL_NAME }}</div>
              <div class="footer-brand-en mono-num">{{ BRAND_EN }} · EST. {{ FOUNDED_YEAR }}</div>
            </div>
          </div>
          <p class="footer-intro">
            成立于 {{ FOUNDED_YEAR }} 年，专业生产珍珠棉、泡沫棉、透明胶、双面胶、海绵胶、打包带、保护膜、制袋等包装材料，30 年行业经验。秉承“{{ COMPANY_PHILOSOPHY }}”经营理念，{{ SERVICE_REGION }}。
          </p>
          <div class="footer-quick-channels">
            <button
              type="button"
              class="footer-qq-pill"
              :title="`点击复制客服 QQ：${QQ_NUMBER}`"
              @click="copyQq"
            >
              <img :src="qqIconSrc" alt="QQ 客服" width="16" height="16" class="footer-qq-icon">
              <span class="mono-num">QQ 客服：{{ QQ_NUMBER }}</span>
            </button>
            <a :href="`mailto:${COMPANY_EMAIL}`" class="footer-mail-pill mono-num">
              {{ COMPANY_EMAIL }}
            </a>
          </div>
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
            <li><NuxtLink to="/">官网首页</NuxtLink></li>
            <li><NuxtLink to="/products">全部 15 款核心产品</NuxtLink></li>
            <li><NuxtLink to="/about">关于我们与 30 年历程</NuxtLink></li>
            <li><NuxtLink to="/news">包装选型与降本指南</NuxtLink></li>
            <li><NuxtLink to="/contact">联系我们与工厂导航</NuxtLink></li>
          </ul>
        </div>

        <!-- Col 4: Direct Contact + Compact WeCom -->
        <div class="footer-col">
          <h4>完整联系方式</h4>
          <div class="footer-contact-list">
            <div>
              联系电话：<a :href="`tel:${COMPANY_PHONE_TEL}`" class="footer-phone mono-num">{{ COMPANY_PHONE }}</a>
            </div>
            <div>
              电子邮箱：<a :href="`mailto:${COMPANY_EMAIL}`" class="footer-link-inline mono-num">{{ COMPANY_EMAIL }}</a>
            </div>
            <div class="footer-qq-row">
              <span>QQ 客服：<strong class="text-white mono-num">{{ QQ_NUMBER }}</strong></span>
              <button type="button" class="footer-copy-mini" @click="copyQq">复制</button>
            </div>
            <div>营业时间：{{ BUSINESS_HOURS }}</div>
            <div>工厂地址：{{ COMPANY_ADDRESS }}（邮编 {{ COMPANY_POSTAL_CODE }}）</div>
            <div class="footer-nav-hint">{{ COMPANY_NAV_HINT }}</div>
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
import { computed } from 'vue'
import { useRuntimeConfig } from '#imports'
import { useToast } from '~/composables/useToast'
import { resolvePublicAssetUrl } from '~/utils/publicAsset'
import {
  BRAND_EN,
  BRAND_LOGO_ONDARK,
  BUSINESS_HOURS,
  COMPANY_ADDRESS,
  COMPANY_EMAIL,
  COMPANY_FULL_NAME,
  COMPANY_NAV_HINT,
  COMPANY_PHILOSOPHY,
  COMPANY_PHONE,
  COMPANY_PHONE_TEL,
  COMPANY_POSTAL_CODE,
  FOUNDED_YEAR,
  ICP_NUMBER,
  ICP_URL,
  QQ_ICON_PATH,
  QQ_NUMBER,
  SERVICE_REGION
} from '~/utils/contactInfo'

const currentYear = new Date().getFullYear()
const config = useRuntimeConfig()
const { copyToClipboard } = useToast()

const brandLogoOndarkSrc = computed(() =>
  resolvePublicAssetUrl(BRAND_LOGO_ONDARK, config.app.cdnURL)
)
const qqIconSrc = computed(() => resolvePublicAssetUrl(QQ_ICON_PATH, config.app.cdnURL))

const copyQq = () => {
  copyToClipboard(QQ_NUMBER, `已复制客服 QQ：${QQ_NUMBER}`)
}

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
  grid-template-columns: 1.35fr 1fr 0.78fr 1.4fr;
  gap: 32px;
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
  gap: 12px;
  margin-bottom: 14px;
}

.footer-brand-logo {
  width: 44px;
  height: 44px;
  object-fit: contain;
  display: block;
  flex-shrink: 0;
}

.footer-brand-zh {
  color: #FFFFFF;
  font-weight: 700;
  font-size: 17px;
  line-height: 1.28;
}

.footer-brand-en {
  font-size: 10px;
  color: #94A3B8;
  letter-spacing: 0.1em;
  margin-top: 2px;
}

.footer-intro {
  font-size: 13.5px;
  color: #94A3B8;
  line-height: 1.75;
  margin: 0 0 14px;
}

.footer-quick-channels {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.footer-qq-pill,
.footer-mail-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border-radius: var(--radius-sm);
  border: 1px solid rgba(255, 255, 255, 0.16);
  background-color: rgba(255, 255, 255, 0.06);
  color: #E2E8F0;
  font-size: 12px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: border-color 150ms var(--ease-industrial), background-color 150ms var(--ease-industrial);
}

.footer-qq-pill:hover,
.footer-mail-pill:hover {
  border-color: rgba(127, 209, 206, 0.55);
  background-color: rgba(255, 255, 255, 0.12);
  color: #FFFFFF;
}

.footer-qq-icon {
  width: 16px;
  height: 16px;
  display: block;
  flex-shrink: 0;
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
  font-size: 13px;
  display: grid;
  gap: 7px;
  color: #CBD5E1;
  line-height: 1.55;
}

.footer-phone,
.footer-link-inline {
  color: #FFFFFF;
  font-weight: 700;
  text-decoration: none;
}

.footer-phone:hover,
.footer-link-inline:hover {
  text-decoration: underline;
}

.footer-qq-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.footer-copy-mini {
  padding: 2px 8px;
  border-radius: var(--radius-xs);
  border: 1px solid rgba(127, 209, 206, 0.4);
  background-color: rgba(127, 209, 206, 0.12);
  color: #8DE0DD;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
}

.footer-copy-mini:hover {
  background-color: rgba(127, 209, 206, 0.24);
  color: #FFFFFF;
}

.footer-nav-hint {
  font-size: 12px;
  color: #8DE0DD;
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
