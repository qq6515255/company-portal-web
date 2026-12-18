import { useState } from '#imports'

export interface ToastState {
  visible: boolean
  message: string
  tone: 'dark' | 'success' | 'warning'
}

let toastTimer: ReturnType<typeof setTimeout> | null = null

export function useToast() {
  const state = useState<ToastState>('shuntai-toast', () => ({
    visible: false,
    message: '',
    tone: 'dark'
  }))

  const showToast = (message: string, tone: ToastState['tone'] = 'dark', durationMs = 2400) => {
    state.value = { visible: true, message, tone }
    if (toastTimer) {
      clearTimeout(toastTimer)
    }
    toastTimer = setTimeout(() => {
      state.value = { ...state.value, visible: false }
    }, durationMs)
  }

  const copyToClipboard = async (text: string, okMessage = '已复制到剪贴板 ✓') => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text)
        showToast(okMessage, 'success')
        return true
      }
    } catch {
      // Fallback below
    }

    if (typeof document !== 'undefined') {
      const textarea = document.createElement('textarea')
      textarea.value = text
      textarea.setAttribute('readonly', '')
      textarea.style.position = 'fixed'
      textarea.style.left = '-9999px'
      document.body.appendChild(textarea)
      textarea.select()
      try {
        document.execCommand('copy')
        showToast(okMessage, 'success')
        return true
      } catch {
        showToast(`请手动复制：${text}`, 'warning')
        return false
      } finally {
        document.body.removeChild(textarea)
      }
    }

    return false
  }

  return {
    state,
    showToast,
    copyToClipboard
  }
}
