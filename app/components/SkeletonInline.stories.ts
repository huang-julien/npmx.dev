import preview from '../../.storybook/preview'
import SkeletonInline from './SkeletonInline.vue'

const meta = preview.meta({
  component: SkeletonInline,
  tags: ['autodocs'],
})

/**
 * Inline loading placeholder for a single value. Width and height come from
 * the surrounding text context.
 */
export const Default = meta.story({
  render: () => ({
    components: { SkeletonInline },
    template: '<SkeletonInline class="w-64 h-4" />',
  }),
})

/** Sitting inline within a line of text. */
export const InText = meta.story({
  render: () => ({
    components: { SkeletonInline },
    template: `
      <p class="text-sm text-fg-muted">
        Downloaded <SkeletonInline class="w-4 h-3.5 align-middle" /> times this week.
      </p>
    `,
  }),
})
