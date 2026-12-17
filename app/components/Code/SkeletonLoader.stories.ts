import preview from '../../../.storybook/preview'
import SkeletonLoader from './SkeletonLoader.vue'

const meta = preview.meta({
  component: SkeletonLoader,
  tags: ['autodocs'],
  decorators: [
    () => ({ template: '<div class="h-125 border border-border bg-bg-subtle"><story /></div>' }),
  ],
})

/** Loading placeholder shown while a file's contents are being fetched. */
export const Default = meta.story()
