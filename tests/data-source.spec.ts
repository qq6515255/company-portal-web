import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { beforeEach, describe, expect, it } from 'vitest'
import {
  __resetMockRuntimeConfig,
  __setMockRuntimeConfig
} from './mocks/nuxt-imports'
import {
  getProductById,
  getProductsByCategory,
  getRelatedProducts,
  productDefinitions,
  useProducts
} from '~/composables/useProducts'
import {
  getNewsByCategory,
  getNewsBySlug,
  newsDefinitions,
  newsItems,
  useNews
} from '~/composables/useNews'
import {
  AMAP_NAV_URL,
  BAIDU_MAP_NAV_URL,
  BAIDU_SITE_VERIFICATION,
  BRAND_EN,
  BUSINESS_HOURS,
  COMPANY_ADDRESS,
  COMPANY_COORDS,
  ICP_NUMBER,
  RESPONSE_PROMISE,
  SITE_ORIGIN
} from '~/utils/contactInfo'
import {
  certificates,
  companyMilestones,
  factoryScenes,
  HERO_WAREHOUSE_IMAGE,
  verifiedMetrics
} from '~/utils/factoryConfig'
import { resolvePublicAssetUrl } from '~/utils/publicAsset'

const PUBLIC_ROOT = resolve(process.cwd(), 'public')

const LEGACY_PRODUCT_SLUGS = [
  'zhenzhumian',
  'paomomian',
  'eva-paomian',
  'touming-jiaodai',
  'shuangmian-jiaodai',
  'meiwenzhi-jiaodai',
  'pp-dabaodai',
  'pet-sugangdai',
  'chanraomo',
  'pe-baohumo',
  'haimian-jiaotiao',
  'qipao-mo',
  'fuhedai',
  'zilidai',
  'fangjingdian-dai'
]

