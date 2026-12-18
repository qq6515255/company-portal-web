<template>
  <section class="shuntai-section industrial-grid-light">
    <div class="shuntai-container flex justify-center">
      <div class="not-found-card">
        <div class="not-found-kicker mono-num">HTTP 404 · PAGE NOT FOUND</div>
        <div class="not-found-code mono-num">404</div>
        <h1 class="not-found-title">抱歉，您访问的页面不存在或地址已更新</h1>
        <p class="not-found-desc">
          顺泰包装官网 15 款核心产品与 5 篇选型指南均已保留规范访问路径。您可以返回首页继续浏览，或直接联系工厂预约打样。
        </p>

        <div class="not-found-actions">
          <NuxtLink to="/" class="st-btn st-btn-signal">
            返回顺泰首页
          </NuxtLink>
          <NuxtLink to="/products" class="st-btn st-btn-outline">
            浏览全部 15 款产品
          </NuxtLink>
          <NuxtLink to="/contact#inquiry" class="st-btn st-btn-brand">
            联系工厂打样报价
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useSeoPage } from '~/composables/useSeoPage'

useSeoPage({
  title: '404 页面未找到 | 顺泰包装',
  description: '您访问的页面不存在或地址已更新，请返回顺泰包装官网首页、产品中心或联系打样。',
  path: '/404',
  noindex: true
})
</script>

<style scoped>
.not-found-card {
  width: 100%;
  max-width: 680px;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  border-radius: var(--radius-md);
  padding: 48px 32px;
  text-align: center;
}

.not-found-kicker {
  font-size: 13px;
  font-weight: 700;
  color: var(--status-error);
  letter-spacing: 0.12em;
  margin-bottom: 8px;
}

.not-found-code {
  font-size: 72px;
  font-weight: 700;
  line-height: 1;
  color: var(--ink-primary);
  margin-bottom: 14px;
}

.not-found-title {
  font-size: 24px;
  font-weight: 700;
  color: var(--ink-primary);
  margin: 0 0 10px;
}

.not-found-desc {
  font-size: 14.5px;
  color: var(--ink-secondary);
  line-height: 1.7;
  margin: 0 0 28px;
}

.not-found-actions {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px;
}
</style>
