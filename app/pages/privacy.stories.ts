import Privacy from './privacy.vue'
import preview from '../../.storybook/preview'
import { pageDecorator } from '../../.storybook/decorators'

const meta = preview.meta({
  component: Privacy,
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [pageDecorator],
})

export const Default = meta.story()
