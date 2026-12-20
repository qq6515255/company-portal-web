<template>
  <div>
    <!-- 1. ARCHITECTURAL DEEP PINE-SLATE HERO + STEEL MIST TRUST STRIP -->
    <section class="hero-section industrial-hero-bg">
      <div class="shuntai-container">
        <div class="hero-grid">
          <div>
            <div class="hero-eyebrow mono-num">
              <span class="hero-eyebrow-dot" aria-hidden="true" />
              始于 {{ FOUNDED_YEAR }} · {{ COMPANY_FULL_NAME }}
            </div>
            <h1 class="hero-title">
              30 年工业包装源头工厂<br>
              <span>5 大防护体系</span>直供定制
            </h1>
            <p class="hero-sub">
              {{ COMPANY_FULL_NAME }}专业生产珍珠棉、泡沫棉、透明胶、双面胶、海绵胶、打包带、保护膜、制袋等包装材料。从源头把控品质，{{ SERVICE_REGION }}。
            </p>
            <div class="hero-ctas">
              <a href="#home-inquiry" class="st-btn st-btn-signal st-btn-lg">
                预约打样 / 获取报价
              </a>
              <NuxtLink to="/products" class="st-btn st-btn-ghost-dark st-btn-lg">
                浏览全部产品
              </NuxtLink>
              <a href="#location" class="st-btn st-btn-ghost-dark st-btn-lg">
                参观工厂
              </a>
            </div>
          </div>

          <figure class="hero-visual-frame">
            <div class="hero-visual-media st-img-frame">
              <img
                :src="heroImage"
                :alt="HERO_FACTORY_IMAGE_META.alt"
                :width="HERO_FACTORY_IMAGE_META.width"
                :height="HERO_FACTORY_IMAGE_META.height"
                fetchpriority="high"
                loading="eager"
                decoding="async"
                class="hero-visual-img"
              >
            </div>
            <figcaption class="hero-caption-bar">
              <div class="hero-caption-copy">
                <div class="hero-caption-title font-600">珠海金湾三期厂区 · 实景厂房与源头定制中心</div>
                <div class="mono-num hero-caption-sub">ZH · JINWAN PLANT III · {{ BRAND_EN }}</div>
              </div>
              <span class="hero-est-tag mono-num">EST. {{ FOUNDED_YEAR }}</span>
            </figcaption>
          </figure>
        </div>
      </div>

      <!-- Trust Strip directly anchored under Hero -->
      <div class="trust-strip">
        <div class="shuntai-container">
          <div class="trust-grid">
            <div class="trust-item">
              <div class="trust-num mono-num">1996<em>年</em></div>
              <div class="trust-label">珠海建厂 · 30 年制造积淀</div>
            </div>
            <div class="trust-item">
              <div class="trust-num mono-num">500<em>+</em></div>
              <div class="trust-label">珠三角稳定合作工业企业</div>
            </div>
            <div class="trust-item">
              <div class="trust-num mono-num">5 大类 · 50<em>+</em></div>
              <div class="trust-label">15 款核心品 · 50+ 常用定制规格</div>
            </div>
            <div class="trust-item">
              <div class="trust-num mono-num">30<em>分钟</em></div>
              <div class="trust-label">工作日企微 / 电话快速响应</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. FIVE CORE PRODUCT MATRIX (2+3 ASYMMETRIC BENTO ON STEEL MIST) -->
    <section class="shuntai-section matrix-section">
      <div class="shuntai-container">
        <div class="sec-head">
          <div>
            <h2 class="sec-title">5 大核心防护包装产品矩阵</h2>
            <p class="sec-desc">全线 15 款工业标准品与来图定制规格，点击任一单品直查材质参数或进入分类筛选对比。</p>
          </div>
          <NuxtLink to="/products" class="st-btn st-btn-outline">
            查看全部 15 款产品 →
          </NuxtLink>
        </div>

        <div class="bento-5-top">
          <!-- Category 01: Hero Media Split Card -->
          <article v-if="cat0" class="cat-card cat-card-hero st-card-hover">
            <div class="cat-card-hero-body">
              <div>
                <div class="cat-head">
                  <span class="cat-index mono-num">{{ cat0.index }} / CATEGORY</span>
                  <span class="cat-code mono-num">{{ cat0.code }}</span>
                </div>
                <h3 class="cat-title">{{ cat0.id }}</h3>
                <p class="cat-summary">{{ cat0.summary }}</p>
                <div class="cat-chips">
                  <NuxtLink
                    v-for="item in getCategoryItems(cat0.id)"
                    :key="item.id"
                    :to="`/products/${item.id}`"
                    class="cat-chip"
                  >
                    {{ item.name }}
                    <span class="cat-chip-mat mono-num">{{ item.material }}</span>
                  </NuxtLink>
                </div>
              </div>
              <NuxtLink :to="{ path: '/products', query: { category: cat0.id } }" class="cat-foot">
                <span>进入「{{ cat0.id }}」查看全部 3 款规格</span>
                <span aria-hidden="true">→</span>
              </NuxtLink>
            </div>

            <NuxtLink to="/products/zhenzhumian" class="cat-card-hero-media st-img-frame">
              <img
                :src="heroCategoryImage"
                alt="珍珠棉 EPE 缓冲材料实景"
                width="1200"
                height="900"
                loading="lazy"
                class="w-full h-full object-cover block"
              >
              <span class="photo-tag mono-num">EPE 0.5–50mm · CNC 定制内衬</span>
            </NuxtLink>
          </article>

          <!-- Category 02: Deep Pine Anchor Card -->
          <article v-if="cat1" class="cat-card cat-card-dark industrial-dark-card-bg st-card-hover">
            <div>
              <div class="cat-head">
                <span class="cat-index mono-num">{{ cat1.index }} / CATEGORY</span>
                <span class="cat-code mono-num">{{ cat1.code }}</span>
              </div>
              <h3 class="cat-title">{{ cat1.id }}</h3>
              <p class="cat-summary">{{ cat1.summary }}</p>
              <div class="cat-chips">
                <NuxtLink
                  v-for="item in getCategoryItems(cat1.id)"
                  :key="item.id"
                  :to="`/products/${item.id}`"
                  class="cat-chip"
                >
                  {{ item.name }}
                  <span class="cat-chip-mat mono-num">{{ item.material }}</span>
                </NuxtLink>
              </div>
            </div>
            <NuxtLink :to="{ path: '/products', query: { category: cat1.id } }" class="cat-foot">
              <span>进入「{{ cat1.id }}」查看全部 3 款规格</span>
              <span aria-hidden="true">→</span>
            </NuxtLink>
          </article>
        </div>

        <!-- Bottom 3 Cards with Technical Spec Header Strips -->
        <div class="bento-5-bottom">
          <article
            v-for="cat in bottomCategories"
            :key="cat.id"
            class="cat-card st-card-hover"
          >
            <div>
              <div class="cat-spec-header">
                <span class="cat-index mono-num">{{ cat.index }} / {{ cat.code }}</span>
                <span class="cat-spec-highlight mono-num">{{ cat.highlightSpec }}</span>
              </div>
              <h3 class="cat-title">{{ cat.id }}</h3>
              <p class="cat-summary">{{ cat.summary }}</p>
              <div class="cat-chips">
                <NuxtLink
                  v-for="item in getCategoryItems(cat.id)"
                  :key="item.id"
                  :to="`/products/${item.id}`"
                  class="cat-chip"
                >
                  {{ item.name }}
                  <span class="cat-chip-mat mono-num">{{ item.material }}</span>
                </NuxtLink>
              </div>
            </div>
            <NuxtLink :to="{ path: '/products', query: { category: cat.id } }" class="cat-foot">
              <span>进入「{{ cat.id }}」查看全部 3 款规格</span>
              <span aria-hidden="true">→</span>
            </NuxtLink>
          </article>
        </div>
      </div>
    </section>

    <!-- 3. FOUR-STEP CUSTOM DELIVERY (DARK CHARCOAL ANCHOR BAND) -->
    <section class="shuntai-section dark-band industrial-grid-dark">
      <div class="shuntai-container">
        <div class="sec-head">
          <div>
            <div class="dark-band-kicker mono-num">CUSTOM MANUFACTURING WORKFLOW</div>
            <h2 class="sec-title sec-title--dark">4 步源头定制打样与交付流程</h2>
            <p class="sec-desc sec-desc--dark">清晰透明的工厂协作节点，打消 B2B 首次合作顾虑，支持先打样试包再量产。</p>
          </div>
          <a href="#home-inquiry" class="st-btn st-btn-signal">
            发起打样咨询
          </a>
        </div>

        <div class="steps-4-grid">
          <div v-for="item in customDeliverySteps" :key="item.step" class="step-card">
            <div class="step-num mono-num">
              {{ item.step }}
              <span>STEP</span>
            </div>
            <h3 class="step-title">{{ item.title }}</h3>
            <p class="step-desc">{{ item.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. FACTORY STRENGTH & SERVICE INDUSTRIES (7/5 BALANCED SPLIT) -->
    <section class="shuntai-section factory-section industrial-grid-light">
      <div class="shuntai-container">
        <div class="factory-split">
          <div class="factory-wall">
            <div class="factory-photo-main st-img-frame">
              <img
                :src="workshopScene.image"
                :alt="workshopScene.caption"
                :width="workshopScene.width"
                :height="workshopScene.height"
                loading="lazy"
                class="w-full h-full object-cover block"
              >
              <span class="photo-tag mono-num">{{ workshopScene.caption }}</span>
            </div>

            <div class="factory-photo-tile st-img-frame">
              <img
                :src="equipmentScene.image"
                :alt="equipmentScene.caption"
                :width="equipmentScene.width"
                :height="equipmentScene.height"
                loading="lazy"
                class="w-full h-full object-cover block"
              >
              <span class="photo-tag mono-num">{{ equipmentScene.title }}</span>
            </div>

            <div class="factory-photo-tile st-img-frame">
              <img
                :src="shippingScene.image"
                :alt="shippingScene.caption"
                :width="shippingScene.width"
                :height="shippingScene.height"
                loading="lazy"
                class="w-full h-full object-cover block"
              >
              <span class="photo-tag mono-num">{{ shippingScene.title }}</span>
            </div>
          </div>

          <div>
            <h2 class="sec-title mb-3.5">立足珠海金湾，稳定直供珠三角 6 大核心行业</h2>
            <p class="text-ink-secondary mb-4 leading-relaxed">
              {{ COMPANY_FULL_NAME }}成立于 {{ FOUNDED_YEAR }} 年，位于{{ COMPANY_ADDRESS }}，拥有标准化的生产车间和完善的检测设备。秉承“{{ COMPANY_PHILOSOPHY }}”的经营理念，为珠海、中山、江门等珠三角地区企业提供极具性价比的包装解决方案。
            </p>

            <div class="industry-grid">
              <div v-for="industry in serviceIndustries" :key="industry" class="industry-pill">
                <span class="industry-dot" aria-hidden="true" />
                <span>{{ industry }}</span>
              </div>
            </div>

            <div class="assurance-strip">
              <div class="assurance-item">
                <span class="assurance-title">来料与成品抽检</span>
                <span class="assurance-desc">严控厚度、密度、剥离力与 ESD 阻值实标交付。</span>
              </div>
              <div class="assurance-item">
                <span class="assurance-title">珠三角快捷直达</span>
                <span class="assurance-desc">珠海、中山、江门及周边工业区快速响应补货。</span>
              </div>
              <div class="assurance-item">
                <span class="assurance-title">全国物流稳定发运</span>
                <span class="assurance-desc">常规品安全库存常备，外省批量订单稳定发运。</span>
              </div>
            </div>

            <NuxtLink to="/about" class="st-btn st-btn-brand">
              深入了解顺泰源头工厂 →
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- 5. FEATURED SELECTION GUIDES (3 ARTICLES) -->
    <section class="shuntai-section guides-section">
      <div class="shuntai-container">
        <div class="sec-head">
          <div>
            <h2 class="sec-title">精选包装选型与降本指南</h2>
            <p class="sec-desc">写给采购与包装工程师的实用材质对照表，避开选型误区，降低货损与耗材支出。</p>
          </div>
          <NuxtLink to="/news" class="st-btn st-btn-outline">
            查看全部 5 篇指南 →
          </NuxtLink>
        </div>

        <div class="news-grid">
          <NuxtLink
            v-for="guide in featuredGuides"
            :key="guide.slug"
            :to="`/news/${guide.slug}`"
            class="news-card st-card-hover"
          >
            <div class="news-cover st-img-frame">
              <img
                :src="guide.cover"
                :alt="guide.title"
                :width="guide.width"
                :height="guide.height"
                loading="lazy"
                class="news-cover-img"
              >
              <span class="news-cover-tag">{{ guide.category }}</span>
              <span class="news-cover-code mono-num">{{ guide.code }}</span>
            </div>
            <div class="news-body">
              <div class="news-meta mono-num">{{ guide.date }} · {{ guide.readTime }}</div>
              <h3 class="news-title">{{ guide.title }}</h3>
              <p class="news-excerpt">{{ guide.summary }}</p>
            </div>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- 5.5 FACTORY LOCATION & FULL CONTACT INFO (#location, restored from 9c19afd) -->
    <section class="shuntai-section location-band">
      <div class="shuntai-container">
        <div class="sec-head">
          <div>
            <h2 class="sec-title">珠海金湾源头工厂位置与完整直联方式</h2>
            <p class="sec-desc">自有生产基地，成熟物流配送体系，欢迎珠三角企业客户预约现场验厂看样与洽谈合作。</p>
          </div>
          <NuxtLink to="/contact" class="st-btn st-btn-outline">
            查看完整联系与打样页 →
          </NuxtLink>
        </div>

        <div class="home-location-split">
          <LocationCard height="360px" />

          <div class="home-contact-card">
            <div class="home-contact-company">{{ COMPANY_FULL_NAME }}</div>
            <div class="home-contact-sub">{{ COMPANY_NAV_HINT }}</div>

            <div class="home-contact-list">
              <div class="home-contact-row">
                <span class="home-contact-label">工厂地址</span>
                <span class="home-contact-val">{{ COMPANY_ADDRESS }}（邮编 {{ COMPANY_POSTAL_CODE }}）</span>
              </div>
              <div class="home-contact-row">
                <span class="home-contact-label">服务热线</span>
                <a :href="`tel:${COMPANY_PHONE_TEL}`" class="home-contact-phone mono-num">{{ COMPANY_PHONE }}</a>
              </div>
              <div class="home-contact-row">
                <span class="home-contact-label">电子邮箱</span>
                <a :href="`mailto:${COMPANY_EMAIL}`" class="home-contact-val home-contact-link mono-num">{{ COMPANY_EMAIL }}</a>
              </div>
              <div class="home-contact-row">
                <span class="home-contact-label">QQ 客服</span>
                <div class="home-contact-qq">
                  <img :src="qqIconSrc" alt="QQ 客服" width="18" height="18" class="block">
                  <span class="mono-num font-700 text-ink-primary">{{ QQ_NUMBER }}</span>
                  <button
                    type="button"
                    class="st-btn st-btn-outline st-btn-sm home-copy-btn"
                    @click="copyToClipboard(QQ_NUMBER, `已复制客服 QQ：${QQ_NUMBER}`)"
                  >
                    复制 QQ
                  </button>
                </div>
              </div>
              <div class="home-contact-row">
                <span class="home-contact-label">营业时间</span>
                <span class="home-contact-val">{{ BUSINESS_HOURS }}</span>
              </div>
            </div>

            <div class="home-contact-actions">
              <a :href="`tel:${COMPANY_PHONE_TEL}`" class="st-btn st-btn-brand st-btn-sm">
                一键拨打座机
              </a>
              <NuxtLink to="/contact#inquiry" class="st-btn st-btn-signal st-btn-sm">
                在线获取报价
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 6. DIRECT CONVERSION SECTION (DEEP PINE DUAL-TONE BAND) -->
    <section class="shuntai-section industrial-conversion-bg conversion-band">
      <div class="shuntai-container">
        <div class="conversion-split">
          <div>
            <div class="conversion-kicker mono-num">DIRECT FACTORY INQUIRY</div>
            <h2 class="sec-title sec-title--dark mb-2.5">需要核算厂价或免费寄样？</h2>
            <p class="conversion-lead">
              直接联系顺泰企业微信或提交右侧需求单，{{ RESPONSE_PROMISE }}。
            </p>

            <WeComQrCard
              variant="dark"
              badge-text="推荐 · 企业微信直连"
              title="微信扫码直连顺泰业务"
              description="发送产品尺寸、材质或图纸，快速出报价单并安排寄样。"
              :show-form-link="false"
            />
          </div>

          <InquiryForm
            context-id="home"
            anchor-id="home-inquiry"
            class="conversion-form-elevation"
          />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useHead, useRuntimeConfig } from '#imports'
import { productCategories, useProducts } from '~/composables/useProducts'
import { useNews } from '~/composables/useNews'
import { useSeoPage } from '~/composables/useSeoPage'
import { useToast } from '~/composables/useToast'
import { resolvePublicAssetUrl } from '~/utils/publicAsset'
import {
  BRAND_EN,
  BRAND_LOGO_ONDARK,
  BUSINESS_HOURS,
  COMPANY_ADDRESS,
  COMPANY_COORDS,
  COMPANY_EMAIL,
  COMPANY_FULL_NAME,
  COMPANY_NAV_HINT,
  COMPANY_PHILOSOPHY,
  COMPANY_PHONE,
  COMPANY_PHONE_TEL,
  COMPANY_POSTAL_CODE,
  FOUNDED_YEAR,
  QQ_ICON_PATH,
  QQ_NUMBER,
  RESPONSE_PROMISE,
  SERVICE_REGION,
  SITE_ORIGIN
} from '~/utils/contactInfo'
import {
  HERO_FACTORY_IMAGE,
  HERO_FACTORY_IMAGE_META,
  customDeliverySteps,
  factoryScenes,
  serviceIndustries
} from '~/utils/factoryConfig'

const config = useRuntimeConfig()
const products = useProducts()
const allNews = useNews()
const { copyToClipboard } = useToast()

const qqIconSrc = computed(() =>
  resolvePublicAssetUrl(QQ_ICON_PATH, config.app.cdnURL)
)

useSeoPage({
  title: '珠海市顺泰包装材料有限公司 | 珠海 30 年工业包装源头工厂 · 珍珠棉/胶带/打包带/防护膜/定制制袋',
  description: '珠海市顺泰包装材料有限公司成立于1996年，位于广东省珠海市金湾区创业北路20号厂房(三期)，专注珍珠棉、泡沫棉、EVA泡棉、透明胶、双面胶、海绵胶、打包带、保护膜、制袋等包装材料生产直供，服务珠海、中山、江门等珠三角地区。',
  path: '/',
  ogImage: HERO_FACTORY_IMAGE
})

const heroImage = computed(() =>
  resolvePublicAssetUrl(HERO_FACTORY_IMAGE, config.app.cdnURL)
)

const heroCategoryImage = computed(() =>
  resolvePublicAssetUrl('/images/v2/products/zhenzhumian.webp', config.app.cdnURL)
)

const resolvedFactoryScenes = computed(() =>
  factoryScenes.map(scene => ({
    ...scene,
    image: resolvePublicAssetUrl(scene.image, config.app.cdnURL)
  }))
)

const workshopScene = computed(() => resolvedFactoryScenes.value[0]!)
const equipmentScene = computed(() => resolvedFactoryScenes.value[1]!)
const shippingScene = computed(() => resolvedFactoryScenes.value[3]!)

const cat0 = productCategories[0]
const cat1 = productCategories[1]
const bottomCategories = productCategories.slice(2, 5)

const getCategoryItems = (categoryId: string) =>
  products.value.filter(p => p.category === categoryId)

const featuredSlugs = ['epe-foam-guide', 'packaging-tape-comparison', 'packaging-cost-control']
const featuredGuides = computed(() =>
  featuredSlugs
    .map(slug => allNews.value.find(item => item.slug === slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))
)

const brandLogoUrl = `${SITE_ORIGIN}${BRAND_LOGO_ONDARK}`

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: COMPANY_FULL_NAME,
  alternateName: BRAND_EN,
  url: `${SITE_ORIGIN}/`,
  logo: brandLogoUrl,
  image: brandLogoUrl,
  telephone: COMPANY_PHONE,
  email: COMPANY_EMAIL,
  foundingDate: String(FOUNDED_YEAR)
}

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: COMPANY_FULL_NAME,
  alternateName: BRAND_EN,
  url: `${SITE_ORIGIN}/`,
  logo: brandLogoUrl,
  image: brandLogoUrl,
  telephone: COMPANY_PHONE,
  email: COMPANY_EMAIL,
  foundingDate: String(FOUNDED_YEAR),
  address: {
    '@type': 'PostalAddress',
    streetAddress: '金湾区创业北路20号厂房(三期)',
    addressLocality: '珠海市',
    addressRegion: '广东省',
    postalCode: COMPANY_POSTAL_CODE,
    addressCountry: 'CN'
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: COMPANY_COORDS.lat,
    longitude: COMPANY_COORDS.lng
  },
  areaServed: ['珠海', '中山', '江门', '珠三角', '全国'],
  openingHours: 'Mo-Sa 08:30-18:00',
  description: `${COMPANY_FULL_NAME}始于${FOUNDED_YEAR}年，位于${COMPANY_ADDRESS}，专注工业缓冲、粘接、捆扎、防护与定制制袋源头生产直供。`
}

