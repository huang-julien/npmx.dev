import preview from '../../../.storybook/preview'
import ButtonBase from './Base.vue'

const meta = preview.meta({
  component: ButtonBase,
  parameters: {
    docs: {
      source: {
        type: 'dynamic',
        transform: (code: string) =>
          code.replace(/<Base\b/g, '<ButtonBase').replace(/<\/Base>/g, '</ButtonBase>'),
      },
    },
  },
  tags: ['autodocs'],
})

export const Default = meta.story({
  args: {
    default: 'Button Text',
  },
})

export const Primary = meta.story({
  args: {
    variant: 'primary',
  },
  render: args => ({
    components: { ButtonBase },
    setup() {
      return { args }
    },
    template: `<ButtonBase v-bind="args">{{ $t("nav.settings") }}</ButtonBase>`,
  }),
})

export const Secondary = meta.story({
  args: {
    variant: 'secondary',
  },
  render: args => ({
    components: { ButtonBase },
    setup() {
      return { args }
    },
    template: `<ButtonBase v-bind="args">{{ $t("nav.settings") }}</ButtonBase>`,
  }),
})

export const Small = meta.story({
  args: {
    size: 'sm',
  },
  render: args => ({
    components: { ButtonBase },
    setup() {
      return { args }
    },
    template: `<ButtonBase v-bind="args">{{ $t("nav.settings") }}</ButtonBase>`,
  }),
})

export const Disabled = meta.story({
  args: {
    disabled: true,
  },
  render: args => ({
    components: { ButtonBase },
    setup() {
      return { args }
    },
    template: `<ButtonBase v-bind="args">{{ $t("nav.settings") }}</ButtonBase>`,
  }),
})

export const WithIcon = meta.story({
  args: {
    classicon: 'i-lucide:search',
  },
  render: args => ({
    components: { ButtonBase },
    setup() {
      return { args }
    },
    template: `<ButtonBase v-bind="args">{{ $t("search.button") }}</ButtonBase>`,
  }),
})

export const WithKeyboardShortcut = meta.story({
  args: {
    ariaKeyshortcuts: '/',
  },
  render: args => ({
    components: { ButtonBase },
    setup() {
      return { args }
    },
    template: `<ButtonBase v-bind="args">{{ $t("search.button") }}</ButtonBase>`,
  }),
})

export const Block = meta.story({
  args: {
    block: true,
  },
  render: args => ({
    components: { ButtonBase },
    setup() {
      return { args }
    },
    template: `<ButtonBase v-bind="args">{{ $t("nav.settings") }}</ButtonBase>`,
  }),
})
