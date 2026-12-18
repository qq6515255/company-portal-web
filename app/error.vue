<template>
  <div class="min-h-screen flex flex-col bg-canvas text-ink-primary has-mobile-bar">
    <AppHeader />
    <main class="flex-1">
      <section class="shuntai-section industrial-grid-light">
        <div class="shuntai-container flex justify-center">
          <div class="error-card">
            <div class="error-kicker mono-num">
              HTTP {{ statusCode }} · {{ statusCode === 404 ? 'PAGE NOT FOUND' : 'SERVICE NOTICE' }}
            </div>
            <div class="error-code mono-num">{{ statusCode }}</div>
            <h1 class="error-title">
              {{ statusCode === 404 ? '抱歉，您访问的页面不存在或地址已更新' : '页面加载遇到临时异常' }}
            </h1>
            <p class="error-desc">
              顺泰包装官网 15 款核心产品与选型指南均已保留规范访问路径。您可以返回首页继续浏览，或直接联系工厂预约打样。
            </p>
            <div class="error-actions">
              <button type="button" class="st-btn st-btn-signal" @click="goHome">
                返回顺泰首页
              </button>
              <NuxtLink to="/products" class="st-btn st-btn-outline" @click="clearOnly">
                浏览全部 15 款产品
              </NuxtLink>
              <NuxtLink to="/contact#inquiry" class="st-btn st-btn-brand" @click="clearOnly">
                联系工厂打样报价
              </NuxtLink>
            </div>
          </div>
        </div>
      </section>
    </main>
    <AppFooter />
    <FloatingConsult />
    <MobileBottomBar />
    <WeComModal />
    <ToastNotice />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { clearError } from '#imports'
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

const statusCode = computed(() => props.error?.statusCode || 404)

const goHome = () => clearError({ redirect: '/' })
const clearOnly = () => clearError()
</script>

<style scoped>
.error-card {
  width: 100%;
  max-width: 680px;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  border-radius: var(--radius-md);
  padding: 48px 32px;
  text-align: center;
}

.error-kicker {
  font-size: 13px;
  font-weight: 700;
  color: var(--status-error);
  letter-spacing: 0.12em;
  margin-bottom: 8px;
}

.error-code {
  font-size: 72px;
  font-weight: 700;
  line-height: 1;
  color: var(--ink-primary);
  margin-bottom: 14px;
}

.error-title {
  font-size: 24px;
  font-weight: 700;
  color: var(--ink-primary);
  margin: 0 0 10px;
}

.error-desc {
  font-size: 14.5px;
  color: var(--ink-secondary);
  line-height: 1.7;
  margin: 0 0 28px;
}

.error-actions {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px;
}
</style>
