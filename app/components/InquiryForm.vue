<template>
  <div :id="anchorId" class="form-panel">
    <!-- State 4: Success Panel -->
    <div v-if="status === 'success'" class="success-panel" data-testid="inquiry-success">
      <div class="success-icon" aria-hidden="true">✓</div>
      <h3 class="success-title">询盘已实时直达顺泰业务团队</h3>
      <p class="success-desc">
        {{ successMessage || '工作日 30 分钟内，业务人员将通过电话、邮件或企微联系您，为您核算源头厂价并确认打样细节。' }}
      </p>
      <p v-if="inquiryId" class="success-id mono-num">询盘编号：{{ inquiryId }}</p>

      <div class="success-wecom-wrap">
        <WeComQrCard
          variant="compact"
          badge-text="急需核价 / 发图纸？"
          title="微信扫码加速沟通"
          description="直接发送产品尺寸图给业务，免等待快速出方案。"
          :show-form-link="false"
        />
      </div>

      <button
        type="button"
        class="st-btn st-btn-outline st-btn-sm"
        data-testid="inquiry-reset-btn"
        @click="resetToNew"
      >
        再提交一条新需求
      </button>
    </div>

    <!-- Default / Validation Error / Loading / Fallback States -->
    <template v-else>
      <div class="form-header">
        <h3 class="form-title">快速预约打样 / 获取厂价</h3>
        <span class="form-tag mono-num">邮件+企微双通道 · 零丢单</span>
      </div>
      <p class="form-subtitle">
        无需注册账号，填写基础规格即可实时直达顺泰业务团队（邮件与企微双通道提醒 · 工作日 30 分钟内响应）。
      </p>

      <!-- Prefill badge when arriving from a product page -->
      <div v-if="prefilledLabel" class="prefill-banner" data-testid="inquiry-prefill-badge">
        <div class="prefill-banner-text">
          <span class="prefill-chip">已从产品页带入</span>
          <strong>{{ prefilledLabel }}</strong>
        </div>
        <button
          type="button"
          class="prefill-clear"
          @click="clearPrefill"
        >
          清除
        </button>
      </div>

      <!-- State 5: Fallback Banner (403 / 429 / 503 / 5xx / Timeout / Offline) -->
      <div
        v-if="status === 'fallback'"
        class="fallback-banner"
        role="alert"
        data-testid="inquiry-fallback"
      >
        <div class="fallback-title">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
            <line x1="12" y1="9" x2="12" y2="13" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
          <span>{{ fallbackTitle }}</span>
        </div>
        <p class="fallback-desc">{{ fallbackMessage }}</p>
        <div class="fallback-actions">
          <button
            type="button"
            class="st-btn st-btn-brand st-btn-sm"
            data-testid="inquiry-copy-btn"
            @click="handleCopyInquiry"
          >
            {{ copiedInquiry ? '已复制，去 QQ / 企微粘贴 ✓' : '一键复制已填需求' }}
          </button>
          <a
            :href="`tel:${COMPANY_PHONE_TEL}`"
            class="st-btn st-btn-outline st-btn-sm"
          >
            直拨 {{ COMPANY_PHONE }}
          </a>
          <button
            type="button"
            class="st-btn st-btn-outline st-btn-sm"
            @click="openWecomModal"
          >
            企微直连
          </button>
        </div>
      </div>

      <form novalidate @submit.prevent="handleSubmit">
        <!-- State 6: Hidden Honeypot Field -->
        <input
          v-model="form.website_hp"
          type="text"
          name="website_hp"
          class="hp-field"
          tabindex="-1"
          autocomplete="off"
          aria-hidden="true"
        >

        <div class="form-grid-2">
          <div class="field" :class="{ 'has-error': Boolean(fieldErrors.contactName) }">
            <label :for="`contactName-${contextId}`">
              <span>联系人 / 称呼<span class="req-star">*</span></span>
            </label>
            <input
              :id="`contactName-${contextId}`"
              ref="contactNameRef"
              v-model="form.contactName"
              type="text"
              name="contactName"
              maxlength="30"
              class="st-input"
              placeholder="例如：陈工 / 林经理"
              :readonly="isLoading"
              @blur="validateSingleField('contactName')"
              @input="clearFieldError('contactName')"
            >
            <span v-if="fieldErrors.contactName" class="field-error" data-testid="error-contactName">
              {{ fieldErrors.contactName }}
            </span>
          </div>

          <div class="field" :class="{ 'has-error': Boolean(fieldErrors.phone) }">
            <label :for="`phone-${contextId}`">
              <span>联系电话 / 手机号<span class="req-star">*</span></span>
            </label>
            <input
              :id="`phone-${contextId}`"
              ref="phoneRef"
              v-model="form.phone"
              type="tel"
              name="phone"
              maxlength="20"
              class="st-input mono-num"
              placeholder="11 位手机号或带区号座机"
              :readonly="isLoading"
              @blur="validateSingleField('phone')"
              @input="clearFieldError('phone')"
            >
            <span v-if="fieldErrors.phone" class="field-error" data-testid="error-phone">
              {{ fieldErrors.phone }}
            </span>
          </div>
        </div>

        <div class="form-grid-2">
          <div class="field" :class="{ 'has-error': Boolean(fieldErrors.companyName) }">
            <label :for="`companyName-${contextId}`">
              <span>公司名称</span>
              <span class="field-opt">选填</span>
            </label>
            <input
              :id="`companyName-${contextId}`"
              ref="companyNameRef"
              v-model="form.companyName"
              type="text"
              name="companyName"
              maxlength="60"
              class="st-input"
              placeholder="方便业务匹配行业案例与珠三角配送路线"
              :readonly="isLoading"
              @input="clearFieldError('companyName')"
            >
            <span v-if="fieldErrors.companyName" class="field-error" data-testid="error-companyName">
              {{ fieldErrors.companyName }}
            </span>
          </div>

          <div class="field" :class="{ 'has-error': Boolean(fieldErrors.productInterest) }">
            <label :for="`productInterest-${contextId}`">
              <span>意向产品</span>
              <span class="field-opt">选填</span>
            </label>
            <select
              :id="`productInterest-${contextId}`"
              ref="productInterestRef"
              v-model="form.productInterest"
              name="productInterest"
              class="st-select"
              :disabled="isLoading"
              @change="onProductSelectChange"
            >
              <option value="">请选择核心产品（或在下方直接说明）</option>
              <option
                v-for="option in productOptions"
                :key="option.value"
                :value="option.value"
              >
                {{ option.label }}
              </option>
              <option :value="MULTI_PRODUCT_OPTION">
                {{ MULTI_PRODUCT_OPTION }}
              </option>
            </select>
            <span v-if="fieldErrors.productInterest" class="field-error" data-testid="error-productInterest">
              {{ fieldErrors.productInterest }}
            </span>
          </div>
        </div>

        <div class="field" :class="{ 'has-error': Boolean(fieldErrors.requirement) }">
          <label :for="`requirement-${contextId}`">
            <span>需求说明<span class="req-star">*</span></span>
            <span class="field-counter mono-num" data-testid="requirement-counter">
              {{ form.requirement.length }} / 500
            </span>
          </label>
          <textarea
            :id="`requirement-${contextId}`"
            ref="requirementRef"
            v-model="form.requirement"
            name="requirement"
            rows="4"
            maxlength="500"
            class="st-textarea"
            placeholder="请填写产品尺寸/厚度、预估采购数量、是否需要免费打样或定制印刷..."
            :readonly="isLoading"
            @blur="validateSingleField('requirement')"
            @input="clearFieldError('requirement')"
          />
          <span v-if="fieldErrors.requirement" class="field-error" data-testid="error-requirement">
            {{ fieldErrors.requirement }}
          </span>
        </div>

        <div class="form-footer">
          <button
            type="submit"
            class="st-btn st-btn-signal st-btn-lg"
            :disabled="isLoading"
            data-testid="inquiry-submit-btn"
          >
            <span v-if="isLoading" class="btn-spinner" aria-hidden="true" />
            <span>{{ isLoading ? '正在发送至顺泰业务团队...' : '提交询盘 · 获取源头厂价' }}</span>
          </button>
          <span class="form-privacy">提交后仅用于业务报价与打样联系，绝不外泄</span>
        </div>
      </form>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, reactive, ref, watch } from 'vue'
