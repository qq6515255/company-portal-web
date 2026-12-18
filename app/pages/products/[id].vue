<template>
  <div v-if="product">
    <section class="shuntai-section-tight">
      <div class="shuntai-container">
        <!-- Breadcrumb -->
        <nav class="breadcrumb" aria-label="面包屑导航">
          <NuxtLink to="/">首页</NuxtLink>
          <span>/</span>
          <NuxtLink to="/products">产品中心</NuxtLink>
          <span>/</span>
          <NuxtLink :to="{ path: '/products', query: { category: product.category } }">
            {{ product.category }}
          </NuxtLink>
          <span>/</span>
          <span class="text-ink-primary font-600">{{ product.name }}</span>
        </nav>

        <!-- Primary Detail Split -->
        <div class="detail-grid">
          <div class="detail-media-wrap st-img-frame">
            <img
              :src="product.image"
              :alt="`${product.name}（${product.material}）产品实拍`"
              :width="product.width"
              :height="product.height"
              loading="eager"
              class="w-full h-full object-cover block"
            >
            <span class="detail-cat-badge">{{ product.category }}</span>
            <span class="detail-mat-badge mono-num">{{ product.materialBadge }}</span>
          </div>

          <div>
            <div class="detail-meta-row">
              <span class="detail-cat-pill">{{ product.category }}</span>
              <span class="mono-num text-12px text-ink-muted">
                材质：{{ product.materialBadge }}
              </span>
            </div>

            <h1 class="detail-title">{{ product.name }}（{{ product.material }}）</h1>
            <p class="detail-lead">{{ product.detailDesc }}</p>

            <!-- 2x2 Core Spec Tiles -->
            <div class="spec-tiles-2x2">
              <div class="spec-tile">
                <div class="spec-tile-label">核心规格参数</div>
                <div class="spec-tile-val mono-num">{{ product.spec }}</div>
              </div>
              <div class="spec-tile">
                <div class="spec-tile-label">常规交付形态</div>
                <div class="spec-tile-val">{{ product.form }}</div>
              </div>
              <div class="spec-tile">
                <div class="spec-tile-label">支持定制项</div>
                <div class="spec-tile-val spec-tile-val--sm">{{ product.custom }}</div>
              </div>
              <div class="spec-tile">
                <div class="spec-tile-label">起订与打样说明</div>
                <div class="spec-tile-val spec-tile-val--sm">{{ product.moq }}</div>
              </div>
            </div>

            <h2 class="sub-label">核心产品优势</h2>
            <ul class="feature-list">
              <li v-for="feat in product.features" :key="feat">{{ feat }}</li>
            </ul>

            <h2 class="sub-label">典型应用行业</h2>
            <div class="app-tags">
              <span v-for="app in product.applications" :key="app" class="app-tag">{{ app }}</span>
            </div>

            <div class="detail-ctas">
              <button
                type="button"
                class="st-btn st-btn-signal st-btn-lg"
                @click="scrollToSampleForm"
              >
                预约打样 / 获取报价
              </button>
              <button
                type="button"
                class="st-btn st-btn-brand st-btn-lg"
                @click="openWecomModal"
              >
                企微直聊
              </button>
            </div>
          </div>
        </div>

        <!-- 4-Column Custom Capability Band -->
        <section class="custom-band">
          <h2 class="custom-band-title">顺泰源头厂定制能力说明</h2>
          <div class="custom-4-grid">
            <div class="custom-item">
              <h3>尺寸与厚度定制</h3>
              <p>按客户实装图纸精准分切、冲压模切与粘合成型，匹配异形工件定位需求。</p>
            </div>
            <div class="custom-item">
              <h3>防静电 / 耐温配方</h3>
              <p>提供电子厂 ESD 防静电、冷链耐低温及烘烤耐高温专项工业配方。</p>
            </div>
            <div class="custom-item">
              <h3>品牌印刷定制</h3>
              <p>胶带、打包带及复合/自立/防静电袋均支持印制企业 Logo 与警示标识。</p>
            </div>
            <div class="custom-item">
              <h3>先寄样再量产</h3>
              <p>支持先寄标准样片或按图切样测试装机防护与剥离力，确认后再排产。</p>
            </div>
          </div>
        </section>

        <!-- Related Real Product Cards (3 items) -->
        <section class="related-section">
          <div class="related-head">
            <h2>同类与高频搭配产品推荐</h2>
            <NuxtLink to="/products" class="related-all-link">
              查看全部 15 款 →
            </NuxtLink>
          </div>
          <div class="product-grid">
            <ProductCard
              v-for="item in relatedProducts"
              :key="item.id"
              :product="item"
            />
          </div>
        </section>

        <!-- Embedded Sample Inquiry Form -->
        <section class="embedded-inquiry-section">
          <div class="embedded-inquiry-split">
            <div>
              <div class="embedded-kicker mono-num">SAMPLE &amp; QUOTATION</div>
              <h2 class="embedded-title">
                针对「{{ product.name }}」预约免费打样或核算源头厂价
              </h2>
              <p class="embedded-desc">
                下方表单已自动为您带入当前产品（{{ productOptionLabel }}）。请补充所需尺寸、厚度与预估数量，{{ RESPONSE_PROMISE }}。
              </p>

              <WeComQrCard
                variant="default"
                badge-text="快速通道 · 企微直连"
                title="发图纸 / 尺寸照片给业务"
                description="工作日 30 分钟内核价并安排寄样。"
                :show-form-link="false"
              />
            </div>

            <InquiryForm
              :initial-product="productOptionLabel"
              context-id="product-detail"
              anchor-id="sample-form"
            />
          </div>
        </section>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { createError, useRoute, useRuntimeConfig } from '#imports'
