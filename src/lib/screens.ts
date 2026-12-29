export interface AppScreenItem {
  id: string;
  step: string;
  title: string;
  shortLabel: string;
  caption: string;
  detail: string;
  src: string;
  width: number;
  height: number;
}

export const CORE_APP_SCREENS: AppScreenItem[] = [
  {
    id: "library",
    step: "01",
    title: "Home Library",
    shortLabel: "Library",
    caption:
      "Home library with Import Songs, Liked Songs, Play All, Shuffle All, and global theme selector.",
    detail:
      "Tap any track row to play immediately, toggle likes with the heart button, delete tracks cleanly from local storage, or pull down to refresh.",
    src: "/images/screenshots/themes/classic-tracks.png",
    width: 1170,
    height: 2532,
  },
  {
    id: "player-modal",
    step: "02",
    title: "Full-Screen Player Modal",
    shortLabel: "Player Modal",
    caption:
      "Full-screen player with embedded ID3 artwork, seek slider, shuffle, like, repeat, queue toggle, and volume slider.",
    detail:
      "Swipe down anywhere on the modal header or artwork area to dismiss smoothly back to your library without interrupting playback.",
    src: "/images/screenshots/pages/player-modal.png",
    width: 1170,
    height: 2532,
  },
  {
    id: "import-music",
    step: "03",
    title: "Import Local MP3s",
    shortLabel: "Import Music",
    caption:
      "Local device MP3 picker copying tracks into persistent app storage alongside the bottom MiniPlayer.",
    detail:
      "Extracts embedded ID3 title, artist, album, and cover artwork automatically—with Artist - Title filename parsing as a clean fallback.",
    src: "/images/screenshots/pages/import-music.png",
    width: 1170,
    height: 2532,
  },
  {
    id: "liked-songs",
    step: "04",
    title: "Liked Songs & MiniPlayer",
    shortLabel: "Liked Songs",
    caption:
      "Curated favorites collection persisted in SQLite with active-track highlight and persistent bottom MiniPlayer.",
    detail:
      "The bottom MiniPlayer displays a 2px top progress bar, 40×40 artwork thumbnail, and instant Play/Pause across Library, Import, and Liked screens.",
    src: "/images/screenshots/pages/liked-songs.png",
    width: 1170,
    height: 2532,
  },
];

export const QUEUE_STEPPER_SCREENS: AppScreenItem[] = [
  {
    id: "player-seeking",
    step: "01",
    title: "Interactive Mid-Track Seeking",
    shortLabel: "01 · Scrub & Seek",
    caption:
      "Drag or tap anywhere along the progress bar to preview live elapsed (mm:ss) and remaining (-mm:ss) timestamps before committing the seek.",
    detail:
      "Built on a responsive gesture slider that prevents visual snap-back while the local audio engine seeks directly to your chosen second.",
    src: "/images/screenshots/pages/player-seeking.png",
    width: 1170,
    height: 2532,
  },
  {
    id: "player-queue",
    step: "02",
    title: "Up Next Queue Panel",
    shortLabel: "02 · Up Next View",
    caption:
      "Toggle the list icon inside the Player Modal to reveal a minimized Now Playing bar, track count badge, and live upcoming order.",
    detail:
      "Automatically reflects your active playback state—sequential order, non-repeating Fisher–Yates shuffle order, Repeat All loop, or Repeat One.",
    src: "/images/screenshots/pages/player-queue.jpg",
    width: 1170,
    height: 2532,
  },
  {
    id: "queue-reorder-drag",
    step: "03",
    title: "Vertical Drag-to-Reorder (Active)",
    shortLabel: "03 · Drag Handle",
    caption:
      "Grab the right-hand three-bar handle on any upcoming track to lift the row while neighboring tracks shift smoothly out of the way.",
    detail:
      "Directional gesture locking separates vertical handle drags from horizontal row swipes so touch gestures stay crisp and predictable.",
    src: "/images/screenshots/pages/player-queue-reorder-drag.png",
    width: 473,
    height: 1024,
  },
  {
    id: "queue-reorder-swap",
    step: "04",
    title: "Custom Queue Order Committed",
    shortLabel: "04 · Reordered",
    caption:
      "Release the row to lock in your custom Up Next sequence immediately without a jump-back flicker or audio hiccup.",
    detail:
      "Auto-advance plays directly through your custom reordered queue while keeping playback controls anchored at the bottom of the modal.",
    src: "/images/screenshots/pages/player-queue-reorder-swap.png",
    width: 473,
    height: 1024,
  },
  {
    id: "queue-swipe-remove",
    step: "05",
    title: "Swipe-Left to Remove from Queue",
    shortLabel: "05 · Swipe Remove",
    caption:
      "Swipe left on any upcoming queue row to reveal and trigger the Remove action without deleting the MP3 from your library.",
    detail:
      "Removing a song from Up Next only skips it for the current session—your local file and SQLite library entry remain untouched.",
    src: "/images/screenshots/pages/player-queue-swipe.png",
    width: 1170,
    height: 2532,
  },
];
