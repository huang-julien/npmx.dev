import Sponsors from './sponsors.vue'
import preview from '../../.storybook/preview'
import { pageDecorator } from '../../.storybook/decorators'

const meta = preview.meta({
  component: Sponsors,
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [pageDecorator],
})

export const Default = meta.story()
