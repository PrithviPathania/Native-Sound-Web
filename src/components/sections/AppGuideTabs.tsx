"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Maximize2 } from "lucide-react";
import { GENERAL_BEHAVIORS, GUIDE_SECTIONS } from "@/lib/guide-data";
import { cn } from "@/lib/utils";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DeviceFrame } from "@/components/ui/DeviceFrame";
import { Badge } from "@/components/ui/badge";
import { PageTransition } from "@/components/motion/PageTransition";
import { Reveal } from "@/components/motion/Reveal";
import {
  ScreenshotLightbox,
  type LightboxSlide,
} from "@/components/sections/ScreenshotLightbox";

interface GuideScreenOption {
  label: string;
  src: string;
  title: string;
  caption: string;
  width: number;
  height: number;
}

const TAB_SCREENSHOT_MAP: Record<string, GuideScreenOption[]> = {
  library: [
    {
      label: "With Tracks",
      src: "/images/screenshots/themes/classic-tracks.png",
      title: "Library Page — Imported Tracks",
      caption:
        "Home screen showing Import Songs, Liked Songs, Play All, Shuffle All, theme dropdown, and track rows.",
      width: 1170,
      height: 2532,
    },
    {
      label: "Theme Dropdown",
      src: "/images/screenshots/themes/theme-selector.png",
      title: "Library Page — 7-Theme Dropdown",
      caption:
        "Top-right theme selector switching all 7 built-in themes and bundled fonts across every screen.",
      width: 473,
      height: 1024,
    },
    {
      label: "Empty State",
      src: "/images/screenshots/themes/classic-empty.png",
      title: "Library Page — Clean Empty State",
      caption:
        "Initial Library state before importing local MP3 files from device storage.",
      width: 1170,
      height: 2532,
    },
  ],
  import: [
    {
      label: "Import Music",
      src: "/images/screenshots/pages/import-music.png",
      title: "Import Music Page + MiniPlayer",
      caption:
        "Browse Local Storage button opening the native device picker while current audio continues in the bottom MiniPlayer.",
      width: 1170,
      height: 2532,
    },
  ],
  "player-modal": [
    {
      label: "Now Playing",
      src: "/images/screenshots/pages/player-modal.png",
      title: "Player Modal — Standard Artwork View",
      caption:
        "Full-screen Now Playing view with embedded ID3 artwork, progress slider, skip/play controls, shuffle/like/repeat/queue buttons, and volume slider.",
      width: 1170,
      height: 2532,
    },
    {
      label: "Seeking",
      src: "/images/screenshots/pages/player-seeking.png",
      title: "Player Modal — Interactive Scrubbing",
      caption:
        "Drag along the progress bar to preview live elapsed (mm:ss) and remaining (-mm:ss) positions.",
      width: 1170,
      height: 2532,
    },
    {
      label: "Up Next",
      src: "/images/screenshots/pages/player-queue.jpg",
      title: "Player Modal — Up Next Queue",
      caption:
        "Minimized Now Playing header paired with upcoming track count badge and scrollable queue list.",
      width: 1170,
      height: 2532,
    },
    {
      label: "Drag Reorder",
      src: "/images/screenshots/pages/player-queue-reorder-drag.png",
      title: "Up Next Queue — Drag-to-Reorder (Active)",
      caption:
        "Vertical drag on the right handle lifts the row while neighboring rows animate smoothly into place.",
      width: 473,
      height: 1024,
    },
    {
      label: "Reordered",
      src: "/images/screenshots/pages/player-queue-reorder-swap.png",
      title: "Up Next Queue — Reordered Sequence",
      caption:
        "Custom playback order committed immediately on release with zero audio interruption.",
      width: 473,
      height: 1024,
    },
    {
      label: "Swipe Remove",
      src: "/images/screenshots/pages/player-queue-swipe.png",
      title: "Up Next Queue — Swipe-Left to Remove",
      caption:
        "Swipe left on any upcoming row to remove it from the active queue while keeping the MP3 in your library.",
      width: 1170,
      height: 2532,
    },
  ],
  miniplayer: [
    {
      label: "On Liked Songs",
      src: "/images/screenshots/pages/liked-songs.png",
      title: "Persistent MiniPlayer on Liked Songs",
      caption:
        "Bottom bar with 2px top progress line, 40×40 artwork thumbnail, track metadata, and instant Play/Pause.",
      width: 1170,
      height: 2532,
    },
    {
      label: "On Import Page",
      src: "/images/screenshots/pages/import-music.png",
      title: "Persistent MiniPlayer on Import Music",
      caption:
        "Audio continues uninterrupted across tabs; tap the MiniPlayer track info to reopen the full Player Modal.",
      width: 1170,
      height: 2532,
    },
  ],
  "liked-songs": [
    {
      label: "Liked Songs",
      src: "/images/screenshots/pages/liked-songs.png",
      title: "Liked Songs Page",
      caption:
        "Dedicated favorited tracks list persisted in SQLite with active-track highlight and one-tap heart unlike.",
      width: 1170,
      height: 2532,
    },
  ],
  behaviors: [
    {
      label: "BW Monochrome",
      src: "/images/screenshots/themes/bw-tracks.png",
      title: "Global Theme Persistence — BW",
      caption:
        "Themes, custom bundled fonts, imported tracks, and likes persist locally in on-device SQLite across app restarts.",
      width: 1170,
      height: 2532,
    },
    {
      label: "Crimson Crypt",
      src: "/images/screenshots/themes/crimson-crypt-tracks.png",
      title: "Global Theme Persistence — Crimson Crypt",
      caption:
        "Every page, modal, queue list, and MiniPlayer adapts automatically to the selected theme.",
      width: 1170,
      height: 2532,
    },
    {
      label: "Abyssal Void",
      src: "/images/screenshots/themes/abyssal-void-tracks.png",
      title: "Global Theme Persistence — Abyssal Void",
      caption:
        "Syne geometric typography and deep-sea dark tokens applied offline with zero network calls.",
      width: 1170,
      height: 2532,
    },
  ],
};

