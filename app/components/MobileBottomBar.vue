<template>
  <div class="mobile-bottom-bar" role="region" aria-label="移动端快捷联系栏">
    <a :href="`tel:${COMPANY_PHONE_TEL}`" class="mb-btn">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0F3D3E" stroke-width="1.8" aria-hidden="true">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
      <span>拨打电话</span>
    </a>

    <button type="button" class="mb-btn" @click="openWecomModal">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#07C160" stroke-width="1.8" aria-hidden="true">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
      <span>企微咨询</span>
    </button>

    <NuxtLink to="/contact#inquiry" class="mb-btn mb-btn--primary">
      预约打样 / 报价
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
import { useWecomModal } from '~/composables/useWecomModal'
import { COMPANY_PHONE_TEL } from '~/utils/contactInfo'

const { openWecomModal } = useWecomModal()
</script>

<style scoped>
.mobile-bottom-bar {
  display: none;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 300;
  background-color: #FFFFFF;
  border-top: 1px solid var(--border-hairline);
  grid-template-columns: 1fr 1fr 1.25fr;
  height: calc(58px + env(safe-area-inset-bottom, 0px));
  padding-bottom: env(safe-area-inset-bottom, 0px);
  box-shadow: 0 -6px 20px rgba(17, 24, 28, 0.08);
}

@media (max-width: 1023px) {
  .mobile-bottom-bar {
    display: grid;
  }
}

.mb-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  min-height: 48px;
  border: none;
  border-right: 1px solid var(--border-hairline);
  background-color: #FFFFFF;
  color: var(--ink-primary);
  font-size: 11.5px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  font-family: var(--font-sans);
}

.mb-btn--primary {
  background-color: var(--accent-signal);
  color: #FFFFFF;
  font-size: 13.5px;
  border-right: none;
}
</style>