useHead({
  link: [
    {
      rel: 'preload',
      as: 'image',
      href: heroImage,
      type: 'image/webp'
    }
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify(organizationSchema)
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify(localBusinessSchema)
    }
  ]
})
</script>

<style scoped>
/* Hero */
.hero-section {
  color: #FFFFFF;
  border-bottom: 1px solid #1E373B;
  padding-top: 40px;
  overflow: hidden;
}

@media (max-width: 767px) {
  .hero-section {
    padding-top: 20px;
  }
}

.hero-grid {
  display: grid;
  grid-template-columns: 1.06fr 0.94fr;
  gap: 44px;
  align-items: center;
  padding-bottom: 42px;
}

@media (max-width: 1023px) {
  .hero-grid {
    grid-template-columns: 1fr;
    gap: 18px;
    padding-bottom: 26px;
  }
}

.hero-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: #BCE3E3;
  background-color: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(188, 227, 227, 0.25);
  padding: 4px 10px;
  border-radius: var(--radius-xs);
  margin-bottom: 16px;
}

@media (max-width: 767px) {
  .hero-eyebrow {
    margin-bottom: 12px;
  }
}

.hero-eyebrow-dot {
  width: 6px;
  height: 6px;
  border-radius: 9999px;
  background-color: var(--accent-signal);
}

