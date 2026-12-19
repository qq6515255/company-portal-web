export const SITE_ORIGIN = 'https://suntaizh.cn'

export const COMPANY_FULL_NAME = '珠海市顺泰包装材料有限公司'
export const COMPANY_SHORT_NAME = '顺泰包装'
export const BRAND_EN = 'SHUNTAI PACKAGING'
export const FOUNDED_YEAR = 1996

export const COMPANY_PHONE = '0756-8677810'
export const COMPANY_PHONE_TEL = '07568677810'
export const COMPANY_EMAIL = '1322805852@qq.com'
export const COMPANY_ADDRESS = '广东省珠海市金湾区创业北路20号厂房（三期）'
export const COMPANY_POSTAL_CODE = '519000'

export const COMPANY_COORDS = {
  lng: 113.282937,
  lat: 22.096994
} as const

export const BUSINESS_HOURS = '周一至周六 08:30 - 18:00'
export const RESPONSE_PROMISE = '工作日 30 分钟内企微/电话响应'
export const SERVICE_REGION = '立足珠海金湾，快速直达中山、江门及珠三角核心工业区，支持全国物流发货'

export const ICP_NUMBER = '粤ICP备2026038180号-1'
export const ICP_URL = 'https://beian.miit.gov.cn/'
export const BAIDU_SITE_VERIFICATION = 'codeva-OciJm5N9YH'

/** Pure-text backup contact reference only (no tencent:// or wpa.qq.com links) */
export const BACKUP_QQ_TEXT = '1322805852'

export const AMAP_NAV_URL = `https://uri.amap.com/marker?position=${COMPANY_COORDS.lng},${COMPANY_COORDS.lat}&name=${encodeURIComponent(COMPANY_FULL_NAME)}`
export const BAIDU_MAP_NAV_URL = `https://api.map.baidu.com/marker?location=${COMPANY_COORDS.lat},${COMPANY_COORDS.lng}&title=${encodeURIComponent(COMPANY_FULL_NAME)}&content=${encodeURIComponent(COMPANY_ADDRESS)}&output=html&coord_type=gcj02`
