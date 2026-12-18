<template>
  <div>
    <!-- Header -->
    <section class="shuntai-section-tight bg-surface border-b border-hairline">
      <div class="shuntai-container">
        <nav class="breadcrumb" aria-label="面包屑导航">
          <NuxtLink to="/">首页</NuxtLink>
          <span>/</span>
          <span class="text-ink-primary font-600">选型指南</span>
        </nav>

        <h1 class="page-title">包装选型与采购降本指南</h1>
        <p class="page-desc">
          面向制造企业采购与包装工程师的工业材质对照手册，涵盖 EPE 缓冲、BOPP 胶带、PE 保护膜剥离力与包装降本实操策略。
        </p>
      </div>
    </section>

    <!-- Filter & Cards -->
    <section class="shuntai-section-tight">
      <div class="shuntai-container">
        <div class="filter-bar">
          <div class="filter-tabs" role="tablist" aria-label="选型指南分类">
            <button
              v-for="cat in newsCategories"
              :key="cat"
              type="button"
              role="tab"
              :aria-selected="selectedCategory === cat"
              class="filter-tab"
              :class="{ 'is-active': selectedCategory === cat }"
              @click="selectedCategory = cat"
            >
              <span>{{ cat }}</span>
              <span class="tab-cnt mono-num">({{ getCount(cat) }})</span>
            </button>
          </div>
          <span class="mono-num text-12px text-ink-muted">共 {{ filteredNews.length }} 篇实用指南</span>
        </div>

        <div class="news-grid">
          <NuxtLink
            v-for="item in filteredNews"
            :key="item.slug"
            :to="`/news/${item.slug}`"
            class="news-card st-card-hover"
          >
            <div class="news-cover st-img-frame">
              <img
                :src="item.cover"
                :alt="item.title"
                :width="item.width"
                :height="item.height"
                loading="lazy"
                class="news-cover-img"
              >
              <span class="news-cover-tag">{{ item.category }}</span>
              <span class="news-cover-code mono-num">{{ item.code }}</span>
            </div>

            <div class="news-body">
              <div class="news-meta mono-num">{{ item.date }} · {{ item.readTime }}</div>
              <h2 class="news-title">{{ item.title }}</h2>
              <p class="news-excerpt">{{ item.summary }}</p>
              <div class="news-read-more">阅读完整选型表 →</div>
            </div>
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { newsCategories, useNews } from '~/composables/useNews'
import { useSeoPage } from '~/composables/useSeoPage'

useSeoPage({
  title: '包装选型指南 | 顺泰包装 · EPE缓冲/胶带对比/PE保护膜/降本攻略',
  description: '顺泰包装工业包装选型知识库：珍珠棉密度厚度对照表、透明胶带与封箱胶带对比、PE保护膜剥离力选型、2026绿色包装趋势及企业包装降本策略。',
  path: '/news'
})

const allNews = useNews()
const selectedCategory = ref<string>('全部')

const getCount = (cat: string) => {
  if (cat === '全部') return allNews.value.length
  return allNews.value.filter(item => item.category === cat).length
}

const filteredNews = computed(() => {
  if (selectedCategory.value === '全部') return allNews.value
  return allNews.value.filter(item => item.category === selectedCategory.value)
})
</script>

<style scoped>
.breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--ink-muted);
  margin-bottom: 18px;
}

.breadcrumb a {
  color: var(--ink-secondary);
  text-decoration: none;
}

.breadcrumb a:hover {
  color: var(--brand-primary);
  text-decoration: underline;
}

.page-title {
  font-size: 32px;
  font-weight: 700;
  color: var(--ink-primary);
  margin: 0 0 8px;
}

@media (max-width: 767px) {
  .page-title {
    font-size: 24px;
  }
}

.page-desc {
  font-size: 14.5px;
  color: var(--ink-secondary);
  margin: 0;
  max-width: 680px;
}

.filter-bar {
  background-color: #FFFFFF;
  border: 1px solid var(--border-hairline);
  border-radius: var(--radius-md);
  padding: 14px 16px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 24px;
}

.filter-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.filter-tab {
  background-color: var(--bg-canvas);
  border: 1px solid var(--border-hairline);
  color: var(--ink-secondary);
  padding: 7px 13px;
  border-radius: var(--radius-sm);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.filter-tab:hover {
  border-color: var(--brand-primary);
  color: var(--brand-primary);
}

.filter-tab.is-active {
  background-color: var(--brand-primary);
  border-color: var(--brand-primary);
  color: #FFFFFF;
}

.tab-cnt {
  font-size: 11px;
  opacity: 0.82;
  margin-left: 4px;
}

.news-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

@media (max-width: 1023px) {
  .news-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 639px) {
  .news-grid {
    grid-template-columns: 1fr;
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
  line-height: 1.6;
  margin: 0;
  flex: 1;
}

.news-read-more {
  margin-top: 14px;
  font-size: 13px;
  font-weight: 600;
  color: var(--brand-primary);
}
</style>