describe('Single Source of Truth & Asset Integrity (F1)', () => {
  beforeEach(() => {
    __resetMockRuntimeConfig()
  })

  it('preserves all 15 legacy product slugs and maps each to an existing v2 WebP asset', () => {
    expect(productDefinitions).toHaveLength(15)
    expect(productDefinitions.map(p => p.id)).toEqual(LEGACY_PRODUCT_SLUGS)

    for (const product of productDefinitions) {
      expect(product.image).toBe(`/images/v2/products/${product.id}.webp`)
      const diskPath = resolve(PUBLIC_ROOT, product.image.replace(/^\//, ''))
      expect(existsSync(diskPath), `Missing product asset ${product.image}`).toBe(true)
    }

    // Verify corrected #2/#3 and #7/#8 mappings
    const paomomian = productDefinitions.find(p => p.id === 'paomomian')!
    const eva = productDefinitions.find(p => p.id === 'eva-paomian')!
    expect(paomomian.material).toContain('EPS')
    expect(paomomian.image).toBe('/images/v2/products/paomomian.webp')
    expect(eva.material).toBe('EVA')
    expect(eva.image).toBe('/images/v2/products/eva-paomian.webp')

    const pp = productDefinitions.find(p => p.id === 'pp-dabaodai')!
    const pet = productDefinitions.find(p => p.id === 'pet-sugangdai')!
    expect(pp.material).toBe('PP')
    expect(pp.image).toBe('/images/v2/products/pp-dabaodai.webp')
    expect(pet.material).toBe('PET')
    expect(pet.image).toBe('/images/v2/products/pet-sugangdai.webp')
  })

  it('resolves cdnURL consistently across all product accessors', () => {
    const cdn = 'https://cdn.suntaizh.cn/company-portal-v2'
    __setMockRuntimeConfig({ app: { cdnURL: cdn } })

    const all = useProducts().value
    expect(all).toHaveLength(15)
    for (const p of all) {
      expect(p.image).toBe(`${cdn}/images/v2/products/${p.id}.webp`)
    }

    const single = getProductById('fangjingdian-dai')
    expect(single?.image).toBe(`${cdn}/images/v2/products/fangjingdian-dai.webp`)

    const byCat = getProductsByCategory('缓冲材料')
    expect(byCat).toHaveLength(3)
    expect(byCat.every(p => p.image.startsWith(`${cdn}/images/v2/products/`))).toBe(true)

    const related = getRelatedProducts('zhenzhumian', 3)
    expect(related).toHaveLength(3)
    expect(related.every(p => p.id !== 'zhenzhumian')).toBe(true)
    expect(related.every(p => p.image.startsWith(`${cdn}/images/v2/products/`))).toBe(true)
  })

  it('publishes exactly 5 guides, hides company-expansion by default, and resolves cover assets', () => {
    const hidden = newsDefinitions.find(n => n.slug === 'company-expansion')
    expect(hidden).toBeDefined()
    expect(hidden?.published).toBe(false)

    expect(newsItems).toHaveLength(5)
    expect(newsItems.some(n => n.slug === 'company-expansion')).toBe(false)
    expect(getNewsBySlug('company-expansion')).toBeUndefined()

    const cdn = 'https://cdn.suntaizh.cn/company-portal-v2'
    __setMockRuntimeConfig({ app: { cdnURL: cdn } })

    const resolvedList = useNews().value
    expect(resolvedList).toHaveLength(5)
    for (const item of resolvedList) {
      expect(item.cover).toBe(`${cdn}/images/v2/news/${item.slug}.webp`)
      const diskPath = resolve(PUBLIC_ROOT, `images/v2/news/${item.slug}.webp`)
      expect(existsSync(diskPath), `Missing news asset ${item.slug}`).toBe(true)
    }

    expect(getNewsBySlug('epe-foam-guide')?.cover).toBe(`${cdn}/images/v2/news/epe-foam-guide.webp`)
    expect(getNewsByCategory('产品对比')).toHaveLength(1)
  })

  it('enforces verified contact info, coordinates, factory assets, and typo-free milestones', () => {
    expect(SITE_ORIGIN).toBe('https://suntaizh.cn')
    expect(BRAND_EN).toBe('SHUNTAI PACKAGING')
    expect(COMPANY_COORDS).toEqual({ lng: 113.282937, lat: 22.096994 })
    expect(BUSINESS_HOURS).toBe('周一至周六 08:30 - 18:00')
    expect(RESPONSE_PROMISE).toBe('工作日 30 分钟内企微/电话响应')
    expect(ICP_NUMBER).toBe('粤ICP备2026038180号-1')
    expect(BAIDU_SITE_VERIFICATION).toBe('codeva-OciJm5N9YH')
    expect(COMPANY_ADDRESS).toContain('创业北路20号厂房（三期）')
    expect(AMAP_NAV_URL).toContain(`position=${COMPANY_COORDS.lng},${COMPANY_COORDS.lat}`)
    expect(BAIDU_MAP_NAV_URL).toContain(`location=${COMPANY_COORDS.lat},${COMPANY_COORDS.lng}`)
    expect(BAIDU_MAP_NAV_URL).toContain('&coord_type=gcj02')

    // Typo fixed: 更换厂房 (never 更换产房)
    const timelineText = companyMilestones.map(m => `${m.year} ${m.title} ${m.description}`).join(' ')
    expect(timelineText).toContain('更换厂房')
    expect(timelineText).not.toContain('更换产房')

    // Optional unverified sections default to empty
    expect(verifiedMetrics).toEqual([])
    expect(certificates).toEqual([])

    // All 5 factory WebPs exist
    expect(existsSync(resolve(PUBLIC_ROOT, HERO_WAREHOUSE_IMAGE.replace(/^\//, '')))).toBe(true)
    expect(factoryScenes).toHaveLength(4)
    for (const scene of factoryScenes) {
      expect(existsSync(resolve(PUBLIC_ROOT, scene.image.replace(/^\//, '')))).toBe(true)
    }

    // resolvePublicAssetUrl edge cases
    expect(resolvePublicAssetUrl('/images/v2/a.webp', 'https://cdn.suntaizh.cn/v2/')).toBe(
      'https://cdn.suntaizh.cn/v2/images/v2/a.webp'
    )
    expect(resolvePublicAssetUrl('https://example.com/a.webp', 'https://cdn.suntaizh.cn/v2')).toBe(
      'https://example.com/a.webp'
    )
  })
})
