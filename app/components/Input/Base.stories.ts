import preview from '../../../.storybook/preview'
import { expect, fn, userEvent } from 'storybook/test'
import Component from './Base.vue'

const meta = preview.meta({
  component: Component,
  tags: ['autodocs'],
  argTypes: {
    disabled: { control: 'boolean' },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    noCorrect: {
      control: 'boolean',
    },
    onFocus: {
      action: 'focus',
    },
    onBlur: {
      action: 'blur',
    },
  },
})

export const Snapshot = meta.story({
  render: () => ({
    template: `
      <div style="display: flex; flex-direction: column; gap: 1rem; padding: 1rem;">
          <Component size="sm" model-value="Small input" />
          <Component size="md" model-value="Medium input" />
          <Component size="lg" model-value="Large input" />
          <Component size="lg" model-value="disabled" disabled />
      </div>
    `,
    components: { Component },
  }),
})

export const Event = meta.story({
  args: {
    onFocus: fn(),
    onBlur: fn(),
  },
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole('textbox')

    await userEvent.click(input)
    await expect(args.onFocus).toHaveBeenCalled()

    await userEvent.tab()
    await expect(args.onBlur).toHaveBeenCalled()
  },
})

export const Disable = meta.story({
  args: { disabled: true },
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox')

    await expect(input).toBeDisabled()
  },
})

export const NoCorrect = meta.story({
  args: {
    noCorrect: true,
  },
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox')

    await expect(input).toHaveAttribute('autocapitalize', 'off')
    await expect(input).toHaveAttribute('autocorrect', 'off')
    await expect(input).toHaveAttribute('autocomplete', 'off')
    await expect(input).toHaveAttribute('spellcheck', 'false')
  },
})
