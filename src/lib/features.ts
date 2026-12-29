export interface Mp3ShowcaseFeature {
  code: string;
  title: string;
  summary: string;
  detail: string;
  screenLabel: string;
  screenshot: string;
}

export interface PlaybackHighlight {
  code: string;
  tabLabel: string;
  title: string;
  description: string;
  timelineReadout: string;
  modeTag: string;
}

export interface HardwareReplacementFeature {
  code: string;
  title: string;
  description: string;
}

export interface ComparisonRow {
  criterion: string;
  nativeSound: string;
  dedicatedHardware: string;
  streamingApps: string;
}

export interface TechStackItem {
  name: string;
  version: string;
  role: string;
  license: string;
}

export interface ComingNextItem {
  marker: string;
  title: string;
  status: string;
  detail: string;
}

export const MP3_SHOWCASE_FEATURES: Mp3ShowcaseFeature[] = [
  {
    code: "01",
    title: "Instant Local MP3 Import",
    summary: "Pick MP3s straight from your phone's storage",
    detail:
      "Select single or multiple MP3 files via the native document picker. Files copy into persistent app storage so offline playback never breaks.",
    screenLabel: "IMPORT LOCAL STORAGE",
    screenshot: "/images/screenshots/pages/import-music.png",
  },
  {
    code: "02",
    title: "Automatic ID3 Library",
    summary: "Artwork, titles, albums, and durations indexed in SQLite",
    detail:
      "Extracts embedded ID3 cover art, title, artist, and album tags automatically—falling back cleanly to Artist - Title filename parsing.",
    screenLabel: "SQLITE TRACK LIBRARY",
    screenshot: "/images/screenshots/themes/classic-tracks.png",
  },
  {
    code: "03",
    title: "One-Tap Liked Songs",
    summary: "Curate your rotation without cloud accounts",
    detail:
      "Tap the heart on any library row or inside the Player Modal to build a dedicated Liked Songs collection persisted locally on device.",
    screenLabel: "LIKED SONGS COLLECTION",
    screenshot: "/images/screenshots/pages/liked-songs.png",
  },
  {
    code: "04",
    title: "True Shuffle & Gesture Queue",
    summary: "No repeats until the full queue plays + live drag & swipe",
    detail:
      "Fisher–Yates shuffle guarantees zero premature repeats, while Up Next lets you drag handles to reorder or swipe left to remove upcoming tracks.",
    screenLabel: "UP NEXT QUEUE CONTROL",
    screenshot: "/images/screenshots/pages/player-queue.jpg",
  },
  {
    code: "05",
    title: "7 Curated Global Themes",
    summary: "Bundled custom fonts applied across every screen",
    detail:
      "Switch instantly between Classic, BW, Crimson Crypt, Asylum Tape, Spectral Fog, Occult Grimoire, and Abyssal Void—saved in SQLite.",
    screenLabel: "7 THEMES · BUNDLED FONTS",
    screenshot: "/images/screenshots/themes/theme-selector.png",
  },
  {
    code: "06",
    title: "Background & Lock-Screen Audio",
    summary: "Pocket-ready playback with silent-mode & lock support",
    detail:
      "Configured for uninterrupted background and lock-screen playback—just drop your phone in your pocket like a dedicated MP3 player.",
    screenLabel: "POCKET LOCK-SCREEN AUDIO",
    screenshot: "/images/screenshots/pages/player-modal.png",
  },
];

export const PLAYBACK_HIGHLIGHTS: PlaybackHighlight[] = [
  {
    code: "01",
    tabLabel: "Zero ads between tracks",
    title: "No ads. No buffering. No interruptions.",
    description:
      "Your MP3s live directly on your phone's flash storage. When one track finishes, the next track starts immediately—zero audio ads, zero network checks, and zero pop-ups.",
    timelineReadout: "02:59 → 00:00",
    modeTag: "AUTO-ADVANCE · 0 ADS",
  },
  {
    code: "02",
    tabLabel: "Your files stay on your phone",
    title: "100% local ownership & device privacy.",
    description:
      "Imported MP3s, extracted album art, likes, and theme settings live inside local app storage and SQLite. Unreleased demos, personal rips, and rare edits never upload to a server.",
    timelineReadout: "LOCAL · SQLITE WAL",
    modeTag: "ON-DEVICE STORAGE",
  },
  {
    code: "03",
    tabLabel: "Background & lock-screen audio",
    title: "Pocket-first listening with the screen off.",
    description:
      "Plays cleanly when your screen is locked, in silent-switch mode, or while navigating across apps—giving you true pocket MP3 player reliability on flights, subways, and dead zones.",
    timelineReadout: "LOCKED · ACTIVE",
    modeTag: "BACKGROUND SESSION",
  },
  {
    code: "04",
    tabLabel: "Repeat all, repeat one, or True Shuffle",
    title: "Queue discipline that respects your intent.",
    description:
      "Cycle Repeat Off → Repeat All → Repeat One, trigger non-repeating Fisher–Yates Shuffle All, or drag and swipe tracks in Up Next without algorithmic injections.",
    timelineReadout: "QUEUE · DETERMINISTIC",
    modeTag: "SHUFFLE · REPEAT · QUEUE",
  },
];

