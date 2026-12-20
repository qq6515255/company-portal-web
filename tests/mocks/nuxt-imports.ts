import { reactive, ref, computed } from 'vue'

export interface MockRuntimeConfig {
  app: {
    cdnURL: string
  }
  public: {
    inquiryApiUrl: string
    wecomQrUrl: string
    amapApiKey: string
    amapSecurityJsCode: string
    siteOrigin: string
  }
}

const runtimeConfigState: MockRuntimeConfig = reactive({
  app: {
    cdnURL: ''
  },
  public: {
    inquiryApiUrl: '/api/public/website-inquiry',
    wecomQrUrl: '',
    amapApiKey: '',
    amapSecurityJsCode: '',
    siteOrigin: 'https://suntaizh.cn'
  }
})

const routeState = reactive<{
  path: string
  fullPath: string
  query: Record<string, string | undefined>
  params: Record<string, string>
  hash: string
}>({
  path: '/',
  fullPath: '/',
  query: {},
  params: {},
  hash: ''
})

export const mockRouterPush = (to: unknown) => {
  if (typeof to === 'string') {
    routeState.path = to
    routeState.fullPath = to
  } else if (to && typeof to === 'object') {
    const obj = to as { path?: string; query?: Record<string, string | undefined>; hash?: string }
    if (obj.path) routeState.path = obj.path
    if (obj.query) routeState.query = { ...obj.query }
    if (obj.hash !== undefined) routeState.hash = obj.hash
  }
  return Promise.resolve()
}

export const mockRouterReplace = mockRouterPush

export function __setMockRuntimeConfig(partial: {
  app?: Partial<MockRuntimeConfig['app']>
  public?: Partial<MockRuntimeConfig['public']>
}) {
  if (partial.app) {
    Object.assign(runtimeConfigState.app, partial.app)
  }
  if (partial.public) {
    Object.assign(runtimeConfigState.public, partial.public)
  }
}

export function __resetMockRuntimeConfig() {
  runtimeConfigState.app.cdnURL = ''
  runtimeConfigState.public.inquiryApiUrl = '/api/public/website-inquiry'
  runtimeConfigState.public.wecomQrUrl = ''
  runtimeConfigState.public.amapApiKey = ''
  runtimeConfigState.public.amapSecurityJsCode = ''
  runtimeConfigState.public.siteOrigin = 'https://suntaizh.cn'
}

export function __setMockRoute(partial: Partial<typeof routeState>) {
  Object.assign(routeState, partial)
}

export function __resetMockRoute() {
  routeState.path = '/'
  routeState.fullPath = '/'
  routeState.query = {}
  routeState.params = {}
  routeState.hash = ''
}

const stateStore = new Map<string, ReturnType<typeof ref>>()

export function useState<T>(key: string, init?: () => T) {
  if (!stateStore.has(key)) {
    stateStore.set(key, ref(init ? init() : undefined))
  }
  return stateStore.get(key)!
}

export function __resetMockState() {
  stateStore.clear()
}

export function useRuntimeConfig() {
  return runtimeConfigState
}

export function useRoute() {
  return routeState
}

export function useRouter() {
  return {
    push: mockRouterPush,
    replace: mockRouterReplace
  }
}

export function navigateTo(to: unknown) {
  return mockRouterPush(to)
}

export const lastHeadInput = ref<unknown>(null)
export const lastSeoMetaInput = ref<unknown>(null)

export function useHead(input: unknown) {
  lastHeadInput.value = input
}

export function useSeoMeta(input: unknown) {
  lastSeoMetaInput.value = input
}

export function createError(err: { statusCode: number; statusMessage?: string; message?: string }) {
  const error = new Error(err.statusMessage || err.message || 'Error') as Error & { statusCode: number }
  error.statusCode = err.statusCode
  return error
}

export { computed, ref, reactive }
