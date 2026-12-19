<template>
  <div
    class="wecom-qr-card"
    :class="[
      variant === 'dark' ? 'wecom-qr-card--dark' : '',
      variant === 'compact' ? 'wecom-qr-card--compact' : '',
      variant === 'inline' ? 'wecom-qr-card--inline' : ''
    ]"
  >
    <div class="wecom-badge">
      <span class="wecom-dot" aria-hidden="true" />
      <span>{{ badgeText }}</span>
    </div>

    <!-- Real WeCom QR Code Configured -->
    <template v-if="resolvedQrUrl">
      <div class="wecom-body" :class="{ 'wecom-body--compact': variant === 'compact' }">
        <button
          type="button"
          class="wecom-qr-box"
          :class="{ 'wecom-qr-box--compact': variant === 'compact' }"
          aria-label="点击放大查看企业微信联系我二维码"
          @click="lightboxOpen = true"
        >
          <img
            :src="resolvedQrUrl"
            alt="顺泰包装企业微信联系我二维码"
            width="600"
            height="600"
            loading="lazy"
            class="wecom-qr-img"
          >
        </button>

        <div class="wecom-copy">
          <p class="wecom-title">{{ title }}</p>
          <p class="wecom-desc">{{ description }}</p>
          <p class="wecom-hint">微信扫一扫或移动端长按识别 · 点击可放大</p>
          <div v-if="showDirectActions" class="wecom-actions">
            <a :href="`tel:${COMPANY_PHONE_TEL}`" class="wecom-phone-link mono-num">
              {{ COMPANY_PHONE }}
            </a>
            <span class="wecom-hours">{{ BUSINESS_HOURS }}</span>
          </div>
        </div>
      </div>

      <!-- Lightbox Modal for Enlarged QR -->
      <Teleport to="body">
        <div
          v-if="lightboxOpen"
          class="wecom-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="放大查看企业微信二维码"
          @click.self="lightboxOpen = false"
        >
          <div class="wecom-lightbox-box">
            <button
              type="button"
              class="wecom-lightbox-close"
              aria-label="关闭放大预览"
              @click="lightboxOpen = false"
            >
              ×
            </button>
            <p class="wecom-lightbox-title">微信扫码或长按识别 · 直连顺泰包装业务</p>
            <div class="wecom-lightbox-frame">
              <img
                :src="resolvedQrUrl"
                alt="顺泰包装企业微信联系我高清二维码"
                width="600"
                height="600"
                class="w-full h-full object-contain block"
              >
            </div>
            <p class="wecom-lightbox-sub">{{ RESPONSE_PROMISE }} · 座机 {{ COMPANY_PHONE }}</p>
          </div>
        </div>
      </Teleport>
    </template>

    <!-- Empty Config State: Authentic Industrial Channel Card (NEVER renders fake QR code) -->
    <template v-else>
      <div class="wecom-empty-panel" data-testid="wecom-channel-guide">
        <div class="wecom-empty-header">
          <div class="wecom-channel-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg>
          </div>
          <div>
            <p class="wecom-title">企微「联系我」专属通道</p>
            <p class="wecom-status-note">微信/企微扫码即将启用</p>
          </div>
        </div>

        <p class="wecom-desc">
          当前请直接致电工厂业务或提交在线询盘表单，{{ RESPONSE_PROMISE }}。
        </p>

        <div v-if="showDirectActions" class="wecom-direct-grid">
          <a
            :href="`tel:${COMPANY_PHONE_TEL}`"
            class="st-btn st-btn-sm"
            :class="variant === 'dark' ? 'st-btn-signal' : 'st-btn-brand'"
          >
            直拨 {{ COMPANY_PHONE }}
          </a>
          <NuxtLink
            v-if="showFormLink"
            to="/contact#inquiry"
            class="st-btn st-btn-sm"
            :class="variant === 'dark' ? 'st-btn-ghost-dark' : 'st-btn-outline'"
          >
            提交询盘表单
          </NuxtLink>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, onUnmounted, ref, watch } from 'vue'
import { useRuntimeConfig } from '#imports'
import {
  BUSINESS_HOURS,
  COMPANY_PHONE,
  COMPANY_PHONE_TEL,
  RESPONSE_PROMISE
} from '~/utils/contactInfo'
import { resolvePublicAssetUrl } from '~/utils/publicAsset'

const props = withDefaults(defineProps<{
  variant?: 'default' | 'compact' | 'dark' | 'inline'
  badgeText?: string
  title?: string
  description?: string
  showDirectActions?: boolean
  showFormLink?: boolean
  qrUrl?: string
}>(), {
  variant: 'default',
  badgeText: '企业微信「联系我」官方通道',
  title: '微信扫码直连顺泰业务',
  description: '发送产品尺寸、材质要求或图纸，工作日 30 分钟内核算源头厂价并安排寄样。',
  showDirectActions: true,
  showFormLink: true,
  qrUrl: undefined
})

const config = useRuntimeConfig()
const lightboxOpen = ref(false)

const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && lightboxOpen.value) {
    lightboxOpen.value = false
  }
}

