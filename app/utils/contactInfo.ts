export const SITE_ORIGIN = 'https://suntaizh.cn'

export const COMPANY_FULL_NAME = '珠海市顺泰包装材料有限公司'
export const COMPANY_SHORT_NAME = '顺泰包装'
export const BRAND_EN = 'SHUNTAI PACKAGING'
export const FOUNDED_YEAR = 1996
export const BRAND_LOGO_TRANSPARENT = '/images/v2/brand/shuntai-logo-transparent.png'
export const BRAND_LOGO_ONDARK = '/images/v2/brand/shuntai-logo-ondark.png'

export const COMPANY_PHONE = '0756-8677810'
export const COMPANY_PHONE_TEL = '07568677810'
export const COMPANY_EMAIL = '1322805852@qq.com'
export const COMPANY_ADDRESS = '广东省珠海市金湾区创业北路20号厂房(三期)'
export const COMPANY_POSTAL_CODE = '519000'
export const COMPANY_NAV_HINT = '导航搜索“珠海市顺泰包装”即可到达'

export const COMPANY_COORDS = {
  lng: 113.282937,
  lat: 22.096994
} as const

export const BUSINESS_HOURS = '周一至周六 08:30 - 18:00'
export const RESPONSE_PROMISE = '工作日 30 分钟内企微/电话响应'
export const SERVICE_REGION = '立足珠海金湾，辐射中山、江门等珠三角核心工业区，支持全国物流发货'
export const COMPANY_PHILOSOPHY = '质量第一、客户至上'

export const COMPANY_INTRO_PARAGRAPHS = [
  '珠海市顺泰包装材料有限公司成立于1996年，是一家专业从事包装材料生产、销售的企业。公司位于广东省珠海市金湾区创业北路20号厂房(三期)，拥有标准化的生产车间和完善的检测设备。',
  '我们主要产品包括：珍珠棉、泡沫棉（缓冲防震材料）、透明胶、双面胶、海绵胶（粘接密封材料）、打包带、保护膜（捆扎防护材料）以及各种规格制袋等，覆盖 EVA 泡棉、美纹纸胶带、缠绕膜、气泡膜、复合袋、自立袋与防静电袋等全系规格，广泛应用于电子、家具、建材、食品、医药等行业的包装需求。',
  '秉承“质量第一、客户至上”的经营理念，我们为珠海、中山、江门等珠三角地区企业提供极具性价比的包装解决方案，并支持全国稳定物流发运。'
] as const

export const ICP_NUMBER = '粤ICP备2026038180号-1'
export const ICP_URL = 'https://beian.miit.gov.cn/'
export const BAIDU_SITE_VERIFICATION = 'codeva-OciJm5N9YH'

/** Official QQ customer service number (copy-to-clipboard & display only; no tencent:// or wpa.qq.com links) */
export const QQ_NUMBER = '1322805852'
export const QQ_ICON_PATH = '/icon/QQ.svg'
/** Backward-compatible alias */
export const BACKUP_QQ_TEXT = QQ_NUMBER

export const AMAP_NAV_URL = `https://uri.amap.com/marker?position=${COMPANY_COORDS.lng},${COMPANY_COORDS.lat}&name=${encodeURIComponent(COMPANY_FULL_NAME)}`
export const BAIDU_MAP_NAV_URL = `https://api.map.baidu.com/marker?location=${COMPANY_COORDS.lat},${COMPANY_COORDS.lng}&title=${encodeURIComponent(COMPANY_FULL_NAME)}&content=${encodeURIComponent(COMPANY_ADDRESS)}&output=html&coord_type=gcj02`
