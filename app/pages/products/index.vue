<template>
  <div>
    <!-- Compact Industrial Catalog Header -->
    <section class="shuntai-section-tight bg-surface border-b border-hairline">
      <div class="shuntai-container">
        <nav class="breadcrumb" aria-label="面包屑导航">
          <NuxtLink to="/">首页</NuxtLink>
          <span>/</span>
          <span class="text-ink-primary font-600">产品中心</span>
        </nav>

        <div class="catalog-head">
          <div>
            <h1 class="catalog-title">工业防护包装产品中心</h1>
            <p class="catalog-desc">
              5 大品类 15 款核心源头直供产品，支持来图来样定制与材质缩写（EPE / BOPP / PET / ESD）即时检索。
            </p>
          </div>
          <div class="catalog-counter mono-num" data-testid="products-count">
            当前展示 {{ filteredProducts.length }} / {{ products.length }} 款
          </div>
        </div>
      </div>
    </section>

    <!-- Sticky Filter & Search + Grid -->
    <section class="shuntai-section-tight">
      <div class="shuntai-container">
        <div class="filter-bar">
          <div class="filter-tabs" role="tablist" aria-label="产品分类筛选">
            <button
              v-for="cat in categories"
              :key="cat"
              type="button"
              role="tab"
              :aria-selected="selectedCategory === cat"
              class="filter-tab"
              :class="{ 'is-active': selectedCategory === cat }"
              :data-testid="`cat-tab-${cat}`"
              @click="selectCategory(cat)"
            >
              <span>{{ cat }}</span>
              <span class="tab-cnt mono-num">({{ getCategoryCount(cat) }})</span>
            </button>
          </div>

          <div class="search-wrap">
            <span class="search-icon" aria-hidden="true">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
            </span>
            <input
              v-model="keyword"
              type="search"
              class="search-input"
              placeholder="搜索产品名、材质(EPE/PET/ESD)或行业..."
              aria-label="搜索产品关键词"
              data-testid="products-search-input"
            >
            <button
              v-if="keyword"
              type="button"
              class="search-clear"
              aria-label="清空搜索关键词"
              data-testid="products-search-clear"
              @click="keyword = ''"
            >
              ×
            </button>
          </div>
        </div>

        <!-- Product Grid -->
        <div v-if="filteredProducts.length > 0" class="product-grid" data-testid="products-grid">
          <ProductCard
            v-for="product in filteredProducts"
            :key="product.id"
            :product="product"
          />
        </div>

        <!-- Empty State -->
        <div v-else class="empty-state" data-testid="products-empty-state">
          <div class="empty-icon" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35M8 11h6" />
            </svg>
          </div>
          <h2 class="empty-title">
            未找到与「{{ keyword || selectedCategory }}」直接匹配的常规品
          </h2>
          <p class="empty-sub">
            顺泰支持非标规格与来图来样定制，您可以切换下方推荐热词，或直接联系工厂找样报价。
          </p>

          <div class="hot-tags">
            <button
              v-for="hot in hotKeywords"
              :key="hot.query"
              type="button"
              class="hot-tag-btn"
              @click="applyHotKeyword(hot.query)"
            >
              {{ hot.label }}
            </button>
          </div>

          <div class="empty-actions">
            <button
              type="button"
              class="st-btn st-btn-outline"
              data-testid="products-reset-btn"
              @click="resetFilters"
            >
              重置全部筛选
            </button>
            <button
              type="button"
              class="st-btn st-btn-brand"
              @click="openWecomModal"
            >
              企微直聊找样
            </button>
            <NuxtLink
              :to="{ path: '/contact', query: { product: '多品类打包采购 / 其他定制' }, hash: '#inquiry' }"
              class="st-btn st-btn-signal"
            >
              发非标规格预约打样
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from '#imports'
import { categories, filterProducts, useProducts } from '~/composables/useProducts'
import { useSeoPage } from '~/composables/useSeoPage'
import { useWecomModal } from '~/composables/useWecomModal'

useSeoPage({
  title: '产品中心 | 顺泰包装 · 缓冲/粘接/捆扎/防护/定制制袋 15 款工业产品',
  description: '浏览珠海顺泰包装 5 大品类 15 款核心工业包装材料：珍珠棉、泡沫棉、EVA泡棉、BOPP透明胶带、双面胶、美纹纸、PP/PET打包带、缠绕膜、PE保护膜、海绵胶条、气泡膜、复合袋、自立袋及防静电袋。',
  path: '/products'
})

const route = useRoute()
const router = useRouter()
const products = useProducts()
const { openWecomModal } = useWecomModal()

const isValidCategory = (val: unknown): val is string =>
  typeof val === 'string' && (categories as readonly string[]).includes(val)

