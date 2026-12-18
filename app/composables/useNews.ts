import { computed } from 'vue'
import { useRuntimeConfig } from '#imports'
import { resolvePublicAssetUrl } from '~/utils/publicAsset'

export interface NewsItem {
  slug: string
  title: string
  summary: string
  content: string
  date: string
  category: string
  readTime: string
  code: string
  cover: string
  width: number
  height: number
  tags: string[]
  relatedSlugs: string[]
  published: boolean
}

export const newsDefinitions: NewsItem[] = [
  {
    slug: 'epe-foam-guide',
    title: '珍珠棉（EPE）包装材料选购指南：如何选到最适合的缓冲材料',
    summary: '详解普通、高密度与防静电 EPE 珍珠棉差异，附电子仪器/重型货物密度厚度选型对照表与 4 步质量鉴别法。',
    date: '2026-04-15',
    category: '行业知识',
    readTime: '4 分钟阅读',
    code: 'GUIDE · 01 / EPE CUSHIONING',
    cover: '/images/v2/news/epe-foam-guide.webp',
    width: 1200,
    height: 675,
    tags: ['珍珠棉', 'EPE', '缓冲材料', '选购指南'],
    relatedSlugs: ['zhenzhumian', 'eva-paomian', 'fangjingdian-dai'],
    published: true,
    content: `珍珠棉（EPE，Expanded Polyethylene）是一种新型环保的包装材料，由低密度聚乙烯脂经物理发泡产生无数独立闭孔气泡构成。因其质轻、柔软、缓冲性能好、隔水防潮且可循环回收等优点，已成为珠三角电子、家具、玻璃与精密仪器行业包装的首选材料。

## 一、珍珠棉的主要类型

### 1. 普通珍珠棉
最常用的类型，密度一般在 18-25kg/m³，适合大多数普通产品的表面防护与缓冲包裹。

### 2. 高密度珍珠棉
密度在 25-35kg/m³，支撑力与抗压回弹性更强，适合精密仪器、重型家电及贵重设备内衬定位。

### 3. 防静电珍珠棉
表面电阻控制在 10⁸~10¹¹Ω，通常呈粉红色，适用于电子元器件、PCB 电路板等对静电敏感的工业产品。

## 二、选购关键参数对照表

| 应用场景 | 推荐 EPE 密度 | 建议厚度 | 推荐加工形态 |
|---|---|---|---|
| 家具 / 五金表面防刮 | 18-20kg/m³ | 0.5-3mm | 卷材 / 复膜片材 |
| 家电 / 灯饰护角缓冲 | 22-26kg/m³ | 10-25mm | L型护角 / 粘合框架 |
| 精密电子 / 仪器内托 | 28-35kg/m³ | 20-50mm | CNC 模切定位槽（可选防静电） |

## 三、应用场景建议

- **电子产品**：选择粉红防静电珍珠棉，厚度 5-20mm，配合防静电袋双重防护
- **家具运输**：选择高密度珍珠棉，厚度 10-20mm，重点加强边角护角
- **玻璃陶瓷**：选择高密度珍珠棉 + 气泡膜组合，兼顾抗震与抗挤压
- **食品冷链**：选择低密度珍珠棉复铝膜结构，兼顾隔热保温与成本控制

## 四、采购验货 4 步快速鉴别法

1. **看泡孔细腻度**：优质珍珠棉表面光滑、泡孔细密均匀呈自然乳白；劣质回收料发暗发黄且泡孔粗大易塌陷
2. **按压测回弹**：用力按压 3 秒松手，优质珍珠棉可迅速恢复原状，无明显永久凹痕
3. **测防静电阻值**：电子厂用防静电珍珠棉建议用表面电阻仪抽测，确保稳定在 10⁸~10¹¹Ω 范围内
4. **核对实测厚度与克重**：源头工厂直供支持按实测厚度与密度验收，避免中间环节下差偷薄`
  },
  {
    slug: 'packaging-tape-comparison',
    title: '透明胶带 vs 封箱胶带：企业采购该如何选择',
    summary: '从 BOPP 丙烯酸与热熔/橡胶胶系、初粘持粘、耐温范围与机用封箱适配性全面对比，避免爆箱返工。',
    date: '2026-04-08',
    category: '产品对比',
    readTime: '3 分钟阅读',
    code: 'COMPARE · 02 / BOPP TAPE',
    cover: '/images/v2/news/packaging-tape-comparison.webp',
    width: 1200,
    height: 675,
    tags: ['透明胶带', '封箱胶带', '采购指南', '粘接材料'],
    relatedSlugs: ['touming-jiaodai', 'shuangmian-jiaodai', 'pp-dabaodai'],
    published: true,
    content: `在企业的日常出货包装中，封箱胶带是使用频率最高的耗材之一。很多采购只关注单卷报价，却忽略了总厚度（微米 μm）与胶水体系的匹配，导致纸箱入库两天就翘边弹开或在低温仓库脱落。

## 一、基材与胶系对比

### 丙烯酸透明封箱胶带
- **基材**：双向拉伸聚丙烯（BOPP）薄膜
- **胶水**：水性丙烯酸压敏胶
- **特点**：透明度高、耐候耐老化表现优异、长期仓储不易脱胶发黄

### 橡胶 / 热熔型高速封箱胶带
- **基材**：BOPP 薄膜或加厚工业薄膜
- **胶水**：热熔胶或天然橡胶压敏胶
- **特点**：瞬时初粘力极强，适合低温环境或高速自动封箱流水线

## 二、核心参数选型对照表

| 对比维度 | 常规轻载胶带（42-45μm） | 工业加厚封箱胶（50-60μm） | 低温 / 重箱特种胶 |
|---|---|---|---|
| 适用箱重 | ≤ 8kg 轻型电商件 | 10-25kg 工业瓦楞箱 | 冷链 / 出口集装箱重货 |
| 持粘表现 | 常温稳定 | 高抗拉、长途不易翘边 | 0-5℃ 依然保持高初粘 |
| 推荐用法 | 手工封箱 | 半自动 / 全自动封箱机 | 重货配合 PP / PET 打包带 |

## 三、采购核价避坑要点

- **核对实足三要素**：务必同时确认总厚度（μm）× 实足长度（米）× 带宽（mm），而非只比单卷价格
- **重箱组合加固**：单箱重量超过 20kg 时，建议采用 55μm 以上加厚 BOPP 胶带并叠加 PP 或 PET 打包带防爆箱
- **印字防拆定制**：品牌出货及高价值电子件可定制企业 Logo 封箱印字，提升品牌识别度并防止途中拆封`
  },
  {
    slug: 'green-packaging-trend',
    title: '2026年绿色包装趋势：可降解材料与循环经济',
    summary: '梳理 2026 年环保法规与 EPR 要求，解析可回收单材质结构与 B2B 循环周转防护方案。',
    date: '2026-03-28',
    category: '行业动态',
    readTime: '3 分钟阅读',
    code: 'TREND · 03 / ECO PACKAGING',
    cover: '/images/v2/news/green-packaging-trend.webp',
    width: 1200,
    height: 675,
    tags: ['绿色包装', '可降解', '环保', '行业趋势'],
    relatedSlugs: ['zhenzhumian', 'pp-dabaodai', 'qipao-mo'],
    published: true,
    content: `随着出口欧美及国内大型品牌厂对 ESG 与包装可回收率提出明确标准，2026 年工业包装正从“单一低价”转向“轻量化、单材质易回收、耐用循环周转”。

## 一、政策与客户审核驱动

- **出口合规升级**：欧美客户逐步要求缓冲与捆扎材料明确材质标识，优先采用单一聚乙烯（PE/EPE）或聚丙烯（PP）可回收结构
- **减量化趋势**：通过提升材料拉伸强度与缓冲效率，在保障跌落测试达标的前提下减少单件塑料克重
- **循环周转包装**：在珠三角固定主机厂与配套厂往返供应链中，高密度可重复使用内衬占比持续上升

## 二、制造企业可优先落地的 3 个方向

### 1. 单一聚乙烯（PE / EPE）易回收体系
采用纯料 EPE 珍珠棉、LDPE 气泡膜与 PE 保护膜组合，下游拆包后无需繁琐分离即可直接归类再生，兼顾环保合规与防护成本。

### 2. 高强减薄工艺降克重
选用高拉伸 LLDPE 机用缠绕膜（以 17-20μm 高强膜替代传统 25μm 普通膜）及高强 PET 塑钢带替代钢带，减少单托耗材用量。

### 3. 耐用周转内衬方案
针对高频往返的 PCB、精密五金与汽车零部件周转箱，采用高密度 EVA 泡棉或加厚防静电 EPE 定制格栅，单套可周转使用数十次以上。`
  },
  {
    slug: 'company-expansion',
    title: '顺泰包装扩建新厂房，产能提升50%',
    summary: '未核实的历史示例稿，默认下架隐藏。',
    date: '2026-03-15',
    category: '公司动态',
    readTime: '3 分钟阅读',
    code: 'ARCHIVE / UNPUBLISHED',
    cover: '/images/v2/factory/factory-workshop.webp',
    width: 1200,
    height: 675,
    tags: ['公司动态'],
    relatedSlugs: ['zhenzhumian'],
    published: false,
    content: '该篇目含待核实数据，默认不对外发布。'
  },
  {
    slug: 'packaging-cost-control',
    title: '企业包装成本控制：5个实用策略帮你节省30%以上',
    summary: '从规格标准化、PET 塑钢带替代钢带、珠海本地就近直供与减少过度包装五个维度拆解工厂实战降本法。',
    date: '2026-03-02',
    category: '行业知识',
    readTime: '5 分钟阅读',
    code: 'COST · 04 / B2B OPTIMIZATION',
    cover: '/images/v2/news/packaging-cost-control.webp',
    width: 1200,
    height: 675,
    tags: ['成本控制', '包装设计', '采购优化'],
    relatedSlugs: ['pet-sugangdai', 'chanraomo', 'zhenzhumian'],
    published: true,
    content: `在制造业利润趋紧的背景下，包装耗材往往占产品出厂成本的 5%-15%。顺泰包装服务珠三角 500+ 工业企业 30 年的实战经验表明，通过科学的材料替代与供应链协同，完全可以在不降低防护等级的前提下显著降低综合支出。

## 一、减少过度包装与精准匹配厚度

许多企业出于保险心理盲目增加珍珠棉厚度或缠绕膜圈数。通过先寄样做实装跌落与运输测试，精准匹配密度和厚度，往往可节省 15%-25% 材料用量。

## 二、规格标准化与 SKU 合并

将相近产品的内衬尺寸、胶带宽度与缠绕膜幅宽归一化管理，可以显著带来三项收益：
- 批量排产获得更优源头出厂单价
- 减少仓储占用与呆滞料损耗
- 缩短产线频繁换卷与换模停机时间

## 三、常见工业材料替代降本对照表

| 原方案 | 推荐替代方案 | 参考综合降幅 | 典型适用场景 |
|---|---|---|---|
| 传统钢带捆扎 | ≥250MPa PET 塑钢带 | 30%-40% | 重型建材、石材、金属托盘 |
| 20mm 单层普通珍珠棉 | 15mm 高密度 EPE + 局部护角 | 20%-25% | 常规电子与家电外箱 |
| 零散外地多商采购 | 珠三角源头厂多品类打包直供 | 15%-20% | 珠海、中山、江门制造企业 |
| 整板满覆厚保护膜 | 按工况分级匹配剥离力 PE 膜 | 15%-30% | 不锈钢、铝型材与喷涂板材 |

## 四、珠三角源头厂就近直供与常备库存

包装材料体积蓬松、物流占比高。选择立足珠海金湾的源头工厂建立长期协议备货，既能跳过中间商加价，又能大幅压缩在途运费与自身仓库资金占用。`
  },
  {
    slug: 'pe-film-guide',
    title: 'PE保护膜选购全攻略：粘性等级与应用场景匹配',
    summary: '详解低/中/高粘（5–100g/25mm）剥离力标准，提供不锈钢、铝型材、亚克力与喷涂板粘性选型表。',
    date: '2026-02-20',
    category: '行业知识',
    readTime: '4 分钟阅读',
    code: 'GUIDE · 05 / PE FILM',
    cover: '/images/v2/news/pe-film-guide.webp',
    width: 1200,
    height: 675,
    tags: ['PE保护膜', '选购指南', '防护材料'],
    relatedSlugs: ['pe-baohumo', 'haimian-jiaotiao', 'qipao-mo'],
    published: true,
    content: `PE 保护膜是金属板材、铝型材、塑料板与玻璃加工运输中最常用的表面防护材料。现场最常见的两类客诉——“运输途中起边脱落”与“撕膜残胶难清理”——本质上都是粘性等级与表面粗糙度未匹配所致。

## 一、剥离力与粘性等级定义

### 1. 低粘（5-20g/25mm）
撕除极为顺畅、几乎无残胶风险，专为镜面、高光亚克力与光滑玻璃表面设计。

### 2. 中粘（20-50g/25mm）
贴附牢固且易剥离，广泛适配拉丝不锈钢、阳极氧化铝型材与普通光滑金属板材。

### 3. 高粘 / 超高粘（50-100g/25mm）
强劲附着力，专用于粗纹磨砂板、喷涂铝板、折弯冲压件及户外耐候防护场景。

## 二、常见被保护材质粘性选型表

| 被保护材质 | 推荐粘性等级 | 参考剥离力 | 常见膜色与注意事项 |
|---|---|---|---|
| 镜面不锈钢 / 玻璃 / 高光亚克力 | 微粘 / 低粘 | 5-20g/25mm | 高透明 / 浅蓝膜，避免长时间高温暴晒 |
| 拉丝不锈钢 / 阳极氧化铝型材 | 中粘 | 25-50g/25mm | 透明 / 黑白膜，沿拉丝纹理方向揭除 |
| 粗纹磨砂板 / 喷涂铝板 / 折弯件 | 高粘 / 超高粘 | 60-100g/25mm | 加厚黑白膜，贴膜前确认漆面完全固化 |

## 三、贴膜与仓储实操建议

1. **保持贴附面洁净干燥**：贴膜前彻底清除油污、金属粉尘与水分
2. **先做 48 小时贴附试样**：不同批次涂层表面张力有差异，顺泰支持按客户实板免费寄出 3 档粘性小样实测后再锁定量产
3. **控制存放周期**：建议在常温避光环境保存并于 6 个月内使用，避免长期重压叠放`
  }
]

