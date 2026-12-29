export type NativeSoundThemeKey =
  | "default"
  | "bw"
  | "crimson_crypt"
  | "asylum_tape"
  | "spectral_fog"
  | "occult_grimoire"
  | "abyssal_void";

export interface NativeSoundThemeInfo {
  key: NativeSoundThemeKey;
  index: string;
  name: string;
  bundledFont: string;
  fontFile: string;
  fontLicense: "SIL OFL 1.1" | "Apache-2.0";
  paletteSpec: {
    background: string;
    surface: string;
    accent: string;
  };
  mood: string;
  description: string;
  screenshots: {
    tracks: string;
    empty: string;
  };
}

export const THEME_SELECTOR_SCREENSHOT = {
  src: "/images/screenshots/themes/theme-selector.png",
  width: 473,
  height: 1024,
  title: "Global Theme Selector Dropdown",
  caption:
    "Top-right Library dropdown switching all 7 built-in themes and custom bundled fonts globally across every screen, persisted locally in SQLite.",
} as const;

export const NATIVE_SOUND_THEMES: NativeSoundThemeInfo[] = [
  {
    key: "default",
    index: "01",
    name: "Classic",
    bundledFont: "Inter",
    fontFile: "@expo-google-fonts/inter",
    fontLicense: "SIL OFL 1.1",
    paletteSpec: {
      background: "#121212",
      surface: "#1E1E1E",
      accent: "#0D6EFD",
    },
    mood: "Clean Studio Dark",
    description:
      "Balanced dark charcoal surfaces paired with crisp Inter UI typography and high-legibility playback controls.",
    screenshots: {
      tracks: "/images/screenshots/themes/classic-tracks.png",
      empty: "/images/screenshots/themes/classic-empty.png",
    },
  },
  {
    key: "bw",
    index: "02",
    name: "BW",
    bundledFont: "Junge-Regular",
    fontFile: "Junge-Regular.ttf",
    fontLicense: "SIL OFL 1.1",
    paletteSpec: {
      background: "#0A0A0A",
      surface: "#161616",
      accent: "#FFFFFF",
    },
    mood: "Pure Editorial Monochrome",
    description:
      "Strict zero-chroma black and white contrast set in Junge literary serif typography across library rows, modals, and badges.",
    screenshots: {
      tracks: "/images/screenshots/themes/bw-tracks.png",
      empty: "/images/screenshots/themes/bw-empty.png",
    },
  },
  {
    key: "crimson_crypt",
    index: "03",
    name: "Crimson Crypt",
    bundledFont: "Cinzel",
    fontFile: "Cinzel-VariableFont_wght.ttf",
    fontLicense: "SIL OFL 1.1",
    paletteSpec: {
      background: "#0D0A0B",
      surface: "#1A1315",
      accent: "#C93B4B",
    },
    mood: "Inscribed Gothic Serif",
    description:
      "Obsidian-crimson surfaces paired with engraved Cinzel serif headers for late-night album listening.",
    screenshots: {
      tracks: "/images/screenshots/themes/crimson-crypt-tracks.png",
      empty: "/images/screenshots/themes/crimson-crypt-empty.jpg",
    },
  },
  {
    key: "asylum_tape",
    index: "04",
    name: "Asylum Tape",
    bundledFont: "Special Elite",
    fontFile: "SpecialElite-Regular.ttf",
    fontLicense: "Apache-2.0",
    paletteSpec: {
      background: "#0F1210",
      surface: "#191E1B",
      accent: "#C8A24A",
    },
    mood: "Analog Archival Typewriter",
    description:
      "Muted dark olive-slate surfaces and aged-tape amber accents set in tactile Special Elite typewriter lettering.",
    screenshots: {
      tracks: "/images/screenshots/themes/asylum-tape-tracks.png",
      empty: "/images/screenshots/themes/asylum-tape-empty.png",
    },
  },
  {
    key: "spectral_fog",
    index: "05",
    name: "Spectral Fog",
    bundledFont: "IM Fell English",
    fontFile: "IMFellEnglish-Regular.ttf",
    fontLicense: "SIL OFL 1.1",
    paletteSpec: {
      background: "#0B1014",
      surface: "#141E24",
      accent: "#68B5B8",
    },
    mood: "Atmospheric Old-Style Print",
    description:
      "Deep midnight slate paired with misty spectral accents and historic IM Fell English book typography.",
    screenshots: {
      tracks: "/images/screenshots/themes/spectral-fog-tracks.png",
      empty: "/images/screenshots/themes/spectral-fog-empty.jpg",
    },
  },
  {
    key: "occult_grimoire",
    index: "06",
    name: "Occult Grimoire",
    bundledFont: "Pirata One",
    fontFile: "PirataOne-Regular.ttf",
    fontLicense: "SIL OFL 1.1",
    paletteSpec: {
      background: "#0E0B12",
      surface: "#191421",
      accent: "#A275D6",
    },
    mood: "Folio Blackletter Display",
    description:
      "Shadowed plum-black surfaces with violet-rose accents and bold Pirata One display lettering.",
    screenshots: {
      tracks: "/images/screenshots/themes/occult-grimoire-tracks.png",
      empty: "/images/screenshots/themes/occult-grimoire-empty.png",
    },
  },
  {
    key: "abyssal_void",
    index: "07",
    name: "Abyssal Void",
    bundledFont: "Syne",
    fontFile: "Syne-VariableFont_wght.ttf",
    fontLicense: "SIL OFL 1.1",
    paletteSpec: {
      background: "#090D12",
      surface: "#131A24",
      accent: "#5EC49E",
    },
    mood: "Deep-Sea Geometric Sans",
    description:
      "Trench-navy dark surfaces paired with luminous mint accents and contemporary Syne geometric typography.",
    screenshots: {
      tracks: "/images/screenshots/themes/abyssal-void-tracks.png",
      empty: "/images/screenshots/themes/abyssal-void-empty.png",
    },
  },
];