.hero-title {
  font-size: 44px;
  font-weight: 700;
  line-height: 1.18;
  letter-spacing: -0.02em;
  color: #FFFFFF;
  margin: 0 0 18px;
}

.hero-title span {
  color: #7FD1CE;
}

@media (max-width: 767px) {
  .hero-title {
    font-size: 28px;
    line-height: 1.22;
    margin-bottom: 12px;
  }
}

.hero-sub {
  font-size: 15.5px;
  color: #C5D4D8;
  line-height: 1.72;
  max-width: 520px;
  margin: 0 0 28px;
}

@media (max-width: 767px) {
  .hero-sub {
    font-size: 13.5px;
    line-height: 1.62;
    margin-bottom: 16px;
  }
}

.hero-ctas {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}

@media (max-width: 639px) {
  .hero-ctas {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
  }

  .hero-ctas > :first-child {
    grid-column: 1 / -1;
  }

  .hero-ctas .st-btn-lg {
    padding: 11px 14px;
    font-size: 14px;
  }
}

.hero-visual-frame {
  margin: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: var(--radius-md);
  border: 1px solid rgba(255, 255, 255, 0.16);
  background-color: #0B161A;
  box-shadow: 0 22px 48px -16px rgba(0, 0, 0, 0.55);
}

.hero-visual-media {
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 2;
  background-color: var(--bg-dark-anchor);
}