watch(lightboxOpen, (open) => {
  if (typeof window === 'undefined') return
  if (open) {
    window.addEventListener('keydown', onKeydown)
  } else {
    window.removeEventListener('keydown', onKeydown)
  }
})

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', onKeydown)
  }
})

const resolvedQrUrl = computed(() => {
  const raw = (props.qrUrl !== undefined ? props.qrUrl : config.public.wecomQrUrl || '').trim()
  if (!raw) return ''
  return resolvePublicAssetUrl(raw, config.app.cdnURL)
})
</script>

<style scoped>
.wecom-qr-card {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  border-radius: var(--radius-md);
  padding: 22px;
  color: var(--ink-primary);
}

.wecom-qr-card--dark {
  background-color: rgba(255, 255, 255, 0.06);
  border-color: rgba(255, 255, 255, 0.16);
  color: #FFFFFF;
}

.wecom-qr-card--compact {
  padding: 14px;
}

.wecom-qr-card--inline {
  padding: 16px;
}

.wecom-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background-color: var(--wecom-tint);
  color: #058E46;
  font-size: 12px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: var(--radius-xs);
  margin-bottom: 14px;
}

.wecom-qr-card--dark .wecom-badge {
  background-color: rgba(7, 193, 96, 0.16);
  color: #6EE7A7;
}

.wecom-dot {
  width: 7px;
  height: 7px;
  border-radius: 9999px;
  background-color: var(--accent-wecom);
  flex-shrink: 0;
}

.wecom-body {
  display: flex;
  align-items: center;
  gap: 18px;
  flex-wrap: wrap;
}

.wecom-body--compact {
  gap: 12px;
}

.wecom-qr-box {
  width: 176px;
  height: 176px;
  padding: 16px;
  background-color: #FFFFFF;
  border: 1px solid var(--border-hairline);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: zoom-in;
  flex-shrink: 0;
}

.wecom-qr-box--compact {
  width: 112px;
  height: 112px;
  padding: 10px;
}

.wecom-qr-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}

.wecom-copy {
  flex: 1;
  min-width: 170px;
}

.wecom-title {
  font-size: 16px;
  font-weight: 700;
  line-height: 1.35;
  margin: 0 0 6px;
}

.wecom-qr-card--compact .wecom-title {
  font-size: 14px;
}

.wecom-desc {
  font-size: 13.5px;
  color: var(--ink-secondary);
  line-height: 1.6;
  margin: 0 0 10px;
}

.wecom-qr-card--dark .wecom-desc {
  color: #C4D6D9;
}

.wecom-hint {
  font-size: 12px;
  color: var(--ink-muted);
  margin: 0 0 10px;
}

.wecom-qr-card--dark .wecom-hint {
  color: #8FB2B5;
}

.wecom-actions {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.wecom-phone-link {
  font-size: 18px;
  font-weight: 700;
  color: var(--brand-primary);
  text-decoration: none;
}

.wecom-qr-card--dark .wecom-phone-link {
  color: #FFFFFF;
}

.wecom-hours {
  font-size: 12px;
  color: var(--ink-muted);
}

.wecom-qr-card--dark .wecom-hours {
  color: #8FB2B5;
}

.wecom-empty-panel {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.wecom-empty-header {
  display: flex;
  align-items: center;
  gap: 12px;
}

.wecom-channel-icon {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-sm);
  background-color: var(--brand-tint);
  color: var(--brand-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.wecom-qr-card--dark .wecom-channel-icon {
  background-color: rgba(127, 209, 206, 0.14);
  color: #7FD1CE;
}

.wecom-status-note {
  font-family: var(--font-mono);
  font-size: 11.5px;
  color: var(--brand-primary);
  margin: 0;
}

.wecom-qr-card--dark .wecom-status-note {
  color: #8DE0DD;
}

.wecom-direct-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.wecom-lightbox {
  position: fixed;
  inset: 0;
  z-index: 1300;
  background-color: rgba(12, 18, 21, 0.72);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

.wecom-lightbox-box {
  background-color: #FFFFFF;
  color: var(--ink-primary);
  border-radius: var(--radius-md);
  max-width: 360px;
  width: 100%;
  padding: 24px;
  text-align: center;
  position: relative;
  box-shadow: var(--shadow-float);
}

.wecom-lightbox-close {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 30px;
  height: 30px;
  border: none;
  border-radius: var(--radius-sm);
  background-color: var(--bg-subtle);
  color: var(--ink-secondary);
  font-size: 18px;
  cursor: pointer;
}

.wecom-lightbox-title {
  font-size: 15px;
  font-weight: 700;
  margin: 0 0 16px;
}

.wecom-lightbox-frame {
  width: 240px;
  height: 240px;
  padding: 16px;
  margin: 0 auto 14px;
  background-color: #FFFFFF;
  border: 1px solid var(--border-hairline);
  border-radius: var(--radius-sm);
}

.wecom-lightbox-sub {
  font-size: 12.5px;
  color: var(--ink-secondary);
  margin: 0;
}
</style>
