import preview from '../../../.storybook/preview'
import Customize from './Customize.vue'

const meta = preview.meta({
  component: Customize,
  tags: ['autodocs'],
  decorators: [() => ({ template: '<div class="max-w-3xl p-4"><story /></div>' })],
})

/**
 * Interactive brand logo customizer: pick an accent color and background, then
 * download the result as SVG or PNG.
 */
export const Default = meta.story()
