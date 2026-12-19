<template>
  <div v-if="article">
    <section class="shuntai-section-tight">
      <div class="shuntai-container">
        <nav class="breadcrumb" aria-label="面包屑导航">
          <NuxtLink to="/">首页</NuxtLink>
          <span>/</span>
          <NuxtLink to="/news">选型指南</NuxtLink>
          <span>/</span>
          <span class="text-ink-primary font-600">{{ article.category }}</span>
        </nav>

        <div class="article-layout">
          <!-- Main 740px Single-Column Prose -->
          <article class="article-prose">
            <div class="article-meta-row">
              <span class="article-cat-pill">{{ article.category }}</span>
              <span class="mono-num text-12px text-ink-muted">
                {{ article.date }} · {{ article.readTime }}
              </span>
            </div>

            <h1 class="article-title">{{ article.title }}</h1>

            <div class="article-cover st-img-frame">
              <img
                :src="article.cover"
                :alt="article.title"
                :width="article.width"
                :height="article.height"
                loading="eager"
                class="article-cover-img"
              >
              <span class="article-cover-tag">顺泰包装工程选型参考</span>
              <span class="article-cover-code mono-num">{{ article.code }}</span>
            </div>

            <!-- eslint-disable-next-line vue/no-v-html -->
            <div class="prose-body" v-html="renderedHtml" />

            <!-- Article Tags -->
            <div class="article-tags">
              <span v-for="tag in article.tags" :key="tag" class="article-tag">
                # {{ tag }}
              </span>
            </div>

            <!-- End-of-Article Related Real Products -->
            <div v-if="relatedProducts.length > 0" class="article-related-box">
              <div class="article-related-head">
                <h2>本文关联顺泰核心产品</h2>
                <NuxtLink to="/products" class="text-13px font-600 text-brand no-underline">
                  查看全部 15 款 →
                </NuxtLink>
              </div>
              <div class="article-related-grid">
                <ProductCard
                  v-for="prod in relatedProducts"
                  :key="prod.id"
                  :product="prod"
                />
              </div>
            </div>
          </article>

          <!-- Sticky Advisor Sidebar -->
          <aside class="article-sidebar">
            <div class="advisor-card">
              <h2 class="advisor-title">拿不准材质厚度或粘性？</h2>
              <p class="advisor-desc">
                把被包装产品尺寸和工况发给顺泰包装业务，{{ RESPONSE_PROMISE }}，免费推荐高性价比方案并安排寄样实测。
              </p>
              <div class="advisor-actions">
                <NuxtLink to="/contact#inquiry" class="st-btn st-btn-signal st-btn-sm w-full">
                  在线预约工程师选型
                </NuxtLink>
                <button
                  type="button"
                  class="st-btn st-btn-ghost-dark st-btn-sm w-full"
                  @click="openWecomModal"
                >
                  企微直聊发送尺寸
                </button>
              </div>
            </div>

            <div class="sidebar-products">
              <h3 class="sidebar-heading">快速查看关联产品</h3>
              <div class="sidebar-prod-list">
                <NuxtLink
                  v-for="prod in relatedProducts"
                  :key="prod.id"
                  :to="`/products/${prod.id}`"
                  class="sidebar-prod-item"
                >
                  <div class="sidebar-prod-top">
                    <strong>{{ prod.name }}</strong>
                    <span class="sidebar-prod-mat mono-num">{{ prod.material }}</span>
                  </div>
                  <div class="sidebar-prod-spec mono-num">{{ prod.spec }}</div>
                  <div class="sidebar-prod-cta">查看规格与预约打样 →</div>
                </NuxtLink>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { createError, useRoute, useRuntimeConfig } from '#imports'
import { getNewsBySlug } from '~/composables/useNews'
import { getProductById, type Product } from '~/composables/useProducts'
import { useSeoPage } from '~/composables/useSeoPage'
import { useWecomModal } from '~/composables/useWecomModal'
import { renderGuideMarkdown } from '~/utils/markdown'
import { RESPONSE_PROMISE } from '~/utils/contactInfo'

const route = useRoute()
const config = useRuntimeConfig()
const { openWecomModal } = useWecomModal()

const slug = computed(() => String(route.params.slug || ''))
const article = getNewsBySlug(slug.value, config.app.cdnURL)

if (!article) {
  throw createError({
    statusCode: 404,
    statusMessage: '未找到对应的选型指南'
  })
}

useSeoPage({
  title: `${article.title} | 顺泰包装选型指南`,
  description: article.summary,
  path: `/news/${article.slug}`,
  ogType: 'article',
  ogImage: article.cover
})

const renderedHtml = computed(() => renderGuideMarkdown(article.content))

const relatedProducts = computed<Product[]>(() =>
  article.relatedSlugs
    .map(prodSlug => getProductById(prodSlug, config.app.cdnURL))
    .filter((item): item is Product => Boolean(item))
)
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

.article-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 320px;
  gap: 32px;
  align-items: start;
}

@media (max-width: 1023px) {
  .article-layout {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
  }
}

.article-prose {
  min-width: 0;
  max-width: 100%;
  background-color: #FFFFFF;
  border: 1px solid var(--border-hairline);
  border-radius: var(--radius-md);
  padding: 32px;
}

@media (max-width: 767px) {
  .article-prose {
    padding: 20px;
  }
}

