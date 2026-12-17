import Settings from './settings.vue'
import preview from '../../.storybook/preview'
import { userEvent, expect } from 'storybook/test'
import { pageDecorator } from '../../.storybook/decorators'
import { i18nStatusHandler } from '../storybook/mocks/handlers/lunaria-status'

const meta = preview.meta({
  component: Settings,
  globals: {
    locale: 'en-US',
  },
  beforeEach({ msw }) {
    localStorage.removeItem('npmx-settings')
    msw.use(i18nStatusHandler)
  },
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [pageDecorator],
})

/** English locale (default). The Language section shows a GitHub link to help translate the site. */
export const Default = meta.story()

export const NpmRegistryDataSource = meta.story({
  play: async ({ canvas, step }) => {
    await step('Select npm registry as the data source', async () => {
      const select = await canvas.findByRole('combobox', { name: /data source/i })
      await userEvent.selectOptions(select, 'npm')
      await expect(select).toHaveValue('npm')
    })
  },
})

/** Non-English locale with incomplete translations. The Language section shows `SettingsTranslationHelper` with a progress bar and list of missing translation keys. `/lunaria/status.json` is intercepted by MSW to provide mock translation status data. */
export const NonEnglishTranslationHelper = meta.story({
  globals: {
    locale: 'fr-FR',
  },
})

/** Non-English locale without translations API response. The Language section shows a GitHub link to help translate the site. */
export const WithoutTranslationHelper = meta.story({
  globals: {
    locale: 'fr-FR',
  },
})
