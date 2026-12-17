import preview from '../../.storybook/preview'
import Alert from './Alert.vue'

const meta = preview.meta({
  component: Alert,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['warning', 'error'],
    },
  },
  args: {
    variant: 'warning',
    title: 'Heads up',
    default: 'Something you might want to know about this package.',
  },
})

/** Non-critical notice, announced politely via `role="status"`. */
export const Warning = meta.story()

/** Critical notice, announced assertively via `role="alert"`. */
export const Error = meta.story({
  args: {
    variant: 'error',
    title: 'Something went wrong',
    default: 'We could not load this data. Please try again.',
  },
})

/** The title is optional — the body slot renders on its own. */
export const WithoutTitle = meta.story({
  args: {
    title: undefined,
    default: 'A short message with no heading.',
  },
})
