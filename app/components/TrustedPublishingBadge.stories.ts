import preview from '../../.storybook/preview'
import TrustedPublishingBadge from './TrustedPublishingBadge.vue'

const meta = preview.meta({
  component: TrustedPublishingBadge,
  tags: ['autodocs'],
  argTypes: {
    provider: {
      control: 'select',
      options: ['github', 'gitlab', undefined],
    },
  },
  args: {
    provider: 'github',
  },
})

/** Links to the npm trusted publishing docs. */
export const Default = meta.story()

/** Icon-only variant for tight spaces, as used on search result cards. */
export const Compact = meta.story({
  args: {
    compact: true,
  },
})

/** Published from GitLab CI rather than GitHub Actions. */
export const GitLab = meta.story({
  args: {
    provider: 'gitlab',
  },
})

/** Rendered as static text (no link) when `linked` is false. */
export const NotLinked = meta.story({
  args: {
    linked: false,
  },
})

/** Without a provider, it shows a generic title. */
export const NoProvider = meta.story({
  args: {
    provider: undefined,
  },
})
