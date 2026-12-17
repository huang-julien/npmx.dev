import preview from '../../../.storybook/preview'
import LogoImg from './LogoImg.vue'
import LogoVercel from '~/assets/logos/sponsors/vercel.svg'
import LogoVercelLight from '~/assets/logos/sponsors/vercel-light.svg'
import LogoNuxt from '~/assets/logos/oss-partners/nuxt.svg'

const meta = preview.meta({
  component: LogoImg,
  tags: ['autodocs'],
  decorators: [() => ({ template: '<div style="height: 36px; width: 160px;"><story /></div>' })],
})

/** A single logo used regardless of theme. */
export const SingleSource = meta.story({
  args: {
    src: LogoNuxt,
    alt: 'Nuxt',
  },
})

/** Separate assets swapped between dark and light themes. */
export const DarkAndLight = meta.story({
  args: {
    src: {
      dark: LogoVercel,
      light: LogoVercelLight,
    },
    alt: 'Vercel',
  },
})

/**
 * A dark-only asset with `light: 'auto'` — grayscaled and inverted in light
 * mode so a single logo works on both backgrounds.
 */
export const AutoInvert = meta.story({
  args: {
    src: {
      dark: LogoNuxt,
      light: 'auto',
    },
    alt: 'Nuxt',
  },
})
