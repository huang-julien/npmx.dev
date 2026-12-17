import preview from '../../.storybook/preview'
import ProvenanceBadge from './ProvenanceBadge.vue'

const meta = preview.meta({
  component: ProvenanceBadge,
  tags: ['autodocs'],
  args: {
    packageName: 'example-package',
    version: '1.0.0',
  },
})

/** Links to the npm provenance page when a package name and version are given. */
export const Default = meta.story()

/** Icon-only variant for tight spaces. */
export const Compact = meta.story({
  args: {
    compact: true,
  },
})

/** Rendered as static text (no link) when `linked` is false. */
export const NotLinked = meta.story({
  args: {
    linked: false,
  },
})