.hero-visual-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center bottom;
  display: block;
}

.hero-caption-bar {
  background-color: #0B161A;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  padding: 9px 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  color: #FFFFFF;
  font-size: 12.5px;
  line-height: 1.38;
}

.hero-caption-copy {
  min-width: 0;
}

.hero-caption-title {
  color: #F3F7F8;
}

.hero-caption-sub {
  font-size: 11px;
  color: #94A3B8;
  margin-top: 2px;
}

.hero-est-tag {
  background-color: rgba(217, 83, 30, 0.92);
  color: #FFFFFF;
  padding: 3px 8px;
  border-radius: var(--radius-xs);
  font-size: 11px;
  font-weight: 600;
  flex-shrink: 0;
}

@media (max-width: 639px) {
  .hero-caption-bar {
    padding: 9px 12px;
    font-size: 11.5px;
  }

  .hero-caption-sub {
    font-size: 10px;
  }
}

/* Trust Strip */
.trust-strip {
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  border-bottom: 1px solid #D0D9DF;
  background-color: var(--bg-steel-mist);
  color: var(--ink-primary);
}

.trust-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

@media (max-width: 767px) {
  .trust-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.trust-item {
  padding: 22px 24px;
  border-right: 1px solid #CDD6DC;
}

.trust-item:first-child {
  padding-left: 0;
}

.trust-item:last-child {
  border-right: none;
}

@media (max-width: 767px) {
  .trust-item {
    padding: 14px 12px;
    border-bottom: 1px solid #CDD6DC;
  }

  .trust-item:first-child {
    padding-left: 0;
  }

  .trust-item:nth-child(2n) {
    border-right: none;
  }

  .trust-item:nth-child(n + 3) {
    border-bottom: none;
  }
}

.trust-num {
  font-size: 28px;
  font-weight: 700;
  color: var(--ink-primary);
  line-height: 1.15;
  letter-spacing: -0.02em;
}

.trust-num em {
  font-style: normal;
  color: var(--accent-signal);
  font-size: 18px;
  margin-left: 2px;
}

@media (max-width: 767px) {
  .trust-num {
    font-size: 22px;
  }
}

.trust-label {
  font-size: 13px;
  color: var(--ink-secondary);
  margin-top: 5px;
  font-weight: 500;
}

/* Section Headers */
.sec-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 36px;
}

