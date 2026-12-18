import { beforeEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import ProductsPage from '~/pages/products/index.vue'
import ProductCard from '~/components/ProductCard.vue'
import {
  __resetMockRoute,
  __resetMockRuntimeConfig,
  __setMockRoute,
  useRoute
} from './mocks/nuxt-imports'

const NuxtLinkStub = {
  props: ['to'],
  template: '<a :href="typeof to === \'string\' ? to : to?.path"><slot /></a>'
}

describe('Products Catalog Filter, Search & Empty State (F4)', () => {
  beforeEach(() => {
    __resetMockRuntimeConfig()
    __resetMockRoute()
    __setMockRoute({ path: '/products', query: {} })
  })

  it('filters by category and syncs URL query parameter', async () => {
    const wrapper = mount(ProductsPage, {
      global: {
        components: { ProductCard },
        stubs: { NuxtLink: NuxtLinkStub }
      }
    })

    expect(wrapper.find('[data-testid="products-count"]').text()).toContain('15 / 15')

    await wrapper.find('[data-testid="cat-tab-缓冲材料"]').trigger('click')
    expect(wrapper.find('[data-testid="products-count"]').text()).toContain('3 / 15')
    expect(useRoute().query.category).toBe('缓冲材料')
    expect(wrapper.text()).toContain('珍珠棉')
    expect(wrapper.text()).toContain('泡沫棉')
    expect(wrapper.text()).toContain('EVA泡棉')
  })

  it('initializes category from URL query ?category=', () => {
    __setMockRoute({ path: '/products', query: { category: '定制制袋' } })

    const wrapper = mount(ProductsPage, {
      global: {
        components: { ProductCard },
        stubs: { NuxtLink: NuxtLinkStub }
      }
    })

    expect(wrapper.find('[data-testid="products-count"]').text()).toContain('3 / 15')
    expect(wrapper.text()).toContain('防静电袋')
    expect(wrapper.text()).toContain('复合袋')
    expect(wrapper.text()).toContain('自立袋')
  })

  it('matches keywords by material code and renders empty state with reset action', async () => {
    const wrapper = mount(ProductsPage, {
      global: {
        components: { ProductCard },
        stubs: { NuxtLink: NuxtLinkStub }
      }
    })

    const searchInput = wrapper.find('[data-testid="products-search-input"]')
    await searchInput.setValue('ESD')
    expect(wrapper.find('[data-testid="products-count"]').text()).toContain('1 / 15')
    expect(wrapper.text()).toContain('防静电袋')

    // Trigger empty state
    await searchInput.setValue('不存在的航空木箱XYZ')
    expect(wrapper.find('[data-testid="products-empty-state"]').exists()).toBe(true)
    expect(wrapper.text()).toContain('EPE 珍珠棉')
    expect(wrapper.text()).toContain('PET 塑钢带')
    expect(wrapper.text()).toContain('ESD 防静电袋')

    // Reset restores all 15 products
    await wrapper.find('[data-testid="products-reset-btn"]').trigger('click')
    expect(wrapper.find('[data-testid="products-empty-state"]').exists()).toBe(false)
    expect(wrapper.find('[data-testid="products-count"]').text()).toContain('15 / 15')
  })
})
