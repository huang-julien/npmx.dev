import About from './about.vue'
import preview from '../../.storybook/preview'
import { pageDecorator } from '../../.storybook/decorators'
import { contributorsHandler } from '../storybook/mocks/handlers'

const meta = preview.meta({
  component: About,

  beforeEach({ msw }) {
    msw.use(contributorsHandler)
  },

  parameters: {
    layout: 'fullscreen',
  },

  decorators: [pageDecorator],
})

/** `/api/contributors` is intercepted by MSW so both governance members and community contributors sections are populated. */
export const Default = meta.story()

/** Contributors section is hidden with no API response. */
export const WithoutContributors = meta.story()