@media (max-width: 767px) {
  .sec-head {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
    margin-bottom: 24px;
  }
}

.sec-title {
  font-size: 32px;
  font-weight: 700;
  letter-spacing: -0.015em;
  line-height: 1.24;
  color: var(--ink-primary);
  margin: 0;
}

.sec-title--dark {
  color: #FFFFFF;
}

@media (max-width: 767px) {
  .sec-title {
    font-size: 23px;
  }
}

.sec-desc {
  font-size: 15px;
  color: var(--ink-secondary);
  margin: 8px 0 0;
  max-width: 600px;
}

.sec-desc--dark {
  color: #94A3B8;
}

/* 5-Category Matrix */
.matrix-section {
  background-color: var(--bg-matrix);
  border-bottom: 1px solid #D5DEE4;
}

.bento-5-top {
  display: grid;
  grid-template-columns: 1.28fr 0.72fr;
  gap: 20px;
  margin-bottom: 20px;
}

.bento-5-bottom {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

@media (max-width: 1023px) {
  .bento-5-top,
  .bento-5-bottom {
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .bento-5-top {
    margin-bottom: 14px;
  }
}

.cat-card {
  background-color: var(--bg-surface);
  border: 1px solid #D2DBE1;
  border-radius: var(--radius-md);
  padding: 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  overflow: hidden;
}

.cat-card-hero {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 0;
  padding: 0;
  border-color: #C4D2D8;
}

@media (max-width: 767px) {
  .cat-card-hero {
    grid-template-columns: 1fr;
  }
}

.cat-card-hero-body {
  padding: 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.cat-card-hero-media {
  position: relative;
  min-height: 220px;
  border-left: 1px solid var(--border-hairline);
  display: block;
}

@media (max-width: 767px) {
  .cat-card-hero-media {
    border-left: none;
    border-top: 1px solid var(--border-hairline);
    height: 190px;
    min-height: 190px;
  }
}

.cat-card-dark {
  border-color: #195254;
  color: #FFFFFF;
}

.cat-card-dark .cat-index {
  color: #F59E6E;
}

.cat-card-dark .cat-code {
  background-color: rgba(255, 255, 255, 0.12);
  color: #D7F0F0;
}

.cat-card-dark .cat-title {
  color: #FFFFFF;
}

.cat-card-dark .cat-summary {
  color: #B9D4D5;
}

.cat-card-dark .cat-chip {
  background-color: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.18);
  color: #FFFFFF;
}

.cat-card-dark .cat-chip-mat {
  color: #9ED0D1;
}

.cat-card-dark .cat-chip:hover {
  background-color: rgba(255, 255, 255, 0.2);
  border-color: #FFFFFF;
  color: #FFFFFF;
}

.cat-card-dark .cat-foot {
  border-top-color: rgba(255, 255, 255, 0.16);
  color: #8DE0DD;
}

.cat-card-dark .cat-foot:hover {
  color: #FFFFFF;
}

.cat-spec-header {
  margin: -24px -24px 16px -24px;
  padding: 13px 20px;
  background-color: #F1F5F7;
  border-bottom: 1px solid #DDE5EA;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.cat-spec-highlight {
  font-size: 12.5px;
  font-weight: 700;
  color: var(--brand-primary);
}

.cat-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
}

.cat-index {
  font-size: 12px;
  font-weight: 700;
  color: var(--accent-signal);
  letter-spacing: 0.06em;
}

.cat-code {
  font-size: 11px;
  font-weight: 600;
  color: var(--brand-primary);
  background-color: var(--brand-tint);
  padding: 3px 8px;
  border-radius: var(--radius-xs);
}

.cat-title {
  font-size: 20px;
  font-weight: 700;
  color: var(--ink-primary);
  margin: 0 0 6px;
}

.cat-summary {
  font-size: 13.5px;
  color: var(--ink-secondary);
  margin: 0 0 16px;
}

.cat-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 18px;
}

