import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import { mount } from '@vue/test-utils'
import WeComQrCard from '~/components/WeComQrCard.vue'
import {
  __resetMockRuntimeConfig,
  __setMockRuntimeConfig
} from './mocks/nuxt-imports'

const NuxtLinkStub = {
  props: ['to'],
  template: '<a :href="to"><slot /></a>'
}

describe('WeComQrCard Hot-Swap Slot (ADR-04 / AC-08)', () => {
  beforeEach(() => {
    __resetMockRuntimeConfig()
  })

  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('renders authentic channel guide without any fake QR image when wecomQrUrl is empty', () => {
    const wrapper = mount(WeComQrCard, {
      global: { stubs: { NuxtLink: NuxtLinkStub } }
    })

    expect(wrapper.find('[data-testid="wecom-channel-guide"]').exists()).toBe(true)
    expect(wrapper.findAll('img')).toHaveLength(0)
    expect(wrapper.text()).toContain('企微「联系我」专属通道')
    expect(wrapper.text()).toContain('0756-8677810')
    wrapper.unmount()
  })

  it('renders real QR <img> resolved with cdnURL when wecomQrUrl is configured', () => {
    __setMockRuntimeConfig({
      app: { cdnURL: 'https://cdn.suntaizh.cn/company-portal-v2' },
      public: { wecomQrUrl: '/images/wecom/contact-qrcode.png' }
    })

    const wrapper = mount(WeComQrCard, {
      global: { stubs: { NuxtLink: NuxtLinkStub } }
    })

    expect(wrapper.find('[data-testid="wecom-channel-guide"]').exists()).toBe(false)
    const img = wrapper.find('img')
    expect(img.exists()).toBe(true)
    expect(img.attributes('src')).toBe(
      'https://cdn.suntaizh.cn/company-portal-v2/images/wecom/contact-qrcode.png'
    )
    expect(wrapper.text()).toContain('长按识别')
    wrapper.unmount()
  })

  it('teleports enlarged lightbox to document.body and closes on Escape key', async () => {
    __setMockRuntimeConfig({
      app: { cdnURL: 'https://cdn.suntaizh.cn/company-portal-v2' },
      public: { wecomQrUrl: '/images/wecom/contact-qrcode.png' }
    })

    const host = document.createElement('div')
    document.body.appendChild(host)

    const wrapper = mount(WeComQrCard, {
      attachTo: host,
      global: { stubs: { NuxtLink: NuxtLinkStub } }
    })

    expect(document.body.querySelector('.wecom-lightbox')).toBeNull()

    await wrapper.find('.wecom-qr-box').trigger('click')
    await nextTick()

    const lightbox = document.body.querySelector('.wecom-lightbox')
    expect(lightbox).not.toBeNull()
    expect(lightbox?.parentElement).toBe(document.body)
    expect(wrapper.element.querySelector('.wecom-lightbox')).toBeNull()

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await nextTick()

    expect(document.body.querySelector('.wecom-lightbox')).toBeNull()
    wrapper.unmount()
  })
})
