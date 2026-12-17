import { defineMain } from '@storybook-vue/nuxt/node'

export default defineMain({
  stories: [
    // List welcome first in sidebar
    '../app/storybook/welcome.mdx',
    '../app/**/*.@(mdx|stories.@(js|ts))',
  ],
  addons: [
    '@storybook/addon-a11y',
    '@storybook/addon-docs',
    '@storybook/addon-themes',
    'storybook-i18n',
    'msw-storybook-addon',
  ],
  framework: {
    name: '@storybook-vue/nuxt',
    options: { docgen: { plugin: 'vue-component-meta', tsconfig: '.nuxt/tsconfig.app.json' } },
  },
  staticDirs: [
    './.public',
    { from: '../public', to: '/' },
    { from: '../assets/fonts', to: '/fonts' },
  ],
  features: {
    backgrounds: false,
  },
})