.cat-chip {
  font-size: 12.5px;
  font-weight: 500;
  padding: 5px 10px;
  background-color: var(--bg-canvas);
  border: 1px solid var(--border-hairline);
  border-radius: var(--radius-sm);
  color: var(--ink-primary);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  transition: all 150ms var(--ease-industrial);
}

.cat-chip:hover {
  border-color: var(--brand-primary);
  color: var(--brand-primary);
  background-color: #FFFFFF;
}

.cat-chip-mat {
  font-size: 11px;
  color: var(--ink-muted);
}

.cat-foot {
  padding-top: 14px;
  border-top: 1px solid var(--border-hairline);
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 13px;
  font-weight: 600;
  color: var(--brand-primary);
  text-decoration: none;
}

.cat-foot:hover {
  color: var(--accent-signal);
}

/* Dark 4-Step Band */
.dark-band {
  background-color: var(--bg-dark-anchor);
  color: #F8FAFC;
  border-top: 1px solid #26343C;
  border-bottom: 1px solid #26343C;
}

.dark-band-kicker {
  font-size: 11.5px;
  color: #F59E6E;
  letter-spacing: 0.12em;
  margin-bottom: 8px;
}

.steps-4-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px;
}

@media (max-width: 1023px) {
  .steps-4-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 639px) {
  .steps-4-grid {
    grid-template-columns: 1fr;
    gap: 14px;
  }
}

