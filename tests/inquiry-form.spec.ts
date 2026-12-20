import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import InquiryForm from '~/components/InquiryForm.vue'
import WeComQrCard from '~/components/WeComQrCard.vue'
import {
  __resetMockRoute,
  __resetMockRuntimeConfig,
  __resetMockState,
  __setMockRoute
} from './mocks/nuxt-imports'
import { formatInquiryCopyText, validateInquiryValues } from '~/utils/inquiryValidation'

const NuxtLinkStub = {
  props: ['to'],
  template: '<a :href="typeof to === \'string\' ? to : to?.path"><slot /></a>'
}

function mountInquiryForm(props: Record<string, unknown> = {}) {
  return mount(InquiryForm, {
    props,
    global: {
      components: { WeComQrCard },
      stubs: { NuxtLink: NuxtLinkStub }
    }
  })
}

describe('InquiryForm 6-State Machine & Validation (AC-05 / AC-06 / AC-07)', () => {
  const originalFetch = globalThis.fetch

  beforeEach(() => {
    __resetMockRuntimeConfig()
    __resetMockRoute()
    __resetMockState()
    __setMockRoute({ path: '/contact', query: {} })
  })

  afterEach(() => {
    globalThis.fetch = originalFetch
    vi.restoreAllMocks()
  })

  it('validates China mobile numbers and area-code landlines accurately', () => {
    const mobileOk = validateInquiryValues({
      contactName: '陈工',
      phone: '13800138000',
      companyName: '珠海电子厂',
      productInterest: '防静电袋（ESD）',
      requirement: '需要 200x300mm 防静电屏蔽袋 5000 个，请报价并寄样。',
      website_hp: ''
    })
    expect(mobileOk.valid).toBe(true)

    const landlineOk = validateInquiryValues({
      contactName: '林经理',
      phone: '0756-8677810',
      companyName: '',
      productInterest: '',
      requirement: '定制 20mm 珍珠棉护角，首批 3000 套，请回电。',
      website_hp: ''
    })
    expect(landlineOk.valid).toBe(true)

    const invalid = validateInquiryValues({
      contactName: '陈',
      phone: '12345',
      companyName: '',
      productInterest: '',
      requirement: '太短',
      website_hp: ''
    })
    expect(invalid.valid).toBe(false)
    expect(invalid.errors.contactName).toBeTruthy()
    expect(invalid.errors.phone).toBeTruthy()
    expect(invalid.errors.requirement).toBeTruthy()
  })

  it('auto-prefills productInterest from route ?product= and shows prefill badge + hidden honeypot', () => {
    __setMockRoute({
      path: '/contact',
      query: { product: '防静电袋（ESD）' }
    })

    const wrapper = mountInquiryForm()
    expect(wrapper.find('.form-tag').text()).toBe('邮件+企微双通道 · 零丢单')
    expect(wrapper.find('.form-subtitle').text()).toContain(
      '实时直达顺泰业务团队（邮件与企微双通道提醒 · 工作日 30 分钟内响应）'
    )
    expect(wrapper.find('[data-testid="inquiry-prefill-badge"]').exists()).toBe(true)
    expect(wrapper.find('[data-testid="inquiry-prefill-badge"]').text()).toContain('已从产品页带入')
    expect((wrapper.find('select[name="productInterest"]').element as HTMLSelectElement).value).toBe(
      '防静电袋（ESD）'
    )

    // Hidden honeypot input
    const hp = wrapper.find('input[name="website_hp"]')
    expect(hp.exists()).toBe(true)
    expect(hp.attributes('tabindex')).toBe('-1')
    expect(hp.attributes('aria-hidden')).toBe('true')
  })

  it('locks submit button during loading and transitions to 200 success state', async () => {
    let resolveFetch!: (value: Response) => void
    const fetchMock = vi.fn(
      () =>
        new Promise<Response>((resolve) => {
          resolveFetch = resolve
        })
    )
    globalThis.fetch = fetchMock as unknown as typeof fetch

    const wrapper = mountInquiryForm({ initialProduct: '防静电袋（ESD）' })
    await wrapper.find('input[name="contactName"]').setValue('陈先生')
    await wrapper.find('input[name="phone"]').setValue('13800138000')
    await wrapper.find('textarea[name="requirement"]').setValue('需要防静电袋 200x300mm，首单 5000 个。')

    await wrapper.find('form').trigger('submit')
    await flushPromises()

    // Loading state prevents duplicate submit
    const btn = wrapper.find('[data-testid="inquiry-submit-btn"]')
    expect((btn.element as HTMLButtonElement).disabled).toBe(true)
    expect(btn.text()).toContain('正在发送至顺泰业务团队')

    await wrapper.find('form').trigger('submit')
    expect(fetchMock).toHaveBeenCalledTimes(1)

    // Verify request payload
    const [url, init] = fetchMock.mock.calls[0]!
    expect(url).toBe('/api/public/website-inquiry')
    const sentBody = JSON.parse(String(init?.body))
    expect(sentBody).toMatchObject({
      contactName: '陈先生',
      phone: '13800138000',
      productInterest: '防静电袋（ESD）',
      sourcePage: '/contact',
      website_hp: ''
    })

    // Resolve HTTP 200
    resolveFetch(
      new Response(
        JSON.stringify({
          ok: true,
          inquiryId: 'INQ-20261219-8F3A',
          message: '已收到您的询盘，工作日 30 分钟内业务人员将联系您'
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      )
    )
    await flushPromises()

    expect(wrapper.find('[data-testid="inquiry-success"]').exists()).toBe(true)
    expect(wrapper.find('.success-title').text()).toBe('询盘已实时直达顺泰业务团队')
    expect(wrapper.text()).toContain('30 分钟内')
    expect(wrapper.text()).toContain('INQ-20261219-8F3A')
  })

  it('uses default dual-channel response promise when 200 payload omits message', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          ok: true,
          inquiryId: 'INQ-20261220-0A1B'
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      )
    ) as unknown as typeof fetch

    const wrapper = mountInquiryForm()
    await wrapper.find('input[name="contactName"]').setValue('赵工')
    await wrapper.find('input[name="phone"]').setValue('13900139000')
    await wrapper.find('textarea[name="requirement"]').setValue('需要防静电珍珠棉卷材 20 卷，请提供报价。')

    await wrapper.find('form').trigger('submit')
    await flushPromises()

    expect(wrapper.find('[data-testid="inquiry-success"]').exists()).toBe(true)
    expect(wrapper.find('.success-title').text()).toBe('询盘已实时直达顺泰业务团队')
    expect(wrapper.find('.success-desc').text()).toContain(
      '工作日 30 分钟内，业务人员将通过电话、邮件或企微联系您'
    )
  })

  it('displays server 400 fieldErrors and keeps user inputs intact', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          statusCode: 400,
          code: 'VALIDATION_ERROR',
          fieldErrors: { phone: '请输入正确的 11 位手机号或带区号座机号' }
        }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      )
    ) as unknown as typeof fetch

    const wrapper = mountInquiryForm()
    await wrapper.find('input[name="contactName"]').setValue('林工')
    await wrapper.find('input[name="phone"]').setValue('13800138000')
    await wrapper.find('textarea[name="requirement"]').setValue('需要高密度珍珠棉内衬 500 套，请报价。')

    await wrapper.find('form').trigger('submit')
    await flushPromises()

    expect(wrapper.find('[data-testid="error-phone"]').text()).toContain('11 位手机号')
    expect((wrapper.find('input[name="contactName"]').element as HTMLInputElement).value).toBe('林工')
  })

  it.each([
    [
      '429 rate limited',
      () => Promise.resolve(new Response(JSON.stringify({ retryAfterSec: 60 }), { status: 429 })),
      '提交过于频繁，请稍后再试或直接联系业务',
      '建议约 60 秒后再试'
    ],
    [
      '503 channel unavailable',
      () => Promise.resolve(new Response(JSON.stringify({ code: 'NOTIFY_CHANNEL_UNAVAILABLE' }), { status: 503 })),
      '当前在线通知服务暂不可用，消息暂未送达',
      '当前在线通知暂未送达，已为您完整保留全部输入内容，请一键复制需求后直接致电或添加 QQ / 企微联系'
    ],
    [
      'timeout AbortError',
      () => Promise.reject(Object.assign(new Error('Aborted'), { name: 'AbortError' })),
      '请求超时（>8秒），在线通知暂未送达',
      '当前在线通知暂未送达，已为您完整保留全部输入内容，请一键复制需求后直接致电或添加 QQ / 企微联系'
    ],
    [
      'network offline',
      () => Promise.reject(new TypeError('Failed to fetch')),
      '网络波动或连接中断，在线通知暂未送达',
      '当前在线通知暂未送达，已为您完整保留全部输入内容，请一键复制需求后直接致电或添加 QQ / 企微联系'
    ]
  ])('preserves all inputs and enables one-click copy on %s', async (_label, fetchImpl, expectedTitle, expectedDetail) => {
    globalThis.fetch = vi.fn(fetchImpl) as unknown as typeof fetch

    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true
    })

    const wrapper = mountInquiryForm({ initialProduct: 'PET塑钢带（PET）' })
    await wrapper.find('input[name="contactName"]').setValue('王采购')
    await wrapper.find('input[name="phone"]').setValue('0756-8881234')
    await wrapper.find('input[name="companyName"]').setValue('江门五金机电有限公司')
    await wrapper.find('textarea[name="requirement"]').setValue('采购 16mm 绿色 PET 塑钢带 2 吨，请报价并寄样。')

    await wrapper.find('form').trigger('submit')
    await flushPromises()

    // Fallback banner visible & inputs preserved
    const fallback = wrapper.find('[data-testid="inquiry-fallback"]')
    expect(fallback.exists()).toBe(true)
    expect(fallback.text()).toContain(expectedTitle)
    expect(fallback.text()).toContain(expectedDetail)
    expect(fallback.text()).not.toContain('送达企微')
    expect((wrapper.find('input[name="contactName"]').element as HTMLInputElement).value).toBe('王采购')
    expect((wrapper.find('input[name="phone"]').element as HTMLInputElement).value).toBe('0756-8881234')
    expect((wrapper.find('input[name="companyName"]').element as HTMLInputElement).value).toBe('江门五金机电有限公司')
    expect((wrapper.find('textarea[name="requirement"]').element as HTMLTextAreaElement).value).toContain('2 吨')

    // One-click copy outputs complete text
    await wrapper.find('[data-testid="inquiry-copy-btn"]').trigger('click')
    await flushPromises()

    expect(writeText).toHaveBeenCalledTimes(1)
    const copiedText = writeText.mock.calls[0]![0]
    expect(copiedText).toBe(
      formatInquiryCopyText({
        contactName: '王采购',
        phone: '0756-8881234',
        companyName: '江门五金机电有限公司',
        productInterest: 'PET塑钢带（PET）',
        requirement: '采购 16mm 绿色 PET 塑钢带 2 吨，请报价并寄样。',
        website_hp: ''
      })
    )
    expect(copiedText).toContain('王采购')
    expect(copiedText).toContain('0756-8881234')
    expect(copiedText).toContain('PET塑钢带（PET）')
  })
})
