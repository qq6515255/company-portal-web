<template>
  <div>
    <!-- Page Header -->
    <section class="shuntai-section-tight bg-surface border-b border-hairline">
      <div class="shuntai-container">
        <nav class="breadcrumb" aria-label="面包屑导航">
          <NuxtLink to="/">首页</NuxtLink>
          <span>/</span>
          <span class="text-ink-primary font-600">联系我们</span>
        </nav>

        <h1 class="page-title">联系我们 · {{ COMPANY_FULL_NAME }}</h1>
        <p class="page-desc">
          专业包装顾问团队随时为您服务，提供产品报价、免费打样服务及技术支持。{{ RESPONSE_PROMISE }}。
        </p>
      </div>
    </section>

    <!-- 5/7 Split Contact Details + Inquiry Form & Interactive AMap -->
    <section class="shuntai-section-tight">
      <div class="shuntai-container">
        <div class="contact-split">
          <!-- Left 5 Cols: Full Contact Details + QQ Card + WeCom Card -->
          <div class="contact-left">
            <div class="info-panel">
              <div class="info-panel-head">
                <span class="info-panel-bar" aria-hidden="true" />
                <div>
                  <h2 class="info-panel-title">完整联系方式</h2>
                  <p class="info-panel-company">{{ COMPANY_FULL_NAME }}</p>
                </div>
              </div>

              <div class="info-row">
                <div>
                  <div class="info-label">工厂地址（邮编 {{ COMPANY_POSTAL_CODE }}）</div>
                  <div class="info-value leading-snug">{{ COMPANY_ADDRESS }}</div>
                  <div class="info-hint">{{ COMPANY_NAV_HINT }}</div>
                </div>
                <button
                  type="button"
                  class="st-btn st-btn-outline st-btn-sm shrink-0"
                  @click="copyToClipboard(COMPANY_ADDRESS, '已复制工厂地址 ✓')"
                >
                  复制地址
                </button>
              </div>

              <div class="info-row">
                <div>
                  <div class="info-label">联系电话（工厂直拨座机）</div>
                  <a :href="`tel:${COMPANY_PHONE_TEL}`" class="info-phone mono-num">
                    {{ COMPANY_PHONE }}
                  </a>
                  <div class="info-sub">工作时间内快速响应，支持报价与打样咨询</div>
                </div>
                <div class="info-row-actions">
                  <a :href="`tel:${COMPANY_PHONE_TEL}`" class="st-btn st-btn-brand st-btn-sm">
                    拨号
                  </a>
                  <button
                    type="button"
                    class="st-btn st-btn-outline st-btn-sm"
                    @click="copyToClipboard(COMPANY_PHONE, `已复制座机：${COMPANY_PHONE}`)"
                  >
                    复制
                  </button>
                </div>
              </div>

              <div class="info-row">
                <div>
                  <div class="info-label">电子邮箱</div>
                  <a :href="`mailto:${COMPANY_EMAIL}`" class="info-value info-link mono-num">
                    {{ COMPANY_EMAIL }}
                  </a>
                  <div class="info-sub">欢迎通过邮箱发送图纸、规格和采购需求</div>
                </div>
                <button
                  type="button"
                  class="st-btn st-btn-outline st-btn-sm shrink-0"
                  @click="copyToClipboard(COMPANY_EMAIL, '已复制业务邮箱 ✓')"
                >
                  复制
                </button>
              </div>

              <div class="info-row">
                <div>
                  <div class="info-label">营业时间</div>
                  <div class="info-value">{{ BUSINESS_HOURS }}</div>
                  <div class="info-sub">{{ SERVICE_REGION }}</div>
                </div>
                <span class="response-pill mono-num">30 分钟响应</span>
              </div>
            </div>

            <!-- Official QQ Customer Service Card (uses original /icon/QQ.svg, copy-to-clipboard only) -->
            <div class="qq-panel" data-testid="contact-qq-card">
              <div class="qq-panel-head">
                <div class="qq-icon-box">
                  <img :src="qqIconSrc" alt="QQ 在线客服" width="32" height="32" class="qq-icon-img">
                </div>
                <div class="qq-panel-text">
                  <div class="qq-panel-kicker">即时在线客服 · QQ 咨询</div>
                  <div class="qq-panel-num mono-num">QQ：{{ QQ_NUMBER }}</div>
                </div>
                <button
                  type="button"
                  class="st-btn st-btn-brand st-btn-sm shrink-0"
                  @click="copyToClipboard(QQ_NUMBER, `已复制客服 QQ：${QQ_NUMBER}`)"
                >
                  复制 QQ 号
                </button>
              </div>
              <p class="qq-panel-note">
                复制 QQ 号添加顺泰在线客服，直接获取最新产品画册、实时厂价与免费打样服务。
              </p>
            </div>

            <!-- WeCom Direct Card -->
            <WeComQrCard
              variant="default"
              badge-text="企业微信「联系我」"
              title="微信扫码直连工厂业务"
              description="支持直接发送图纸、实物照片与尺寸要求，工作日 30 分钟内响应报价。"
              :show-form-link="false"
            />
          </div>

          <!-- Right 7 Cols: Lightweight Inquiry Form + Real Interactive AMap -->
          <div class="contact-right">
            <InquiryForm context-id="contact" anchor-id="inquiry" />
            <LocationCard height="400px" />
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRuntimeConfig } from '#imports'
import { useSeoPage } from '~/composables/useSeoPage'
import { useToast } from '~/composables/useToast'
import { resolvePublicAssetUrl } from '~/utils/publicAsset'
import {
  BUSINESS_HOURS,
  COMPANY_ADDRESS,
  COMPANY_EMAIL,
  COMPANY_FULL_NAME,
  COMPANY_NAV_HINT,
  COMPANY_PHONE,
  COMPANY_PHONE_TEL,
  COMPANY_POSTAL_CODE,
  QQ_ICON_PATH,
  QQ_NUMBER,
  RESPONSE_PROMISE,
  SERVICE_REGION
} from '~/utils/contactInfo'