.step-card {
  background-color: var(--bg-dark-elevated);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: var(--radius-md);
  padding: 24px 20px;
}

.step-num {
  font-size: 28px;
  font-weight: 700;
  color: var(--accent-signal);
  line-height: 1;
  margin-bottom: 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.step-num span {
  font-size: 11px;
  color: #94A3B8;
  font-weight: 500;
  letter-spacing: 0.06em;
}

.step-title {
  font-size: 17px;
  font-weight: 600;
  color: #FFFFFF;
  margin: 0 0 8px;
}

.step-desc {
  font-size: 13.5px;
  color: #B4C2CC;
  line-height: 1.65;
  margin: 0;
}

/* Factory Section */
.factory-section {
  background-color: var(--bg-factory);
  border-bottom: 1px solid #D0DADF;
}

.factory-split {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 36px;
  align-items: start;
}

@media (max-width: 1023px) {
  .factory-split {
    grid-template-columns: 1fr;
    gap: 24px;
  }
}

.factory-wall {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.factory-photo-main {
  grid-column: span 2;
  position: relative;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-hairline);
  aspect-ratio: 16 / 9;
}

.factory-photo-tile {
  position: relative;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-hairline);
  aspect-ratio: 4 / 3;
}

.photo-tag {
  position: absolute;
  left: 10px;
  bottom: 10px;
  background-color: rgba(17, 24, 28, 0.84);
  color: #FFFFFF;
  font-size: 11px;
  font-weight: 500;
  padding: 4px 9px;
  border-radius: var(--radius-xs);
}

.industry-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin: 18px 0 20px;
}

.industry-pill {
  background-color: #FFFFFF;
  border: 1px solid var(--border-hairline);
  border-radius: var(--radius-sm);
  padding: 11px 13px;
  display: flex;
  align-items: center;
  gap: 9px;
  font-size: 13.5px;
  font-weight: 600;
  color: var(--ink-primary);
}