import { useRoute, useRuntimeConfig } from '#imports'
import { formatProductOptionLabel, productDefinitions } from '~/composables/useProducts'
import { useToast } from '~/composables/useToast'
import { useWecomModal } from '~/composables/useWecomModal'
import { COMPANY_PHONE, COMPANY_PHONE_TEL } from '~/utils/contactInfo'
import {
  formatInquiryCopyText,
  normalizePhoneInput,
  validateInquiryValues,
  type InquiryFieldErrors,
  type InquiryFieldName,
  type InquiryFormValues
} from '~/utils/inquiryValidation'

const MULTI_PRODUCT_OPTION = '多品类打包采购 / 其他定制'
const REQUEST_TIMEOUT_MS = 8000

const props = withDefaults(defineProps<{
  initialProduct?: string
  contextId?: string
  anchorId?: string
}>(), {
  initialProduct: '',
  contextId: 'main',
  anchorId: 'inquiry'
})

const route = useRoute()
const config = useRuntimeConfig()
const { copyToClipboard } = useToast()
const { openWecomModal } = useWecomModal()

const productOptions = computed(() =>
  productDefinitions.map(p => ({
    value: formatProductOptionLabel(p),
    label: `${p.category} · ${formatProductOptionLabel(p)}`
  }))
)

