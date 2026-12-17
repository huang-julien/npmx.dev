import Recharging from './recharging.vue'
import preview from '../../.storybook/preview'
import { pageDecorator } from '../../.storybook/decorators'
import { repoStatsHandler } from '../storybook/mocks/handlers'

const meta = preview.meta({
  component: Recharging,

  beforeEach({ msw }) {
    msw.use(repoStatsHandler)
  },

  parameters: {
    layout: 'fullscreen',
  },

  decorators: [pageDecorator],
})

/** `/api/repo-stats` is intercepted by MSW so the three-column stats grid (contributors, commits, pull requests) is visible. */
export const Default = meta.story()

/** Stats grid is hidden with no API response; the rest of the page renders normally. */
export const WithoutStats = meta.story()