import {
  formatProductOptionLabel,
  getProductById,
  getRelatedProducts
} from '~/composables/useProducts'
import { useSeoPage } from '~/composables/useSeoPage'
import { useWecomModal } from '~/composables/useWecomModal'
import { RESPONSE_PROMISE } from '~/utils/contactInfo'

const route = useRoute()
const config = useRuntimeConfig()
const { openWecomModal } = useWecomModal()

const slug = computed(() => String(route.params.id || ''))
const product = getProductById(slug.value, config.app.cdnURL)

if (!product) {
  throw createError({
    statusCode: 404,
    statusMessage: '未找到对应的产品页面'
  })
}

const productOptionLabel = computed(() => formatProductOptionLabel(product))

const relatedProducts = computed(() =>
  getRelatedProducts(product.id, 3, config.app.cdnURL)
)

useSeoPage({
  title: `${product.name}（${product.material}）_规格参数与厂家报价 | 顺泰包装`,
  description: `${product.name}（${product.materialBadge}），${product.spec}。${product.desc} 珠海顺泰包装源头工厂直供，支持免费打样与来图定制。`,
  path: `/products/${product.id}`,
  ogImage: product.image
})

const scrollToSampleForm = () => {
  const el = document.getElementById('sample-form')
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
</script>

<style scoped>
.breadcrumb {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--ink-muted);
  margin-bottom: 22px;
}

.breadcrumb a {
  color: var(--ink-secondary);
  text-decoration: none;
}

.breadcrumb a:hover {
  color: var(--brand-primary);
  text-decoration: underline;
}

.detail-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 36px;
  align-items: start;
}

@media (max-width: 1023px) {
  .detail-grid {
    grid-template-columns: 1fr;
    gap: 24px;
  }
}

.detail-media-wrap {
  position: relative;
  aspect-ratio: 4 / 3;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-hairline);
}

.detail-cat-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  background-color: rgba(17, 24, 28, 0.84);
  color: #FFFFFF;
  font-size: 11.5px;
  font-weight: 600;
  padding: 4px 9px;
  border-radius: var(--radius-xs);
}

.detail-mat-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  background-color: #FFFFFF;
  color: var(--brand-primary);
  border: 1px solid var(--border-hairline);
  font-size: 11.5px;
  font-weight: 700;
  padding: 4px 8px;
  border-radius: var(--radius-xs);
}

.detail-meta-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.detail-cat-pill {
  font-size: 12px;
  font-weight: 600;
  color: var(--brand-primary);
  background-color: var(--brand-tint);
  padding: 3px 9px;
  border-radius: var(--radius-xs);
}

