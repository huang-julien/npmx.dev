import TranslationStatus from './translation-status.vue'
import preview from '../../.storybook/preview'
import { pageDecorator } from '../../.storybook/decorators'
import { i18nStatusHandler } from '../storybook/mocks/handlers/lunaria-status'

const meta = preview.meta({
  component: TranslationStatus,

  beforeEach({ msw }) {
    msw.use(i18nStatusHandler)
  },

  parameters: {
    layout: 'fullscreen',
  },

  decorators: [pageDecorator],
})

/** `/lunaria/status.json` is intercepted by MSW. Showing a variety of completion level translation statuses for a subset of locales. */
export const Default = meta.story()

/** No API response — the fetch never succeeds so `fetchStatus` stays as `'pending'`. Shows skeleton blocks in the locale list and skeleton inlines in body text. */
export const WithoutTranslationData = meta.story()
