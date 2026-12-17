import preview from '../../../.storybook/preview'
import LogoList from './LogoList.vue'
import { SPONSORS } from '~/assets/logos/sponsors'
import { OSS_PARTNERS } from '~/assets/logos/oss-partners'

const meta = preview.meta({
  component: LogoList,
  tags: ['autodocs'],
})

/** Sponsor logos laid out in the wide grid used on the about page. */
export const Sponsors = meta.story({
  args: {
    list: SPONSORS.gold,
  },
  render: args => ({
    components: { LogoList },
    setup() {
      return { args }
    },
    template: `<LogoList v-bind="args" class="grid grid-cols-[repeat(auto-fill,minmax(160px,1fr))] gap-4 grid-flow-row-dense" />`,
  }),
})

/**
 * OSS partners use a denser grid and include a grouped entry, which renders
 * with the bracketed container spanning multiple columns.
 */
export const OssPartners = meta.story({
  args: {
    list: OSS_PARTNERS,
  },
  render: args => ({
    components: { LogoList },
    setup() {
      return { args }
    },
    template: `<LogoList v-bind="args" class="grid grid-cols-[repeat(auto-fill,minmax(64px,1fr))] gap-4 grid-flow-row-dense" />`,
  }),
})
