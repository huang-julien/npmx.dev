import Pds from './pds.vue'
import preview from '../../.storybook/preview'
import { pageDecorator } from '../../.storybook/decorators'
import { pdsUsersHandler } from '../storybook/mocks/handlers'

const meta = preview.meta({
  component: Pds,

  beforeEach({ msw }) {
    msw.use(pdsUsersHandler)
  },

  parameters: {
    layout: 'fullscreen',
  },

  decorators: [pageDecorator],
})

/** `/api/atproto/pds-users` is intercepted by MSW so the community section displays both avatar images and text-only entries. */
export const Default = meta.story()

/** Community section shows an empty/loading state with no API response. */
export const WithoutUsers = meta.story()