const ALL_TAB_METADATA = [
  ...GUIDE_SECTIONS.map((s) => ({
    id: s.id,
    shortLabel:
      s.id === "library"
        ? "01 · Library"
        : s.id === "import"
        ? "02 · Import"
        : s.id === "player-modal"
        ? "03 · Player & Queue"
        : s.id === "miniplayer"
        ? "04 · MiniPlayer"
        : "05 · Liked Songs",
  })),
  {
    id: "behaviors",
    shortLabel: "06 · General Behaviors",
  },
];

export function AppGuideTabs() {
  const prefersReducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = React.useState<string>("library");
  const [subScreenIdx, setSubScreenIdx] = React.useState<number>(0);
  const [lightboxOpen, setLightboxOpen] = React.useState<boolean>(false);

  const handleTabChange = (nextTab: string) => {
    setActiveTab(nextTab);
    setSubScreenIdx(0);
  };

  const currentScreenOptions =
    TAB_SCREENSHOT_MAP[activeTab] ?? TAB_SCREENSHOT_MAP.library;
  const safeSubIdx =
    subScreenIdx < currentScreenOptions.length ? subScreenIdx : 0;
  const activeScreen = currentScreenOptions[safeSubIdx];

  const lightboxSlide: LightboxSlide = {
    src: activeScreen.src,
    title: activeScreen.title,
    subtitle: "NATIVE SOUND APP GUIDE · VERIFIED SCREENSHOT",
    caption: activeScreen.caption,
    width: activeScreen.width,
    height: activeScreen.height,
  };

  return (
    <PageTransition className="overflow-x-clip">
      {/* Editorial Guide Header */}
      <section className="border-b border-outline bg-surface px-gutter-lg py-section-sm lg:px-section-sm lg:py-section-lg">
        <div className="mx-auto flex max-w-7xl flex-col gap-gutter-lg">
          <Reveal className="flex max-w-3xl flex-col gap-gutter-md">
            <span className="font-label text-label-sm uppercase text-on-surface-variant">
              INTERACTIVE APP GUIDE · SCREEN-BY-SCREEN REFERENCE
            </span>
            <h1 className="font-display text-display-xl-mobile text-on-surface text-balance sm:text-display-lg lg:text-display-xl">
              Every control, documented.
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              A complete, zero-guesswork reference to every button, swipe
              gesture, queue handle, and offline playback behavior in Native
              Sound—paired directly with real app captures.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Main Interactive 6-Tab Reference Section */}
      <section className="border-b border-outline bg-surface-container px-gutter-lg py-section-sm lg:px-section-sm lg:py-section-lg">
        <div className="mx-auto max-w-7xl">
          <Tabs
            value={activeTab}
            onValueChange={handleTabChange}
            className="flex flex-col gap-gutter-xl"
          >
            {/* Responsive Wrapping TabsList (Zero Horizontal Clipping on 320px+) */}
            <TabsList
              aria-label="App Guide sections"
              className="grid h-auto w-full grid-cols-1 gap-1 rounded-md border border-outline bg-surface p-1.5 xs:grid-cols-2 sm:grid-cols-3 xl:grid-cols-6"
            >
              {ALL_TAB_METADATA.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <TabsTrigger
                    key={tab.id}
                    value={tab.id}
                    className={cn(
                      "relative w-full justify-start rounded-sm px-3 py-2.5 text-left font-mono text-mono-sm xl:justify-center xl:text-center",
                      "data-[state=active]:bg-transparent data-[state=active]:text-on-surface-inverted"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="guide-active-tab-pill"
                        aria-hidden="true"
                        className="absolute inset-0 rounded-sm bg-surface-inverted"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 36,
                        }}
                      />
                    )}
                    <span className="relative z-10 truncate">
                      {tab.shortLabel}
                    </span>
                  </TabsTrigger>
                );
              })}
            </TabsList>

            {/* 5 Screen CTA Tabs */}
            {GUIDE_SECTIONS.map((section) => (
              <TabsContent
                key={section.id}
                value={section.id}
                className="mt-0 focus-visible:outline-none"
              >
                <motion.div
                  initial={
                    prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12"
                >
                  {/* Left Column: CTA Reference (Mobile Stacked Cards < md / Desktop Table md+) */}
                  <div className="flex flex-col gap-gutter-lg lg:col-span-7">
                    <div className="flex flex-col gap-gutter-xs border-b border-outline pb-gutter-md">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
                          SECTION {section.index} · {section.rows.length} CONTROLS
                        </span>
                        <Badge variant="mono">README VERIFIED</Badge>
                      </div>
                      <h2 className="font-headline text-headline-md text-on-surface">
                        {section.title}
                      </h2>
                      <p className="font-body text-body-md text-on-surface-variant text-pretty">
                        {section.subtitle}
                      </p>
                    </div>

                    {/* Mobile Stacked Key-Value Cards (< md) */}
                    <div className="flex flex-col gap-gutter-sm md:hidden">
                      {section.rows.map((row) => (
                        <article
                          key={row.element}
                          className="flex flex-col gap-1 rounded-md border border-outline bg-surface p-gutter-md"
                        >
                          <span className="font-title text-base font-semibold text-on-surface">
                            {row.element}
                          </span>
                          <p className="font-body text-body-md text-on-surface-variant text-pretty">
                            {row.action}
                          </p>
                        </article>
                      ))}
                    </div>

                    {/* Desktop Monochrome Structured Table (md+) */}
                    <div className="hidden overflow-hidden rounded-md border border-outline bg-surface md:block">
                      <table className="w-full border-collapse text-left">
                        <thead>
                          <tr className="border-b border-outline bg-surface-container-high">
                            <th
                              scope="col"
                              className="w-[36%] px-gutter-lg py-3 font-mono text-mono-sm uppercase text-on-surface-variant"
                            >
                              CTA / Element
                            </th>
                            <th
                              scope="col"
                              className="border-l border-outline px-gutter-lg py-3 font-mono text-mono-sm uppercase text-on-surface-variant"
                            >
                              What It Does
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-outline">
                          {section.rows.map((row) => (
                            <tr
                              key={row.element}
                              className="transition-colors duration-invert-hover hover:bg-surface-container"
                            >
                              <th
                                scope="row"
                                className="px-gutter-lg py-3.5 align-top font-title text-base font-semibold text-on-surface"
                              >
                                {row.element}
                              </th>
                              <td className="border-l border-outline px-gutter-lg py-3.5 align-top font-body text-body-md text-on-surface-variant">
                                {row.action}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Import Pipeline Flow (when present, e.g. Import Page) */}
                    {section.flowSteps && (
                      <div className="rounded-md border border-outline bg-surface p-gutter-lg">
                        <span className="font-mono text-mono-sm uppercase text-on-surface">
                          END-TO-END IMPORT PIPELINE
                        </span>
                        <ol className="mt-gutter-md grid grid-cols-1 gap-gutter-sm sm:grid-cols-2">
                          {section.flowSteps.map((step, i) => (
                            <li
                              key={step}
                              className="flex items-start gap-2.5 rounded-sm border border-outline bg-surface-container p-3"
                            >
                              <span className="font-mono text-mono-sm tabular-nums text-on-surface-variant">
                                0{i + 1}
                              </span>
                              <span className="font-body text-body-md text-on-surface">
                                {step}
                              </span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    )}

                    {/* Extra Note (e.g. MiniPlayer visibility rule) */}
                    {section.note && (
                      <div className="rounded-md border border-outline-variant bg-surface p-gutter-md font-body text-body-md text-on-surface-variant">
                        <strong className="font-mono text-mono-sm uppercase text-on-surface">
                          VISIBILITY RULE:{" "}
                        </strong>
                        {section.note}
                      </div>
                    )}
                  </div>

                  {/* Right Column: Companion Real Screenshot Stage + Sub-Switcher + Lightbox */}
                  <div className="flex flex-col items-center gap-gutter-md rounded-md border border-outline bg-surface p-gutter-lg lg:col-span-5">
                    {currentScreenOptions.length > 1 && (
                      <div
                        role="group"
                        aria-label="Select companion screenshot"
                        className="flex w-full flex-wrap justify-center gap-1.5 border-b border-outline pb-gutter-md"
                      >
                        {currentScreenOptions.map((opt, idx) => {
                          const selected = idx === safeSubIdx;
                          return (
                            <button
                              key={opt.label}
                              type="button"
                              onClick={() => setSubScreenIdx(idx)}
                              className={cn(
                                "rounded-sm border px-2.5 py-1 font-mono text-mono-sm transition-colors duration-invert-hover",
                                selected
                                  ? "border-surface-inverted bg-surface-inverted text-on-surface-inverted"
                                  : "border-outline bg-surface-container text-on-surface-variant hover:border-outline-variant hover:text-on-surface"
                              )}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    <div className="w-full max-w-[232px] sm:max-w-[254px]">
                      <DeviceFrame
                        src={activeScreen.src}
                        alt={activeScreen.title}
                        bezelVariant="elevated"
                        onZoom={() => setLightboxOpen(true)}
                        zoomLabel={`Zoom ${activeScreen.title}`}
                        sizes="254px"
                      />
                    </div>

                    <div className="flex w-full flex-col gap-2 border-t border-outline pt-gutter-md">
                      <span className="font-title text-base font-semibold text-on-surface">
                        {activeScreen.title}
                      </span>
                      <p className="font-body text-body-md text-on-surface-variant text-pretty">
                        {activeScreen.caption}
                      </p>
                      <button
                        type="button"
                        onClick={() => setLightboxOpen(true)}
                        className="mt-1 inline-flex items-center gap-1.5 self-start rounded-sm border border-outline-variant px-3 py-1.5 font-mono text-mono-sm text-on-surface transition-colors duration-invert-hover hover:bg-surface-inverted hover:text-on-surface-inverted"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                        <span>Inspect Full Size</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              </TabsContent>
            ))}

            {/* 6th Tab: General Behaviors */}
            <TabsContent
              value="behaviors"
              className="mt-0 focus-visible:outline-none"
            >
              <motion.div
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12"
              >
                <div className="flex flex-col gap-gutter-lg lg:col-span-7">
                  <div className="flex flex-col gap-gutter-xs border-b border-outline pb-gutter-md">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
                        SECTION 06 · SYSTEM-WIDE BEHAVIORS
                      </span>
                      <Badge variant="mono">OFFLINE ARCHITECTURE</Badge>
                    </div>
                    <h2 className="font-headline text-headline-md text-on-surface">
                      General Behaviors
                    </h2>
                    <p className="font-body text-body-md text-on-surface-variant text-pretty">
                      App-wide persistence, background audio rules, and queue
                      guarantees active across every Native Sound session.
                    </p>
                  </div>

                  {/* Mobile Stacked Key-Value Cards (< md) */}
                  <div className="flex flex-col gap-gutter-sm md:hidden">
                    {GENERAL_BEHAVIORS.map((row) => (
                      <article
                        key={row.feature}
                        className="flex flex-col gap-1 rounded-md border border-outline bg-surface p-gutter-md"
                      >
                        <span className="font-title text-base font-semibold text-on-surface">
                          {row.feature}
                        </span>
                        <p className="font-body text-body-md text-on-surface-variant text-pretty">
                          {row.description}
                        </p>
                      </article>
                    ))}
                  </div>

                  {/* Desktop Structured Table (md+) */}
                  <div className="hidden overflow-hidden rounded-md border border-outline bg-surface md:block">
                    <table className="w-full border-collapse text-left">
                      <thead>
                        <tr className="border-b border-outline bg-surface-container-high">
                          <th
                            scope="col"
                            className="w-[34%] px-gutter-lg py-3 font-mono text-mono-sm uppercase text-on-surface-variant"
                          >
                            Feature
                          </th>
                          <th
                            scope="col"
                            className="border-l border-outline px-gutter-lg py-3 font-mono text-mono-sm uppercase text-on-surface-variant"
                          >
                            Description
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-outline">
                        {GENERAL_BEHAVIORS.map((row) => (
                          <tr
                            key={row.feature}
                            className="transition-colors duration-invert-hover hover:bg-surface-container"
                          >
                            <th
                              scope="row"
                              className="px-gutter-lg py-3.5 align-top font-title text-base font-semibold text-on-surface"
                            >
                              {row.feature}
                            </th>
                            <td className="border-l border-outline px-gutter-lg py-3.5 align-top font-body text-body-md text-on-surface-variant">
                              {row.description}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Right Column: Theme Persistence Screenshots + Lightbox */}
                <div className="flex flex-col items-center gap-gutter-md rounded-md border border-outline bg-surface p-gutter-lg lg:col-span-5">
                  <div
                    role="group"
                    aria-label="Select theme behavior preview"
                    className="flex w-full flex-wrap justify-center gap-1.5 border-b border-outline pb-gutter-md"
                  >
                    {currentScreenOptions.map((opt, idx) => {
                      const selected = idx === safeSubIdx;
                      return (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() => setSubScreenIdx(idx)}
                          className={cn(
                            "rounded-sm border px-2.5 py-1 font-mono text-mono-sm transition-colors duration-invert-hover",
                            selected
                              ? "border-surface-inverted bg-surface-inverted text-on-surface-inverted"
                              : "border-outline bg-surface-container text-on-surface-variant hover:border-outline-variant hover:text-on-surface"
                          )}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="w-full max-w-[232px] sm:max-w-[254px]">
                    <DeviceFrame
                      src={activeScreen.src}
                      alt={activeScreen.title}
                      bezelVariant="elevated"
                      onZoom={() => setLightboxOpen(true)}
                      zoomLabel={`Zoom ${activeScreen.title}`}
                      sizes="254px"
                    />
                  </div>

                  <div className="flex w-full flex-col gap-2 border-t border-outline pt-gutter-md">
                    <span className="font-title text-base font-semibold text-on-surface">
                      {activeScreen.title}
                    </span>
                    <p className="font-body text-body-md text-on-surface-variant text-pretty">
                      {activeScreen.caption}
                    </p>
                    <button
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      className="mt-1 inline-flex items-center gap-1.5 self-start rounded-sm border border-outline-variant px-3 py-1.5 font-mono text-mono-sm text-on-surface transition-colors duration-invert-hover hover:bg-surface-inverted hover:text-on-surface-inverted"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                      <span>Inspect Full Size</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Bottom CTA Strip */}
      <section className="bg-surface px-gutter-lg py-section-sm lg:px-section-sm lg:py-section-lg">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-start justify-between gap-gutter-lg rounded-md border border-outline bg-surface-container p-gutter-lg sm:p-gutter-xl md:flex-row md:items-center">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
                READY TO TRY IT?
              </span>
              <h2 className="font-headline text-headline-md text-on-surface">
                Explore releases or run Native Sound from source.
              </h2>
            </div>
            <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
              <Link
                href="/download"
                className="inline-flex items-center justify-center gap-2 rounded border border-surface-inverted bg-surface-inverted px-gutter-lg py-gutter-md font-label text-label-lg text-on-surface-inverted transition-colors duration-invert-hover hover:bg-surface hover:text-on-surface"
              >
                <span>Go to Download</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/why"
                className="inline-flex items-center justify-center gap-2 rounded border border-outline-variant px-gutter-lg py-gutter-md font-label text-label-lg text-on-surface transition-colors duration-invert-hover hover:bg-surface-inverted hover:text-on-surface-inverted"
              >
                <span>Why Replace Your MP3 Player?</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ScreenshotLightbox
        open={lightboxOpen}
        onOpenChange={setLightboxOpen}
        slide={lightboxSlide}
        hasNavigation={currentScreenOptions.length > 1}
        onPrev={() =>
          setSubScreenIdx(
            (prev) =>
              (prev - 1 + currentScreenOptions.length) %
              currentScreenOptions.length
          )
        }
        onNext={() =>
          setSubScreenIdx((prev) => (prev + 1) % currentScreenOptions.length)
        }
      />
    </PageTransition>
  );
}
