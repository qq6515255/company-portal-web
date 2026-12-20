#!/usr/bin/env node
import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { extname, join, relative, resolve } from 'node:path'

const PUBLIC_DIR = resolve(process.cwd(), '.output/public')
const SITE_ORIGIN = 'https://suntaizh.cn'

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
]

const PUBLISHED_NEWS_SLUGS = [
  'epe-foam-guide',
  'packaging-tape-comparison',
  'green-packaging-trend',
  'packaging-cost-control',
  'pe-film-guide'
]

const VALID_ROUTES = [
  '/',
  '/products',
  '/about',
  '/news',
  '/contact',
  ...PRODUCT_SLUGS.map(s => `/products/${s}`),
  ...PUBLISHED_NEWS_SLUGS.map(s => `/news/${s}`)
]

const EXPECTED_WEBP_ASSETS = [
  ...PRODUCT_SLUGS.map(s => ({ path: `images/v2/products/${s}.webp`, maxKb: 250 })),
  ...PUBLISHED_NEWS_SLUGS.map(s => ({ path: `images/v2/news/${s}.webp`, maxKb: 150 })),
  { path: 'images/v2/factory/shuntai-plant-facade.webp', maxKb: 280 },
  { path: 'images/v2/factory/factory-workshop.webp', maxKb: 250 },
  { path: 'images/v2/factory/factory-equipment.webp', maxKb: 250 },
  { path: 'images/v2/factory/factory-storage.webp', maxKb: 250 },
  { path: 'images/v2/factory/factory-shipping.webp', maxKb: 250 }
]

const EXPECTED_BRAND_AND_ICON_ASSETS = [
  'images/v2/brand/shuntai-logo-transparent.png',
  'images/v2/brand/shuntai-logo-ondark.png',
  'favicon.ico',
  'favicon-32x32.png',
  'apple-touch-icon.png'
]

const FORBIDDEN_DEFAULT_NUXT_FAVICON_MD5 = '5c1028350a39fb9e5a9bfbe280326e28'

const FORBIDDEN_PATTERNS = [
  { label: 'pixabay.com', regex: /pixabay\.com/i },
  { label: 'fonts.googleapis.com', regex: /fonts\.googleapis\.com/i },
  { label: 'fonts.gstatic.com', regex: /fonts\.gstatic\.com/i },
  { label: 'transparenttextures.com', regex: /transparenttextures\.com/i },
  { label: 'supabase.co', regex: /supabase\.co/i },
  { label: 'YOUR_BAIDU_TONGJI_ID', regex: /YOUR_BAIDU_TONGJI_ID/ },
  { label: 'tencent://', regex: /tencent:\/\//i },
  { label: 'wpa.qq.com', regex: /wpa\.qq\.com/i },
  { label: 'aggregateRating', regex: /aggregateRating/ },
  { label: '更换产房', regex: /更换产房/ },
  { label: 'navigator.geolocation', regex: /navigator\.geolocation/ },
  { label: 'standalone SUNTAI', regex: /\bSUNTAI\b/i },
  { label: 'placeholder 换实拍', regex: /换实拍/ },
  { label: 'placeholder 1:1 换', regex: /1:1\s*换/ }
]

const TEXT_EXTENSIONS = new Set(['.html', '.js', '.mjs', '.css', '.xml', '.txt', '.json', '.svg'])

const failures = []

function fail(msg) {
  failures.push(msg)
}

function walkFiles(dir) {
  const results = []
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) {
      results.push(...walkFiles(full))
    } else if (entry.isFile()) {
      results.push(full)
    }
  }
  return results
}

