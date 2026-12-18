import { computed } from 'vue'
import { useRuntimeConfig } from '#imports'
import { resolvePublicAssetUrl } from '~/utils/publicAsset'

export interface Product {
  id: string
  name: string
  category: string
  material: string
  materialBadge: string
  spec: string
  form: string
  custom: string
  moq: string
  desc: string
  detailDesc: string
  image: string
  width: number
  height: number
  features: string[]
  applications: string[]
}

export interface ProductCategoryMeta {
  id: string
  code: string
  index: string
  summary: string
  highlightSpec: string
  featuredSlug: string
}

export const productCategories: ProductCategoryMeta[] = [
  {
    id: '缓冲材料',
    code: 'CUSHIONING',
    index: '01',
    summary: 'EPE 珍珠棉、EPS/PU 泡沫棉与高弹 EVA 泡棉，支持异形 CNC 模切与防静电定制。',
    highlightSpec: '厚度 0.5–50mm · CNC 定制',
    featuredSlug: 'zhenzhumian'
  },
  {
    id: '粘接材料',
    code: 'ADHESIVE',
    index: '02',
    summary: '高透 BOPP 封箱胶、多粘性双面胶及耐高温美纹纸，撕拉顺畅不残胶。',
    highlightSpec: '宽度 12–72mm · 耐温 120℃',
    featuredSlug: 'touming-jiaodai'
  },
  {
    id: '捆扎材料',
    code: 'STRAPPING',
    index: '03',
    summary: '机用/手用 PP 打包带、替代钢带的 PET 塑钢带与高拉伸 LLDPE 托盘缠绕膜。',
    highlightSpec: '拉伸 ≥250MPa · 15–50μm',
    featuredSlug: 'pet-sugangdai'
  },
  {
    id: '防护材料',
    code: 'PROTECTIVE',
    index: '04',
    summary: '多剥离力 PE 表面保护膜、背胶密封海绵条与独立气泡缓冲膜卷/片材。',
    highlightSpec: '低/中/高粘 · 耐候密封',
    featuredSlug: 'pe-baohumo'
  },
  {
    id: '定制制袋',
    code: 'CUSTOM BAGS',
    index: '05',
    summary: '高阻隔铝箔复合袋、陈列拉链自立袋与 10⁶~10¹¹Ω 电子级 ESD 防静电袋。',
    highlightSpec: 'ESD 10⁶~10¹¹Ω · 多层复合',
    featuredSlug: 'fangjingdian-dai'
  }
]

export const categories = ['全部', '缓冲材料', '粘接材料', '捆扎材料', '防护材料', '定制制袋'] as const