.industry-dot {
  width: 7px;
  height: 7px;
  background-color: var(--brand-primary);
  border-radius: 1px;
  flex-shrink: 0;
}

.assurance-strip {
  display: grid;
  gap: 8px;
  margin: 0 0 22px;
}

.assurance-item {
  background-color: #FFFFFF;
  border: 1px solid #CFD9DF;
  border-left: 3px solid var(--brand-primary);
  border-radius: var(--radius-sm);
  padding: 10px 14px;
  display: flex;
  align-items: baseline;
  gap: 10px;
  flex-wrap: wrap;
}

.assurance-title {
  font-size: 13px;
  font-weight: 700;
  color: var(--ink-primary);
  flex-shrink: 0;
}

.assurance-desc {
  font-size: 12.5px;
  color: var(--ink-secondary);
  line-height: 1.5;
}

/* Guides */
.guides-section {
  background-color: var(--bg-guides);
}

.news-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

@media (max-width: 1023px) {
  .news-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }
}

.news-card {
  background-color: #FFFFFF;
  border: 1px solid var(--border-hairline);
  border-radius: var(--radius-md);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  text-decoration: none;
  color: inherit;
}

.news-cover {
  aspect-ratio: 16 / 9;
  position: relative;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  color: #FFFFFF;
}

.news-cover-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.news-cover::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(11, 25, 28, 0.24) 0%, rgba(11, 25, 28, 0.14) 48%, rgba(11, 25, 28, 0.74) 100%);
  pointer-events: none;
}

.news-cover-tag,
.news-cover-code {
  position: relative;
  z-index: 2;
}

.news-cover-tag {
  align-self: flex-start;
  font-size: 11px;
  font-weight: 600;
  padding: 3px 8px;
  border-radius: var(--radius-xs);
  background-color: rgba(15, 43, 46, 0.86);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.news-cover-code {
  font-size: 11.5px;
  color: #E2F1F1;
  letter-spacing: 0.04em;
}

.news-body {
  padding: 18px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.news-meta {
  font-size: 11.5px;
  color: var(--ink-muted);
  margin-bottom: 8px;
}

.news-title {
  font-size: 16.5px;
  font-weight: 700;
  line-height: 1.45;
  color: var(--ink-primary);
  margin: 0 0 8px;
}

.news-excerpt {
  font-size: 13.5px;
  color: var(--ink-secondary);
  margin: 0;
  flex: 1;
}

/* Home Location Band */
.location-band {
  background-color: var(--bg-surface);
  border-top: 1px solid var(--border-hairline);
}

.home-location-split {
  display: grid;
  grid-template-columns: 1.25fr 0.75fr;
  gap: 24px;
  align-items: start;
}

@media (max-width: 1023px) {
  .home-location-split {
    grid-template-columns: 1fr;
    gap: 20px;
  }
}

.home-contact-card {
  background-color: var(--bg-canvas);
  border: 1px solid var(--border-hairline);
  border-top: 3px solid var(--brand-primary);
  border-radius: var(--radius-md);
  padding: 22px;
}

.home-contact-company {
  font-size: 18px;
  font-weight: 700;
  color: var(--ink-primary);
  line-height: 1.3;
}

.home-contact-sub {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--brand-primary);
  margin-top: 5px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--border-hairline);
}

.home-contact-list {
  display: grid;
  gap: 12px;
  margin-top: 14px;
}

.home-contact-row {
  display: grid;
  gap: 3px;
}

.home-contact-label {
  font-size: 11.5px;
  color: var(--ink-muted);
}

.home-contact-val {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--ink-primary);
  line-height: 1.5;
}

.home-contact-link {
  text-decoration: none;
}

.home-contact-link:hover {
  color: var(--brand-primary);
  text-decoration: underline;
}

.home-contact-phone {
  font-size: 18px;
  font-weight: 700;
  color: var(--brand-primary);
  text-decoration: none;
}

.home-contact-qq {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.home-copy-btn {
  padding: 4px 10px;
  font-size: 12px;
}

.home-contact-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 18px;
  padding-top: 16px;
  border-top: 1px solid var(--border-hairline);
}

/* Bottom Conversion Band */
.conversion-band {
  border-top: 1px solid #1E4447;
  color: #FFFFFF;
}

.conversion-split {
  display: grid;
  grid-template-columns: 0.85fr 1.15fr;
  gap: 32px;
  align-items: start;
}

@media (max-width: 1023px) {
  .conversion-split {
    grid-template-columns: 1fr;
    gap: 24px;
  }
}

.conversion-kicker {
  font-size: 11.5px;
  color: #8DE0DD;
  letter-spacing: 0.12em;
  margin-bottom: 8px;
}

.conversion-lead {
  color: #B9D0D3;
  margin: 0 0 22px;
  line-height: 1.7;
}

.conversion-form-elevation {
  box-shadow: 0 24px 52px -16px rgba(0, 0, 0, 0.45);
  border-color: rgba(255, 255, 255, 0.16);
}
</style>
