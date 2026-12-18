<template>
  <div
    class="toast-notice"
    :class="[
      state.visible ? 'toast-notice--show' : '',
      `toast-notice--${state.tone}`
    ]"
    role="status"
    aria-live="polite"
  >
    {{ state.message }}
  </div>
</template>

<script setup lang="ts">
import { useToast } from '~/composables/useToast'

const { state } = useToast()
</script>

<style scoped>
.toast-notice {
  position: fixed;
  bottom: 28px;
  left: 50%;
  transform: translateX(-50%) translateY(16px);
  background-color: var(--bg-dark-anchor);
  color: #FFFFFF;
  padding: 10px 18px;
  border-radius: var(--radius-sm);
  font-size: 13.5px;
  font-weight: 500;
  box-shadow: var(--shadow-float);
  z-index: 1400;
  opacity: 0;
  pointer-events: none;
  max-width: calc(100vw - 32px);
  text-align: center;
  transition: opacity 200ms var(--ease-industrial), transform 200ms var(--ease-industrial);
}

.toast-notice--show {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}

.toast-notice--success {
  background-color: var(--status-success);
}

.toast-notice--warning {
  background-color: var(--status-warning);
}

@media (max-width: 767px) {
  .toast-notice {
    bottom: 74px;
  }
}
</style>
