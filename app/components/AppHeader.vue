<template>
  <header class="site-header">
    <div class="shuntai-container header-inner">
      <NuxtLink to="/" class="brand-lockup" @click="mobileOpen = false">
        <img
          :src="brandLogoSrc"
          :alt="`${COMPANY_FULL_NAME}商标`"
          width="40"
          height="40"
          loading="eager"
          decoding="async"
          class="brand-logo"
        >
        <div class="brand-text-wrap">
          <div class="brand-text-zh">{{ COMPANY_FULL_NAME }}</div>
          <div class="brand-text-en mono-num">{{ BRAND_EN }} · 始于 {{ FOUNDED_YEAR }}</div>
        </div>
      </NuxtLink>

      <nav class="main-nav" aria-label="主导航">
        <NuxtLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="nav-link"
          :class="{ 'is-active': isNavActive(item.to) }"
        >
          {{ item.label }}
        </NuxtLink>
      </nav>

      <div class="header-actions">
        <a
          :href="`tel:${COMPANY_PHONE_TEL}`"
          class="header-phone"
          :title="`${BUSINESS_HOURS} · 点击拨号`"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#0F3D3E" stroke-width="1.9" aria-hidden="true">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          <div>
            <span class="header-phone-num mono-num">{{ COMPANY_PHONE }}</span>
            <span class="header-phone-sub">{{ BUSINESS_HOURS }}</span>
          </div>
        </a>

        <button
          type="button"
          class="header-qq-btn"
          :title="`点击复制客服 QQ：${QQ_NUMBER}`"
          @click="copyQq"
        >
          <img
            :src="qqIconSrc"
            alt="QQ 客服"
            width="18"
            height="18"
            class="header-qq-icon"
          >
          <span class="header-qq-label mono-num">QQ {{ QQ_NUMBER }}</span>
        </button>

        <NuxtLink to="/contact#inquiry" class="st-btn st-btn-signal st-btn-sm header-cta">
          预约打样 / 报价
        </NuxtLink>
      </div>

      <div class="mobile-header-right">
        <a
          :href="`tel:${COMPANY_PHONE_TEL}`"
          class="mobile-icon-btn"
          aria-label="拨打顺泰包装座机"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0F3D3E" stroke-width="1.8">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
        </a>
        <button
          type="button"
          class="mobile-icon-btn"
          :aria-expanded="mobileOpen"
          aria-label="切换移动端导航菜单"
          @click="mobileOpen = !mobileOpen"
        >
          <svg v-if="!mobileOpen" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
          <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile Navigation Drawer -->
    <div v-if="mobileOpen" class="mobile-drawer">
      <div class="shuntai-container">
        <nav aria-label="移动端导航">
          <NuxtLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="mobile-drawer-link"
            :class="{ 'is-active': isNavActive(item.to) }"
            @click="mobileOpen = false"
          >
            <span>{{ item.mobileLabel || item.label }}</span>
            <span aria-hidden="true">→</span>
          </NuxtLink>
        </nav>

        <div class="mobile-drawer-qq">
          <button
            type="button"
            class="mobile-qq-row"
            @click="copyQq(); mobileOpen = false"
          >
            <img :src="qqIconSrc" alt="QQ 客服" width="20" height="20" class="header-qq-icon">
            <span class="mono-num">QQ 客服：{{ QQ_NUMBER }}（点击复制）</span>
          </button>
        </div>

        <div class="mobile-drawer-actions">
          <button
            type="button"
            class="st-btn st-btn-outline st-btn-sm"
            @click="mobileOpen = false; openWecomModal()"
          >
            企微直聊
          </button>
          <NuxtLink
            to="/contact#inquiry"
            class="st-btn st-btn-signal st-btn-sm"
            @click="mobileOpen = false"
          >
            预约打样 / 获取报价
          </NuxtLink>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRuntimeConfig } from '#imports'
import { useToast } from '~/composables/useToast'
import { useWecomModal } from '~/composables/useWecomModal'
import { resolvePublicAssetUrl } from '~/utils/publicAsset'
import {
  BRAND_EN,
  BRAND_LOGO_TRANSPARENT,
  BUSINESS_HOURS,
  COMPANY_FULL_NAME,
  COMPANY_PHONE,
  COMPANY_PHONE_TEL,
  FOUNDED_YEAR,
  QQ_ICON_PATH,
  QQ_NUMBER
} from '~/utils/contactInfo'

const route = useRoute()
const config = useRuntimeConfig()
const mobileOpen = ref(false)
const { openWecomModal } = useWecomModal()
const { copyToClipboard } = useToast()

const brandLogoSrc = computed(() =>
  resolvePublicAssetUrl(BRAND_LOGO_TRANSPARENT, config.app.cdnURL)
)
const qqIconSrc = computed(() => resolvePublicAssetUrl(QQ_ICON_PATH, config.app.cdnURL))

const copyQq = () => {
  copyToClipboard(QQ_NUMBER, `已复制客服 QQ：${QQ_NUMBER}`)
}

const navItems = [
  { to: '/', label: '首页', mobileLabel: '首页' },
  { to: '/products', label: '产品中心', mobileLabel: '产品中心（15 款核心品）' },
  { to: '/about', label: '源头工厂', mobileLabel: '关于我们 / 源头工厂（始于 1996）' },
  { to: '/news', label: '选型指南', mobileLabel: '包装选型指南' },
  { to: '/contact', label: '联系我们', mobileLabel: '联系我们 / 预约打样与工厂导航' }
]

