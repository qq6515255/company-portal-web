import {
  defineConfig,
  presetUno,
  presetAttributify,
  presetIcons
} from 'unocss'

export default defineConfig({
  theme: {
    breakpoints: {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px'
    },
    colors: {
      canvas: '#F6F7F8',
      surface: '#FFFFFF',
      subtle: '#ECEFF2',
      'steel-mist': '#E4EAEE',
      'dark-anchor': '#11181C',
      'dark-elevated': '#1B262C',
      brand: {
        DEFAULT: '#0F3D3E',
        hover: '#0A2C2D',
        tint: '#E6F0F0'
      },
      signal: {
        DEFAULT: '#D9531E',
        hover: '#B84214',
        tint: '#FDF1EC'
      },
      wecom: {
        DEFAULT: '#07C160',
        tint: '#EBF9F1'
      },
      ink: {
        primary: '#11181C',
        secondary: '#475467',
        muted: '#667085'
      },
      hairline: '#DDE2E7',
      'border-strong': '#B8C2CC',
      status: {
        success: '#157F4B',
        error: '#C42B1C',
        warning: '#B54708'
      }
    }
  },
  presets: [
    presetUno(),
    presetAttributify(),
    presetIcons({
      scale: 1.15
    })
  ],
  shortcuts: {
    'flex-center': 'flex items-center justify-center',
    'flex-between': 'flex items-center justify-between',
    'flex-col-center': 'flex flex-col items-center justify-center',
    'container-base': 'shuntai-container',
    'card-industrial': 'bg-surface border border-hairline rounded-[8px]'
  },
  safelist: [
    'bg-brand',
    'text-brand',
    'bg-signal',
    'text-signal',
    'bg-dark-anchor',
    'text-wecom'
  ]
})