.article-meta-row {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 12px;
}

.article-cat-pill {
  font-size: 12px;
  font-weight: 600;
  color: var(--brand-primary);
  background-color: var(--brand-tint);
  padding: 3px 9px;
  border-radius: var(--radius-xs);
}

.article-title {
  font-size: 28px;
  font-weight: 700;
  line-height: 1.3;
  color: var(--ink-primary);
  margin: 0 0 20px;
  max-width: 740px;
}

@media (max-width: 767px) {
  .article-title {
    font-size: 22px;
  }
}

.article-cover {
  aspect-ratio: 16 / 9;
  position: relative;
  border-radius: var(--radius-sm);
  margin-bottom: 24px;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  color: #FFFFFF;
}

.article-cover-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.article-cover::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(11, 25, 28, 0.25) 0%, rgba(11, 25, 28, 0.14) 50%, rgba(11, 25, 28, 0.72) 100%);
  pointer-events: none;
}

.article-cover-tag,
.article-cover-code {
  position: relative;
  z-index: 2;
}

.article-cover-tag {
  align-self: flex-start;
  font-size: 11px;
  font-weight: 600;
  padding: 3px 8px;
  border-radius: var(--radius-xs);
  background-color: rgba(15, 43, 46, 0.86);
}

.article-cover-code {
  font-size: 11.5px;
  color: #E2F1F1;
}

.prose-body {
  max-width: 740px;
  font-size: 15px;
  line-height: 1.75;
  color: var(--ink-secondary);
}

.prose-body :deep(h2) {
  font-size: 20px;
  font-weight: 700;
  color: var(--ink-primary);
  margin: 26px 0 12px;
}

.prose-body :deep(h3) {
  font-size: 16.5px;
  font-weight: 700;
  color: var(--ink-primary);
  margin: 18px 0 8px;
}

.prose-body :deep(p) {
  margin: 0 0 14px;
}

.prose-body :deep(ul),
.prose-body :deep(ol) {
  margin: 0 0 16px;
  padding-left: 20px;
}

.prose-body :deep(li) {
  margin-bottom: 6px;
}

.prose-body :deep(strong) {
  color: var(--ink-primary);
}

.prose-body :deep(.spec-table-wrap) {
  max-width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  margin: 18px 0 22px;
}

.prose-body :deep(.spec-table) {
  width: 100%;
  border-collapse: collapse;
  font-size: 13.5px;
  min-width: 480px;
}

.prose-body :deep(.spec-table th),
.prose-body :deep(.spec-table td) {
  padding: 10px 12px;
  border: 1px solid var(--border-hairline);
  text-align: left;
}

.prose-body :deep(.spec-table th) {
  background-color: var(--bg-subtle);
  font-weight: 600;
  color: var(--ink-primary);
}

.prose-body :deep(.spec-table tr:nth-child(even) td) {
  background-color: #FAFBFC;
}

.article-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 24px;
  padding-top: 18px;
  border-top: 1px solid var(--border-hairline);
}

.article-tag {
  font-size: 12px;
  color: var(--ink-secondary);
  background-color: var(--bg-canvas);
  border: 1px solid var(--border-hairline);
  padding: 4px 10px;
  border-radius: var(--radius-xs);
}

.article-related-box {
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid var(--border-hairline);
}

.article-related-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
}

.article-related-head h2 {
  font-size: 19px;
  font-weight: 700;
  color: var(--ink-primary);
  margin: 0;
}

.article-related-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

@media (max-width: 767px) {
  .article-related-grid {
    grid-template-columns: 1fr;
  }
}

.article-sidebar {
  display: grid;
  gap: 18px;
  position: sticky;
  top: 90px;
}

.advisor-card {
  background-color: var(--brand-primary);
  color: #FFFFFF;
  border-radius: var(--radius-md);
  padding: 22px;
}

.advisor-title {
  font-size: 17px;
  font-weight: 700;
  margin: 0 0 8px;
}

.advisor-desc {
  font-size: 13px;
  color: #CBE0E0;
  line-height: 1.65;
  margin: 0 0 16px;
}

.advisor-actions {
  display: grid;
  gap: 8px;
}

.sidebar-products {
  background-color: #FFFFFF;
  border: 1px solid var(--border-hairline);
  border-radius: var(--radius-md);
  padding: 18px;
}

.sidebar-heading {
  font-size: 15px;
  font-weight: 700;
  color: var(--ink-primary);
  margin: 0 0 12px;
}

.sidebar-prod-list {
  display: grid;
  gap: 10px;
}

.sidebar-prod-item {
  display: block;
  border: 1px solid var(--border-hairline);
  border-radius: var(--radius-sm);
  padding: 12px;
  text-decoration: none;
  color: inherit;
  transition: border-color 150ms var(--ease-industrial);
}

.sidebar-prod-item:hover {
  border-color: var(--brand-primary);
}

.sidebar-prod-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 4px;
  font-size: 14px;
  color: var(--ink-primary);
}

.sidebar-prod-mat {
  font-size: 11px;
  color: var(--brand-primary);
  background-color: var(--brand-tint);
  padding: 2px 6px;
  border-radius: var(--radius-xs);
}

.sidebar-prod-spec {
  font-size: 12px;
  color: var(--ink-muted);
  margin-bottom: 6px;
}

.sidebar-prod-cta {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--accent-signal);
}
</style>