function routeToHtmlPath(route) {
  if (route === '/') return join(PUBLIC_DIR, 'index.html')
  return join(PUBLIC_DIR, route.replace(/^\//, ''), 'index.html')
}

function expectedCanonical(route) {
  return route === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${route}`
}

if (!existsSync(PUBLIC_DIR)) {
  console.error(`[verify:build] Missing output directory: ${PUBLIC_DIR}`)
  process.exit(1)
}

// 1. Forbidden strings scan
const allFiles = walkFiles(PUBLIC_DIR)
let scannedTextFiles = 0
for (const file of allFiles) {
  const ext = extname(file).toLowerCase()
  if (!TEXT_EXTENSIONS.has(ext)) continue
  scannedTextFiles++
  const content = readFileSync(file, 'utf-8')
  const relPath = relative(PUBLIC_DIR, file)

  for (const { label, regex } of FORBIDDEN_PATTERNS) {
    if (regex.test(content)) {
      fail(`Forbidden token "${label}" found in ${relPath}`)
    }
  }
}

// 2. Verify all 25 WebP assets & size limits
for (const asset of EXPECTED_WEBP_ASSETS) {
  const fullPath = join(PUBLIC_DIR, asset.path)
  if (!existsSync(fullPath)) {
    fail(`Missing WebP asset: ${asset.path}`)
    continue
  }
  const sizeKb = statSync(fullPath).size / 1024
  if (sizeKb > asset.maxKb) {
    fail(`Asset ${asset.path} is ${sizeKb.toFixed(1)}KB, exceeding limit ${asset.maxKb}KB`)
  }
}

// 2.5 Verify official Shuntai brand logos & multi-size favicons (and non-default favicon MD5)
for (const assetPath of EXPECTED_BRAND_AND_ICON_ASSETS) {
  const fullPath = join(PUBLIC_DIR, assetPath)
  if (!existsSync(fullPath)) {
    fail(`Missing brand/icon asset: ${assetPath}`)
  }
}

const builtFaviconPath = join(PUBLIC_DIR, 'favicon.ico')
if (existsSync(builtFaviconPath)) {
  const faviconMd5 = createHash('md5').update(readFileSync(builtFaviconPath)).digest('hex')
  if (faviconMd5 === FORBIDDEN_DEFAULT_NUXT_FAVICON_MD5) {
    fail(`favicon.ico still matches legacy Nuxt default MD5 (${FORBIDDEN_DEFAULT_NUXT_FAVICON_MD5})`)
  }
}

// 3. Verify all 25 valid HTML pages + 404.html, and absence of company-expansion
for (const route of VALID_ROUTES) {
  const htmlPath = routeToHtmlPath(route)
  if (!existsSync(htmlPath)) {
    fail(`Missing prerendered HTML for route ${route}: ${relative(PUBLIC_DIR, htmlPath)}`)
  }
}

const html404Path = join(PUBLIC_DIR, '404.html')
if (!existsSync(html404Path)) {
  fail('Missing standalone 404.html in .output/public/404.html')
}

const unpublishedPath = join(PUBLIC_DIR, 'news/company-expansion')
if (existsSync(unpublishedPath)) {
  fail('Unpublished article /news/company-expansion must not be prerendered')
}

// 4. Verify sitemap.xml has exactly 25 https://suntaizh.cn URLs
const sitemapPath = join(PUBLIC_DIR, 'sitemap.xml')
if (!existsSync(sitemapPath)) {
  fail('Missing sitemap.xml in .output/public/sitemap.xml')
} else {
  const sitemapXml = readFileSync(sitemapPath, 'utf-8')
  const locMatches = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1])
  if (locMatches.length !== 25) {
    fail(`Expected exactly 25 URLs in sitemap.xml, found ${locMatches.length}`)
  }
  for (const loc of locMatches) {
    if (!loc.startsWith(SITE_ORIGIN)) {
      fail(`Sitemap URL does not use ${SITE_ORIGIN}: ${loc}`)
    }
    if (loc.includes('www.suntaizh.cn')) {
      fail(`Sitemap URL must not contain www.: ${loc}`)
    }
    if (loc.includes('/404')) {
      fail(`Sitemap must not contain /404: ${loc}`)
    }
    if (loc.includes('company-expansion')) {
      fail(`Sitemap must not contain company-expansion: ${loc}`)
    }
  }
  for (const route of VALID_ROUTES) {
    const expectedLoc = expectedCanonical(route)
    if (!locMatches.includes(expectedLoc)) {
      fail(`Sitemap missing expected URL: ${expectedLoc}`)
    }
  }
}

// 5. Verify dynamic canonical on every valid page + compliance checks on home page
for (const route of VALID_ROUTES) {
  const htmlPath = routeToHtmlPath(route)
  if (!existsSync(htmlPath)) continue
  const html = readFileSync(htmlPath, 'utf-8')
  const expected = expectedCanonical(route)
  const canonicalMatch = html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i)
    || html.match(/<link[^>]+href="([^"]+)"[^>]+rel="canonical"/i)

  if (!canonicalMatch) {
    fail(`Missing <link rel="canonical"> in route ${route}`)
  } else if (canonicalMatch[1] !== expected) {
    fail(`Wrong canonical in route ${route}: expected "${expected}", got "${canonicalMatch[1]}"`)
  }
}

const homeHtmlPath = routeToHtmlPath('/')
if (existsSync(homeHtmlPath)) {
  const homeHtml = readFileSync(homeHtmlPath, 'utf-8')
  if (!homeHtml.includes('codeva-OciJm5N9YH')) {
    fail('Home page missing baidu-site-verification codeva-OciJm5N9YH')
  }
  if (!homeHtml.includes('粤ICP备2026038180号-1')) {
    fail('Home page missing ICP record 粤ICP备2026038180号-1')
  }
  if (!homeHtml.includes('/favicon.ico?v=20261220')) {
    fail('Home page missing versioned favicon.ico?v=20261220 link')
  }
  if (!homeHtml.includes(`${SITE_ORIGIN}/images/v2/brand/shuntai-logo-ondark.png`)) {
    fail('Home page JSON-LD missing official Organization.logo URL')
  }
  if (!homeHtml.includes('/images/v2/factory/shuntai-plant-facade.webp')) {
    fail('Home page missing live factory facade hero image /images/v2/factory/shuntai-plant-facade.webp')
  }
  if (homeHtml.includes('hero-warehouse.webp')) {
    fail('Home page still references retired hero-warehouse.webp')
  }
}

if (failures.length > 0) {
  console.error(`\n[verify:build] FAILED with ${failures.length} error(s):\n`)
  for (const err of failures) {
    console.error(`  - ${err}`)
  }
  process.exit(1)
}

console.log(
  `[verify:build] PASSED: scanned ${scannedTextFiles} text files (0 forbidden tokens), ` +
  `verified ${EXPECTED_WEBP_ASSETS.length} WebP assets, ${EXPECTED_BRAND_AND_ICON_ASSETS.length} brand/icon assets, ` +
  `${VALID_ROUTES.length} canonical HTML routes, 404.html, sitemap.xml (25 URLs), ICP & Baidu verification.`
)
