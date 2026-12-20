<template>
  <div>
    <!-- Overview Section -->
    <section class="shuntai-section-tight bg-surface border-b border-hairline">
      <div class="shuntai-container">
        <nav class="breadcrumb" aria-label="面包屑导航">
          <NuxtLink to="/">首页</NuxtLink>
          <span>/</span>
          <span class="text-ink-primary font-600">关于我们 · 源头工厂</span>
        </nav>

        <div class="about-hero-split">
          <div>
            <div class="about-eyebrow mono-num">
              <span class="about-eyebrow-dot" aria-hidden="true" />
              {{ COMPANY_FULL_NAME }} · {{ BRAND_EN }} · 始于 {{ FOUNDED_YEAR }}
            </div>
            <h1 class="about-title">
              关于顺泰包装<br>30 年专业工业包装材料生产厂家
            </h1>
            <p
              v-for="(paragraph, idx) in COMPANY_INTRO_PARAGRAPHS"
              :key="idx"
              class="about-paragraph"
            >
              {{ paragraph }}
            </p>

            <!-- Classic Enterprise Strength Stats (aligned with 9c19afd visible KPIs) -->
            <div class="about-kpi-row">
              <div class="about-kpi-card">
                <div class="about-kpi-val mono-num">500<em>+</em></div>
                <div class="about-kpi-label">服务珠三角企业</div>
              </div>
              <div class="about-kpi-card">
                <div class="about-kpi-val mono-num">30<em>年</em></div>
                <div class="about-kpi-label">行业制造经验</div>
              </div>
              <div class="about-kpi-card">
                <div class="about-kpi-val mono-num">50<em>+</em></div>
                <div class="about-kpi-label">全系产品规格矩阵</div>
              </div>
            </div>

            <div class="about-ctas">
              <NuxtLink to="/contact#inquiry" class="st-btn st-btn-signal">
                预约打样 / 获取报价
              </NuxtLink>
              <NuxtLink to="/contact#location" class="st-btn st-btn-outline">
                查看金湾厂区地图导航
              </NuxtLink>
            </div>
          </div>

          <div class="about-main-photo st-img-frame">
            <img
              :src="mainWorkshopImage"
              alt="珠海市顺泰包装材料有限公司珠海金湾数控分切主产线车间实景"
              width="1600"
              height="900"
              loading="eager"
              class="w-full h-full object-cover block"
            >
            <div class="about-photo-plate">
              <span>{{ COMPANY_ADDRESS }}（邮编 {{ COMPANY_POSTAL_CODE }}）</span>
              <span class="mono-num text-[#94A3B8]">EST. {{ FOUNDED_YEAR }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Optional Verified Metrics (Skipped completely when empty) -->
    <section
      v-if="verifiedMetrics.length > 0"
      class="shuntai-section-tight bg-steel-mist border-b border-hairline"
      data-testid="about-verified-metrics"
    >
      <div class="shuntai-container">
        <div class="metrics-grid">
          <div v-for="metric in verifiedMetrics" :key="metric.label" class="metric-card">
            <div class="metric-val mono-num">
              {{ metric.value }}<span v-if="metric.unit" class="metric-unit">{{ metric.unit }}</span>
            </div>
            <div class="metric-label">{{ metric.label }}</div>
            <div v-if="metric.note" class="metric-note">{{ metric.note }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- 4-Milestone Development Timeline (Corrected: 更换厂房) -->
    <section class="shuntai-section-tight">
      <div class="shuntai-container">
        <div class="mb-7">
          <h2 class="section-heading">发展历程（1996 — 2025）</h2>
          <p class="section-sub">三十年聚焦工业防护包装主业，秉承“{{ COMPANY_PHILOSOPHY }}”的经营理念，持续完善标准化生产车间、检测设备与珠三角本地服务响应能力。</p>
        </div>

        <div class="timeline-4">
          <article v-for="item in companyMilestones" :key="item.year" class="tl-card">
            <div class="tl-year mono-num">{{ item.year }}</div>
            <h3 class="tl-title">{{ item.title }}</h3>
            <p class="tl-desc">{{ item.description }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- 4-Grid Real Factory Photo Wall -->
    <section class="shuntai-section-tight bg-surface border-y border-hairline">
      <div class="shuntai-container">
        <div class="mb-7">
          <h2 class="section-heading">顺泰金湾厂区实景与核心设备</h2>
          <p class="section-sub">标准化生产车间与完善检测设备，覆盖数控分切、多辊复卷、EPE 成品仓储及打托发货全流程，欢迎珠三角企业客户预约现场验厂看样。</p>
        </div>

        <div class="factory-4-grid">
          <figure v-for="scene in resolvedScenes" :key="scene.id" class="factory-tile st-img-frame">
            <img
              :src="scene.image"
              :alt="scene.caption"
              :width="scene.width"
              :height="scene.height"
              loading="lazy"
              class="w-full h-full object-cover block"
            >
            <figcaption class="factory-tile-tag mono-num">
              {{ scene.index }} · {{ scene.title }}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>

    <!-- 4-Dimensional Quality & Delivery Assurance -->
    <section class="shuntai-section-tight bg-factory industrial-grid-light">
      <div class="shuntai-container">
        <div class="mb-7">
          <h2 class="section-heading">品控与交付四维保障</h2>
          <p class="section-sub">坚持源头厂直供与“{{ COMPANY_PHILOSOPHY }}”标准，从原料入库到装车交付全过程严格把关，{{ RESPONSE_PROMISE }}。</p>
        </div>

        <div class="qc-4-grid">
          <article v-for="item in qualityAssurances" :key="item.code" class="qc-card">
            <span class="qc-code mono-num">{{ item.code }}</span>
            <h3 class="qc-title">{{ item.title }}</h3>
            <p class="qc-desc">{{ item.description }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Optional Genuine Certificates Wall (Skipped completely when empty) -->
    <section
      v-if="certificates.length > 0"
      class="shuntai-section-tight bg-surface border-t border-hairline"
      data-testid="about-certificates"
    >
      <div class="shuntai-container">
        <div class="mb-7">
          <h2 class="section-heading">企业资质与检测报告</h2>
        </div>

        <div class="cert-grid">
          <article v-for="cert in certificates" :key="cert.id" class="cert-card">
            <div class="cert-frame st-img-frame">
              <img
                :src="resolveAsset(cert.image)"
                :alt="cert.title"
                loading="lazy"
                class="w-full h-full object-contain block"
              >
            </div>
            <div class="p-4">
              <h3 class="text-15px font-700 text-ink-primary m-0">{{ cert.title }}</h3>
              <p class="text-12.5px text-ink-muted mt-1 mb-0">{{ cert.issuer }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Closing CTA Banner -->
    <section class="about-cta-band industrial-conversion-bg">
      <div class="shuntai-container about-cta-inner">
        <div>
          <h2 class="about-cta-title">准备好提升您的包装品质了吗？</h2>
          <p class="about-cta-desc">
            {{ COMPANY_FULL_NAME }}随时为您提供专业的包装评估、免费打样与极具性价比的定制化解决方案。
          </p>
        </div>
        <div class="about-cta-actions">
          <a :href="`tel:${COMPANY_PHONE_TEL}`" class="st-btn st-btn-ghost-dark">
            座机直拨：{{ COMPANY_PHONE }}
          </a>
          <NuxtLink to="/contact" class="st-btn st-btn-signal">
            联系我们获取报价 →
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRuntimeConfig } from '#imports'
import { useSeoPage } from '~/composables/useSeoPage'
import { resolvePublicAssetUrl } from '~/utils/publicAsset'
import {
  BRAND_EN,
  COMPANY_ADDRESS,
  COMPANY_FULL_NAME,
  COMPANY_INTRO_PARAGRAPHS,
  COMPANY_PHILOSOPHY,
  COMPANY_PHONE,
  COMPANY_PHONE_TEL,
  COMPANY_POSTAL_CODE,
  FOUNDED_YEAR,
  RESPONSE_PROMISE
} from '~/utils/contactInfo'
import {
  certificates,
  companyMilestones,
  factoryScenes,
  qualityAssurances,
  verifiedMetrics
} from '~/utils/factoryConfig'

const config = useRuntimeConfig()
const resolveAsset = (path: string) => resolvePublicAssetUrl(path, config.app.cdnURL)

useSeoPage({
  title: '关于我们 | 珠海市顺泰包装材料有限公司 · 始于1996年',
  description: '珠海市顺泰包装材料有限公司成立于1996年，位于广东省珠海市金湾区创业北路20号厂房(三期)，拥有标准化生产车间和完善检测设备，秉承“质量第一、客户至上”经营理念，专业生产珍珠棉、泡沫棉、透明胶、双面胶、海绵胶、打包带、保护膜、制袋等包装材料。',
  path: '/about',
  ogImage: '/images/v2/factory/factory-workshop.webp'
})

const resolvedScenes = computed(() =>
  factoryScenes.map(scene => ({
    ...scene,
    image: resolveAsset(scene.image)
  }))
)

const mainWorkshopImage = computed(() => resolvedScenes.value[0]!.image)
</script>

<style scoped>
.breadcrumb {
  display: flex;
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

.about-hero-split {
  display: grid;
  grid-template-columns: 1.08fr 0.92fr;
  gap: 36px;
  align-items: start;
}

@media (max-width: 1023px) {
  .about-hero-split {
    grid-template-columns: 1fr;
    gap: 24px;
  }
}

.about-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  font-weight: 600;
  color: var(--brand-primary);
  background-color: var(--brand-tint);
  border: 1px solid #C6DCDC;
  padding: 4px 10px;
  border-radius: var(--radius-xs);
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.about-eyebrow-dot {
  width: 6px;
  height: 6px;
  border-radius: 9999px;
  background-color: var(--accent-signal);
  flex-shrink: 0;
}

.about-title {
  font-size: 34px;
  font-weight: 700;
  line-height: 1.24;
  letter-spacing: -0.015em;
  color: var(--ink-primary);
  margin: 0 0 16px;
}

@media (max-width: 767px) {
  .about-title {
    font-size: 24px;
  }
}

.about-paragraph {
  font-size: 15px;
  color: var(--ink-secondary);
  line-height: 1.78;
  margin: 0 0 13px;
}

.about-kpi-row {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin-top: 20px;
}

@media (max-width: 639px) {
  .about-kpi-row {
    gap: 8px;
  }
}

.about-kpi-card {
  background-color: var(--bg-canvas);
  border: 1px solid var(--border-hairline);
  border-left: 3px solid var(--brand-primary);
  border-radius: var(--radius-sm);
  padding: 14px 16px;
}

.about-kpi-val {
  font-size: 26px;
  font-weight: 700;
  color: var(--ink-primary);
  line-height: 1.15;
}

.about-kpi-val em {
  font-style: normal;
  color: var(--accent-signal);
  font-size: 16px;
  margin-left: 2px;
}

.about-kpi-label {
  font-size: 12.5px;
  color: var(--ink-secondary);
  margin-top: 4px;
}

.about-ctas {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 22px;
}

.about-main-photo {
  position: relative;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-hairline);
  aspect-ratio: 16 / 10;
}

.about-photo-plate {
  position: absolute;
  left: 12px;
  right: 12px;
  bottom: 12px;
  background-color: rgba(11, 22, 26, 0.86);
  color: #FFFFFF;
  border-radius: var(--radius-sm);
  padding: 10px 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 12px;
}

.section-heading {
  font-size: 28px;
  font-weight: 700;
  color: var(--ink-primary);
  margin: 0 0 8px;
}

@media (max-width: 767px) {
  .section-heading {
    font-size: 22px;
  }
}

.section-sub {
  font-size: 14.5px;
  color: var(--ink-secondary);
  margin: 0;
  max-width: 740px;
}

.metrics-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

@media (max-width: 767px) {
  .metrics-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.metric-card {
  background-color: #FFFFFF;
  border: 1px solid var(--border-hairline);
  border-radius: var(--radius-md);
  padding: 20px;
}

.metric-val {
  font-size: 28px;
  font-weight: 700;
  color: var(--brand-primary);
}

.metric-unit {
  font-size: 14px;
  color: var(--accent-signal);
  margin-left: 3px;
}

.metric-label {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--ink-primary);
  margin-top: 4px;
}

.metric-note {
  font-size: 12px;
  color: var(--ink-muted);
  margin-top: 2px;
}

.timeline-4 {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

@media (max-width: 1023px) {
  .timeline-4 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 639px) {
  .timeline-4 {
    grid-template-columns: 1fr;
  }
}

.tl-card {
  background-color: #FFFFFF;
  border: 1px solid var(--border-hairline);
  border-top: 3px solid var(--brand-primary);
  border-radius: var(--radius-md);
  padding: 20px;
}

.tl-year {
  font-size: 26px;
  font-weight: 700;
  color: var(--brand-primary);
  margin-bottom: 6px;
}

.tl-title {
  font-size: 16px;
  font-weight: 700;
  color: var(--ink-primary);
  margin: 0 0 8px;
}

.tl-desc {
  font-size: 13.5px;
  color: var(--ink-secondary);
  line-height: 1.65;
  margin: 0;
}

.factory-4-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

@media (max-width: 1023px) {
  .factory-4-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 479px) {
  .factory-4-grid {
    grid-template-columns: 1fr;
  }
}

.factory-tile {
  position: relative;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-hairline);
  aspect-ratio: 4 / 3;
  margin: 0;
}

.factory-tile-tag {
  position: absolute;
  left: 10px;
  bottom: 10px;
  background-color: rgba(17, 24, 28, 0.84);
  color: #FFFFFF;
  font-size: 11px;
  padding: 4px 8px;
  border-radius: var(--radius-xs);
}

.qc-4-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

@media (max-width: 1023px) {
  .qc-4-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 639px) {
  .qc-4-grid {
    grid-template-columns: 1fr;
  }
}

.qc-card {
  background-color: #FFFFFF;
  border: 1px solid #CFD9DF;
  border-left: 3px solid var(--brand-primary);
  border-radius: var(--radius-md);
  padding: 20px;
}

.qc-code {
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  color: var(--accent-signal);
  margin-bottom: 8px;
}

.qc-title {
  font-size: 16px;
  font-weight: 700;
  color: var(--ink-primary);
  margin: 0 0 8px;
}

.qc-desc {
  font-size: 13.5px;
  color: var(--ink-secondary);
  line-height: 1.65;
  margin: 0;
}

.cert-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

@media (max-width: 767px) {
  .cert-grid {
    grid-template-columns: 1fr;
  }
}

.cert-card {
  background-color: #FFFFFF;
  border: 1px solid var(--border-hairline);
  border-radius: var(--radius-md);
  overflow: hidden;
}

.cert-frame {
  aspect-ratio: 4 / 3;
  padding: 16px;
}

.about-cta-band {
  padding: 44px 0;
  color: #FFFFFF;
  border-top: 1px solid #1E4447;
}

.about-cta-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
}

.about-cta-title {
  font-size: 26px;
  font-weight: 700;
  color: #FFFFFF;
  margin: 0 0 8px;
}

.about-cta-desc {
  font-size: 14.5px;
  color: #C5D4D8;
  margin: 0;
}

.about-cta-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
</style>
