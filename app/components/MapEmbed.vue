<template>
  <div class="map-embed-wrapper" :style="{ width: width || '100%', minHeight: height || '360px' }">
    <div
      v-show="!useFallback"
      ref="mapContainerRef"
      :style="{ width: '100%', height: height || '360px' }"
      class="map-container"
      data-testid="amap-container"
      aria-label="珠海市顺泰包装材料有限公司高德互动地图"
    />

    <!-- Clean HTML/CSS Industrial Location Fallback (Zero broken SVG) -->
    <div
      v-if="useFallback"
      class="map-fallback industrial-grid-light"
      :style="{ minHeight: height || '360px' }"
      data-testid="map-fallback-card"
    >
      <div class="map-fallback-inner">
        <div class="map-fallback-badge mono-num">
          <span class="map-fallback-dot" aria-hidden="true" />
          珠海金湾源头工厂 · 实测定位
        </div>
        <div class="map-fallback-company">{{ COMPANY_FULL_NAME }}</div>
        <div class="map-fallback-address">{{ resolvedAddress }}</div>
        <div class="map-fallback-meta">
          <span class="map-meta-pill">邮编 {{ COMPANY_POSTAL_CODE }}</span>
          <span class="map-meta-pill mono-num">{{ lng }}, {{ lat }}（GCJ-02）</span>
        </div>
        <div class="map-fallback-hint">
          {{ COMPANY_NAV_HINT }}
        </div>
        <p v-if="loadError" class="map-fallback-note">
          {{ loadError }}（可使用下方高德 / 百度地图按钮一键唤起实景导航）
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { useRuntimeConfig } from '#imports'
import {
  COMPANY_ADDRESS,
  COMPANY_COORDS,
  COMPANY_FULL_NAME,
  COMPANY_NAV_HINT,
  COMPANY_POSTAL_CODE
} from '~/utils/contactInfo'

let amapLoaderPromise: Promise<any> | null = null

interface Props {
  lng?: number
  lat?: number
  zoom?: number
  width?: string
  height?: string
  address?: string
}

const props = withDefaults(defineProps<Props>(), {
  lng: COMPANY_COORDS.lng,
  lat: COMPANY_COORDS.lat,
  zoom: 16,
  width: '100%',
  height: '360px',
  address: COMPANY_ADDRESS
})

const config = useRuntimeConfig()
const mapContainerRef = ref<HTMLElement | null>(null)
const mapLoaded = ref(false)
const loadError = ref('')
const useFallback = ref(false)

const resolvedAddress = computed(() => props.address || COMPANY_ADDRESS)

let mapInstance: any = null

const escapeHtml = (input: string) =>
  input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

const loadAMap = async (apiKey: string, securityJsCode: string) => {
  if (securityJsCode) {
    ;(window as any)._AMapSecurityConfig = {
      securityJsCode
    }
  }

  if (!(window as any).AMapLoader) {
    const loaderScript = document.createElement('script')
    loaderScript.src = 'https://webapi.amap.com/loader.js'
    loaderScript.async = true

    await new Promise<void>((resolve, reject) => {
      loaderScript.onload = () => resolve()
      loaderScript.onerror = () => reject(new Error('高德地图加载器加载失败'))
      document.head.appendChild(loaderScript)
    })
  }

  return (window as any).AMapLoader.load({
    key: apiKey,
    version: '2.0',
    plugins: ['AMap.Scale', 'AMap.ToolBar']
  })
}

