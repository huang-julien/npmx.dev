import preview from '../../.storybook/preview'
import LoadingSpinner from './LoadingSpinner.vue'

const meta = preview.meta({
  component: LoadingSpinner,
  tags: ['autodocs'],
})

/** Falls back to the localised "Loading…" label when no text is given. */
export const Default = meta.story()

/** Custom label alongside the spinner. */
export const WithText = meta.story({
  args: {
    text: 'Fetching package metadata…',
  },
})
