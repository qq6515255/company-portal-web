<template>
  <aside class="float-dock" aria-label="快捷联系工具条">
    <!-- QQ Consult (Original QQ.svg mark + copy-to-clipboard, zero tencent:// or wpa.qq.com) -->
    <div class="dock-item" role="button" tabindex="0" @click="copyQq" @keydown.enter="copyQq">
      <img :src="qqIconSrc" alt="QQ 客服" width="22" height="22" class="dock-qq-icon">
      <span>QQ 客服</span>

      <div class="dock-pop dock-pop--phone" @click.stop>
        <div class="dock-pop-label">顺泰在线 QQ 客服</div>
        <div class="dock-pop-num mono-num">{{ QQ_NUMBER }}</div>
        <div class="dock-pop-hours">添加 QQ 获取最新产品画册与免费打样</div>
        <button type="button" class="st-btn st-btn-brand st-btn-sm w-full" @click="copyQq">
          一键复制 QQ 号
        </button>
      </div>
    </div>

    <!-- WeCom Direct -->
    <div class="dock-item" role="button" tabindex="0" @click="openWecomModal" @keydown.enter="openWecomModal">
      <span class="dock-wecom-dot" aria-hidden="true" />
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
      <span>企微咨询</span>

      <div class="dock-pop" @click.stop>
        <WeComQrCard
          variant="compact"
          badge-text="微信直连顺泰业务"
          title="企微联系我"
          description="发尺寸/图纸，工作日 30 分钟内报价"
          :show-direct-actions="true"
          :show-form-link="false"
        />
      </div>
    </div>

    <!-- Phone Consult -->
    <div class="dock-item" role="button" tabindex="0" @click="copyPhone" @keydown.enter="copyPhone">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
      <span>电话咨询</span>

      <div class="dock-pop dock-pop--phone" @click.stop>
        <div class="dock-pop-label">工厂业务直拨座机</div>
        <a :href="`tel:${COMPANY_PHONE_TEL}`" class="dock-pop-num mono-num">{{ COMPANY_PHONE }}</a>
        <div class="dock-pop-hours">{{ BUSINESS_HOURS }}</div>
        <button type="button" class="st-btn st-btn-outline st-btn-sm w-full" @click="copyPhone">
          一键复制号码
        </button>
      </div>
    </div>

    <!-- Quick Inquiry -->
    <NuxtLink to="/contact#inquiry" class="dock-item dock-cta">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
      </svg>
      <span>快速询价</span>
    </NuxtLink>

    <!-- Back to Top -->
    <button
      v-show="showTop"
      type="button"
      class="dock-item"
      title="返回顶部"
      aria-label="返回顶部"
      @click="scrollToTop"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
        <path d="M18 15l-6-6-6 6" />
      </svg>
      <span>顶部</span>
    </button>
  </aside>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useRuntimeConfig } from '#imports'
import { useToast } from '~/composables/useToast'
import { useWecomModal } from '~/composables/useWecomModal'
import { resolvePublicAssetUrl } from '~/utils/publicAsset'
import {
  BUSINESS_HOURS,
  COMPANY_PHONE,
  COMPANY_PHONE_TEL,
  QQ_ICON_PATH,
  QQ_NUMBER
} from '~/utils/contactInfo'

const config = useRuntimeConfig()
const { copyToClipboard } = useToast()
const { openWecomModal } = useWecomModal()
const showTop = ref(false)

const qqIconSrc = computed(() => resolvePublicAssetUrl(QQ_ICON_PATH, config.app.cdnURL))

const copyPhone = () => {
  copyToClipboard(COMPANY_PHONE, `已复制座机：${COMPANY_PHONE}`)
}

const copyQq = () => {
  copyToClipboard(QQ_NUMBER, `已复制客服 QQ：${QQ_NUMBER}`)
}

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const onScroll = () => {
  showTop.value = window.scrollY > 360
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<style scoped>
.float-dock {
  position: fixed;
  right: 20px;
  bottom: 86px;
  z-index: 400;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

@media (max-width: 1023px) {
  .float-dock {
    display: none;
  }
}

.dock-item {
  position: relative;
  width: 56px;
  height: 56px;
  background-color: #FFFFFF;
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-sm);
  box-shadow: var(--shadow-card);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  cursor: pointer;
  font-size: 10.5px;
  font-weight: 600;
  color: var(--ink-primary);
  text-decoration: none;
  transition: all 160ms var(--ease-industrial);
}

.dock-item:hover {
  border-color: var(--brand-primary);
  color: var(--brand-primary);
  background-color: var(--brand-tint);
}

.dock-qq-icon {
  width: 22px;
  height: 22px;
  display: block;
}

.dock-item.dock-cta {
  background-color: var(--accent-signal);
  border-color: var(--accent-signal);
  color: #FFFFFF;
}

.dock-item.dock-cta:hover {
  background-color: var(--accent-signal-hover);
  border-color: var(--accent-signal-hover);
  color: #FFFFFF;
}

.dock-wecom-dot {
  position: absolute;
  top: 7px;
  right: 7px;
  width: 8px;
  height: 8px;
  border-radius: 9999px;
  background-color: var(--accent-wecom);
}

.dock-pop {
  display: none;
  position: absolute;
  right: 64px;
  top: 50%;
  transform: translateY(-50%);
  width: 268px;
  box-shadow: var(--shadow-float);
  border-radius: var(--radius-md);
  text-align: left;
  cursor: default;
}

.dock-pop--phone {
  width: 228px;
  background-color: #FFFFFF;
  border: 1px solid var(--border-hairline);
  padding: 16px;
  text-align: center;
}

.dock-item:hover .dock-pop,
.dock-item:focus-within .dock-pop {
  display: block;
}

.dock-pop-label {
  font-size: 11.5px;
  color: var(--ink-muted);
  margin-bottom: 4px;
}

.dock-pop-num {
  display: block;
  font-size: 18px;
  font-weight: 700;
  color: var(--brand-primary);
  text-decoration: none;
  margin-bottom: 4px;
}

.dock-pop-hours {
  font-size: 11.5px;
  color: var(--ink-secondary);
  margin-bottom: 10px;
}
</style>
