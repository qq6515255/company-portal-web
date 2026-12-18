<template>
  <article class="product-card st-card-hover">
    <NuxtLink :to="`/products/${product.id}`" class="product-media st-img-frame">
      <img
        :src="product.image"
        :alt="`${product.name}（${product.material}）`"
        :width="product.width"
        :height="product.height"
        loading="lazy"
        class="product-img"
      >
      <span class="media-cat-badge">{{ product.category }}</span>
      <span class="media-mat-badge mono-num">{{ product.materialBadge }}</span>
    </NuxtLink>

    <div class="product-body">
      <h3 class="product-name">
        <NuxtLink :to="`/products/${product.id}`" class="product-name-link">
          {{ product.name }}
        </NuxtLink>
      </h3>
      <div class="product-spec-pill mono-num">{{ product.spec }}</div>
      <p class="product-desc">{{ product.desc }}</p>
      <div class="product-actions">
        <NuxtLink :to="`/products/${product.id}`" class="st-btn st-btn-outline st-btn-sm">
          查看规格
        </NuxtLink>
        <NuxtLink
          :to="{ path: '/contact', query: { product: optionLabel }, hash: '#inquiry' }"
          class="st-btn st-btn-signal st-btn-sm"
        >
          询价打样
        </NuxtLink>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { formatProductOptionLabel, type Product } from '~/composables/useProducts'

const props = defineProps<{
  product: Product
}>()

const optionLabel = computed(() => formatProductOptionLabel(props.product))
</script>

<style scoped>
.product-card {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  border-radius: var(--radius-md);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.product-media {
  display: block;
  aspect-ratio: 4 / 3;
  position: relative;
  border-bottom: 1px solid var(--border-hairline);
}

.product-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 280ms var(--ease-industrial);
}

.product-card:hover .product-img {
  transform: scale(1.03);
}

.media-cat-badge {
  position: absolute;
  top: 10px;
  left: 10px;
  background-color: rgba(17, 24, 28, 0.84);
  color: #FFFFFF;
  font-size: 11px;
  font-weight: 600;
  padding: 3px 8px;
  border-radius: var(--radius-xs);
}

.media-mat-badge {
  position: absolute;
  top: 10px;
  right: 10px;
  background-color: #FFFFFF;
  color: var(--brand-primary);
  border: 1px solid var(--border-hairline);
  font-size: 11px;
  font-weight: 700;
  padding: 3px 7px;
  border-radius: var(--radius-xs);
}

.product-body {
  padding: 18px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.product-name {
  font-size: 18px;
  font-weight: 700;
  margin: 0 0 8px;
  line-height: 1.35;
}

.product-name-link {
  color: var(--ink-primary);
  text-decoration: none;
}

.product-name-link:hover {
  color: var(--brand-primary);
}

.product-spec-pill {
  display: inline-block;
  align-self: flex-start;
  font-size: 12px;
  font-weight: 600;
  color: var(--brand-primary);
  background-color: var(--brand-tint);
  padding: 3px 8px;
  border-radius: var(--radius-xs);
  margin-bottom: 10px;
}

.product-desc {
  font-size: 13.5px;
  color: var(--ink-secondary);
  line-height: 1.6;
  margin: 0 0 16px;
  flex: 1;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.product-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}
</style>
