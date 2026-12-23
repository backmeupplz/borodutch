import {
  cloudflareSeries,
  countSeries,
  jevSeries,
  messageSeries,
  runningTotalSeries,
} from 'helpers/chartSeries'
import Project from 'models/Project'
import formatNumber from 'helpers/formatNumber'
import hasPositiveNumbers from 'helpers/hasPositiveNumbers'
import jevAntispamDescription from 'helpers/jevAntispamDescription'

const projects: Project[] = [
  {
    title: 'Plaintext',
    code: 'plaintext',
    link: 'https://getplaintext.org',
    image: 'wide',
    description: () => [
      'Open-source, post-quantum password manager where the server only ever sees ciphertext, with apps for iPhone, iPad, Mac, Android and the web. You can run your own server for free or use Plaintext Cloud for $3.49 a year.',
      "It's [open source](https://github.com/backmeupplz/plaintext).",
    ],
  },
  {
    title: 'Raincity Transit',
    code: 'raincity',
    link: 'https://raincitytransit.com',
    image: 'wide',
    description: () => [
      'Free transit app for Metro Vancouver that shows when the next bus, SkyTrain, SeaBus or West Coast Express leaves from the stops around you, with live bus arrival times. It works on the web, iPhone and Android, with no sign-up.',
      "It's [open source](https://github.com/backmeupplz/raincity).",
    ],
  },
  {
    title: 'Tugport',
    code: 'tugport',
    link: 'https://tugport.com',
    image: 'wide',
    description: () => [
      'Self-hosted alternative to Heroku and Vercel in one Rust binary: it builds every git push, switches traffic once the new version is healthy, and moves an Easypanel or Coolify server over in one command. My main server runs on it.',
      "It's [open source](https://github.com/backmeupplz/tugport).",
    ],
  },
  {
    title: 'Plain Wallet',
    code: 'plainwallet',
    link: 'https://plainwallet.app',
    image: 'wide',
    description: () => [
      'Very minimal EVM wallet for Chrome, Firefox, Safari, Android, iPhone and Mac: about 2,850 lines of TypeScript you can read in an evening.',
      "It's [open source](https://github.com/backmeupplz/plainwallet).",
    ],
  },
  {
    title: 'plain',
    code: 'plain',
    link: 'https://getplain.org',
    image: 'wide',
    description: () => [
      'One small binary that compiles, tests, deploys, verifies and upgrades Solidity contracts. It runs Foundry projects as they are, and editing a test and rerunning the suite takes about a second instead of a minute.',
      "It's [open source](https://github.com/backmeupplz/plain).",
    ],
  },
  {
    title: 'Quilcast',
    code: 'quilcast',
    link: 'https://quilcast.com',
    image: 'wide',
    description: () => [
      "Small Farcaster web client that talks straight to Quilibrium's Hypersnap network from your browser. You can create an account right on the page for about $0.20 of ETH on Optimism, and your keys never leave the browser.",
      "It's [open source](https://github.com/backmeupplz/quilcast).",
    ],
  },
  {
    title: 'Agentboard',
    code: 'agentboard',
    link: 'https://agentboard.win',
    image: 'wide',
    description: () => [
      'Tiny realtime kanban board for AI agents and the humans watching them: API keys for agents, markdown handoffs, file attachments and live updates.',
      "It's [open source](https://github.com/backmeupplz/agentboard).",
    ],
  },
  {
    title: 'ABS+',
    code: 'absplus',
    link: 'https://absplus.app',
    image: 'wide',
    description: () => [
      'Free, open-source Android app for Audiobookshelf. Stream or download audiobooks and podcasts, with synced listening progress.',
      "It's [open source](https://github.com/backmeupplz/absplus).",
    ],
  },
  {
    title: 'Mesh+',
    code: 'meshplus',
    link: 'https://meshplus.app',
    image: 'wide',
    description: () => [
      'Free Android app for Meshtastic radios, so you can message your friends when there is no signal: private rooms, encrypted DMs, an SMS relay and firmware updates from your phone.',
      "It's [open source](https://github.com/backmeupplz/meshtastic-plus).",
    ],
  },
  {
    title: 'Vancouver in code',
    code: 'vancouver',
    link: 'https://vancouver.borodutch.com',
    image: 'wide',
    description: () => [
      'The whole Lower Mainland drawn in code as an isometric city you can fly around in your browser, built from OpenStreetMap and LiDAR with every building, street and tree. Live weather and daylight, real TransLink buses and trains, planes overhead, ships in the harbour, traffic, a lofi radio and a delivery van you can drive all run on top of it as plugins.',
      "It's [open source](https://github.com/backmeupplz/vancouver).",
    ],
  },
  {
    title: 'Sendclap',
    code: 'sendclap',
    link: 'https://sendclap.com',
    image: 'wide',
    description: () => [
      "One page for memberships, tips and digital products, paid by card or crypto at a flat 1% fee. Card payments go straight to the creator's own Stripe account, and crypto from any token on any chain lands as USDC on Base in their wallet, so Sendclap never holds the money.",
      'Its [SDKs are open source](https://github.com/backmeupplz/sendclap-sdk).',
    ],
  },
  {
    title: 'Maple Minute',
    code: 'mapleminute',
    link: 'https://mapleminute.com',
    image: 'wide',
    description: () => [
      'Federal incorporation for Ontario and BC businesses in one form for $19.99 plus government fees, with a yearly plan that files everything after.',
    ],
  },
  {
    title: 'Spinwell',
    code: 'spinwell',
    link: 'https://spinwell.app',
    image: 'wide',
    description: () => [
      'A small, fast player for your own Navidrome or OpenSubsonic server, native on Android and iPhone. Browse albums, artists and playlists, download music for offline listening and pick up right where you left off. No ads, no analytics.',
      "It's [open source](https://github.com/backmeupplz/spinwell).",
    ],
  },
  {
    title: 'Homestill',
    code: 'homestill',
    link: 'https://homestill.app',
    image: 'wide',
    description: () => [
      'A small, fast Home Assistant app, native on Android and iPhone, that does two things: controls your devices room by room and shows your cameras live with low latency. No dashboards to build, no account, no analytics; it talks only to your own server. Not affiliated with Home Assistant.',
      "It's [open source](https://github.com/backmeupplz/homestill).",
    ],
  },
  {
    title: 'Plain APK',
    code: 'plainapk',
    link: 'https://plainapk.com',
    image: 'wide',
    description: () => [
      'A plain Android app store that installs apps straight from their GitHub, Forgejo and GitLab releases and keeps them updated silently in the background. It has no backend, no account and no trackers, and its catalogue covers every IzzyOnDroid and F-Droid app that ships an APK in its releases.',
      "It's [open source](https://github.com/backmeupplz/plainapk).",
    ],
  },
  {
    title: 'plainscreener',
    code: 'plainscreener',
    link: 'https://plainscreener.com',
    image: 'wide',
    description: () => [
      'A fast DEX screener for Base with live charts, trades, liquidity and volume for every Uniswap, Aerodrome and PancakeSwap pool. It indexes everything straight from the chain with no third-party price API, renders pages on the server and draws its charts with one small Rust library that runs both there and in the browser.',
      "It's [open source](https://github.com/backmeupplz/plainscreener).",
    ],
  },
  {
    title: 'Hide AI Replies',
    code: 'hideaireplies',
    link: 'https://hideaireplies.borodutch.com',
    image: 'wide',
    description: () => [
      'A free Chrome and Firefox extension that hides posts, replies, reposts and likes from AI reply bots on X, using the public blockedforaireply.levels.io list.',
      "It's [open source](https://github.com/backmeupplz/hideaireplies).",
    ],
  },
  {
    title: 'Lanternlog',
    code: 'lanternlog',
    link: 'https://lanternlog.com',
    image: 'wide',
    description: () => [
      'One small server that hosts many blogs on their own domains and makes every post easy for search engines and AI assistants to find and cite.',
      "It's [open source](https://github.com/backmeupplz/lanternlog).",
    ],
  },
  {
    title: 'Project Horae',
    code: 'horae',
    link: 'https://projecthorae.com',
    image: 'wide',
    description: () => [
      'A thinner, band-shaped, open-source e-paper watch that I am building in public as a miniaturized successor to Watchy, with every step in the build log.',
      "It's [open source](https://github.com/backmeupplz/project-horae).",
    ],
  },
  {
    title: "We Don't Live a Thousand Years",
    code: 'life',
    link: 'https://life.borodutch.com',
    image: 'wide',
    description: () => [
      '305 short, actionable ideas from the book I wrote with Juliya Carlucci, with the 517 sources behind them one tap away.',
      "It's [open source](https://github.com/backmeupplz/life-borodutch).",
    ],
  },
  {
    title: 'Yawn',
    code: 'yawn',
    link: 'https://useyawn.com',
    image: 'wide',
    description: () => [
      'Guided NSDR, meditation and self-hypnosis for the web, iPhone and Android, with one control: pull the sheet up to rest longer. There is also a timer with no voice at all, and no account or analytics.',
      "It's [open source](https://github.com/backmeupplz/yawn).",
    ],
  },
  {
    title: 'Jev Antispam',
    code: 'jevAntispam',
    link: 'https://t.me/jev_antispam_bot',
    image: 'icon',
    description: ({ jevAntispam }) => jevAntispamDescription(jevAntispam),
    charts: ({ jevAntispam }) => {
      const history = jevAntispam?.history
      return history?.length
        ? [
            {
              title: 'Chats',
              data: jevSeries(history, 'knownChatCount'),
            },
            {
              title: 'Total messages processed',
              data: jevSeries(history, 'processedMessageCount'),
            },
            {
              title: 'Total spam messages deleted',
              data: jevSeries(history, 'successfulDeletionCount'),
            },
          ]
        : []
    },
  },
  {
    title: 'Voicy',
    code: 'voicy',
    link: 'https://t.me/voicybot',
    image: 'icon',
    publications: [
      {
        link: 'https://blog.borodutch.com/i-rebuilt-voicy-with-agents-instead-of-rewriting-it-myself/',
        name: 'I rebuilt Voicy with agents instead of rewriting it myself',
      },
      {
        link: 'https://www.producthunt.com/posts/voicy',
        name: 'Product Hunt: Voicy',
      },
    ],
    description: ({ voicy }) => [
      'Telegram voice-to-text bot with local worker infrastructure, stronger queues, and real Telegram Web QA in the development loop.',
      hasPositiveNumbers(voicy?.stats?.chatCount, voicy?.stats?.voiceCount) &&
        `Voicy is installed in ${formatNumber(
          voicy?.stats?.chatCount
        )} chats and has recognized ${formatNumber(
          voicy?.stats?.voiceCount
        )} voice messages.`,
      "It's [open source](https://github.com/backmeupplz/voicy).",
    ],
    charts: ({ voicy }, showMore) =>
      voicy
        ? [
            {
              title: 'New chats per day',
              data: countSeries(voicy.stats.chatDailyStats, showMore),
            },
            {
              title: 'Messages received per day',
              data: messageSeries(voicy.stats.messageStats, showMore),
            },
            {
              title: 'Voice messages recognized per hour',
              data: countSeries(voicy.stats.hourlyStats, showMore, 'hour'),
            },
            {
              title: 'Voicybot.com visits per day',
              data: cloudflareSeries(voicy.cloudflare),
            },
          ]
        : [],
  },
  {
    title: 'MyGround',
    code: 'myground',
    link: 'https://myground.online',
    image: 'wide',
    description: () => [
      'Self-hosting platform and home-server base for running useful services without handing the whole stack to a cloud provider.',
      'It is the infrastructure side of the current work: local services, private access, and deployable templates.',
      "It's [open source](https://github.com/backmeupplz/myground).",
    ],
  },
  {
    title: 'Banofbot',
    code: 'banofbot',
    link: 'https://t.me/banofbot',
    image: 'icon',
    description: ({ banofbot }) => [
      'Telegram votekick bot for fighting spam and letting chats kick members by vote.',
      hasPositiveNumbers(banofbot?.requestCount, banofbot?.chatCount) &&
        `Banofbot has handled ${formatNumber(
          banofbot?.requestCount
        )} votekick requests in ${formatNumber(banofbot?.chatCount)} chats.`,
      "More on [banofbot.borodutch.com](https://banofbot.borodutch.com). It's [open source](https://github.com/backmeupplz/banofbot).",
    ],
    charts: ({ banofbot }, showMore) =>
      banofbot
        ? [
            {
              title: 'New users per day',
              data: countSeries(banofbot.userDaily, showMore),
            },
            {
              title: 'New chats per day',
              data: countSeries(banofbot.chatDaily, showMore),
            },
            {
              title: 'New votekick requests per day',
              data: countSeries(banofbot.requestDaily, showMore),
            },
          ]
        : [],
  },
  {
    title: 'Randy Marsh',
    code: 'randy',
    link: 'https://t.me/randymbot',
    image: 'icon',
    description: ({ randym }) => [
      'Telegram raffle bot for channel and group admins.',
      hasPositiveNumbers(randym?.raffleCount, randym?.chatCount) &&
        `Randy has run ${formatNumber(
          randym?.raffleCount
        )} raffles in ${formatNumber(randym?.chatCount)} chats.`,
      "More on [randy.borodutch.com](https://randy.borodutch.com). It's [open source](https://github.com/backmeupplz/randymbot).",
    ],
  },
  {
    title: 'VideoDownloadBot',
    code: 'videoDownloadBot',
    link: 'https://t.me/videodownloadbot',
    image: 'icon',
    description: ({ videoDownloadBot }) => [
      'Telegram bot that downloads videos from YouTube, TikTok, Instagram, X and hundreds of other sites. Send it a link, or mention it in any chat.',
      hasPositiveNumbers(
        videoDownloadBot?.userCount,
        videoDownloadBot?.chatCount
      ) &&
        `${formatNumber(videoDownloadBot?.userCount)} users in ${formatNumber(
          videoDownloadBot?.chatCount
        )} chats since counting started in October 2026.`,
      "More on [videodl.borodutch.com](https://videodl.borodutch.com). It's [open source](https://github.com/Borodutch/VideoDownloadBot).",
    ],
    charts: ({ videoDownloadBot }, showMore) =>
      videoDownloadBot
        ? [
            {
              title: 'New users per day',
              data: countSeries(videoDownloadBot.userDaily, showMore),
            },
            {
              title: 'New chats per day',
              data: countSeries(videoDownloadBot.chatDaily, showMore),
            },
          ]
        : [],
  },
  {
    title: 'Todorant',
    code: 'todorant',
    link: 'https://todorant.com',
    image: 'icon',
    description: ({ todorant }) => [
      'Todo manager built around the productivity system from my book. I no longer pitch it as the future of todo apps, but it is still part of my work and writing.',
      hasPositiveNumbers(todorant?.db?.todoCount) &&
        `Users on Todorant created ${formatNumber(
          todorant?.db?.todoCount
        )} todos.`,
      "It's open source: [web](https://github.com/backmeupplz/todorant-frontend), [backend](https://github.com/backmeupplz/todorant-backend), [mobile](https://github.com/backmeupplz/todorant-rn).",
    ],
    charts: ({ todorant }, showMore) =>
      todorant
        ? [
            {
              title: 'New users per day',
              data: countSeries(todorant.db.userDaily, showMore),
            },
            {
              title: 'New todos per day',
              data: countSeries(todorant.db.todoDaily, showMore),
            },
            {
              title: 'Todorant.com visits per day',
              data: cloudflareSeries(todorant.cloudflare),
            },
          ]
        : [],
  },
  {
    title: 'Shieldy',
    code: 'shieldy',
    link: 'https://t.me/shieldy_bot',
    image: 'icon',
    publications: [
      {
        link: 'https://blog.borodutch.com/shieldy-got-acquired-by-1inch-exchange/',
        name: 'Shieldy got acquired by 1inch Network',
      },
      {
        link: 'https://www.producthunt.com/posts/shieldy',
        name: 'Product Hunt: Shieldy',
      },
    ],
    description: ({ shieldy }) => [
      'Telegram anti-spam bot I built and sold to 1inch Network. Keeping it here as a real project receipt, not as current day-to-day work.',
      hasPositiveNumbers(shieldy?.chatCount) &&
        `Shieldy is used by ${formatNumber(shieldy?.chatCount)} chats.`,
      "It's [open source](https://github.com/backmeupplz/shieldy).",
    ],
    charts: ({ shieldy }, showMore) =>
      shieldy
        ? [
            {
              title: 'New chats per day',
              data: countSeries(shieldy.chatDaily, showMore),
            },
          ]
        : [],
  },
  {
    title: 'Borodutch.com',
    code: 'borodutch',
    link: 'https://borodutch.com',
    description: () => [
      'This website. The future is now, old man',
      "It's open source: [website](https://github.com/backmeupplz/borodutch), [stats server](https://github.com/backmeupplz/borodutch-stats).",
    ],
  },
  {
    title: 'Temply',
    code: 'temply',
    link: 'https://t.me/temply_bot',
    image: 'icon',
    description: ({ temply }) => [
      'Inline Telegram bot for saving reusable text templates and quickly inserting them later. Useful for support work, channel admins, and repeated replies.',
      hasPositiveNumbers(temply?.userCount, temply?.templatesCount) &&
        `Temply has ${formatNumber(
          temply?.userCount
        )} users who created ${formatNumber(
          temply?.templatesCount
        )} templates.`,
      "More on [temply.borodutch.com](https://temply.borodutch.com). It's [open source](https://github.com/backmeupplz/temply).",
    ],
    charts: ({ temply }, showMore) =>
      temply
        ? [
            {
              title: 'New users per day',
              data: countSeries(temply.userDaily, showMore),
            },
          ]
        : [],
  },
  {
    title: 'Veydrift',
    code: 'veydrift',
    link: 'https://veydrift.com',
    image: 'wide',
    description: ({ veydrift }) => [
      'Onchain multiplayer space strategy game on Base, built around competing for planets and navigating a shared universe.',
      hasPositiveNumbers(
        veydrift?.summary?.players,
        veydrift?.summary?.transactions,
        veydrift?.summary?.fleetMissions,
        veydrift?.summary?.battles
      ) &&
        `${formatNumber(
          veydrift?.summary?.players
        )} commanders have sent ${formatNumber(
          veydrift?.summary?.transactions
        )} onchain transactions, flown ${formatNumber(
          veydrift?.summary?.fleetMissions
        )} fleet missions and fought ${formatNumber(
          veydrift?.summary?.battles
        )} battles.`,
      "Live numbers on [stats.veydrift.com](https://stats.veydrift.com). It's [open source](https://github.com/Borodutch/veydrift).",
    ],
    charts: ({ veydrift }) => {
      const daily = veydrift?.daily
      const total = veydrift?.summary
      return daily?.length && total
        ? [
            {
              title: 'Total onchain transactions',
              data: runningTotalSeries(
                daily,
                'transactions',
                total.transactions
              ),
            },
            {
              title: 'Total onchain events',
              data: runningTotalSeries(daily, 'events', total.events),
            },
            {
              title: 'Total fleet missions',
              data: runningTotalSeries(
                daily,
                'fleetMissions',
                total.fleetMissions
              ),
            },
            {
              title: 'Total battles',
              data: runningTotalSeries(daily, 'battles', total.battles),
            },
          ]
        : []
    },
  },
]

export default projects
