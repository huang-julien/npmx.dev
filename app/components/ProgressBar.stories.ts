import preview from '../../.storybook/preview'
import ProgressBar from './ProgressBar.vue'

const meta = preview.meta({
  component: ProgressBar,
  tags: ['autodocs'],
  argTypes: {
    val: {
      control: { type: 'range', min: 0, max: 100, step: 1 },
    },
  },
  args: {
    val: 82,
    label: 'Completion',
  },
  decorators: [() => ({ template: '<div class="flex w-80"><story /></div>' })],
})

/** Colour shifts with the value: red → orange → green as it fills. */
export const Default = meta.story()

export const Low = meta.story({
  args: { val: 30 },
})

export const Medium = meta.story({
  args: { val: 68 },
})

export const High = meta.story({
  args: { val: 95 },
})

/** A full bar (100%) gets the strongest "complete" colour. */
export const Complete = meta.story({
  args: { val: 100 },
})
