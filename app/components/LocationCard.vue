<template>
  <div id="location" class="map-card">
    <div class="map-viewport">
      <MapEmbed :height="height" :address="COMPANY_ADDRESS" />
    </div>

    <div class="map-footer">
      <div class="map-footer-info">
        <div class="map-footer-title">{{ COMPANY_FULL_NAME }} · {{ COMPANY_NAV_HINT }}</div>
        <div class="map-footer-addr">
          {{ COMPANY_ADDRESS }}（邮编 {{ COMPANY_POSTAL_CODE }}）
        </div>
      </div>

      <div class="map-nav-actions">
        <a
          :href="AMAP_NAV_URL"
          target="_blank"
          rel="noopener noreferrer"
          class="st-btn st-btn-brand st-btn-sm"
        >
          高德地图导航 ↗
        </a>
        <a
          :href="BAIDU_MAP_NAV_URL"
          target="_blank"
          rel="noopener noreferrer"
          class="st-btn st-btn-outline st-btn-sm"
        >
          百度地图导航 ↗
        </a>
        <button
          type="button"
          class="st-btn st-btn-outline st-btn-sm"
          @click="copyToClipboard(COMPANY_ADDRESS, '已复制工厂地址 ✓')"
        >
          一键复制地址
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useToast } from '~/composables/useToast'
import {
  AMAP_NAV_URL,
  BAIDU_MAP_NAV_URL,
  COMPANY_ADDRESS,
  COMPANY_FULL_NAME,
  COMPANY_NAV_HINT,
  COMPANY_POSTAL_CODE
} from '~/utils/contactInfo'

withDefaults(
  defineProps<{
    height?: string
  }>(),
  {
    height: '380px'
  }
)

const { copyToClipboard } = useToast()
</script>

<style scoped>
.map-card {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  border-radius: var(--radius-md);
  overflow: hidden;
  box-shadow: var(--shadow-card);
}

.map-viewport {
  border-bottom: 1px solid var(--border-hairline);
}

.map-footer {
  padding: 16px 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;
  background-color: var(--bg-surface);
}

.map-footer-info {
  min-width: 0;
}

.map-footer-title {
  font-size: 13.5px;
  font-weight: 700;
  color: var(--ink-primary);
  line-height: 1.4;
}

.map-footer-addr {
  font-size: 12.5px;
  color: var(--ink-secondary);
  margin-top: 3px;
  line-height: 1.5;
}

.map-nav-actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
</style>
