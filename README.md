# <img src="public/images/native-sound-logo-outlined.svg" alt="Native Sound Logo" width="36" height="36" align="absmiddle" /> Native Sound Web

The animated, responsive monochrome editorial website for **[Native Sound](https://github.com/PrithviPathania/Native-Sound)** — an offline-first mobile music player built with React Native, Expo, and SQLite that turns the phone you already carry into a dedicated, 100% offline, ad-free local MP3 player.

- **Mobile App Repository:** [github.com/PrithviPathania/Native-Sound](https://github.com/PrithviPathania/Native-Sound)
- **Mobile App Releases:** [github.com/PrithviPathania/Native-Sound/releases](https://github.com/PrithviPathania/Native-Sound/releases) _(iOS App Store & Google Play Store releases Coming Soon)_

---

## Core Product Pitch

Buying a separate pocket MP3 player adds another battery to charge, another device to carry, and desktop USB cable transfers—while cloud streaming apps inject audio ads, subscriptions, algorithmic feeds, and disappearing catalogs. **Native Sound** gives your existing phone the calm, offline ownership of a dedicated MP3 player with modern touch choreography: direct on-device MP3 import, automatic ID3 artwork & metadata extraction, 7 SQLite-persisted global themes with bundled custom fonts, non-repeating True Shuffle, drag-to-reorder & swipe-to-remove **Up Next** queue controls, and background/lock-screen playback.

---

## Routes

| Route | Purpose |
| :--- | :--- |
| **`/`** (Cover) | Split-screen editorial hero, interactive **Pocket MP3 Player + Scroll-Unwrapping 3.5mm Wired Earbuds** showcase (`01`–`06`), **7 Curated Themes** switcher & 15-capture contact sheet with zoom lightbox, **4 Core Screens** gallery + **5-Step Up Next Queue Stepper**, **Uninterrupted Playback Waveform Timeline**, **3D Hardware-to-Phone Y-Axis Flip**, and verified tech stack / roadmap / license credits |
| **`/why`** | **"Don't buy an MP3 player. You already carry one."** — 3-act editorial breakdown (*The Streaming Trap*, *The Hardware Compromise*, *Your Phone, Reclaimed*) and a 7-trait objective comparison matrix (**Standalone MP3 Player** vs. **Streaming Apps** vs. **Native Sound on Your Phone**) rendered as stacked cards on mobile and a monochrome hairline table on desktop |
| **`/download`** | Platform release cards (**App Store** `Coming Soon`, **Google Play** `Coming Soon`, **GitHub** `Available Now` + `/releases`), 3-step *How it works* walkthrough, and copyable `CodeBlock` instructions for running and testing `Native-Sound/CODE` locally with Node.js 22 & Vitest |
| **`/guide`** | Interactive 6-tab screen-by-screen CTA and gesture reference (*Library Page*, *Import Page*, *Player Modal & Up Next Queue*, *MiniPlayer*, *Liked Songs Page*, and *General Behaviors*) paired with real app screenshots and full-resolution lightbox zoom |

---

## Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router, static prerendering, `next/image` AVIF/WebP optimization)
- **UI & Language:** [React 19](https://react.dev/) & [TypeScript 5](https://www.typescriptlang.org/) (`strict: true`)
- **Styling & Primitives:** [Tailwind CSS 3.4](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/) (Radix UI Dialog, Sheet, Tabs, Accordion, Tooltip, Separator themed to strict `#000000` / `#FFFFFF` monochrome editorial tokens)
- **Motion Choreography:** [`motion`](https://motion.dev/) (`motion/react` — `useScroll`, `useTransform`, `useSpring`, `AnimatePresence`, spring `layoutId` indicators, GPU-composited transforms/opacity/`pathLength`, pointer parallax gated behind `(hover: hover) and (pointer: fine)`, and `<MotionConfig reducedMotion="user">`)
- **Typography (Zero Runtime Telemetry):** Self-hosted **Playfair Display**, **Inter**, and **Source Code Pro** via `next/font/google`
- **Icons:** [`lucide-react`](https://lucide.dev/) (ISC-licensed SVG icons; zero external icon font CDNs)

---

## Directory Structure

```text
.
├── public/
│   └── images/
│       ├── native-sound-logo-outlined.svg       # Official outlined Native Sound SVG mark
│       └── screenshots/
│           ├── pages/                           # 8 verified app & Up Next queue captures
│           └── themes/                          # 15 verified theme & dropdown captures
├── src/
│   ├── app/
│   │   ├── globals.css                          # Monochrome Stitch tokens & reduced-motion rules
│   │   ├── icon.png                             # App favicon
│   │   ├── layout.tsx                           # Self-hosted fonts, SidebarRail & Footer shell
│   │   ├── page.tsx                             # / (Cover page)
│   │   ├── why/page.tsx                         # /why (MP3 replacement manifesto & matrix)
│   │   ├── download/page.tsx                    # /download (Releases, How it works & source build)
│   │   └── guide/page.tsx                       # /guide (Interactive 6-tab CTA reference)
│   ├── components/
│   │   ├── layout/                              # SidebarRail (56px lg rail / mobile Sheet) & Footer
│   │   ├── motion/                              # MotionProvider, Reveal, Stagger, PageTransition
│   │   ├── sections/                            # Editorial sections, lightboxes, matrix & guide tabs
│   │   └── ui/                                  # Monochrome shadcn/ui primitives, DeviceFrame, CodeBlock
│   └── lib/
│       ├── site-config.ts                       # Verified repository URLs, metadata & rail items
│       ├── themes.ts                            # All 7 themes, bundled fonts & screenshot paths
│       ├── screens.ts                           # Core screen & 5-step queue gesture metadata
│       ├── features.ts                          # MP3 showcase, playback, comparison & stack data
│       ├── guide-data.ts                        # Screen-by-screen CTA & behavior reference tables
│       └── utils.ts                             # Tailwind class merge helper
├── LICENSE                                      # MIT License
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

---

## Local Development

Requires **Node.js 22+** (see [`.nvmrc`](.nvmrc)).

```bash
# Install dependencies
npm install

# Start local development server (http://localhost:3000)
npm run dev

# Run strict TypeScript type-checking
npm run typecheck

# Run ESLint across the repository
npm run lint

# Build static production bundle
npm run build

# Serve production build locally
npm run start
```

---

## License & Third-Party Notices

This website's original source code and documentation are licensed under the **MIT License** — see [LICENSE](LICENSE).

- **Web Fonts:** **Playfair Display**, **Inter**, and **Source Code Pro** (self-hosted at build time via `next/font/google`) are licensed under the **SIL Open Font License 1.1 (`OFL-1.1`)**.
- **Web Dependencies & Icons:** Next.js, React, Tailwind CSS, shadcn/ui, Radix UI, and `motion` are licensed under the **MIT License**; `lucide-react` is licensed under the **ISC License**.
- **Mobile App Screenshots & Bundled Theme Fonts:** Screenshots under `public/images/screenshots/` depict **[Native Sound](https://github.com/PrithviPathania/Native-Sound)**. Bundled theme fonts and third-party packages in the mobile application are governed by their respective upstream licenses (`SIL OFL 1.1`, `Apache-2.0`, `MIT`, `BSD`, and `ISC`) documented in [`THIRD_PARTY_LICENSES.md`](https://github.com/PrithviPathania/Native-Sound/blob/main/THIRD_PARTY_LICENSES.md) and [`CODE/assets/fonts/FONTS_LICENSE.md`](https://github.com/PrithviPathania/Native-Sound/blob/main/CODE/assets/fonts/FONTS_LICENSE.md).