const matchIncomingProduct = (raw: string): string => {
  const trimmed = raw.trim()
  if (!trimmed) return ''
  if (trimmed === MULTI_PRODUCT_OPTION) return MULTI_PRODUCT_OPTION

  const exactOption = productOptions.value.find(opt => opt.value === trimmed)
  if (exactOption) return exactOption.value

  const byId = productDefinitions.find(p => p.id === trimmed || p.name === trimmed)
  if (byId) return formatProductOptionLabel(byId)

  const byPrefix = productDefinitions.find(p => trimmed.startsWith(p.name))
  if (byPrefix) return formatProductOptionLabel(byPrefix)

  return MULTI_PRODUCT_OPTION
}

const form = reactive<InquiryFormValues>({
  contactName: '',
  phone: '',
  companyName: '',
  productInterest: '',
  requirement: '',
  website_hp: ''
})

const prefilledLabel = ref('')
const status = ref<'default' | 'loading' | 'success' | 'fallback'>('default')
const fieldErrors = ref<InquiryFieldErrors>({})
const inquiryId = ref('')
const successMessage = ref('')
const fallbackTitle = ref('当前在线通知暂未送达')
const fallbackMessage = ref(
  `当前在线通知暂未送达，已为您完整保留全部输入内容，请一键复制需求后直接致电或添加 QQ / 企微联系（座机 ${COMPANY_PHONE}）。`
)
const copiedInquiry = ref(false)

const contactNameRef = ref<HTMLInputElement | null>(null)
const phoneRef = ref<HTMLInputElement | null>(null)
const companyNameRef = ref<HTMLInputElement | null>(null)
const productInterestRef = ref<HTMLSelectElement | null>(null)
const requirementRef = ref<HTMLTextAreaElement | null>(null)

const isLoading = computed(() => status.value === 'loading')

const applyPrefill = (rawValue: string) => {
  const matched = matchIncomingProduct(rawValue)
  if (matched) {
    form.productInterest = matched
    prefilledLabel.value = matched
  }
}

const initialFromRoute = computed(() => {
  const q = route.query?.product
  if (Array.isArray(q)) return q[0] || ''
  return typeof q === 'string' ? q : ''
})

watch(
  [() => props.initialProduct, initialFromRoute],
  ([propVal, queryVal]) => {
    const incoming = propVal || queryVal
    if (incoming) {
      applyPrefill(incoming)
    }
  },
  { immediate: true }
)

const clearPrefill = () => {
  prefilledLabel.value = ''
  form.productInterest = ''
}

const onProductSelectChange = () => {
  if (form.productInterest !== prefilledLabel.value) {
    prefilledLabel.value = ''
  }
  clearFieldError('productInterest')
}

const clearFieldError = (field: InquiryFieldName) => {
  if (fieldErrors.value[field]) {
    const next = { ...fieldErrors.value }
    delete next[field]
    fieldErrors.value = next
  }
}

const validateSingleField = (field: InquiryFieldName) => {
  const { errors } = validateInquiryValues(form)
  if (errors[field]) {
    fieldErrors.value = { ...fieldErrors.value, [field]: errors[field] }
  } else {
    clearFieldError(field)
  }
}

const focusFirstErrorField = async (errors: InquiryFieldErrors) => {
  await nextTick()
  const order: Array<[InquiryFieldName, HTMLElement | null]> = [
    ['contactName', contactNameRef.value],
    ['phone', phoneRef.value],
    ['companyName', companyNameRef.value],
    ['productInterest', productInterestRef.value],
    ['requirement', requirementRef.value]
  ]

  for (const [key, el] of order) {
    if (errors[key] && el) {
      el.scrollIntoView?.({ behavior: 'smooth', block: 'center' })
      el.focus()
      break
    }
  }
}

