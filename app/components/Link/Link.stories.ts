import preview from '../../../.storybook/preview'
import LinkBase from './Base.vue'

const meta = preview.meta({
  component: LinkBase,
  tags: ['autodocs'],
  args: {
    to: '/',
  },
})

export const Default = meta.story({
  args: {
    default: 'Click me',
  },
})

export const ExternalLink = meta.story({
  args: {
    to: 'https://example.com',
    default: 'External Link',
  },
})

export const AnchorLink = meta.story({
  args: {
    to: '#section',
    default: 'Anchor Link',
  },
})

export const WithIcon = meta.story({
  args: {
    classicon: 'i-lucide:check',
    default: 'Verified',
  },
})

export const NoUnderline = meta.story({
  args: {
    noUnderline: true,
    default: 'Link without underline',
  },
})

export const Disabled = meta.story({
  args: {
    disabled: true,
    default: 'Disabled Link',
  },
})

export const ButtonPrimary = meta.story({
  args: {
    variant: 'button-primary',
    default: 'Primary Button',
  },
})

export const ButtonSecondary = meta.story({
  args: {
    variant: 'button-secondary',
    default: 'Secondary Button',
  },
})

export const SmallButton = meta.story({
  args: {
    variant: 'button-primary',
    size: 'sm',
    default: 'Small Button',
  },
})

export const WithIconButton = meta.story({
  args: {
    variant: 'button-primary',
    classicon: 'i-lucide:copy',
  },
  render: args => ({
    components: { LinkBase },
    setup() {
      return { args }
    },
    template: `<LinkBase v-bind="args">{{ $t("package.readme.copy_as_markdown") }}</LinkBase>`,
  }),
})

export const WithKeyboardShortcut = meta.story({
  args: {
    variant: 'button-secondary',
    ariaKeyshortcuts: 's',
  },
  render: args => ({
    components: { LinkBase },
    setup() {
      return { args }
    },
    template: `<LinkBase v-bind="args">{{ $t("search.button") }}</LinkBase>`,
  }),
})

export const BlockLink = meta.story({
  args: {
    variant: 'button-primary',
    block: true,
    default: 'Full Width Button',
  },
})

export const DisabledButton = meta.story({
  args: {
    variant: 'button-primary',
    disabled: true,
    default: 'Disabled Button',
  },
})

export const Snapshot = meta.story({
  render: () => ({
    template: `
      <div style="display: flex; flex-direction: column; gap: 1rem; padding: 1rem;">
        <LinkBase to="/">Default Link</LinkBase>
        <LinkBase to="https://example.com">External Link</LinkBase>
        <LinkBase to="#section">Anchor Link</LinkBase>
        <LinkBase to="/" classicon="i-lucide:check">Link with icon</LinkBase>
        <LinkBase to="/" no-underline>Link without underline</LinkBase>
        <LinkBase to="/" disabled>Disabled Link</LinkBase>

        <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
          <LinkBase to="/" variant="button-primary">Primary</LinkBase>
          <LinkBase to="/" variant="button-secondary">Secondary</LinkBase>
          <LinkBase to="/" variant="button-primary" disabled>Disabled</LinkBase>
          <LinkBase to="/" variant="button-primary" classicon="i-lucide:copy">With Icon</LinkBase>
        </div>

        <div style="display: flex; gap: 1rem;">
          <LinkBase to="/" variant="button-primary" size="sm">Small Button</LinkBase>
        </div>
        <LinkBase to="/" variant="button-primary" block>Full Width Button</LinkBase>
      </div>
    `,
    components: { LinkBase },
  }),
})