function resolveCdnUrl(explicitCdnUrl?: string): string {
  if (explicitCdnUrl !== undefined) {
    return explicitCdnUrl
  }
  try {
    return useRuntimeConfig().app.cdnURL || ''
  } catch {
    return ''
  }
}

export function withNewsCdn(item: NewsItem, cdnURL?: string): NewsItem {
  const effectiveCdn = resolveCdnUrl(cdnURL)
  return {
    ...item,
    cover: resolvePublicAssetUrl(item.cover, effectiveCdn)
  }
}

/** Only published guides (5 items; company-expansion is excluded by default) */
export const newsItems: NewsItem[] = newsDefinitions.filter(item => item.published)

export const newsCategories = ['全部', '行业知识', '产品对比', '行业动态'] as const

export function useNews() {
  const config = useRuntimeConfig()
  return computed(() =>
    newsItems.map(item => withNewsCdn(item, config.app.cdnURL))
  )
}

export function getNewsBySlug(slug: string, cdnURL?: string): NewsItem | undefined {
  const found = newsItems.find(item => item.slug === slug)
  return found ? withNewsCdn(found, cdnURL) : undefined
}

export function getNewsByCategory(category: string, cdnURL?: string): NewsItem[] {
  const list =
    !category || category === '全部'
      ? newsItems
      : newsItems.filter(item => item.category === category)
  return list.map(item => withNewsCdn(item, cdnURL))
}