const enterFallback = (title: string, detail: string) => {
  status.value = 'fallback'
  fallbackTitle.value = title
  fallbackMessage.value = detail
  copiedInquiry.value = false
}

const handleCopyInquiry = async () => {
  const text = formatInquiryCopyText(form)
  const ok = await copyToClipboard(text, '已复制完整询盘内容，可直接粘贴发送至 QQ 或企业微信 ✓')
  if (ok) {
    copiedInquiry.value = true
  }
}

const resetToNew = () => {
  status.value = 'default'
  fieldErrors.value = {}
  inquiryId.value = ''
  successMessage.value = ''
  copiedInquiry.value = false
  form.contactName = ''
  form.phone = ''
  form.companyName = ''
  form.requirement = ''
  form.website_hp = ''
  form.productInterest = prefilledLabel.value || ''
}

const handleSubmit = async () => {
  if (isLoading.value) return

  const validation = validateInquiryValues(form)
  if (!validation.valid) {
    fieldErrors.value = validation.errors
    await focusFirstErrorField(validation.errors)
    return
  }

  fieldErrors.value = {}
  status.value = 'loading'
  copiedInquiry.value = false

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  try {
    const endpoint = config.public.inquiryApiUrl || '/api/public/website-inquiry'
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        contactName: form.contactName.trim(),
        phone: normalizePhoneInput(form.phone),
        companyName: form.companyName.trim(),
        productInterest: form.productInterest.trim(),
        requirement: form.requirement.trim(),
        sourcePage: route.path || '/',
        website_hp: form.website_hp
      }),
      signal: controller.signal
    })

    let payload: Record<string, unknown> = {}
    try {
      payload = await response.json()
    } catch {
      payload = {}
    }

    if (response.ok) {
      status.value = 'success'
      inquiryId.value = typeof payload.inquiryId === 'string' ? payload.inquiryId : ''
      successMessage.value = typeof payload.message === 'string' ? payload.message : ''
      return
    }

    if (response.status === 400 && payload.fieldErrors && typeof payload.fieldErrors === 'object') {
      status.value = 'default'
      fieldErrors.value = payload.fieldErrors as InquiryFieldErrors
      await focusFirstErrorField(fieldErrors.value)
      return
    }

    if (response.status === 429) {
      const retrySec = typeof payload.retryAfterSec === 'number' ? payload.retryAfterSec : 60
      enterFallback(
        '提交过于频繁，请稍后再试或直接联系业务',
        `已完整保留您填写的内容（建议约 ${retrySec} 秒后再试）。急需报价请一键复制已填需求后直接致电或添加 QQ / 企微联系（座机 ${COMPANY_PHONE}）。`
      )
      return
    }

    if (response.status === 403) {
      enterFallback(
        '当前访问来源受限，在线通知暂未送达',
        `当前在线通知暂未送达，已为您完整保留全部输入内容，请一键复制需求后直接致电或添加 QQ / 企微联系（座机 ${COMPANY_PHONE}）。`
      )
      return
    }

    enterFallback(
      '当前在线通知服务暂不可用，消息暂未送达',
      `当前在线通知暂未送达，已为您完整保留全部输入内容，请一键复制需求后直接致电或添加 QQ / 企微联系（座机 ${COMPANY_PHONE}）。`
    )
  } catch (error: unknown) {
    const isAbort = error instanceof Error && error.name === 'AbortError'
    enterFallback(
      isAbort ? '请求超时（>8秒），在线通知暂未送达' : '网络波动或连接中断，在线通知暂未送达',
      `当前在线通知暂未送达，已为您完整保留全部输入内容，请一键复制需求后直接致电或添加 QQ / 企微联系（座机 ${COMPANY_PHONE}）。`
    )
  } finally {
    clearTimeout(timeoutId)
  }
}

defineExpose({
  form,
  status,
  fieldErrors,
  handleSubmit,
  handleCopyInquiry
})
</script>

<style scoped>
.form-panel {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  border-radius: var(--radius-md);
  padding: 28px;
  color: var(--ink-primary);
}

@media (max-width: 767px) {
  .form-panel {
    padding: 20px;
  }
}

.form-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 6px;
}

