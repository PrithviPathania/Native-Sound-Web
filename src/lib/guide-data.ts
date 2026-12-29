export interface GuideCtaRow {
  element: string;
  action: string;
}

export interface GuideSection {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  screenshot: string;
  rows: GuideCtaRow[];
  note?: string;
  flowSteps?: string[];
}

export interface GeneralBehaviorRow {
  feature: string;
  description: string;
}

export const GUIDE_SECTIONS: GuideSection[] = [
  {
    id: "library",
    index: "01",
    title: "Library Page (Home)",
    subtitle: "Your primary local track list, quick playback triggers, and global theme selector.",
    screenshot: "/images/screenshots/themes/classic-tracks.png",
    rows: [
      {
        element: "Theme Selector (top right)",
        action: "Opens a dropdown to switch between all 7 themes across the entire app",
      },
      {
        element: "Import Songs",
        action: "Opens the Import page to add MP3s from your device",
      },
      {
        element: "Liked Songs",
        action: "Opens the Liked Songs page showing all favorited tracks",
      },
      {
        element: "Play All",
        action: "Plays the first track in your library sequentially and opens the player",
      },
      {
        element: "Shuffle All",
        action: "Picks a random track, enables shuffle mode, and opens the player",
      },
      {
        element: "Track row (tap)",
        action: "Plays that track and opens the player modal",
      },
      {
        element: "Heart (on track row)",
        action: "Toggles like/unlike",
      },
      {
        element: "Trash (on track row)",
        action: "Removes the track from your library and deletes its copied local files",
      },
      {
        element: "Pull down",
        action: "Refreshes the track list from local SQLite storage",
      },
    ],
  },
  {
    id: "import",
    index: "02",
    title: "Import Page",
    subtitle: "Copy local MP3s from device storage with automatic ID3 tag and artwork extraction.",
    screenshot: "/images/screenshots/pages/import-music.png",
    rows: [
      {
        element: "← Library",
        action: "Returns to the Library page",
      },
      {
        element: "Browse Local Storage",
        action: "Opens your device's native file picker to select one or more MP3s",
      },
    ],
    flowSteps: [
      "Tap Browse Local Storage",
      "Pick one or more MP3 files from device storage",
      "Files copy into persistent app storage",
      "ID3 metadata, cover art & duration extracted automatically",
      "Tracks saved to local SQLite library",
      "Confirmation shown with shortcut back to Library",
    ],
  },
  {
    id: "player-modal",
    index: "03",
    title: "Player Modal & Up Next Queue",
    subtitle: "Full-screen Now Playing controls, scrubbable progress bar, and tactile Up Next gestures.",
    screenshot: "/images/screenshots/pages/player-modal.png",
    rows: [
      {
        element: "Swipe down / Chevron",
        action: "Dismisses the player modal smoothly while the song keeps playing",
      },
      {
        element: "Album art",
        action: "Displays extracted embedded ID3 artwork or a clean music-note placeholder",
      },
      {
        element: "Track title & Artist name",
        action: "Displays current song title and artist in the active theme's bundled font",
      },
      {
        element: "Progress slider",
        action: "Drag to scrub and seek to any position in the track",
      },
      {
        element: "Elapsed & Remaining time",
        action: "Shows current position (mm:ss) on the left and time remaining (-mm:ss) on the right",
      },
      {
        element: "Previous / Play-Pause / Next",
        action: "Skips to previous track (or restarts if >3s in), toggles playback, or advances next",
      },
      {
        element: "Shuffle",
        action: "Toggles non-repeating Fisher–Yates shuffle mode",
      },
      {
        element: "Heart",
        action: "Likes or unlikes the currently playing track",
      },
      {
        element: "Repeat",
        action: "Cycles through three states: Off → Repeat All → Repeat One (with '1' badge)",
      },
      {
        element: "Queue (list icon)",
        action: "Toggles the Up Next queue panel (supports vertical drag-to-reorder and swipe-left to remove)",
      },
      {
        element: "Volume slider",
        action: "Adjusts playback volume from 0% to 100%",
      },
    ],
  },
  {
    id: "miniplayer",
    index: "04",
    title: "MiniPlayer (Bottom Bar)",
    subtitle: "Persistent compact playback bar across Library, Import, and Liked Songs.",
    screenshot: "/images/screenshots/pages/liked-songs.png",
    rows: [
      {
        element: "Progress bar",
        action: "Thin 2px accent line along the top edge tracking live playback progress",
      },
      {
        element: "Artwork thumbnail",
        action: "40×40px album artwork thumbnail or music-note placeholder",
      },
      {
        element: "Track info (tap)",
        action: "Expands the full-screen Player Modal",
      },
      {
        element: "Play / Pause",
        action: "Toggles playback immediately without leaving the current screen",
      },
    ],
    note: "Appears automatically whenever a track is loaded and hides while the full-screen Player Modal is open.",
  },
  {
    id: "liked-songs",
    index: "05",
    title: "Liked Songs Page",
    subtitle: "Dedicated view of every favorited track in your local library.",
    screenshot: "/images/screenshots/pages/liked-songs.png",
    rows: [
      {
        element: "← Library",
        action: "Returns to the Library page",
      },
      {
        element: "Track row (tap)",
        action: "Plays that track and opens the Player Modal (currently playing track is highlighted)",
      },
      {
        element: "Heart (on track row)",
        action: "Unlikes the track immediately, removing it from Liked Songs",
      },
    ],
  },
];

export const GENERAL_BEHAVIORS: GeneralBehaviorRow[] = [
  {
    feature: "Global themes",
    description:
      "7 built-in themes with custom bundled fonts apply across every screen and persist locally in SQLite.",
  },
  {
    feature: "Background playback",
    description:
      "Music continues playing when the app is backgrounded, in silent mode, or when your screen is locked.",
  },
  {
    feature: "Cross-screen playback",
    description:
      "Audio plays uninterrupted while moving between Library, Import Music, Liked Songs, and the Player Modal.",
  },
  {
    feature: "Offline first",
    description:
      "All imported MP3s, extracted cover art, and database records live on your device—zero internet required.",
  },
  {
    feature: "Local SQLite persistence",
    description:
      "Imported library tracks, liked status, and selected theme persist in on-device SQLite across app restarts.",
  },
  {
    feature: "True Shuffle",
    description:
      "Randomized Fisher–Yates playback queue with zero repeated songs until every track in the queue has played.",
  },
  {
    feature: "Repeat All & Repeat One",
    description:
      "Loop your entire library continuously in sequential or shuffled order, or repeat a single track indefinitely.",
  },
];