.detail-title {
  font-size: 30px;
  font-weight: 700;
  color: var(--ink-primary);
  line-height: 1.25;
  margin: 0 0 12px;
}

@media (max-width: 767px) {
  .detail-title {
    font-size: 24px;
  }
}

.detail-lead {
  font-size: 15px;
  color: var(--ink-secondary);
  line-height: 1.72;
  margin: 0 0 18px;
}

.spec-tiles-2x2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin-bottom: 20px;
}

@media (max-width: 479px) {
  .spec-tiles-2x2 {
    grid-template-columns: 1fr;
  }
}

.spec-tile {
  background-color: #FFFFFF;
  border: 1px solid var(--border-hairline);
  border-radius: var(--radius-sm);
  padding: 12px 14px;
}

.spec-tile-label {
  font-size: 11.5px;
  color: var(--ink-muted);
  margin-bottom: 4px;
}

.spec-tile-val {
  font-size: 14px;
  font-weight: 700;
  color: var(--ink-primary);
}

.spec-tile-val--sm {
  font-size: 13px;
  font-weight: 600;
}

.sub-label {
  font-size: 14px;
  font-weight: 700;
  color: var(--ink-primary);
  margin: 0 0 10px;
}

.feature-list {
  list-style: none;
  padding: 0;
  margin: 0 0 20px;
  display: grid;
  gap: 8px;
}

.feature-list li {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 14px;
  color: var(--ink-secondary);
}

.feature-list li::before {
  content: '✓';
  color: var(--brand-primary);
  font-weight: 700;
  flex-shrink: 0;
}

.app-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 24px;
}

.app-tag {
  font-size: 12.5px;
  font-weight: 500;
  padding: 5px 10px;
  background-color: #FFFFFF;
  border: 1px solid var(--border-hairline);
  border-radius: var(--radius-sm);
  color: var(--ink-primary);
}

.detail-ctas {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.custom-band {
  background-color: #FFFFFF;
  border: 1px solid var(--border-hairline);
  border-radius: var(--radius-md);
  padding: 24px;
  margin-top: 44px;
}

.custom-band-title {
  font-size: 19px;
  font-weight: 700;
  color: var(--ink-primary);
  margin: 0 0 16px;
}

.custom-4-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
}

@media (max-width: 1023px) {
  .custom-4-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 479px) {
  .custom-4-grid {
    grid-template-columns: 1fr;
  }
}

.custom-item {
  padding: 14px;
  background-color: var(--bg-canvas);
  border: 1px solid var(--border-hairline);
  border-radius: var(--radius-sm);
}

.custom-item h3 {
  font-size: 14px;
  font-weight: 700;
  color: var(--ink-primary);
  margin: 0 0 6px;
}

.custom-item p {
  font-size: 12.5px;
  color: var(--ink-secondary);
  line-height: 1.6;
  margin: 0;
}

.related-section {
  margin-top: 48px;
}

.related-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 20px;
}

.related-head h2 {
  font-size: 22px;
  font-weight: 700;
  color: var(--ink-primary);
  margin: 0;
}

.related-all-link {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--brand-primary);
  text-decoration: none;
}

.related-all-link:hover {
  color: var(--accent-signal);
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

@media (max-width: 1023px) {
  .product-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 639px) {
  .product-grid {
    grid-template-columns: 1fr;
  }
}

.embedded-inquiry-section {
  margin-top: 56px;
  padding-top: 48px;
  border-top: 1px solid var(--border-hairline);
}

.embedded-inquiry-split {
  display: grid;
  grid-template-columns: 0.85fr 1.15fr;
  gap: 28px;
  align-items: start;
}

@media (max-width: 1023px) {
  .embedded-inquiry-split {
    grid-template-columns: 1fr;
  }
}

.embedded-kicker {
  font-size: 11.5px;
  font-weight: 700;
  color: var(--accent-signal);
  letter-spacing: 0.1em;
  margin-bottom: 8px;
}

.embedded-title {
  font-size: 24px;
  font-weight: 700;
  color: var(--ink-primary);
  line-height: 1.3;
  margin: 0 0 10px;
}

.embedded-desc {
  font-size: 14px;
  color: var(--ink-secondary);
  line-height: 1.68;
  margin: 0 0 20px;
}
</style>
