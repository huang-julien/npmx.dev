import LikesLeaderboard from './likes.vue'
import preview from '../../../.storybook/preview'
import { http, HttpResponse } from 'msw'
import { pageDecorator } from '../../../.storybook/decorators'
import {
  likesLeaderboardHandler,
  likesLeaderboardEntries,
} from '../../storybook/mocks/handlers/leaderboard-likes'

const meta = preview.meta({
  component: LikesLeaderboard,

  beforeEach({ msw }) {
    msw.use(likesLeaderboardHandler)
  },

  parameters: {
    layout: 'fullscreen',
  },

  decorators: [pageDecorator],
})

/** Full leaderboard with 10 entries. The top three are displayed in a podium layout, with the remaining seven rendered as a ranked list below. */
export const Default = meta.story()

/** Exactly three entries returned — only the podium section is rendered, no remaining list below. */
export const PodiumOnly = meta.story({
  beforeEach({ msw }) {
    msw.use(
      http.get('/api/leaderboard/likes', () =>
        HttpResponse.json(likesLeaderboardEntries.slice(0, 3)),
      ),
    )
  },
})

/** Unavailable card is shown with no API response; `useFetch` falls back to its `default: () => []`. */
export const WithoutEntries = meta.story()
