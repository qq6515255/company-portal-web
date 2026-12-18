<template>
  <div>
    <!-- Page Header -->
    <section class="shuntai-section-tight bg-surface border-b border-hairline">
      <div class="shuntai-container">
        <nav class="breadcrumb" aria-label="面包屑导航">
          <NuxtLink to="/">首页</NuxtLink>
          <span>/</span>
          <span class="text-ink-primary font-600">联系打样</span>
        </nav>

        <h1 class="page-title">联系顺泰源头工厂 · 预约打样与核价</h1>
        <p class="page-desc">
          企微直连 + 座机直拨 + 轻量直推企微询盘表单三线贯通，{{ RESPONSE_PROMISE }}。
        </p>
      </div>
    </section>

    <!-- 5/7 Split Contact & Inquiry Section -->
    <section class="shuntai-section-tight">
      <div class="shuntai-container">
        <div class="contact-split">
          <!-- Left 5 Cols: WeCom + Contact Details + Static Location Card -->
          <div class="contact-left">
            <WeComQrCard
              variant="default"
              badge-text="首选方式 · 企业微信「联系我」"
              title="微信扫码直连工厂业务"
              description="支持直接发送图纸、实物照片与尺寸要求，工作日 30 分钟内响应报价。"
              :show-form-link="false"
            />

            <div class="info-panel">
              <div class="info-row">
                <div>
                  <div class="info-label">工厂直拨座机</div>
                  <a :href="`tel:${COMPANY_PHONE_TEL}`" class="info-phone mono-num">
                    {{ COMPANY_PHONE }}
                  </a>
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
                  <div class="info-label">统一营业时间</div>
                  <div class="info-value">{{ BUSINESS_HOURS }}</div>
                </div>
                <span class="response-pill mono-num">30 分钟响应</span>
              </div>

              <div class="info-row">
                <div>
                  <div class="info-label">业务邮箱</div>
                  <div class="info-value mono-num">{{ COMPANY_EMAIL }}</div>
                </div>
                <button
                  type="button"
                  class="st-btn st-btn-outline st-btn-sm"
                  @click="copyToClipboard(COMPANY_EMAIL, '已复制业务邮箱 ✓')"
                >
                  复制
                </button>
              </div>

              <div class="info-row">
                <div>
                  <div class="info-label">工厂地址（邮编 {{ COMPANY_POSTAL_CODE }}）</div>
                  <div class="info-value leading-snug">{{ COMPANY_ADDRESS }}</div>
                </div>
                <button
                  type="button"
                  class="st-btn st-btn-outline st-btn-sm"
                  @click="copyToClipboard(COMPANY_ADDRESS, '已复制工厂地址 ✓')"
                >
                  复制地址
                </button>
              </div>
            </div>

            <LocationCard />
          </div>

          <!-- Right 7 Cols: Lightweight Inquiry Form -->
          <div>
            <InquiryForm context-id="contact" anchor-id="inquiry" />
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useSeoPage } from '~/composables/useSeoPage'
import { useToast } from '~/composables/useToast'
import {
  BUSINESS_HOURS,
  COMPANY_ADDRESS,
  COMPANY_EMAIL,
  COMPANY_PHONE,
  COMPANY_PHONE_TEL,
  COMPANY_POSTAL_CODE,
  RESPONSE_PROMISE
} from '~/utils/contactInfo'

useSeoPage({
  title: '联系打样 | 顺泰包装 · 预约打样报价与珠海金湾厂区导航',
  description: '联系珠海市顺泰包装材料有限公司：座机 0756-8677810，地址广东省珠海市金湾区创业北路20号厂房（三期），工作日 30 分钟内企微/电话响应，支持在线提交打样询盘。',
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

.contact-left {
  display: grid;
  gap: 18px;
}

.info-panel {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  border-radius: var(--radius-md);
  padding: 20px 22px;
}

.info-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid var(--border-hairline);
}

.info-row:first-child {
  padding-top: 0;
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
  font-size: 18px;
  font-weight: 700;
  color: var(--brand-primary);
  text-decoration: none;
}

.info-value {
  font-size: 14px;
  font-weight: 600;
  color: var(--ink-primary);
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
</style>
