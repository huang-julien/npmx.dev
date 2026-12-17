import Blog from './index.vue'
import preview from '../../../.storybook/preview'
import { pageDecorator } from '../../../.storybook/decorators'

const meta = preview.meta({
  component: Blog,
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [pageDecorator],
})

export const Default = meta.story()
