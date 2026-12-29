"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Maximize2 } from "lucide-react";
import {
  NATIVE_SOUND_THEMES,
  THEME_SELECTOR_SCREENSHOT,
  type NativeSoundThemeKey,
} from "@/lib/themes";
import { cn } from "@/lib/utils";
import { DeviceFrame } from "@/components/ui/DeviceFrame";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/motion/Reveal";
import {
  ScreenshotLightbox,
  type LightboxSlide,
} from "@/components/sections/ScreenshotLightbox";

type ThemePreviewState = "tracks" | "empty" | "selector";

export function ThemeShowcase() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedKey, setSelectedKey] =
    React.useState<NativeSoundThemeKey>("default");
  const [previewState, setPreviewState] =
    React.useState<ThemePreviewState>("tracks");
  const [lightboxOpen, setLightboxOpen] = React.useState(false);

  const activeTheme =
    NATIVE_SOUND_THEMES.find((t) => t.key === selectedKey) ??
    NATIVE_SOUND_THEMES[0];

  const activeSlide: LightboxSlide = React.useMemo(() => {
    if (previewState === "selector") {
      return {
        src: THEME_SELECTOR_SCREENSHOT.src,
        title: THEME_SELECTOR_SCREENSHOT.title,
        subtitle: "7 GLOBAL THEMES · SQLITE PERSISTED",
        caption: THEME_SELECTOR_SCREENSHOT.caption,
        width: THEME_SELECTOR_SCREENSHOT.width,
        height: THEME_SELECTOR_SCREENSHOT.height,
      };
    }

    const isTracks = previewState === "tracks";
    return {
      src: isTracks
        ? activeTheme.screenshots.tracks
        : activeTheme.screenshots.empty,
      title: `${activeTheme.name} Theme — ${
        isTracks ? "Library with Tracks" : "Empty Library"
      }`,
      subtitle: `FONT: ${activeTheme.bundledFont} (${activeTheme.fontLicense})`,
      caption: `${activeTheme.description} Styles every screen globally and persists locally via SQLite.`,
      width: 1170,
      height: 2532,
    };
  }, [activeTheme, previewState]);

  // Flat gallery of all 15 theme captures so lightbox prev/next & contact strip cover all 15
  const allThemeSlides = React.useMemo(() => {
    const list: {
      id: string;
      themeKey: NativeSoundThemeKey;
      state: ThemePreviewState;
      label: string;
      sublabel: string;
      src: string;
    }[] = [
      {
        id: "theme-selector",
        themeKey: selectedKey,
        state: "selector",
        label: "Theme Dropdown",
        sublabel: "7-Theme Picker",
        src: THEME_SELECTOR_SCREENSHOT.src,
      },
    ];

    for (const theme of NATIVE_SOUND_THEMES) {
      list.push({
        id: `${theme.key}-tracks`,
        themeKey: theme.key,
        state: "tracks",
        label: theme.name,
        sublabel: "With Tracks",
        src: theme.screenshots.tracks,
      });
      list.push({
        id: `${theme.key}-empty`,
        themeKey: theme.key,
        state: "empty",
        label: theme.name,
        sublabel: "Empty Library",
        src: theme.screenshots.empty,
      });
    }
    return list;
  }, [selectedKey]);

  const currentFlatIndex = React.useMemo(() => {
    if (previewState === "selector") return 0;
    return allThemeSlides.findIndex(
      (item) =>
        item.themeKey === activeTheme.key && item.state === previewState
    );
  }, [allThemeSlides, activeTheme.key, previewState]);

  const stepLightbox = React.useCallback(
    (delta: number) => {
      const len = allThemeSlides.length;
      const nextIdx = ((currentFlatIndex < 0 ? 0 : currentFlatIndex) + delta + len) % len;
      const target = allThemeSlides[nextIdx];
      if (target.state === "selector") {
        setPreviewState("selector");
      } else {
        setSelectedKey(target.themeKey);
        setPreviewState(target.state);
      }
    },
    [allThemeSlides, currentFlatIndex]
  );

  return (
    <section
      id="themes"
      className="border-b border-outline bg-surface-container px-gutter-lg py-section-sm overflow-x-clip lg:px-section-sm lg:py-section-lg"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-section-sm">
        {/* Editorial Section Header */}
        <Reveal className="flex flex-col justify-between gap-gutter-md border-b border-outline pb-gutter-lg md:flex-row md:items-end">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
              7 CURATED THEMES · BUNDLED CUSTOM TYPOGRAPHY
            </span>
            <h2 className="font-headline text-headline-lg-mobile text-on-surface text-balance lg:text-headline-lg">
              Seven distinct moods. Persisted in SQLite.
            </h2>
            <p className="max-w-2xl font-body text-body-lg text-on-surface-variant text-pretty">
              Selecting a theme restyles the entire app—Library, Import Music,
              Liked Songs, Player Modal, Up Next Queue, and MiniPlayer—each
              paired with its own bundled offline typeface.
            </p>
          </div>
          <span className="shrink-0 font-mono text-mono-sm uppercase text-on-surface-variant">
            15 VERIFIED CAPTURES · CLICK TO ZOOM
          </span>
        </Reveal>

        {/* Main Interactive Split: 7 Theme Selector List + Live Phone Stage */}
        <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
          {/* Left Column: 7 Theme Rows + Dropdown Preview Button */}
          <div className="flex flex-col gap-gutter-md lg:col-span-6">
            <div
              role="radiogroup"
              aria-label="Choose Native Sound theme"
              className="flex flex-col border-t border-outline"
            >
              {NATIVE_SOUND_THEMES.map((theme) => {
                const isSelected =
                  previewState !== "selector" && theme.key === activeTheme.key;
                return (
                  <button
                    key={theme.key}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => {
                      setSelectedKey(theme.key);
                      if (previewState === "selector") {
                        setPreviewState("tracks");
                      }
                    }}
                    className={cn(
                      "flex w-full flex-col gap-1 border-b border-outline px-gutter-md py-3.5 text-left transition-colors duration-invert-hover ease-invert-hover sm:flex-row sm:items-center sm:justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
                      isSelected
                        ? "bg-surface-inverted text-on-surface-inverted"
                        : "bg-surface text-on-surface hover:bg-surface-container-high"
                    )}
                  >
                    <div className="flex items-baseline gap-gutter-md">
                      <span
                        className={cn(
                          "font-mono text-mono-sm tabular-nums",
                          isSelected
                            ? "text-on-surface-inverted-variant"
                            : "text-on-surface-variant"
                        )}
                      >
                        {theme.index}
                      </span>
                      <div>
                        <span className="font-title text-title-md">
                          {theme.name}
                        </span>
                        <span
                          className={cn(
                            "ml-2 font-body text-xs",
                            isSelected
                              ? "text-on-surface-inverted-variant"
                              : "text-on-surface-variant"
                          )}
                        >
                          · {theme.mood}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pl-7 sm:pl-0">
                      <span
                        className={cn(
                          "rounded-sm border px-2 py-0.5 font-mono text-mono-sm",
                          isSelected
                            ? "border-on-surface-inverted/30 text-on-surface-inverted"
                            : "border-outline-variant bg-surface-container text-on-surface-variant"
                        )}
                      >
                        {theme.bundledFont}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Theme Technical Spec Card */}
            <div className="rounded-md border border-outline bg-surface p-gutter-lg">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline pb-gutter-sm">
                <span className="font-mono text-mono-sm uppercase text-on-surface">
                  {previewState === "selector"
                    ? "IN-APP DROPDOWN MENU"
                    : `${activeTheme.name} · TYPOGRAPHY & TOKENS`}
                </span>
                <Badge variant="mono">
                  {previewState === "selector"
                    ? "SQLite: settings.theme"
                    : `${activeTheme.bundledFont} · ${activeTheme.fontLicense}`}
                </Badge>
              </div>
              <p className="mt-gutter-sm font-body text-body-md text-on-surface-variant">
                {previewState === "selector"
                  ? THEME_SELECTOR_SCREENSHOT.caption
                  : activeTheme.description}
              </p>
              {previewState !== "selector" && (
                <div className="mt-gutter-md flex flex-wrap gap-x-4 gap-y-1 font-mono text-mono-sm text-on-surface-variant">
                  <span>BG {activeTheme.paletteSpec.background}</span>
                  <span>SURFACE {activeTheme.paletteSpec.surface}</span>
                  <span>ACCENT {activeTheme.paletteSpec.accent}</span>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: State Toggle Bar + Animated DeviceFrame Preview */}
          <div className="flex flex-col items-center gap-gutter-lg rounded-md border border-outline bg-surface p-gutter-lg lg:col-span-6 lg:p-gutter-xl">
            {/* 3-Mode Toggle: With Tracks / Empty Library / Theme Selector Dropdown */}
            <div
              role="tablist"
              aria-label="Theme screenshot state"
              className="grid w-full grid-cols-1 gap-1 rounded-sm border border-outline bg-surface-container p-1 xs:grid-cols-3"
            >
              {(
                [
                  { id: "tracks", label: "With Tracks" },
                  { id: "empty", label: "Empty Library" },
                  { id: "selector", label: "Theme Dropdown" },
                ] as const
              ).map((tab) => {
                const active = previewState === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setPreviewState(tab.id)}
                    className={cn(
                      "relative rounded-sm px-2.5 py-2 text-center font-mono text-mono-sm transition-colors duration-invert-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      active
                        ? "text-on-surface-inverted"
                        : "text-on-surface-variant hover:text-on-surface"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="theme-preview-mode-pill"
                        aria-hidden="true"
                        className="absolute inset-0 rounded-sm bg-surface-inverted"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Animated Phone Stage */}
            <div className="w-full max-w-[235px] sm:max-w-[260px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide.src}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 10, scale: 0.98 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -8, scale: 0.98 }
                  }
                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                >
                  <DeviceFrame
                    src={activeSlide.src}
                    alt={activeSlide.title}
                    bezelVariant="elevated"
                    onZoom={() => setLightboxOpen(true)}
                    zoomLabel={`Zoom ${activeSlide.title}`}
                    sizes="(max-width: 640px) 235px, 260px"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Caption + Explicit Lightbox Button */}
            <div className="flex w-full flex-col items-center justify-between gap-2 border-t border-outline pt-gutter-md sm:flex-row">
              <span className="text-center font-mono text-mono-sm text-on-surface-variant sm:text-left">
                {activeSlide.title}
              </span>
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-sm border border-outline-variant px-3 py-1 font-mono text-mono-sm text-on-surface transition-colors duration-invert-hover hover:bg-surface-inverted hover:text-on-surface-inverted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span>Inspect Full Size</span>
              </button>
            </div>
          </div>
        </div>

        {/* Complete 15-Capture Contact Sheet Strip (Renders all 15 theme screenshots cleanly) */}
        <div className="rounded-md border border-outline bg-surface p-gutter-md sm:p-gutter-lg">
          <div className="mb-gutter-md flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
            <span className="font-mono text-mono-sm uppercase text-on-surface">
              COMPLETE THEME CONTACT SHEET (ALL 15 CAPTURES)
            </span>
            <span className="font-mono text-mono-sm text-on-surface-variant">
              Select any frame to load on stage
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 xs:grid-cols-5 sm:grid-cols-8 lg:grid-cols-[repeat(15,minmax(0,1fr))]">
            {allThemeSlides.map((item) => {
              const isCurrent =
                (previewState === "selector" && item.state === "selector") ||
                (previewState !== "selector" &&
                  item.state === previewState &&
                  item.themeKey === activeTheme.key);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (item.state === "selector") {
                      setPreviewState("selector");
                    } else {
                      setSelectedKey(item.themeKey);
                      setPreviewState(item.state);
                    }
                  }}
                  aria-label={`Preview ${item.label} (${item.sublabel})`}
                  className={cn(
                    "group flex flex-col items-center gap-1 rounded-sm border p-1 text-center transition-colors duration-invert-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isCurrent
                      ? "border-surface-inverted bg-surface-inverted text-on-surface-inverted"
                      : "border-outline bg-surface-container text-on-surface-variant hover:border-outline-variant hover:text-on-surface"
                  )}
                >
                  <div className="relative aspect-[9/19.5] w-full overflow-hidden rounded-[4px] bg-surface-screen">
                    <Image
                      src={item.src}
                      alt={`${item.label} — ${item.sublabel}`}
                      fill
                      sizes="72px"
                      className="object-cover object-top"
                    />
                  </div>
                  <span className="w-full truncate font-mono text-[9px] leading-tight">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <ScreenshotLightbox
        open={lightboxOpen}
        onOpenChange={setLightboxOpen}
        slide={activeSlide}
        hasNavigation
        onPrev={() => stepLightbox(-1)}
        onNext={() => stepLightbox(1)}
      />
    </section>
  );
}
