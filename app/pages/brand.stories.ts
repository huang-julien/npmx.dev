import Brand from './brand.vue'
import preview from '../../.storybook/preview'
import { pageDecorator } from '../../.storybook/decorators'

const meta = preview.meta({
  component: Brand,
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [pageDecorator],
})

export const Default = meta.story()
