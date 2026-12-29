"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { CORE_APP_SCREENS, QUEUE_STEPPER_SCREENS, type AppScreenItem } from "@/lib/screens";
import { cn } from "@/lib/utils";
import { DeviceFrame } from "@/components/ui/DeviceFrame";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import {
  ScreenshotLightbox,
  type LightboxSlide,
} from "@/components/sections/ScreenshotLightbox";

const ALL_GALLERY_SCREENS: AppScreenItem[] = [
  ...CORE_APP_SCREENS,
  ...QUEUE_STEPPER_SCREENS,
];

export function AppScreensGallery() {
  const prefersReducedMotion = useReducedMotion();
  const [queueStepIdx, setQueueStepIdx] = React.useState(0);
  const [lightboxIdx, setLightboxIdx] = React.useState<number | null>(null);

  const activeQueueScreen = QUEUE_STEPPER_SCREENS[queueStepIdx];

  const activeLightboxSlide: LightboxSlide | null = React.useMemo(() => {
    if (lightboxIdx === null) return null;
    const item = ALL_GALLERY_SCREENS[lightboxIdx];
    if (!item) return null;
    return {
      src: item.src,
      title: item.title,
      subtitle: `SCREEN ${item.step} · ${item.shortLabel.toUpperCase()}`,
      caption: `${item.caption} ${item.detail}`,
      width: item.width,
      height: item.height,
    };
  }, [lightboxIdx]);

  return (
    <section
      id="inside-app"
      className="border-b border-outline bg-surface px-gutter-lg py-section-sm overflow-x-clip lg:px-section-sm lg:py-section-lg"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-section-lg">
        {/* PART A: 4-Phone Staggered Core Screens Grid */}
        <div className="flex flex-col gap-section-sm">
          <Reveal className="flex flex-col justify-between gap-gutter-md border-b border-outline pb-gutter-lg sm:flex-row sm:items-end">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
                INSIDE THE APP · ZERO FEED CLUTTER
              </span>
              <h2 className="font-headline text-headline-lg-mobile text-on-surface text-balance lg:text-headline-lg">
                Designed for focus.
              </h2>
            </div>
            <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
              4 CORE SCREENS · TAP ANY PHONE TO ZOOM
            </span>
          </Reveal>

          <Stagger className="grid grid-cols-1 gap-gutter-xl sm:grid-cols-2 lg:grid-cols-4">
            {CORE_APP_SCREENS.map((screen, idx) => (
              <StaggerItem key={screen.id}>
                <figure className="flex h-full flex-col justify-between gap-gutter-md rounded-md border border-outline bg-surface-container p-gutter-lg">
                  <div className="mx-auto w-full max-w-[215px]">
                    <DeviceFrame
                      src={screen.src}
                      alt={screen.title}
                      onZoom={() => setLightboxIdx(idx)}
                      zoomLabel={`Zoom ${screen.title}`}
                      sizes="(max-width: 640px) 215px, 215px"
                    />
                  </div>
                  <figcaption className="flex flex-col gap-1 border-t border-outline pt-gutter-md">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-title text-title-md text-on-surface">
                        {screen.title}
                      </span>
                      <span className="font-mono text-mono-sm text-on-surface-variant">
                        {screen.step}
                      </span>
                    </div>
                    <p className="font-body text-body-md text-on-surface-variant text-pretty">
                      {screen.caption}
                    </p>
                  </figcaption>
                </figure>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        {/* PART B: Interactive Player & Up Next Queue Stepper (5 Verified Screenshots) */}
        <div className="rounded-md border border-outline bg-surface-container p-gutter-lg sm:p-gutter-xl">
          <div className="flex flex-col justify-between gap-gutter-md border-b border-outline pb-gutter-lg lg:flex-row lg:items-end">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
                TACTILE PLAYBACK &amp; QUEUE CHOREOGRAPHY
              </span>
              <h3 className="font-headline text-headline-md text-on-surface text-balance lg:text-headline-lg">
                Scrub, queue, drag to reorder, swipe to skip.
              </h3>
            </div>

            {/* Prev / Next Stepper Buttons */}
            <div className="flex items-center gap-2 self-start lg:self-auto">
              <span className="mr-2 font-mono text-mono-sm tabular-nums text-on-surface-variant">
                STEP 0{queueStepIdx + 1} / 0{QUEUE_STEPPER_SCREENS.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setQueueStepIdx(
                    (prev) =>
                      (prev - 1 + QUEUE_STEPPER_SCREENS.length) %
                      QUEUE_STEPPER_SCREENS.length
                  )
                }
                aria-label="Previous queue step"
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-outline-variant bg-surface text-on-surface transition-colors duration-invert-hover hover:bg-surface-inverted hover:text-on-surface-inverted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setQueueStepIdx(
                    (prev) => (prev + 1) % QUEUE_STEPPER_SCREENS.length
                  )
                }
                aria-label="Next queue step"
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-outline-variant bg-surface text-on-surface transition-colors duration-invert-hover hover:bg-surface-inverted hover:text-on-surface-inverted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* 5-Step layoutId Tabs + Large Phone Stage */}
          <div className="mt-gutter-xl grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12">
            {/* Left: 5 Interactive Stepper Tabs with Thumbnail Previews */}
            <div
              role="tablist"
              aria-label="Player and Up Next queue gesture steps"
              className="flex flex-col border-t border-outline lg:col-span-7"
            >
              {QUEUE_STEPPER_SCREENS.map((stepScreen, idx) => {
                const isSelected = idx === queueStepIdx;
                return (
                  <button
                    key={stepScreen.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setQueueStepIdx(idx)}
                    className={cn(
                      "relative flex w-full items-center gap-gutter-md border-b border-outline px-gutter-md py-3.5 text-left transition-colors duration-invert-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
                      isSelected
                        ? "text-on-surface-inverted"
                        : "text-on-surface hover:bg-surface-container-high"
                    )}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="queue-stepper-active-pill"
                        aria-hidden="true"
                        className="absolute inset-0 bg-surface-inverted"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 36,
                        }}
                      />
                    )}

                    {/* Mini thumbnail rendering each of the 5 queue/seeking screenshots in DOM */}
                    <div className="relative z-10 h-14 w-7 shrink-0 overflow-hidden rounded-[4px] border border-outline-variant bg-surface-screen">
                      <Image
                        src={stepScreen.src}
                        alt={stepScreen.title}
                        fill
                        sizes="36px"
                        className="object-cover object-top"
                      />
                    </div>

                    <div className="relative z-10 min-w-0 flex-1">
                      <div className="flex items-baseline gap-2">
                        <span
                          className={cn(
                            "font-mono text-mono-sm tabular-nums",
                            isSelected
                              ? "text-on-surface-inverted-variant"
                              : "text-on-surface-variant"
                          )}
                        >
                          {stepScreen.step}
                        </span>
                        <span className="truncate font-title text-base font-semibold sm:text-title-md">
                          {stepScreen.title}
                        </span>
                      </div>
                      <p
                        className={cn(
                          "mt-0.5 font-body text-body-md text-pretty",
                          isSelected
                            ? "text-on-surface-inverted-variant"
                            : "text-on-surface-variant"
                        )}
                      >
                        {stepScreen.caption}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right: Active Step DeviceFrame + Verified Gesture Detail */}
            <div className="flex flex-col items-center gap-gutter-md rounded-md border border-outline bg-surface p-gutter-lg lg:col-span-5">
              <div className="w-full max-w-[225px] sm:max-w-[248px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeQueueScreen.id}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, x: 12 }
                    }
                    animate={{ opacity: 1, x: 0 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, x: -12 }
                    }
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <DeviceFrame
                      src={activeQueueScreen.src}
                      alt={activeQueueScreen.title}
                      bezelVariant="elevated"
                      onZoom={() =>
                        setLightboxIdx(CORE_APP_SCREENS.length + queueStepIdx)
                      }
                      zoomLabel={`Zoom ${activeQueueScreen.title}`}
                      sizes="248px"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="w-full border-t border-outline pt-gutter-md">
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {activeQueueScreen.detail}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx(CORE_APP_SCREENS.length + queueStepIdx)
                  }
                  className="mt-gutter-sm inline-flex items-center gap-1.5 font-mono text-mono-sm text-on-surface underline-offset-4 hover:underline"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  <span>Open full-resolution capture</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ScreenshotLightbox
        open={lightboxIdx !== null}
        onOpenChange={(open) => {
          if (!open) setLightboxIdx(null);
        }}
        slide={activeLightboxSlide}
        hasNavigation
        onPrev={() =>
          setLightboxIdx((prev) =>
            prev === null
              ? 0
              : (prev - 1 + ALL_GALLERY_SCREENS.length) %
                ALL_GALLERY_SCREENS.length
          )
        }
        onNext={() =>
          setLightboxIdx((prev) =>
            prev === null ? 0 : (prev + 1) % ALL_GALLERY_SCREENS.length
          )
        }
      />
    </section>
  );
}
