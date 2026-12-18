import { useState } from '#imports'

export function useWecomModal() {
  const isOpen = useState<boolean>('shuntai-wecom-modal-open', () => false)

  const openWecomModal = () => {
    isOpen.value = true
  }

  const closeWecomModal = () => {
    isOpen.value = false
  }

  return {
    isOpen,
    openWecomModal,
    closeWecomModal
  }
}