export const productDefinitions: Product[] = [
  {
    id: 'zhenzhumian',
    name: '珍珠棉',
    category: '缓冲材料',
    material: 'EPE',
    materialBadge: 'EPE',
    spec: '厚度 0.5–50mm',
    form: '卷材 / 片材 / 异形冲切',
    custom: '厚度、密度、防静电、复膜',
    moq: '常规规格现货，定制支持免费打样',
    desc: '低密度聚乙烯物理发泡，隔水防潮、柔韧抗撞、环保可回收，支持防静电与精准异形模切。',
    detailDesc: '珍珠棉（EPE）由低密度聚乙烯脂经物理发泡产生无数独立闭孔气泡构成。具有隔水防潮、防震抗撞、隔音保温、韧性强与可循环再造等优点，支持按客户实物图纸进行 CNC 雕刻、冲切模切与防静电定制。',
    image: '/images/v2/products/zhenzhumian.webp',
    width: 1200,
    height: 900,
    features: [
      '独立闭孔发泡结构，优异抗震缓冲性能',
      '隔水防潮不吸水，柔韧耐弯折不易断裂',
      '支持 CNC 雕刻、冲切、粘合定型内衬加工',
      '可选粉红防静电配方，适配精密电子元器件'
    ],
    applications: ['电子元器件', '家具家电', '玻璃陶瓷', '医疗器械', '精密仪器']
  },
  {
    id: 'paomomian',
    name: '泡沫棉',
    category: '缓冲材料',
    material: 'EPS/PU',
    materialBadge: 'EPS / PU',
    spec: '密度 10–50kg/m³',
    form: '板材 / 填充块 / 成型护角',
    custom: '密度、尺寸切割、阻燃等级',
    moq: '按立方或片数起订，支持快速切样',
    desc: '超轻质缓冲与隔热保温材料，吸音降噪、抗压经济，广泛用于家电护角与冷链保温箱内衬。',
    detailDesc: '泡沫棉采用聚苯乙烯（EPS）或聚氨酯（PU）为原料，兼具质轻、隔热、吸音、减震与高性价比抗压支撑特性。广泛应用于家电护角、冷链物流保温箱、建材保温及重型易碎品缓冲填充。',
    image: '/images/v2/products/paomomian.webp',
    width: 1200,
    height: 900,
    features: [
      '密度 10–50kg/m³ 多档可选，轻质降低运费',
      '导热系数低，优异隔热保温与冷链防护表现',
      '高性价比抗压支撑，有效保护重型家电边角',
      '支持按图纸热丝精准切割异形缓冲结构'
    ],
    applications: ['家电包装', '冷链保温箱', '建材保温', '精密仪器', '易碎品填充']
  },
  {
    id: 'eva-paomian',
    name: 'EVA泡棉',
    category: '缓冲材料',
    material: 'EVA',
    materialBadge: 'EVA',
    spec: '硬度 20–60 度',
    form: '卷片 / 模切内衬 / 背胶垫',
    custom: '邵氏硬度、颜色、植绒、背胶',
    moq: '支持来图打样确认后批量模切',
    desc: '高弹性快速回弹、防水防潮、耐油耐腐蚀、色彩可定制，适合高精密仪器与电子防震内托。',
    detailDesc: 'EVA（乙烯-醋酸乙烯共聚物）泡棉具有细腻闭孔结构与优异回弹性，多次跌落冲击不易永久变形。具备防水防潮、耐油污耐化学腐蚀等特性，支持植绒、复合背胶与高精度 CNC 内衬成型。',
    image: '/images/v2/products/eva-paomian.webp',
    width: 1200,
    height: 900,
    features: [
      '高回弹抗形变，多次跌落防护性能稳定',
      '细密闭孔结构，防水防潮且耐油污腐蚀',
      '20–60 度邵氏硬度及黑白彩色多档定制',
      '可复合双面胶或表面植绒，提升精密包装质感'
    ],
    applications: ['电子防震垫', '箱包内衬', '汽车内饰', '精密仪器', '运动护具']
  },
  {
    id: 'touming-jiaodai',
    name: '透明胶带',
    category: '粘接材料',
    material: 'BOPP',
    materialBadge: 'BOPP',
    spec: '宽度 12–72mm',
    form: '手用卷 / 机用大卷 / 印字',
    custom: '宽度、长度、微米厚度、印LOGO',
    moq: '按箱供应，支持定制企业封箱印字',
    desc: 'BOPP 基材配高性能丙烯酸压敏胶，高透明度、持粘力强、拉断力稳定，适合高速封箱与物流打包。',
    detailDesc: '透明胶带以优质双向拉伸聚丙烯（BOPP）薄膜为基材，均匀涂覆高性能丙烯酸压敏胶。具有高透明度、初粘与持粘均衡、不易断膜翘边等特点，适配手工封箱与全自动高速封箱机。',
    image: '/images/v2/products/touming-jiaodai.webp',
    width: 1200,
    height: 900,
    features: [
      '高透 BOPP 基材，封箱平整不遮挡箱面条码',
      '初粘与持粘均衡，冷热温差环境不易翘边',
      '抗拉强韧不易断膜，流畅适配全自动封箱机',
      '源头分切足米实标，支持定制企业防拆印字'
    ],
    applications: ['纸箱封箱', '快递物流', '工厂出货', '办公封装', '仓储周转']
  },
  {
    id: 'shuangmian-jiaodai',
    name: '双面胶带',
    category: '粘接材料',
    material: 'PET/棉纸',
    materialBadge: 'PET/棉纸/无纺布',
    spec: '粘性 高/中/低',
    form: '分切卷材 / 模切成型片',
    custom: '基材类型、胶系、宽度、模切',
    moq: '支持按需分切宽度与寄样试粘',
    desc: '双面均匀涂覆高性能压敏胶，易模切、耐温耐候，多基材多粘性等级匹配电子组装与工业粘贴。',
    detailDesc: '双面胶带以棉纸、PET 膜或无纺布为基材，两面均匀涂覆高性能压敏胶。厚度均匀、贴合紧密且易冲压模切，提供高、中、低多种粘性等级，满足电子组装、皮革箱包与工业固定需求。',
    image: '/images/v2/products/shuangmian-jiaodai.webp',
    width: 1200,
    height: 900,
    features: [
      '提供棉纸、PET、无纺布等多种工业基材',
      '高/中/低粘性按被粘表面材质精准匹配',
      '厚度均匀平整，适配自动化冲压模切加工',
      '耐温耐候性好，长期固定不易脱胶移位'
    ],
    applications: ['电子组装', '皮革箱包', '工艺品拼接', '广告标识', '地毯固定']
  },
  {
    id: 'meiwenzhi-jiaodai',
    name: '美纹纸胶带',
    category: '粘接材料',
    material: '美纹纸',
    materialBadge: '美纹纸',
    spec: '耐温 80–120℃',
    form: '标准分切卷材',
    custom: '耐温等级、宽度、长度',
    moq: '常规多宽现货常备，支持烤漆测试寄样',
    desc: '优质皱纹纸基材，易手撕无需工具、撕除不残胶、耐温 80–120℃，专注喷涂遮蔽与分色保护。',
    detailDesc: '美纹纸胶带以柔韧皱纹纸为基材，涂覆耐温橡胶或丙烯酸压敏胶。具有易手撕、贴服曲面不渗漆、中高温烘烤撕除不残胶等特点，广泛用于汽车喷漆遮蔽、五金烤漆与装修分色。',
    image: '/images/v2/products/meiwenzhi-jiaodai.webp',
    width: 1200,
    height: 900,
    features: [
      '手撕顺畅且边缘平整，喷涂遮蔽不渗漆',
      '中高温烘烤撕除不残胶、不损伤底层漆面',
      '表面可直接书写标记，贴服曲面不易起翘',
      '提供常温级及 80–120℃ 烤漆耐高温多档规格'
    ],
    applications: ['汽车喷漆遮蔽', '五金烤漆', '装修分色', '电子波峰焊', '临时定位']
  },
  {
    id: 'pp-dabaodai',
    name: 'PP打包带',
    category: '捆扎材料',
    material: 'PP',
    materialBadge: 'PP',
    spec: '宽度 9–19mm',
    form: '机用卷 / 手用卷',
    custom: '宽度、厚度、颜色、印字',
    moq: '按卷/托供应，适配主流半/全自动机',
    desc: '聚丙烯挤出拉伸成型，韧性强抗拉断、比重轻米数足，流畅适配全自动与半自动打包机。',
    detailDesc: 'PP（聚丙烯）打包带经精密挤出与拉伸压花成型，带身平直度高不卡带，具有韧性强、抗拉断、比重轻等优势。配合半自动或全自动打包机高效作业，广泛用于纸箱与托盘捆扎。',
    image: '/images/v2/products/pp-dabaodai.webp',
    width: 1200,
    height: 900,
    features: [
      '带身直度好不偏斜，顺畅适配全自动打包机',
      '高韧性抗拉断，单卷米数足降低单箱耗材成本',
      '白、黄、蓝、黑多色可选并支持定制企业印字',
      '环保聚丙烯可回收，符合外贸出口包装规范'
    ],
    applications: ['纸箱打包', '托盘固定', '物流仓储', '家电捆扎', '建材出货']
  },
  {
    id: 'pet-sugangdai',
    name: 'PET塑钢带',
    category: '捆扎材料',
    material: 'PET',
    materialBadge: 'PET',
    spec: '拉伸强度 ≥250MPa',
    form: '机用 / 气动电动工具卷',
    custom: '带宽 12–25mm、压花/光面',
    moq: '重型工业常备现货，支持寄样测拉力',
    desc: '高强度聚酯塑钢打包带，拉伸强度 ≥250MPa，替代传统钢带降本且不生锈、不伤手、锁紧力持久。',
    detailDesc: 'PET 塑钢带（聚酯打包带）拉伸强度 ≥250MPa，具有媲美钢带的抗拉与延伸保持力，同时具备不生锈、无锋利边缘、耐候环保等优势，是建材、石材、金属型材与重型托盘捆扎替代钢带的优选方案。',
    image: '/images/v2/products/pet-sugangdai.webp',
    width: 1200,
    height: 900,
    features: [
      '拉伸强度 ≥250MPa，强劲承重可直接替代钢带',
      '不生锈不污染货物表面，无锋利毛边操作更安全',
      '优异延伸保持力，长途运输颠簸不易松脱',
      '相比钢带综合包装成本可降低约 30%–40%'
    ],
    applications: ['重型机械', '建材石材', '金属型材', '大型托盘', '化纤棉花']
  },
  {
    id: 'chanraomo',
    name: '缠绕膜',
    category: '捆扎材料',
    material: 'LLDPE',
    materialBadge: 'LLDPE',
    spec: '厚度 15–50μm',
    form: '手用卷 / 机用缠绕卷',
    custom: '厚度、宽幅、净重、颜色',
    moq: '支持按净重实称交付，绝不虚标管芯',
    desc: '优质 LLDPE 线性低密度聚乙烯共挤流延，高拉伸率省膜、强自粘无需胶带，防潮防尘防托盘散落。',
    detailDesc: '缠绕膜以进口及优质 LLDPE 为主要原料，经多层共挤流延工艺成型。具备高拉伸倍数、强抗穿刺撕裂及稳定自粘性，打托紧实防潮防尘，支持手用小卷与高速机用预拉伸大卷定制。',
    image: '/images/v2/products/chanraomo.webp',
    width: 1200,
    height: 900,
    features: [
      '高拉伸率与抗穿刺撕裂表现，单托省膜降本',
      '单面/双面自粘稳固贴合，无需额外胶带固定',
      '高透明便于扫码验货，有效防潮防尘防散落',
      '严格区分净重与纸管重量，按实称规格交付'
    ],
    applications: ['托盘缠绕', '物流运输', '仓储防尘', '家具集装', '出口打托']
  },
  {
    id: 'pe-baohumo',
    name: 'PE保护膜',
    category: '防护材料',
    material: 'PE',
    materialBadge: 'PE',
    spec: '粘性 低/中/高',
    form: '透明 / 蓝膜 / 黑白膜卷材',
    custom: '剥离力 5–100g、厚度、宽幅',
    moq: '支持按板材材质免费寄样测试剥离力',
    desc: '聚乙烯基材精密涂布压敏胶，高透明不影响外观，粘性按材质分级匹配，撕除不残胶不留影。',
    detailDesc: 'PE 保护膜以优质聚乙烯薄膜为基材，精密涂布可控剥离力压敏胶。针对镜面不锈钢、拉丝板、铝型材、亚克力与喷涂板材提供低/中/高多档粘性，加工折弯及运输全程防划伤，撕除干净不残胶。',
    image: '/images/v2/products/pe-baohumo.webp',
    width: 1200,
    height: 900,
    features: [
      '低/中/高多档剥离力（5–100g/25mm）精准适配',
      '贴覆平整无晶点气泡，耐候抗紫外线老化',
      '板材折弯、冲压与长途运输全程防护表面划伤',
      '撕除顺畅不残胶不留影，保护高光洁度表面'
    ],
    applications: ['不锈钢板', '铝型材', '亚克力塑料板', '玻璃建材', '电子屏幕']
  },
  {
    id: 'haimian-jiaotiao',
    name: '海绵胶条',
    category: '防护材料',
    material: 'EVA/EPDM',
    materialBadge: 'EVA / CR / EPDM',
    spec: '规格 按需定制',
    form: '单/双面背胶盘卷 / 模切条',
    custom: '材质、宽厚尺寸、阻燃、背胶',
    moq: '支持来图按宽厚分切与模切打样',
    desc: '高密度工业海绵单/双面背胶，具备密封防水、减震缓冲、隔音降噪与耐候抗老化性能。',
    detailDesc: '海绵胶条选用 EVA、CR 氯丁橡胶或 EPDM 三元乙丙工业发泡海绵为基材，单面或双面复合强力压敏胶。具备优异压缩回弹率、防尘防水密封及隔音减震效果，支持分切盘卷与异形垫片模切。',
    image: '/images/v2/products/haimian-jiaotiao.webp',
    width: 1200,
    height: 900,
    features: [
      'EVA / CR / EPDM 多材质应对不同耐候工况',
      '强力工业背胶贴合紧密，现场施工安装便捷',
      '高压缩回弹率，持久防尘防水与隔音减震',
      '宽度、厚度及异形密封垫片均支持来图定制'
    ],
    applications: ['门窗密封', '电子机柜减震', '汽车隔音', '空调管道', '工业设备密封']
  },
  {
    id: 'qipao-mo',
    name: '气泡膜',
    category: '防护材料',
    material: 'LDPE',
    materialBadge: 'LDPE',
    spec: '卷装 / 片装 / 袋装',
    form: '单双面气泡卷 / 气泡袋',
    custom: '泡径 6–25mm、幅宽、防静电',
    moq: '常规幅宽现货供应，支持制袋与复合',
    desc: 'LDPE 独立密闭气泡结构，抗压减震、质轻防潮防水，支持小泡/大泡及防静电气泡袋定制。',
    detailDesc: '气泡膜以低密度聚乙烯（LDPE）经挤出吸塑成型，密布饱满独立气囊，能均匀分散外部撞击压力。质轻防潮防水，可按需定制平口气泡袋、自粘气泡信封袋、双面加强型或复合珍珠棉高强结构。',
    image: '/images/v2/products/qipao-mo.webp',
    width: 1200,
    height: 900,
    features: [
      '饱满独立密闭气囊，均匀缓冲外部撞击与挤压',
      '质轻柔软防潮防水，有效控制快递物流计费重',
      '支持定制平口气泡袋、自粘袋与防静电配方',
      '提供小泡/中泡/大泡及复合珍珠棉加强方案'
    ],
    applications: ['电商物流', '玻璃陶瓷', '精密仪器', '家具家电', '五金配件']
  },
  {
    id: 'fuhedai',
    name: '复合袋',
    category: '定制制袋',
    material: 'PE/PET/AL/NY',
    materialBadge: 'PE/PET/AL/NY',
    spec: '尺寸 按需定制',
    form: '三边封 / 中封 / 真空铝箔袋',
    custom: '材质结构、袋型、厚度、多色印刷',
    moq: '按尺寸工艺核价，支持先寄空白结构样',
    desc: '多层薄膜精密干式复合，提供优异阻氧、避光、防潮与耐蒸煮性能，支持多色高清凹版印刷。',
    detailDesc: '复合袋通过干式或无溶剂工艺将 PE、PET、AL 铝箔、NY 尼龙等多层功能薄膜精密复合，实现高阻隔、防潮阻氧、避光抽真空及耐蒸煮杀菌性能。热封边牢固抗跌落，适配食品、医药与工业防潮包装。',
    image: '/images/v2/products/fuhedai.webp',
    width: 1200,
    height: 900,
    features: [
      'PE/PET/AL/NY 多层功能复合，高阻隔锁鲜防氧化',
      '可选铝箔避光、抽真空尼龙及高温蒸煮结构',
      '热封强度高、密封严密抗跌落，漏袋率极低',
      '支持企业品牌多色凹版印刷与易撕口/圆角定制'
    ],
    applications: ['食品包装', '医药铝箔袋', '电子防潮真空', '化工原料', '宠物食品']
  },
  {
    id: 'zilidai',
    name: '自立袋',
    category: '定制制袋',
    material: 'PE/复合',
    materialBadge: 'PE / 复合',
    spec: '材质 PE / 复合',
    form: '拉链自立袋 / 开窗自立袋',
    custom: '尺寸、磨砂/光面、拉链、开窗',
    moq: '常规通用袋现货，定制印刷快速排产',
    desc: '底部风琴站立结构便于终端陈列，配重复密封拉链，可选透明展示窗与高阻隔复合材质。',
    detailDesc: '自立袋采用底部风琴折边结构，盛装后可自然平稳站立陈列。搭配高品质凹凸扣自封拉链实现多次开合防潮密封，可选磨砂哑光、透明开窗或高阻隔复合材质，广泛用于零食、调味品与日化补充装。',
    image: '/images/v2/products/zilidai.webp',
    width: 1200,
    height: 900,
    features: [
      '底部挺括平稳站立，显著提升货架陈列视觉力',
      '配高品质自封拉链，支持多次开合防潮密封',
      '可选透明展示窗、牛皮纸复合或哑光磨砂质感',
      '支持定制尺寸、多色印刷、飞机挂孔与圆角设计'
    ],
    applications: ['零食坚果', '调味品', '茶叶咖啡', '宠物食品', '日化补充装']
  },
  {
    id: 'fangjingdian-dai',
    name: '防静电袋',
    category: '定制制袋',
    material: 'ESD',
    materialBadge: 'ESD 10⁶~10¹¹Ω',
    spec: '表面电阻 10⁶~10¹¹Ω',
    form: '屏蔽袋 / 防静电PE袋 / 网格袋',
    custom: '尺寸、厚度、自封口、印ESD警示标',
    moq: '电子厂常备规格现货，支持洁净室定制',
    desc: '专业防静电配方与多层屏蔽结构，表面电阻稳定在 10⁶~10¹¹Ω，有效防护敏感电子元器件免受静电击穿。',
    detailDesc: '防静电袋采用专业防静电 PE 配方或多层金属化防静电屏蔽结构，表面电阻稳定控制在 10⁶~10¹¹Ω 工业标准区间，有效泄放静电积累并屏蔽外部静电场，保护 IC 芯片、PCB 电路板与精密元器件安全储运。',
    image: '/images/v2/products/fangjingdian-dai.webp',
    width: 1200,
    height: 900,
    features: [
      '表面电阻稳定受控于 10⁶~10¹¹Ω 工业 ESD 标准',
      '有效泄放静电积累，防护 IC 芯片与 PCB 板击穿',
      '提供粉红防静电 PE 袋、银灰屏蔽袋与网格袋',
      '无尘洁净工艺，支持印刷 ESD 警示标与批次信息'
    ],
    applications: ['IC 芯片', 'PCB 电路板', '电子元器件', '精密仪器', '硬盘存储']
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

export function withProductCdn(product: Product, cdnURL?: string): Product {
  const effectiveCdn = resolveCdnUrl(cdnURL)
  return {
    ...product,
    image: resolvePublicAssetUrl(product.image, effectiveCdn)
  }
}

export function formatProductOptionLabel(product: Pick<Product, 'name' | 'material'>): string {
  return `${product.name}（${product.material}）`
}

export function useProducts() {
  const config = useRuntimeConfig()
  return computed(() =>
    productDefinitions.map(product => withProductCdn(product, config.app.cdnURL))
  )
}

export function getProductById(id: string, cdnURL?: string): Product | undefined {
  const found = productDefinitions.find(product => product.id === id)
  return found ? withProductCdn(found, cdnURL) : undefined
}

export function getProductsByCategory(category: string, cdnURL?: string): Product[] {
  const list =
    !category || category === '全部'
      ? productDefinitions
      : productDefinitions.filter(product => product.category === category)
  return list.map(product => withProductCdn(product, cdnURL))
}

export function getRelatedProducts(productId: string, limit = 3, cdnURL?: string): Product[] {
  const current = productDefinitions.find(p => p.id === productId)
  if (!current) {
    return productDefinitions.slice(0, limit).map(p => withProductCdn(p, cdnURL))
  }

  const sameCategory = productDefinitions.filter(
    p => p.category === current.category && p.id !== current.id
  )
  const crossCategory = productDefinitions.filter(p => p.category !== current.category)
  return [...sameCategory, ...crossCategory]
    .slice(0, limit)
    .map(p => withProductCdn(p, cdnURL))
}

export function filterProducts(
  products: Product[],
  category: string,
  keyword: string
): Product[] {
  const normalizedCat = category && category !== '全部' ? category : ''
  const q = keyword.trim().toLowerCase()

  return products.filter(p => {
    const matchCat = !normalizedCat || p.category === normalizedCat
    if (!matchCat) return false
    if (!q) return true

    const haystack = [
      p.name,
      p.material,
      p.materialBadge,
      p.category,
      p.spec,
      p.desc,
      p.form,
      p.custom,
      ...p.applications
    ]
      .join(' ')
      .toLowerCase()

    return haystack.includes(q)
  })
}