export const HARDWARE_REPLACEMENT_FEATURES: HardwareReplacementFeature[] = [
  {
    code: "01",
    title: "Zero extra hardware or cables to charge",
    description:
      "Stop carrying a second battery, microSD adapter, and separate charging cable. Use the DAC, storage, and wired or Bluetooth audio setup already in your pocket.",
  },
  {
    code: "02",
    title: "Tracks never vanish from licensing deals",
    description:
      "Streaming catalogs delist albums, alter mixes, and gate offline downloads behind monthly subscriptions. Your local MP3 files play forever without an account.",
  },
  {
    code: "03",
    title: "Tactile, distraction-free dark interface",
    description:
      "No social feeds, algorithmic carousels, podcast banners, or upsell modals—just Your Library, Liked Songs, Import, MiniPlayer, and a full-screen Player Modal.",
  },
  {
    code: "04",
    title: "7 distinctive typographic personalities",
    description:
      "Unlike fixed-firmware pocket MP3 hardware, Native Sound lets you restyle every screen and typeface in one tap while persisting everything locally in SQLite.",
  },
];

export const WHY_COMPARISON_ROWS: ComparisonRow[] = [
  {
    criterion: "Extra Hardware",
    nativeSound: "None — runs on the phone already in your pocket",
    dedicatedHardware:
      "Separate pocket player, second battery, microSD card & USB cable",
    streamingApps: "None, but tethered to cloud servers & active connectivity",
  },
  {
    criterion: "Cost",
    nativeSound: "100% Free · MIT-licensed open source",
    dedicatedHardware: "Upfront hardware & storage card purchase",
    streamingApps: "Recurring monthly subscription or ad-funded free tier",
  },
  {
    criterion: "Offline Local MP3s",
    nativeSound:
      "First-class — native device MP3 picker copied to persistent app storage",
    dedicatedHardware: "Offline flash / SD storage via manual desktop USB sync",
    streamingApps:
      "Cloud catalog first; personal MP3s restricted or awkward to sync",
  },
  {
    criterion: "Ads & Accounts",
    nativeSound: "Zero audio ads, zero pop-ups, zero sign-in, zero telemetry",
    dedicatedHardware: "Zero ads or accounts",
    streamingApps:
      "Mandatory account login; audio ads, podcast promos & upsell banners",
  },
  {
    criterion: "Library Ownership",
    nativeSound:
      "MP3 files, extracted ID3 artwork & likes stay on device in SQLite",
    dedicatedHardware: "Local files stored on internal flash or removable card",
    streamingApps:
      "Rented streams — albums delist, mixes change & offline cache expires",
  },
  {
    criterion: "Theme Customization",
    nativeSound:
      "7 global themes with custom bundled offline fonts persisted in SQLite",
    dedicatedHardware: "Rigid single-font firmware interface",
    streamingApps: "Locked corporate UI across every screen",
  },
  {
    criterion: "Background & Queue Controls",
    nativeSound:
      "Lock-screen/background audio, non-repeating True Shuffle, Repeat All/One, drag-to-reorder & swipe-to-remove",
    dedicatedHardware: "Physical transport buttons, basic static queue menus",
    streamingApps:
      "Background audio, queue frequently altered by smart recommendations",
  },
];

export const VERIFIED_TECH_STACK: TechStackItem[] = [
  {
    name: "React Native",
    version: "0.88.2",
    role: "Native iOS & Android UI runtime and gesture responder system",
    license: "MIT",
  },
  {
    name: "Expo & Expo Router",
    version: "^58.1.3 / ~58.1.0",
    role: "Typed file-based mobile navigation, font bundling, and native modules",
    license: "MIT",
  },
  {
    name: "expo-audio",
    version: "~58.0.12",
    role: "Background-capable local audio playback, duration probing, and seeking",
    license: "MIT",
  },
  {
    name: "expo-sqlite",
    version: "~58.0.19",
    role: "On-device WAL-mode SQLite persistence for tracks, likes, and active theme",
    license: "MIT",
  },
  {
    name: "expo-file-system & expo-document-picker",
    version: "~58.0.18 / ~58.0.5",
    role: "Local MP3 selection and persistent storage for songs and extracted cover art",
    license: "MIT",
  },
  {
    name: "expo-music-info-2",
    version: "^2.0.0",
    role: "Offline ID3 tag extraction for title, artist, album, and embedded artwork",
    license: "MIT",
  },
  {
    name: "TypeScript & Vitest",
    version: "~6.0.3 / ^3.0.5",
    role: "Strict static typing and automated unit tests for audio, DB, themes, and queue gestures",
    license: "Apache-2.0 / MIT",
  },
];

export const COMING_NEXT_ITEMS: ComingNextItem[] = [
  {
    marker: "–:––",
    title: "iOS App Store Release",
    status: "Coming Soon · ADR 14",
    detail:
      "Packaged native iOS store build currently in release pipeline preparation.",
  },
  {
    marker: "–:––",
    title: "Google Play Store Release",
    status: "Coming Soon · ADR 14",
    detail:
      "Signed Android Play Store distribution alongside reproducible CI/CD checks.",
  },
  {
    marker: "–:––",
    title: "User-Managed Playlists & Library Sorting",
    status: "Proposed · ADR 08, 10 & 11",
    detail:
      "Documented architecture proposals for custom local playlists, sorting modes, and metadata organization.",
  },
  {
    marker: "–:––",
    title: "Custom Backgrounds & User Fonts",
    status: "Proposed · ADR 06 & 07",
    detail:
      "Documented proposals extending the token theme engine with user-imported backgrounds and fonts.",
  },
];