const config = useRuntimeConfig()
const qqIconSrc = computed(() => resolvePublicAssetUrl(QQ_ICON_PATH, config.app.cdnURL))

useSeoPage({
  title: '联系我们 | 珠海市顺泰包装材料有限公司 · 预约打样报价与金湾厂区导航',
  description: `联系${COMPANY_FULL_NAME}：电话 ${COMPANY_PHONE}，邮箱 ${COMPANY_EMAIL}，QQ ${QQ_NUMBER}，地址 ${COMPANY_ADDRESS}（邮编 ${COMPANY_POSTAL_CODE}）。支持在线咨询、包装材料报价与免费打样。`,
  path: '/contact'
})

const { copyToClipboard } = useToast()
</script>

<style scoped>
.breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--ink-muted);
  margin-bottom: 18px;
}

.breadcrumb a {
  color: var(--ink-secondary);
  text-decoration: none;
}

.breadcrumb a:hover {
  color: var(--brand-primary);
  text-decoration: underline;
}

.page-title {
  font-size: 32px;
  font-weight: 700;
  color: var(--ink-primary);
  margin: 0 0 8px;
}

@media (max-width: 767px) {
  .page-title {
    font-size: 24px;
  }
}

.page-desc {
  font-size: 14.5px;
  color: var(--ink-secondary);
  margin: 0;
}

.contact-split {
  display: grid;
  grid-template-columns: 5fr 7fr;
  gap: 28px;
  align-items: start;
}

@media (max-width: 1023px) {
  .contact-split {
    grid-template-columns: 1fr;
    gap: 20px;
  }
}

.contact-left,
.contact-right {
  display: grid;
  gap: 20px;
}

.info-panel {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  border-radius: var(--radius-md);
  padding: 20px 22px;
}

.info-panel-head {
  display: flex;
  align-items: center;
  gap: 10px;
  padding-bottom: 14px;
  margin-bottom: 14px;
  border-bottom: 1px solid var(--border-hairline);
}

.info-panel-bar {
  width: 4px;
  height: 34px;
  border-radius: 2px;
  background-color: var(--brand-primary);
  flex-shrink: 0;
}

.info-panel-title {
  font-size: 17px;
  font-weight: 700;
  color: var(--ink-primary);
  margin: 0;
  line-height: 1.25;
}

.info-panel-company {
  font-size: 12.5px;
  color: var(--ink-muted);
  margin: 3px 0 0;
}

.info-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  padding: 13px 0;
  border-bottom: 1px solid var(--border-hairline);
}

.info-row:last-child {
  padding-bottom: 0;
  border-bottom: none;
}

.info-row-actions {
  display: flex;
  gap: 6px;
  flex-shrink: 0;
}

.info-label {
  font-size: 12px;
  color: var(--ink-muted);
  margin-bottom: 3px;
}

.info-phone {
  font-size: 19px;
  font-weight: 700;
  color: var(--brand-primary);
  text-decoration: none;
}

.info-value {
  font-size: 14px;
  font-weight: 600;
  color: var(--ink-primary);
}

.info-link {
  text-decoration: none;
}

.info-link:hover {
  color: var(--brand-primary);
  text-decoration: underline;
}

.info-sub {
  font-size: 12px;
  color: var(--ink-muted);
  margin-top: 4px;
  line-height: 1.5;
}

.info-hint {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--brand-primary);
  margin-top: 5px;
}

.response-pill {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--status-success);
  background-color: var(--status-success-bg);
  border: 1px solid var(--status-success-border);
  padding: 3px 8px;
  border-radius: var(--radius-xs);
  flex-shrink: 0;
}

.qq-panel {
  background-color: var(--bg-surface);
  border: 1px solid #C8D9E6;
  border-radius: var(--radius-md);
  padding: 18px 20px;
}

.qq-panel-head {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.qq-icon-box {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-sm);
  background-color: #EDF6FC;
  border: 1px solid #C8D9E6;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.qq-icon-img {
  width: 30px;
  height: 30px;
  display: block;
}

.qq-panel-text {
  flex: 1;
  min-width: 140px;
}

.qq-panel-kicker {
  font-size: 12px;
  font-weight: 600;
  color: #124E78;
}

.qq-panel-num {
  font-size: 17px;
  font-weight: 700;
  color: var(--ink-primary);
  margin-top: 2px;
  white-space: nowrap;
}

.qq-panel-note {
  margin: 12px 0 0;
  padding: 10px 12px;
  border-radius: var(--radius-sm);
  background-color: #F4F9FD;
  border: 1px solid #DCEAF4;
  font-size: 12.5px;
  color: var(--ink-secondary);
  line-height: 1.55;
}
</style>