onMounted(async () => {
  await nextTick()

  const apiKey = String((config.public as any).amapApiKey || '').trim()
  const securityJsCode = String((config.public as any).amapSecurityJsCode || '').trim()

  if (!apiKey) {
    useFallback.value = true
    return
  }

  if (!mapContainerRef.value) {
    useFallback.value = true
    loadError.value = '地图容器初始化异常'
    return
  }

  try {
    if (!amapLoaderPromise) {
      amapLoaderPromise = loadAMap(apiKey, securityJsCode)
    }

    const AMap = await amapLoaderPromise

    mapInstance = new AMap.Map(mapContainerRef.value, {
      zoom: props.zoom,
      center: [props.lng, props.lat],
      viewMode: '2D'
    })

    if (AMap.Scale) {
      mapInstance.addControl(new AMap.Scale())
    }
    if (AMap.ToolBar) {
      mapInstance.addControl(new AMap.ToolBar({ position: 'RB' }))
    }

    const marker = new AMap.Marker({
      position: [props.lng, props.lat],
      title: COMPANY_FULL_NAME
    })
    mapInstance.add(marker)

    const infoHtml = [
      '<div style="padding:6px 8px;min-width:220px;max-width:300px;line-height:1.55;color:#11181C;font-family:PingFang SC,Microsoft YaHei,sans-serif;">',
      `<div style="font-size:14px;font-weight:700;color:#0F3D3E;margin-bottom:4px;">${escapeHtml(COMPANY_FULL_NAME)}</div>`,
      `<div style="font-size:12.5px;color:#475467;">${escapeHtml(resolvedAddress.value)}</div>`,
      `<div style="font-size:12px;color:#D9531E;margin-top:4px;font-weight:600;">${escapeHtml(COMPANY_NAV_HINT)}</div>`,
      '</div>'
    ].join('')

    const infoWindow = new AMap.InfoWindow({
      content: infoHtml,
      offset: new AMap.Pixel(0, -32)
    })
    infoWindow.open(mapInstance, new AMap.LngLat(props.lng, props.lat))

    marker.on('click', () => {
      infoWindow.open(mapInstance, new AMap.LngLat(props.lng, props.lat))
    })

    mapLoaded.value = true
    useFallback.value = false
  } catch (error: any) {
    loadError.value = error?.message || '高德互动地图暂不可用'
    useFallback.value = true
    amapLoaderPromise = null
  }
})

onUnmounted(() => {
  if (mapInstance) {
    mapInstance.destroy()
    mapInstance = null
  }
})
</script>

<style scoped>
.map-embed-wrapper {
  position: relative;
  background-color: #E8EEF1;
}

.map-container {
  width: 100%;
  background-color: #E8EEF1;
}

.map-fallback {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 28px 22px;
  background-color: #EDF2F5;
}

.map-fallback-inner {
  width: 100%;
  max-width: 480px;
  background-color: #FFFFFF;
  border: 1px solid var(--border-strong);
  border-top: 3px solid var(--brand-primary);
  border-radius: var(--radius-md);
  padding: 22px 24px;
  box-shadow: var(--shadow-card);
}

.map-fallback-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--brand-primary);
  background-color: var(--brand-tint);
  border: 1px solid #C6DCDC;
  padding: 3px 9px;
  border-radius: var(--radius-xs);
  margin-bottom: 12px;
}

.map-fallback-dot {
  width: 7px;
  height: 7px;
  border-radius: 9999px;
  background-color: var(--accent-signal);
}

.map-fallback-company {
  font-size: 17px;
  font-weight: 700;
  color: var(--ink-primary);
  line-height: 1.35;
  margin-bottom: 6px;
}

.map-fallback-address {
  font-size: 14px;
  color: var(--ink-secondary);
  line-height: 1.6;
  margin-bottom: 12px;
}

.map-fallback-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
}

.map-meta-pill {
  font-size: 12px;
  color: var(--ink-secondary);
  background-color: var(--bg-canvas);
  border: 1px solid var(--border-hairline);
  border-radius: var(--radius-xs);
  padding: 3px 8px;
}

.map-fallback-hint {
  font-size: 13px;
  font-weight: 600;
  color: var(--brand-primary);
  background-color: var(--brand-tint);
  border-radius: var(--radius-sm);
  padding: 8px 12px;
}

.map-fallback-note {
  margin: 10px 0 0;
  font-size: 12px;
  color: var(--ink-muted);
}
</style>
