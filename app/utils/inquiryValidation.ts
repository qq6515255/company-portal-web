export interface InquiryFormValues {
  contactName: string
  phone: string
  companyName: string
  productInterest: string
  requirement: string
  website_hp: string
}

export type InquiryFieldName = keyof Omit<InquiryFormValues, 'website_hp'>
export type InquiryFieldErrors = Partial<Record<InquiryFieldName, string>>

export const CHINA_PHONE_RE = /^(1[3-9]\d{9}|0\d{2,3}-?\d{7,8})$/

export function normalizePhoneInput(raw: string): string {
  return raw.trim().replace(/\s+/g, '')
}

export function validateInquiryValues(values: InquiryFormValues): {
  valid: boolean
  errors: InquiryFieldErrors
} {
  const errors: InquiryFieldErrors = {}

  const contactName = values.contactName.trim()
  if (contactName.length < 2 || contactName.length > 30) {
    errors.contactName = '请填写 2–30 个字符的联系人称呼'
  }

  const normalizedPhone = normalizePhoneInput(values.phone)
  if (!CHINA_PHONE_RE.test(normalizedPhone)) {
    errors.phone = '请输入正确的 11 位手机号或带区号座机号'
  }

  const companyName = values.companyName.trim()
  if (companyName.length > 60) {
    errors.companyName = '公司名称请控制在 60 个字符以内'
  }

  const productInterest = values.productInterest.trim()
  if (productInterest.length > 80) {
    errors.productInterest = '意向产品说明请控制在 80 个字符以内'
  }

  const requirement = values.requirement.trim()
  if (requirement.length < 5 || requirement.length > 500) {
    errors.requirement = '请填写 5–500 个字符的需求说明（如规格尺寸、数量或打样要求）'
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors
  }
}

export function formatInquiryCopyText(values: InquiryFormValues): string {
  const lines = [
    '【顺泰包装官网询盘】',
    `联系人：${values.contactName.trim() || '未填写'}`,
    `联系电话：${values.phone.trim() || '未填写'}`,
    `公司名称：${values.companyName.trim() || '未填写'}`,
    `意向产品：${values.productInterest.trim() || '待确认'}`,
    `需求说明：${values.requirement.trim() || '未填写'}`
  ]
  return lines.join('\n')
}
