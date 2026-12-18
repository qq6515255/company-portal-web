<template>
  <Teleport to="body">
    <div
      v-if="isOpen"
      class="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="顺泰包装企业微信直连窗口"
      @click.self="closeWecomModal"
    >
      <div class="modal-card">
        <button
          type="button"
          class="modal-close"
          aria-label="关闭窗口"
          @click="closeWecomModal"
        >
          ×
        </button>

        <h3 class="modal-heading">直连顺泰包装源头工厂</h3>
        <p class="modal-lead">
          发送产品尺寸、材质要求或图纸，{{ RESPONSE_PROMISE }}。
        </p>

        <WeComQrCard
          variant="inline"
          :show-direct-actions="false"
          :show-form-link="false"
        />

        <div class="modal-phone-strip">
          <div>
            <span class="modal-phone-label">工厂直拨座机</span>
            <a :href="`tel:${COMPANY_PHONE_TEL}`" class="modal-phone-value mono-num">
              {{ COMPANY_PHONE }}
            </a>
          </div>
          <span class="modal-hours">{{ BUSINESS_HOURS }}</span>
        </div>

        <div class="modal-footer-actions">
          <button
            type="button"
            class="st-btn st-btn-outline st-btn-sm flex-1"
            @click="handleCopyPhone"
          >
            复制座机号
          </button>
          <NuxtLink
            to="/contact#inquiry"
            class="st-btn st-btn-signal st-btn-sm flex-1"
            @click="closeWecomModal"
          >
            在线表单预约打样
          </NuxtLink>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import { useWecomModal } from '~/composables/useWecomModal'
import { useToast } from '~/composables/useToast'
import {
  BUSINESS_HOURS,
  COMPANY_PHONE,
  COMPANY_PHONE_TEL,
  RESPONSE_PROMISE
} from '~/utils/contactInfo'

const { isOpen, closeWecomModal } = useWecomModal()
const { copyToClipboard } = useToast()

const handleCopyPhone = () => {
  copyToClipboard(COMPANY_PHONE, `已复制座机：${COMPANY_PHONE}`)
}

const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && isOpen.value) {
    closeWecomModal()
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
})
</script>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 1200;
  background-color: rgba(12, 18, 21, 0.64);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

.modal-card {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  border-radius: var(--radius-md);
  max-width: 440px;
  width: 100%;
  padding: 26px;
  box-shadow: var(--shadow-float);
  position: relative;
}

.modal-close {
  position: absolute;
  top: 14px;
  right: 14px;
  width: 32px;
  height: 32px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-hairline);
  background-color: var(--bg-subtle);
  color: var(--ink-secondary);
  font-size: 18px;
  cursor: pointer;
}

.modal-heading {
  font-size: 19px;
  font-weight: 700;
  color: var(--ink-primary);
  margin: 0 0 6px;
}

.modal-lead {
  font-size: 13.5px;
  color: var(--ink-secondary);
  margin: 0 0 16px;
}

.modal-phone-strip {
  margin-top: 14px;
  padding: 12px 14px;
  border-radius: var(--radius-sm);
  background-color: var(--bg-canvas);
  border: 1px solid var(--border-hairline);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

.modal-phone-label {
  display: block;
  font-size: 11.5px;
  color: var(--ink-muted);
}

.modal-phone-value {
  font-size: 17px;
  font-weight: 700;
  color: var(--brand-primary);
  text-decoration: none;
}

.modal-hours {
  font-size: 12px;
  color: var(--ink-secondary);
}

.modal-footer-actions {
  display: flex;
  gap: 10px;
  margin-top: 14px;
}
</style>
