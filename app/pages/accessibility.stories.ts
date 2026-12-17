import Accessibility from './accessibility.vue'
import preview from '../../.storybook/preview'
import { pageDecorator } from '../../.storybook/decorators'

const meta = preview.meta({
  component: Accessibility,
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [pageDecorator],
})

export const Default = meta.story()
