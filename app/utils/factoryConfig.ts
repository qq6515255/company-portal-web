export interface VerifiedMetric {
  label: string
  value: string
  unit?: string
  note?: string
}

export interface FactoryCertificate {
  id: string
  title: string
  issuer: string
  image: string
  validUntil?: string
}

export interface FactoryScene {
  id: string
  index: string
  title: string
  caption: string
  image: string
  width: number
  height: number
  aspect: string
}

export interface CompanyMilestone {
  year: string
  title: string
  description: string
}

export interface QualityAssuranceItem {
  code: string
  title: string
  description: string
}

export interface CustomDeliveryStep {
  step: string
  title: string
  description: string
}

/**
 * Only populate after verified plant area / production line count is confirmed.
 * Empty array causes the optional metrics section to be skipped completely.
 */
export const verifiedMetrics: VerifiedMetric[] = []

/**
 * Only populate after genuine certificate scan images are provided.
 * Empty array causes the certificate section to be skipped completely.
 */
export const certificates: FactoryCertificate[] = []

export const HERO_FACTORY_IMAGE = '/images/v2/factory/shuntai-plant-facade.webp'

export const HERO_FACTORY_IMAGE_META = {
  src: HERO_FACTORY_IMAGE,
  width: 1248,
  height: 832,
  alt: '珠海市顺泰包装材料有限公司珠海金湾三期厂区实景正立面'
} as const

/** Backward-compatible alias pointing to the real factory facade asset */
export const HERO_WAREHOUSE_IMAGE = HERO_FACTORY_IMAGE

export const factoryScenes: FactoryScene[] = [
  {
    id: 'factory-workshop',
    index: '01',
    title: '数控分切主产线',
    caption: '顺泰金湾车间 · 数控分切主产线',
    image: '/images/v2/factory/factory-workshop.webp',
    width: 1600,
    height: 900,
    aspect: '16/9'
  },
  {
    id: 'factory-equipment',
    index: '02',
    title: '多辊复卷设备',
    caption: '多辊工业复卷分切设备',
    image: '/images/v2/factory/factory-equipment.webp',
    width: 1000,
    height: 750,
    aspect: '4/3'
  },
  {
    id: 'factory-storage',
    index: '03',
    title: 'EPE 成品堆垛仓',
    caption: '珍珠棉片材成品仓储区',
    image: '/images/v2/factory/factory-storage.webp',
    width: 1000,
    height: 750,
    aspect: '4/3'
  },
  {
    id: 'factory-shipping',
    index: '04',
    title: '成品打托发货区',
    caption: '成品装箱打托与珠三角发货区',
    image: '/images/v2/factory/factory-shipping.webp',
    width: 1000,
    height: 750,
    aspect: '4/3'
  }
]

export const companyMilestones: CompanyMilestone[] = [
  {
    year: '1996',
    title: '企业成立',
    description: '珠海市顺泰包装材料有限公司正式成立，起步深耕工业包装材料生产加工与本地企业配套服务。'
  },
  {
    year: '2015',
    title: '规模扩张',
    description: '更换厂房，扩大标准化生产车间与产能规模，配备完善的检测设备与成品仓储区。'
  },
  {
    year: '2023',
    title: '产品升级',
    description: '新增珍珠棉生产线，产品线更加丰富，完善缓冲、粘接、捆扎、防护与定制制袋 5 大防护体系。'
  },
  {
    year: '2025',
    title: '服务深化',
    description: '为珠三角 500+ 制造与供应链企业提供极具性价比的包装解决方案，持续提升快速打样与交付体验。'
  }
]

export const qualityAssurances: QualityAssuranceItem[] = [
  {
    code: 'QC-01',
    title: '来料检验控制',
    description: '严选优质 LDPE、BOPP、PET 与环保胶系原料，批次入库核对密度与克重，拒绝回收劣质混料。'
  },
  {
    code: 'QC-02',
    title: '规格实标抽检',
    description: '生产及出货环节抽测厚度、宽度、拉伸强度、剥离力与 ESD 表面电阻，杜绝下差偷薄。'
  },
  {
    code: 'QC-03',
    title: '常备安全库存',
    description: '常规规格珍珠棉、封箱胶带、缠绕膜、打包带与防静电袋现货常备，支持急单快速出库。'
  },
  {
    code: 'QC-04',
    title: '珠三角快捷直达',
    description: '立足珠海金湾三期厂区，快速响应珠海、中山、江门及珠三角核心工业区配送，外省稳定物流发运。'
  }
]

export const serviceIndustries: string[] = [
  '电子元器件 / PCB',
  '家具与白色家电',
  '建材五金 / 铝型材',
  '冷链生鲜保温',
  '食品与医药阻隔',
  '电商与仓储物流'
]

export const customDeliverySteps: CustomDeliveryStep[] = [
  {
    step: '01',
    title: '需求沟通与选型',
    description: '通过企微或电话沟通产品尺寸、重量、运输工况及防静电/耐温要求，30 分钟内给出推荐材质与初核报价。'
  },
  {
    step: '02',
    title: '快速打样确认',
    description: '按图纸或寄来实物快速切样/寄送标准样片，客户装机测试跌落防护与剥离粘性，满意后再锁单。'
  },
  {
    step: '03',
    title: '源头工厂排产质检',
    description: '珠海金湾工厂标准化车间排产，来料检验叠加厚度、密度、拉伸强度与表面电阻抽检，杜绝下差偷料。'
  },
  {
    step: '04',
    title: '珠三角专线 / 全国发货',
    description: '珠海、中山、江门及珠三角核心工业区快捷直达交付，外省订单支持稳定物流专车发运与常备库存补货。'
  }
]
