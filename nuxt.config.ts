import { copyFileSync, existsSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

// https://nuxt.com/docs/api/configuration/nuxt-config
const SITE_ORIGIN = 'https://suntaizh.cn'

const normalizePrefix = (value: string) => value.replace(/^\/+|\/+$/g, '')

const appendPrefixIfNeeded = (baseURL: string, prefix: string) => {
  const normalizedBaseURL = baseURL.replace(/\/$/, '')
  const normalizedPrefix = normalizePrefix(prefix)

  if (!normalizedBaseURL || !normalizedPrefix) {
    return normalizedBaseURL
  }

  return normalizedBaseURL.endsWith(`/${normalizedPrefix}`)
    ? normalizedBaseURL
    : `${normalizedBaseURL}/${normalizedPrefix}`
}

const cdnPrefix = process.env.NUXT_APP_CDN_PREFIX || process.env.OSS_PREFIX || ''
const cdnURL = appendPrefixIfNeeded(process.env.NUXT_APP_CDN_URL || '', cdnPrefix)
const publicAsset = (path: string) => (cdnURL ? `${cdnURL}${path}` : path)

const PRODUCT_SLUGS = [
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
] as const

const PUBLISHED_NEWS_SLUGS = [
  'epe-foam-guide',
  'packaging-tape-comparison',
  'green-packaging-trend',
  'packaging-cost-control',
  'pe-film-guide'
] as const

const SITEMAP_ROUTES: Array<{ path: string; changefreq: string; priority: string }> = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/products', changefreq: 'weekly', priority: '0.9' },
  { path: '/about', changefreq: 'monthly', priority: '0.8' },
  { path: '/news', changefreq: 'weekly', priority: '0.8' },
  { path: '/contact', changefreq: 'monthly', priority: '0.9' },
  ...PRODUCT_SLUGS.map(slug => ({
    path: `/products/${slug}`,
    changefreq: 'monthly',
    priority: '0.8'
  })),
  ...PUBLISHED_NEWS_SLUGS.map(slug => ({
    path: `/news/${slug}`,
    changefreq: 'monthly',
    priority: '0.7'
  }))
]

const buildSitemapXml = () => {
  const lastmod = new Date().toISOString().slice(0, 10)
  const urls = SITEMAP_ROUTES.map(({ path, changefreq, priority }) => {
    const loc = path === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${path}`
    return [
      '  <url>',
      `    <loc>${loc}</loc>`,
      `    <lastmod>${lastmod}</lastmod>`,
      `    <changefreq>${changefreq}</changefreq>`,
      `    <priority>${priority}</priority>`,
      '  </url>'
    ].join('\n')
  }).join('\n')

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    '</urlset>',
    ''
  ].join('\n')
}

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },

  modules: ['@unocss/nuxt'],

  css: [
    '@unocss/reset/tailwind.css',
    '~/assets/css/tokens.css'
  ],

  ssr: true,

  runtimeConfig: {
    public: {
      inquiryApiUrl: process.env.NUXT_PUBLIC_INQUIRY_API_URL || '/api/public/website-inquiry',
      wecomQrUrl: process.env.NUXT_PUBLIC_WECOM_QR_URL || '',
      amapApiKey: process.env.NUXT_PUBLIC_AMAP_API_KEY || process.env.AMAP_API_KEY || '',
      amapSecurityJsCode:
        process.env.NUXT_PUBLIC_AMAP_SECURITY_JS_CODE || process.env.AMAP_SECURITY_JS_CODE || '',
      siteOrigin: SITE_ORIGIN
    }
  },

  app: {
    cdnURL,
    head: {
      htmlAttrs: {
        lang: 'zh-CN'
      },
      title: '珠海市顺泰包装材料有限公司 | 珠海 30 年工业包装源头工厂 · 珍珠棉/胶带/打包带/防护膜/定制制袋',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: '珠海市顺泰包装材料有限公司始于1996年，专注珍珠棉、泡沫棉、EVA泡棉、工业胶带、PP/PET打包带、缠绕膜、PE保护膜、海绵胶条及复合/防静电袋源头生产直供，立足珠海金湾快速直达珠三角。'
        },
        {
          name: 'keywords',
          content: '珠海包装材料,珍珠棉厂家,EPE珍珠棉,EVA泡棉,BOPP透明胶带,PET塑钢带,PE保护膜,防静电袋,珠海金湾包装工厂,顺泰包装'
        },
        { name: 'author', content: '珠海市顺泰包装材料有限公司' },
        { name: 'baidu-site-verification', content: 'codeva-OciJm5N9YH' },
        { property: 'og:type', content: 'website' },
        { property: 'og:locale', content: 'zh_CN' },
        { property: 'og:site_name', content: '珠海市顺泰包装材料有限公司' },
        { name: 'twitter:card', content: 'summary_large_image' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: publicAsset('/favicon.ico?v=20261220') },
        { rel: 'shortcut icon', type: 'image/x-icon', href: publicAsset('/favicon.ico?v=20261220') },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: publicAsset('/favicon-32x32.png?v=20261220') },
        { rel: 'apple-touch-icon', sizes: '180x180', href: publicAsset('/apple-touch-icon.png?v=20261220') },
        { rel: 'sitemap', type: 'application/xml', title: 'Sitemap', href: '/sitemap.xml' }
      ]
    }
  },

  unocss: {},

  nitro: {
    preset: 'static',
    prerender: {
      crawlLinks: false,
      routes: [
        ...SITEMAP_ROUTES.map(r => r.path),
        '/404'
      ]
    }
  },

  hooks: {
    'nitro:init'(nitro) {
      nitro.hooks.hook('prerender:done', () => {
        const publicDir = nitro.options.output.publicDir
        writeFileSync(join(publicDir, 'sitemap.xml'), buildSitemapXml(), 'utf-8')

        const rendered404Index = join(publicDir, '404', 'index.html')
        const target404Html = join(publicDir, '404.html')
        if (existsSync(rendered404Index)) {
          copyFileSync(rendered404Index, target404Html)
        }
      })
    }
  }
})