const getInitialCategory = () => {
  const q = route.query?.category
  const raw = Array.isArray(q) ? q[0] : q
  return isValidCategory(raw) ? raw : '全部'
}

const selectedCategory = ref<string>(getInitialCategory())
const keyword = ref('')

const hotKeywords = [
  { label: 'EPE 珍珠棉', query: 'EPE' },
  { label: 'PET 塑钢带', query: 'PET' },
  { label: 'ESD 防静电袋', query: 'ESD' }
]

watch(
  () => route.query?.category,
  (nextQuery) => {
    const raw = Array.isArray(nextQuery) ? nextQuery[0] : nextQuery
    const resolved = isValidCategory(raw) ? raw : '全部'
    if (resolved !== selectedCategory.value) {
      selectedCategory.value = resolved
    }
  }
)

const selectCategory = (cat: string) => {
  selectedCategory.value = cat
  const nextQuery = { ...route.query }
  if (cat === '全部') {
    delete nextQuery.category
  } else {
    nextQuery.category = cat
  }
  router.replace({ path: '/products', query: nextQuery })
}

const applyHotKeyword = (q: string) => {
  selectCategory('全部')
  keyword.value = q
}

const resetFilters = () => {
  selectCategory('全部')
  keyword.value = ''
}

const getCategoryCount = (cat: string) => {
  if (cat === '全部') return products.value.length
  return products.value.filter(p => p.category === cat).length
}

const filteredProducts = computed(() =>
  filterProducts(products.value, selectedCategory.value, keyword.value)
)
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

.catalog-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.catalog-title {
  font-size: 32px;
  font-weight: 700;
  color: var(--ink-primary);
  margin: 0 0 8px;
}

@media (max-width: 767px) {
  .catalog-title {
    font-size: 24px;
  }
}

.catalog-desc {
  font-size: 14.5px;
  color: var(--ink-secondary);
  margin: 0;
  max-width: 660px;
}

.catalog-counter {
  font-size: 13px;
  font-weight: 600;
  color: var(--brand-primary);
  background-color: var(--brand-tint);
  padding: 6px 12px;
  border-radius: var(--radius-sm);
}

.filter-bar {
  position: sticky;
  top: 72px;
  z-index: 40;
  background-color: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(8px);
  border: 1px solid var(--border-hairline);
  border-radius: var(--radius-md);
  padding: 14px 16px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin-bottom: 24px;
}

@media (max-width: 1023px) {
  .filter-bar {
    top: 60px;
  }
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
  transition: all 150ms var(--ease-industrial);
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

.search-wrap {
  position: relative;
  min-width: 260px;
  flex: 1;
  max-width: 340px;
}

@media (max-width: 767px) {
  .search-wrap {
    min-width: 100%;
    max-width: 100%;
  }
}

.search-input {
  width: 100%;
  padding: 8px 34px 8px 34px;
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-sm);
  font-size: 13.5px;
  color: var(--ink-primary);
  background-color: #FFFFFF;
  font-family: var(--font-sans);
  outline: none;
}

.search-input:focus {
  border-color: var(--brand-primary);
  box-shadow: 0 0 0 2px rgba(15, 61, 62, 0.12);
}

.search-icon {
  position: absolute;
  left: 10px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--ink-muted);
  pointer-events: none;
  display: inline-flex;
}

.search-clear {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  background-color: var(--bg-subtle);
  border: none;
  width: 20px;
  height: 20px;
  border-radius: 9999px;
  cursor: pointer;
  font-size: 13px;
  color: var(--ink-secondary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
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
    gap: 16px;
  }
}

.empty-state {
  background-color: #FFFFFF;
  border: 1px dashed var(--border-strong);
  border-radius: var(--radius-md);
  padding: 52px 24px;
  text-align: center;
}

.empty-icon {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-md);
  background-color: var(--bg-subtle);
  color: var(--brand-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 14px;
}

.empty-title {
  font-size: 18px;
  font-weight: 700;
  color: var(--ink-primary);
  margin: 0 0 8px;
}

.empty-sub {
  font-size: 14px;
  color: var(--ink-secondary);
  margin: 0 0 18px;
}

.hot-tags {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-bottom: 20px;
}

.hot-tag-btn {
  font-size: 12.5px;
  font-weight: 500;
  padding: 6px 12px;
  background-color: var(--bg-canvas);
  border: 1px solid var(--border-hairline);
  border-radius: var(--radius-sm);
  color: var(--ink-primary);
  cursor: pointer;
}

.hot-tag-btn:hover {
  border-color: var(--brand-primary);
  color: var(--brand-primary);
  background-color: #FFFFFF;
}

.empty-actions {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px;
}
</style>
