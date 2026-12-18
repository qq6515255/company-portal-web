<template>
  <header class="site-header">
    <div class="shuntai-container header-inner">
      <NuxtLink to="/" class="brand-lockup" @click="mobileOpen = false">
        <div class="brand-mark" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="square">
            <path d="M4 8.5L12 4l8 4.5v7L12 20l-8-4.5v-7z" />
            <path d="M12 12.5V20M12 12.5L20 8.5M12 12.5L4 8.5" />
          </svg>
        </div>
        <div>
          <div class="brand-text-zh">{{ COMPANY_SHORT_NAME }}</div>
          <div class="brand-text-en mono-num">{{ BRAND_EN }}</div>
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
          :title="`${BUSINESS_HOURS} · 点击拨号或复制`"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0F3D3E" stroke-width="1.8" aria-hidden="true">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          <div>
            <span class="header-phone-num mono-num">{{ COMPANY_PHONE }}</span>
            <span class="header-phone-sub">{{ BUSINESS_HOURS }}</span>
          </div>
        </a>

        <NuxtLink to="/contact#inquiry" class="st-btn st-btn-signal st-btn-sm">
          预约打样 / 获取报价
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
import { ref, watch } from 'vue'
import { useRoute } from '#imports'
import { useWecomModal } from '~/composables/useWecomModal'
import {
  BRAND_EN,
  BUSINESS_HOURS,
  COMPANY_PHONE,
  COMPANY_PHONE_TEL,
  COMPANY_SHORT_NAME
} from '~/utils/contactInfo'

const route = useRoute()
const mobileOpen = ref(false)
const { openWecomModal } = useWecomModal()

const navItems = [
  { to: '/', label: '首页', mobileLabel: '首页' },
  { to: '/products', label: '产品中心', mobileLabel: '产品中心（15 款核心品）' },
  { to: '/about', label: '源头工厂', mobileLabel: '源头工厂（始于 1996）' },
  { to: '/news', label: '选型指南', mobileLabel: '包装选型指南' },
  { to: '/contact', label: '联系打样', mobileLabel: '联系打样 / 工厂导航' }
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
  gap: 16px;
}

.brand-lockup {
  display: flex;
  align-items: center;
  gap: 11px;
  text-decoration: none;
  color: inherit;
  flex-shrink: 0;
}

.brand-mark {
  width: 36px;
  height: 36px;
  border-radius: var(--radius-sm);
  background-color: var(--brand-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  flex-shrink: 0;
}

.brand-mark::after {
  content: '';
  position: absolute;
  right: 4px;
  top: 4px;
  width: 6px;
  height: 6px;
  background-color: var(--accent-signal);
  border-radius: 1px;
}

.brand-text-zh {
  font-size: 17px;
  font-weight: 700;
  letter-spacing: 0.02em;
  line-height: 1.15;
  color: var(--ink-primary);
}

.brand-text-en {
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.1em;
  color: var(--ink-muted);
  line-height: 1.2;
  margin-top: 2px;
}

.main-nav {
  display: flex;
  align-items: center;
  gap: 4px;
}

.nav-link {
  padding: 8px 13px;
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
  left: 13px;
  right: 13px;
  bottom: -18px;
  height: 2px;
  background-color: var(--accent-signal);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

.header-phone {
  display: flex;
  align-items: center;
  gap: 7px;
  text-decoration: none;
  color: var(--ink-primary);
  padding: 6px 10px;
  border-radius: var(--radius-sm);
  transition: background-color 160ms var(--ease-industrial);
}

.header-phone:hover {
  background-color: var(--bg-subtle);
}

.header-phone-num {
  display: block;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.02em;
  line-height: 1.15;
}

.header-phone-sub {
  display: block;
  font-size: 11px;
  color: var(--ink-muted);
  line-height: 1.15;
  margin-top: 2px;
}

.mobile-header-right {
  display: none;
  align-items: center;
  gap: 8px;
}

.mobile-icon-btn {
  width: 38px;
  height: 38px;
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

.mobile-drawer-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-top: 14px;
}

@media (max-width: 1120px) {
  .header-phone-sub {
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

  .brand-text-zh {
    font-size: 15px;
  }

  .brand-text-en {
    font-size: 9px;
  }
}
</style>
