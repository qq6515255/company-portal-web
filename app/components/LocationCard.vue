<template>
  <div id="location" class="map-card">
    <div class="map-schematic" aria-label="珠海市金湾区顺泰包装厂区位置示意图">
      <svg viewBox="0 0 520 180" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" role="img">
        <defs>
          <pattern id="st-map-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(15, 61, 62, 0.08)" stroke-width="1" />
          </pattern>
        </defs>
        <rect width="520" height="180" fill="#E6ECEF" />
        <rect width="520" height="180" fill="url(#st-map-grid)" />

        <!-- Industrial Roads -->
        <path d="M0 44 L520 76 M0 126 L520 98 M142 0 L176 180 M356 0 L324 180" stroke="#FFFFFF" stroke-width="9" />
        <path d="M0 126 L520 98" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="6 4" />
        <text x="16" y="34" font-size="10" fill="#667085">机场东路 / 金湾主干道方向</text>
        <text x="366" y="34" font-size="10" fill="#667085">创业北路</text>

        <!-- Factory Plant Footprint -->
        <rect x="210" y="64" width="68" height="36" rx="3" fill="#0F3D3E" fill-opacity="0.16" stroke="#0F3D3E" stroke-width="1.5" />
        <circle cx="244" cy="82" r="7" fill="#D9531E" stroke="#FFFFFF" stroke-width="2.5" />

        <!-- Label Callout -->
        <text x="288" y="77" font-size="12.5" font-weight="700" fill="#11181C">珠海市顺泰包装材料有限公司</text>
        <text x="288" y="94" font-size="10.5" fill="#475467">金湾区创业北路20号厂房（三期）</text>

        <!-- Coordinates Stamp -->
        <text x="14" y="166" font-size="10" font-family="monospace" fill="#475467">
          COORD: {{ COMPANY_COORDS.lng }}, {{ COMPANY_COORDS.lat }} · 珠海金湾
        </text>
      </svg>
    </div>

    <div class="map-footer">
      <div>
        <div class="map-footer-title">一键唤起外部地图导航直达厂区</div>
        <div class="map-footer-addr">{{ COMPANY_ADDRESS }}</div>
      </div>
      <div class="map-nav-actions">
        <a
          :href="AMAP_NAV_URL"
          target="_blank"
          rel="noopener noreferrer"
          class="st-btn st-btn-outline st-btn-sm"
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
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  AMAP_NAV_URL,
  BAIDU_MAP_NAV_URL,
  COMPANY_ADDRESS,
  COMPANY_COORDS
} from '~/utils/contactInfo'
</script>

<style scoped>
.map-card {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  border-radius: var(--radius-md);
  overflow: hidden;
}

.map-schematic {
  height: 180px;
  background-color: #E6ECEF;
  border-bottom: 1px solid var(--border-hairline);
}

.map-footer {
  padding: 14px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.map-footer-title {
  font-size: 13px;
  font-weight: 600;
  color: var(--ink-primary);
}

.map-footer-addr {
  font-size: 12px;
  color: var(--ink-muted);
  margin-top: 2px;
}

.map-nav-actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
</style>