.form-title {
  font-size: 21px;
  font-weight: 700;
  color: var(--ink-primary);
  margin: 0;
}

.form-tag {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--brand-primary);
  background-color: var(--brand-tint);
  padding: 3px 8px;
  border-radius: var(--radius-xs);
}

.form-subtitle {
  font-size: 13.5px;
  color: var(--ink-secondary);
  margin: 0 0 18px;
}

.prefill-banner {
  background-color: var(--status-success-bg);
  border: 1px solid var(--status-success-border);
  color: var(--status-success);
  padding: 9px 12px;
  border-radius: var(--radius-sm);
  font-size: 13px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 16px;
}

.prefill-banner-text {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.prefill-chip {
  background-color: var(--status-success);
  color: #FFFFFF;
  font-size: 11px;
  font-weight: 600;
  padding: 2px 6px;
  border-radius: var(--radius-xs);
}

.prefill-clear {
  background: none;
  border: none;
  color: var(--status-success);
  font-size: 12px;
  text-decoration: underline;
  cursor: pointer;
  flex-shrink: 0;
}

.fallback-banner {
  background-color: var(--status-warning-bg);
  border: 1px solid var(--status-warning-border);
  color: var(--status-warning);
  padding: 16px;
  border-radius: var(--radius-md);
  margin-bottom: 18px;
}

.fallback-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14.5px;
  font-weight: 700;
  margin-bottom: 6px;
}

.fallback-desc {
  font-size: 13px;
  line-height: 1.6;
  color: #7A3206;
  margin: 0 0 12px;
}

.fallback-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.form-grid-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

@media (max-width: 639px) {
  .form-grid-2 {
    grid-template-columns: 1fr;
    gap: 0;
  }
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 16px;
}

.field label {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--ink-primary);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.req-star {
  color: var(--accent-signal);
  margin-left: 3px;
}

.field-opt,
.field-counter {
  font-size: 11.5px;
  color: var(--ink-muted);
  font-weight: 400;
}

.st-input,
.st-select,
.st-textarea {
  width: 100%;
  padding: 10px 12px;
  font-size: 14px;
  font-family: var(--font-sans);
  color: var(--ink-primary);
  background-color: #FFFFFF;
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-sm);
  outline: none;
  transition: border-color 150ms var(--ease-industrial), box-shadow 150ms var(--ease-industrial);
}

.st-input::placeholder,
.st-textarea::placeholder {
  color: var(--ink-muted);
}

.st-input:focus,
.st-select:focus,
.st-textarea:focus {
  border-color: var(--brand-primary);
  box-shadow: 0 0 0 2px rgba(15, 61, 62, 0.14);
}

.field.has-error .st-input,
.field.has-error .st-select,
.field.has-error .st-textarea {
  border-color: var(--status-error);
  background-color: var(--status-error-bg);
}

.field-error {
  font-size: 12.5px;
  color: var(--status-error);
  font-weight: 500;
}

.hp-field {
  position: absolute !important;
  left: -9999px !important;
  opacity: 0 !important;
  pointer-events: none !important;
  width: 0 !important;
  height: 0 !important;
}

.form-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.form-privacy {
  font-size: 12px;
  color: var(--ink-muted);
}

.btn-spinner {
  width: 15px;
  height: 15px;
  border: 2px solid rgba(255, 255, 255, 0.35);
  border-top-color: #FFFFFF;
  border-radius: 9999px;
  animation: shuntai-spin 0.7s linear infinite;
  display: inline-block;
}

@keyframes shuntai-spin {
  to {
    transform: rotate(360deg);
  }
}

.success-panel {
  background-color: var(--status-success-bg);
  border: 1px solid var(--status-success-border);
  border-radius: var(--radius-md);
  padding: 28px 22px;
  text-align: center;
}

.success-icon {
  width: 48px;
  height: 48px;
  border-radius: 9999px;
  background-color: var(--status-success);
  color: #FFFFFF;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 12px;
}

.success-title {
  font-size: 20px;
  font-weight: 700;
  color: #0F5132;
  margin: 0 0 8px;
}

.success-desc {
  font-size: 14px;
  color: var(--ink-secondary);
  max-width: 420px;
  margin: 0 auto 12px;
}

.success-id {
  font-size: 12px;
  color: var(--status-success);
  margin: 0 0 18px;
}

.success-wecom-wrap {
  max-width: 380px;
  margin: 0 auto 20px;
  text-align: left;
}
</style>
