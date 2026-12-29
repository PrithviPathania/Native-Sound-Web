export interface RailNavItem {
  id: "cover" | "why" | "download" | "guide" | "credits";
  label: string;
  href: string;
  description: string;
}

export const SITE_CONFIG = {
  name: "Native Sound",
  tagline: "Turn your phone into a dedicated offline MP3 player.",
  description:
    "Native Sound replaces the need for a dedicated pocket MP3 player by turning the phone you already carry into a 100% offline, ad-free local MP3 player with 7 curated themes, SQLite persistence, and tactile queue controls.",
  repoUrl: "https://github.com/PrithviPathania/Native-Sound",
  releasesUrl: "https://github.com/PrithviPathania/Native-Sound/releases",
  repoOwner: "PrithviPathania",
  repoName: "Native-Sound",
  licenseUrl: "https://github.com/PrithviPathania/Native-Sound/blob/main/LICENSE",
  thirdPartyLicensesUrl:
    "https://github.com/PrithviPathania/Native-Sound/blob/main/THIRD_PARTY_LICENSES.md",
  fontsLicenseUrl:
    "https://github.com/PrithviPathania/Native-Sound/blob/main/CODE/assets/fonts/FONTS_LICENSE.md",
  adrUrl: "https://github.com/PrithviPathania/Native-Sound/tree/main/ADR",
  issuesUrl: "https://github.com/PrithviPathania/Native-Sound/issues",
  logoPath: "/images/native-sound-logo-outlined.svg",
  platforms: {
    ios: {
      name: "App Store",
      platform: "iOS",
      status: "Coming Soon" as const,
      available: false,
      summary:
        "Native iPhone experience with local storage MP3 import, background audio, and lock-screen playback.",
    },
    android: {
      name: "Google Play",
      platform: "Android",
      status: "Coming Soon" as const,
      available: false,
      summary:
        "Fast local storage MP3 browsing, persistent SQLite library, and uninterrupted offline playback on Android.",
    },
    github: {
      name: "GitHub",
      platform: "Source Repository",
      status: "Available Now" as const,
      available: true,
      summary:
        "Explore the full React Native + Expo codebase, inspect architecture decisions, or run Native Sound locally from source.",
    },
  },
} as const;

export const RAIL_ITEMS: RailNavItem[] = [
  {
    id: "cover",
    label: "COVER",
    href: "/",
    description: "Product overview, pocket MP3 showcase, themes, and playback",
  },
  {
    id: "why",
    label: "WHY",
    href: "/why",
    description: "Why Native Sound replaces separate MP3 player hardware and streaming apps",
  },
  {
    id: "download",
    label: "DOWNLOAD",
    href: "/download",
    description: "Release status for iOS, Android, and building from GitHub source",
  },
  {
    id: "guide",
    label: "GUIDE",
    href: "/guide",
    description: "Complete screen-by-screen CTA reference and playback behaviors",
  },
  {
    id: "credits",
    label: "CREDITS",
    href: "/#credits",
    description: "Verified tech stack, upcoming milestones, MIT license, and font notices",
  },
];
