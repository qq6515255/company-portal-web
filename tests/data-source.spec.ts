import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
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
  COMPANY_EMAIL,
  COMPANY_FULL_NAME,
  COMPANY_INTRO_PARAGRAPHS,
  COMPANY_NAV_HINT,
  COMPANY_PHILOSOPHY,
  COMPANY_PHONE,
  COMPANY_POSTAL_CODE,
  ICP_NUMBER,
  QQ_ICON_PATH,
  QQ_NUMBER,
  RESPONSE_PROMISE,
  SITE_ORIGIN
} from '~/utils/contactInfo'
import {
  certificates,
  companyMilestones,
  factoryScenes,
  HERO_FACTORY_IMAGE,
  HERO_FACTORY_IMAGE_META,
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
    expect(COMPANY_FULL_NAME).toBe('珠海市顺泰包装材料有限公司')
    expect(BRAND_EN).toBe('SHUNTAI PACKAGING')
    expect(COMPANY_PHONE).toBe('0756-8677810')
    expect(COMPANY_EMAIL).toBe('1322805852@qq.com')
    expect(QQ_NUMBER).toBe('1322805852')
    expect(COMPANY_POSTAL_CODE).toBe('519000')
    expect(COMPANY_NAV_HINT).toContain('珠海市顺泰包装')
    expect(COMPANY_PHILOSOPHY).toBe('质量第一、客户至上')
    expect(COMPANY_COORDS).toEqual({ lng: 113.282937, lat: 22.096994 })
    expect(BUSINESS_HOURS).toBe('周一至周六 08:30 - 18:00')
    expect(RESPONSE_PROMISE).toBe('工作日 30 分钟内企微/电话响应')
    expect(ICP_NUMBER).toBe('粤ICP备2026038180号-1')
    expect(BAIDU_SITE_VERIFICATION).toBe('codeva-OciJm5N9YH')
    expect(COMPANY_ADDRESS).toBe('广东省珠海市金湾区创业北路20号厂房(三期)')
    expect(AMAP_NAV_URL).toContain(`position=${COMPANY_COORDS.lng},${COMPANY_COORDS.lat}`)
    expect(BAIDU_MAP_NAV_URL).toContain(`location=${COMPANY_COORDS.lat},${COMPANY_COORDS.lng}`)
    expect(BAIDU_MAP_NAV_URL).toContain('&coord_type=gcj02')

    // Full legacy company intro & brand assets restored
    const introText = COMPANY_INTRO_PARAGRAPHS.join(' ')
    expect(introText).toContain('1996年')
    expect(introText).toContain('标准化的生产车间')
    expect(introText).toContain('完善的检测设备')
    expect(introText).toContain('珍珠棉、泡沫棉')
    expect(introText).toContain('透明胶、双面胶、海绵胶')
    expect(introText).toContain('打包带、保护膜')
    expect(introText).toContain('电子、家具、建材、食品、医药')
    expect(introText).toContain('质量第一、客户至上')
    expect(introText).toContain('珠海、中山、江门')

    expect(existsSync(resolve(PUBLIC_ROOT, 'favicon.ico'))).toBe(true)
    expect(existsSync(resolve(PUBLIC_ROOT, QQ_ICON_PATH.replace(/^\//, '')))).toBe(true)

    // Typo fixed: 更换厂房 (never 更换产房)
    const timelineText = companyMilestones.map(m => `${m.year} ${m.title} ${m.description}`).join(' ')
    expect(timelineText).toContain('更换厂房')
    expect(timelineText).not.toContain('更换产房')

    // Optional unverified sections default to empty
    expect(verifiedMetrics).toEqual([])
    expect(certificates).toEqual([])

    // All 5 factory WebPs exist (including new real factory facade hero banner)
    expect(HERO_FACTORY_IMAGE).toBe('/images/v2/factory/shuntai-plant-facade.webp')
    expect(HERO_WAREHOUSE_IMAGE).toBe(HERO_FACTORY_IMAGE)
    expect(HERO_FACTORY_IMAGE_META).toEqual({
      src: '/images/v2/factory/shuntai-plant-facade.webp',
      width: 1248,
      height: 832,
      alt: '珠海市顺泰包装材料有限公司珠海金湾三期厂区实景正立面'
    })
    expect(existsSync(resolve(PUBLIC_ROOT, HERO_FACTORY_IMAGE.replace(/^\//, '')))).toBe(true)
    expect(existsSync(resolve(PUBLIC_ROOT, 'images/v2/factory/hero-warehouse.webp'))).toBe(false)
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

  it('renders home hero with real factory facade WebP, non-occluding caption bar, and zero placeholder copy', () => {
    const appDir = resolve(process.cwd(), 'app')
    const indexVue = readFileSync(resolve(appDir, 'pages/index.vue'), 'utf-8')

    expect(indexVue).toContain('HERO_FACTORY_IMAGE')
    expect(indexVue).toContain('HERO_FACTORY_IMAGE_META')
    expect(indexVue).toContain('class="hero-caption-bar"')
    expect(indexVue).not.toContain('hero-caption-plate')
    expect(indexVue).not.toContain('hero-warehouse.webp')
    expect(indexVue).toContain('aspect-ratio: 3 / 2;')

    const walkFiles = (dir: string): string[] => {
      const files: string[] = []
      for (const entry of readdirSync(dir, { withFileTypes: true })) {
        const full = join(dir, entry.name)
        if (entry.isDirectory()) {
          files.push(...walkFiles(full))
        } else if (entry.isFile()) {
          files.push(full)
        }
      }
      return files
    }

    for (const file of walkFiles(appDir)) {
      const content = readFileSync(file, 'utf-8')
      expect(content, `Placeholder 换实拍 found in ${file}`).not.toMatch(/换实拍/)
      expect(content, `Placeholder 1:1 换 found in ${file}`).not.toMatch(/1:1\s*换/)
      expect(content, `Placeholder 支持随时 1:1 found in ${file}`).not.toContain('支持随时 1:1')
    }
  })
})