const isNavActive = (target: string) => {
  if (target === '/') {
    return route.path === '/'
  }
  return route.path === target || route.path.startsWith(`${target}/`)
}

watch(() => route.fullPath, () => {
  mobileOpen.value = false
})
</script>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 200;
  background-color: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--border-hairline);
  height: 72px;
  display: flex;
  align-items: center;
}

@media (max-width: 1023px) {
  .site-header {
    height: 60px;
  }
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
}

.brand-lockup {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: inherit;
  flex-shrink: 0;
  min-width: 0;
}

.brand-logo {
  width: 40px;
  height: 40px;
  object-fit: contain;
  display: block;
  flex-shrink: 0;
}

.brand-text-wrap {
  min-width: 0;
}

.brand-text-zh {
  font-size: 16.5px;
  font-weight: 700;
  letter-spacing: 0.015em;
  line-height: 1.2;
  color: var(--ink-primary);
  white-space: nowrap;
}

.brand-text-en {
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--ink-muted);
  line-height: 1.2;
  margin-top: 2px;
  white-space: nowrap;
}

.main-nav {
  display: flex;
  align-items: center;
  gap: 2px;
  flex-shrink: 0;
}

.nav-link {
  padding: 8px 11px;
  font-size: 14px;
  font-weight: 500;
  color: var(--ink-secondary);
  text-decoration: none;
  border-radius: var(--radius-sm);
  position: relative;
  white-space: nowrap;
  transition: color 160ms var(--ease-industrial), background-color 160ms var(--ease-industrial);
}

.nav-link:hover {
  color: var(--ink-primary);
  background-color: var(--bg-canvas);
}

.nav-link.is-active {
  color: var(--brand-primary);
  font-weight: 600;
}

.nav-link.is-active::after {
  content: '';
  position: absolute;
  left: 11px;
  right: 11px;
  bottom: -18px;
  height: 2px;
  background-color: var(--accent-signal);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.header-phone {
  display: flex;
  align-items: center;
  gap: 6px;
  text-decoration: none;
  color: var(--ink-primary);
  padding: 5px 8px;
  border-radius: var(--radius-sm);
  white-space: nowrap;
  transition: background-color 160ms var(--ease-industrial);
}

.header-phone:hover {
  background-color: var(--bg-subtle);
}

.header-phone-num {
  display: block;
  font-size: 13.5px;
  font-weight: 700;
  letter-spacing: 0.01em;
  line-height: 1.15;
}

.header-phone-sub {
  display: block;
  font-size: 10.5px;
  color: var(--ink-muted);
  line-height: 1.15;
  margin-top: 2px;
}

.header-qq-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 10px;
  border-radius: var(--radius-sm);
  border: 1px solid #C8D9E6;
  background-color: #F4F9FD;
  color: #124E78;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 160ms var(--ease-industrial), border-color 160ms var(--ease-industrial);
}

.header-qq-btn:hover {
  background-color: #E5F2FB;
  border-color: #7BB0D6;
}

.header-qq-icon {
  width: 18px;
  height: 18px;
  display: block;
  flex-shrink: 0;
}

.header-cta {
  padding: 8px 13px;
  font-size: 13px;
}

.mobile-header-right {
  display: none;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.mobile-icon-btn {
  width: 36px;
  height: 36px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-hairline);
  background-color: #FFFFFF;
  color: var(--ink-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  text-decoration: none;
}

.mobile-drawer {
  position: absolute;
  top: 60px;
  left: 0;
  right: 0;
  background-color: #FFFFFF;
  border-bottom: 1px solid var(--border-hairline);
  box-shadow: var(--shadow-float);
  padding: 12px 0 18px;
  z-index: 250;
}

.mobile-drawer-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 13px 4px;
  border-bottom: 1px solid var(--border-hairline);
  font-size: 15px;
  font-weight: 600;
  color: var(--ink-primary);
  text-decoration: none;
}

.mobile-drawer-link.is-active {
  color: var(--accent-signal);
}

.mobile-drawer-qq {
  margin-top: 12px;
}

.mobile-qq-row {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 12px;
  border-radius: var(--radius-sm);
  border: 1px solid #C8D9E6;
  background-color: #F4F9FD;
  color: #124E78;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.mobile-drawer-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-top: 10px;
}

@media (max-width: 1240px) {
  .brand-logo {
    width: 36px;
    height: 36px;
  }

  .brand-text-zh {
    font-size: 15px;
  }

  .nav-link {
    padding: 7px 8px;
    font-size: 13.5px;
  }

  .header-phone-sub {
    display: none;
  }
}

@media (max-width: 1120px) {
  .header-qq-label {
    display: none;
  }
}

@media (max-width: 1023px) {
  .main-nav,
  .header-actions {
    display: none;
  }

  .mobile-header-right {
    display: flex;
  }

  .brand-lockup {
    gap: 8px;
  }

  .brand-logo {
    width: 34px;
    height: 34px;
  }

  .brand-text-zh {
    font-size: 14.5px;
  }

  .brand-text-en {
    font-size: 9px;
  }
}

@media (max-width: 420px) {
  .brand-logo {
    width: 32px;
    height: 32px;
  }

  .brand-text-zh {
    font-size: 13.5px;
  }
}
</style>
