import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import { mount } from '@vue/test-utils'
import AppHeader from '~/components/AppHeader.vue'
import AppFooter from '~/components/AppFooter.vue'
import LocationCard from '~/components/LocationCard.vue'
import MapEmbed from '~/components/MapEmbed.vue'
import WeComQrCard from '~/components/WeComQrCard.vue'
import {
  __resetMockRoute,
  __resetMockRuntimeConfig,
  __resetMockState,
  __setMockRuntimeConfig
} from './mocks/nuxt-imports'

const NuxtLinkStub = {
  props: ['to'],
  template: '<a :href="typeof to === \'string\' ? to : to?.path || \'#\'"><slot /></a>'
}

describe('Restored Brand Lockup, Complete Company Info & AMap Component', () => {
  beforeEach(() => {
    __resetMockRuntimeConfig()
    __resetMockRoute()
    __resetMockState()
  })

  afterEach(() => {
    delete (window as any).AMapLoader
    delete (window as any)._AMapSecurityConfig
  })

  it('renders full company name and QQ 1322805852 with /icon/QQ.svg in AppHeader without forbidden QQ links', () => {
    const wrapper = mount(AppHeader, {
      global: { stubs: { NuxtLink: NuxtLinkStub } }
    })

    const html = wrapper.html()
    expect(wrapper.text()).toContain('珠海市顺泰包装材料有限公司')
    expect(wrapper.text()).toContain('0756-8677810')
    expect(wrapper.text()).toContain('1322805852')
    expect(wrapper.find('img[src="/icon/QQ.svg"]').exists()).toBe(true)
    expect(html).not.toContain('tencent://')
    expect(html).not.toContain('wpa.qq.com')
    wrapper.unmount()
  })

  it('renders full company name, philosophy, address, postal code, nav hint, QQ and ICP in AppFooter', () => {
    const wrapper = mount(AppFooter, {
      global: {
        components: { WeComQrCard },
        stubs: { NuxtLink: NuxtLinkStub }
      }
    })

    const text = wrapper.text()
    expect(text).toContain('珠海市顺泰包装材料有限公司')
    expect(text).toContain('质量第一、客户至上')
    expect(text).toContain('0756-8677810')
    expect(text).toContain('1322805852@qq.com')
    expect(text).toContain('1322805852')
    expect(text).toContain('广东省珠海市金湾区创业北路20号厂房(三期)')
    expect(text).toContain('519000')
    expect(text).toContain('导航搜索“珠海市顺泰包装”即可到达')
    expect(text).toContain('粤ICP备2026038180号-1')
    expect(wrapper.find('img[src="/icon/QQ.svg"]').exists()).toBe(true)
    wrapper.unmount()
  })

  it('renders clean HTML/CSS fallback card (zero broken SVG) in LocationCard when AMap key is empty', async () => {
    const wrapper = mount(LocationCard, {
      global: {
        components: { MapEmbed },
        stubs: { NuxtLink: NuxtLinkStub }
      }
    })

    await nextTick()
    await nextTick()

    expect(wrapper.find('svg').exists()).toBe(false)
    expect(wrapper.find('[data-testid="map-fallback-card"]').exists()).toBe(true)
    const text = wrapper.text()
    expect(text).toContain('珠海市顺泰包装材料有限公司')
    expect(text).toContain('广东省珠海市金湾区创业北路20号厂房(三期)')
    expect(text).toContain('519000')
    expect(text).toContain('113.282937, 22.096994')
    expect(text).toContain('导航搜索“珠海市顺泰包装”即可到达')
    expect(text).toContain('高德地图导航')
    expect(text).toContain('百度地图导航')
    expect(text).toContain('一键复制地址')

    const baiduLink = wrapper.find('a[href*="api.map.baidu.com"]')
    expect(baiduLink.exists()).toBe(true)
    expect(baiduLink.attributes('href')).toContain('coord_type=gcj02')
    wrapper.unmount()
  })

  it('initializes interactive AMap 2.0 with calibrated coordinates and full company info when amapApiKey is set', async () => {
    __setMockRuntimeConfig({
      public: {
        amapApiKey: 'test-amap-key',
        amapSecurityJsCode: 'test-security-code'
      }
    })

    const addMock = vi.fn()
    const addControlMock = vi.fn()
    const destroyMock = vi.fn()
    const openInfoMock = vi.fn()
    const markerOnMock = vi.fn()
    let capturedInfoContent = ''
    let capturedMapOptions: Record<string, unknown> | null = null

    const MockAMap = {
      Map: vi.fn(function (_el: HTMLElement, options: Record<string, unknown>) {
        capturedMapOptions = options
        return {
          add: addMock,
          addControl: addControlMock,
          destroy: destroyMock
        }
      }),
      Marker: vi.fn(function () {
        return { on: markerOnMock }
      }),
      InfoWindow: vi.fn(function (opts: { content: string }) {
        capturedInfoContent = opts.content
        return { open: openInfoMock }
      }),
      LngLat: vi.fn(function (lng: number, lat: number) {
        return { lng, lat }
      }),
      Pixel: vi.fn(function (x: number, y: number) {
        return { x, y }
      }),
      Scale: vi.fn(function () {
        return {}
      }),
      ToolBar: vi.fn(function () {
        return {}
      })
    }

    ;(window as any).AMapLoader = {
      load: vi.fn().mockResolvedValue(MockAMap)
    }

    const wrapper = mount(MapEmbed)
    await nextTick()
    await nextTick()
    await Promise.resolve()
    await nextTick()

    expect((window as any)._AMapSecurityConfig).toEqual({
      securityJsCode: 'test-security-code'
    })
    expect((window as any).AMapLoader.load).toHaveBeenCalledWith(
      expect.objectContaining({
        key: 'test-amap-key',
        version: '2.0'
      })
    )
    expect(capturedMapOptions).toMatchObject({
      center: [113.282937, 22.096994],
      zoom: 16
    })
    expect(addMock).toHaveBeenCalledTimes(1)
    expect(openInfoMock).toHaveBeenCalledTimes(1)
    expect(capturedInfoContent).toContain('珠海市顺泰包装材料有限公司')
    expect(capturedInfoContent).toContain('广东省珠海市金湾区创业北路20号厂房(三期)')
    expect(capturedInfoContent).toContain('导航搜索“珠海市顺泰包装”即可到达')
    expect(wrapper.find('[data-testid="map-fallback-card"]').exists()).toBe(false)

    wrapper.unmount()
    expect(destroyMock).toHaveBeenCalledTimes(1)
  })
})
