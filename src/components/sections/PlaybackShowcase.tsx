"use client";

import * as React from "react";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowRight, RotateCw } from "lucide-react";
import {
  HARDWARE_REPLACEMENT_FEATURES,
  PLAYBACK_HIGHLIGHTS,
} from "@/lib/features";
import { cn } from "@/lib/utils";
import { DeviceFrame } from "@/components/ui/DeviceFrame";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { WaveformTimeline } from "@/components/sections/WaveformTimeline";

type FlipOverride = "scroll" | "hardware" | "phone";

export function PlaybackShowcase() {
  const prefersReducedMotion = useReducedMotion();
  const [activeTabIdx, setActiveTabIdx] = React.useState(0);
  const [flipOverride, setFlipOverride] = React.useState<FlipOverride>("scroll");

  // Bind scroll directly to the 3D flip card itself (not the tall stacked section!)
  const flipCardRef = React.useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: flipCardRef,
    offset: ["start 88%", "center 42%"],
  });

  // Single unified MotionValue driving both scroll-sync and manual tap-to-flip (no style vs animate conflict!)
  const flipProgress = useMotionValue(0);

  React.useEffect(() => {
    if (prefersReducedMotion) {
      flipProgress.set(flipOverride === "hardware" ? 0 : 1);
      return;
    }
    if (flipOverride === "hardware") {
      flipProgress.set(0);
      return;
    }
    if (flipOverride === "phone") {
      flipProgress.set(1);
      return;
    }

    flipProgress.set(scrollYProgress.get());
    return scrollYProgress.on("change", (latest) => {
      flipProgress.set(latest);
    });
  }, [flipOverride, prefersReducedMotion, scrollYProgress, flipProgress]);

  const smoothFlipProgress = useSpring(flipProgress, {
    stiffness: 110,
    damping: 22,
    mass: 0.6,
  });

  const rotateY = useTransform(smoothFlipProgress, [0.05, 0.92], [0, 180]);

  const activeHighlight = PLAYBACK_HIGHLIGHTS[activeTabIdx];

  const handleManualFlip = () => {
    setFlipOverride((prev) => {
      if (prev === "scroll") {
        return smoothFlipProgress.get() > 0.5 ? "hardware" : "phone";
      }
      return prev === "hardware" ? "phone" : "hardware";
    });
  };

  return (
    <section
      id="playback"
      className="border-b border-outline bg-surface-container px-gutter-lg py-section-sm overflow-x-clip lg:px-section-sm lg:py-section-lg"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-section-lg">
        {/* PART 1: Pure Offline Playback & Uninterrupted Waveform Timeline */}
        <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
          {/* Left Column: Editorial Heading + 01–04 Tracklist Tabs */}
          <div className="flex flex-col gap-gutter-lg lg:col-span-4">
            <Reveal className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
                LOCAL FLASH STORAGE · ZERO STREAMING
              </span>
              <h2 className="font-display text-display-lg-mobile text-on-surface text-balance lg:text-headline-lg">
                Pure offline playback.
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Select any track highlight below to inspect how Native Sound
                keeps your listening session uninterrupted.
              </p>
            </Reveal>

            <div
              role="tablist"
              aria-label="Offline playback highlights"
              className="flex flex-col border-t border-outline"
            >
              {PLAYBACK_HIGHLIGHTS.map((item, idx) => {
                const isSelected = idx === activeTabIdx;
                return (
                  <button
                    key={item.code}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTabIdx(idx)}
                    className={cn(
                      "relative flex items-baseline gap-gutter-md border-b border-outline px-gutter-md py-gutter-md text-left transition-colors duration-invert-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
                      isSelected
                        ? "text-on-surface-inverted"
                        : "text-on-surface-variant hover:bg-surface hover:text-on-surface"
                    )}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="playback-highlight-active-pill"
                        aria-hidden="true"
                        className="absolute inset-0 bg-surface-inverted"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 36,
                        }}
                      />
                    )}
                    <span className="relative z-10 font-mono text-mono-sm font-semibold tabular-nums">
                      {item.code}
                    </span>
                    <span className="relative z-10 font-body text-body-md font-medium">
                      {item.tabLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Animated Uninterrupted Waveform Timeline */}
          <div className="lg:col-span-8">
            <WaveformTimeline highlight={activeHighlight} />
          </div>
        </div>

        {/* PART 2: One Less Device to Carry — Scroll & Tap-Triggered 3D Y-Axis Hardware -> Phone Flip */}
        <div className="rounded-md border border-outline bg-surface p-gutter-lg sm:p-gutter-xl lg:p-section-sm">
          <div className="grid grid-cols-1 items-center gap-section-sm lg:grid-cols-12">
            {/* Left Stage: 3D Y-Axis Flip Card (Standalone MP3 Schematic -> Native Sound iPhone) */}
            <div
              ref={flipCardRef}
              className="flex flex-col items-center gap-gutter-md lg:col-span-5"
            >
              <button
                type="button"
                onClick={handleManualFlip}
                aria-label="Flip between standalone MP3 player schematic and Native Sound on your phone"
                className="perspective-1200 block w-full max-w-[230px] cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-surface sm:max-w-[254px] rounded-[28px] sm:rounded-device"
              >
                <motion.div
                  style={{ rotateY }}
                  className="preserve-3d relative aspect-[9/19.5] w-full"
                >
                  {/* FRONT FACE (0deg + translateZ(1px) for crisp iOS WebKit compositing) */}
                  <div
                    style={{ transform: "rotateY(0deg) translateZ(1px)" }}
                    className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-[28px] border border-dashed border-outline-variant bg-surface-container p-gutter-md sm:rounded-device sm:p-gutter-lg"
                  >
                    <div className="flex items-center justify-between border-b border-outline pb-2">
                      <span className="font-mono text-[10px] uppercase text-on-surface-variant">
                        SEPARATE MP3 UNIT
                      </span>
                      <span className="rounded-sm border border-outline-variant px-1.5 py-0.5 font-mono text-[9px] uppercase text-on-surface-variant line-through">
                        EXTRA DEVICE
                      </span>
                    </div>

                    <div className="my-2 flex h-[38%] flex-col justify-between rounded-md border border-outline-variant bg-surface-screen p-3">
                      <div className="flex items-center justify-between font-mono text-[9px] text-on-surface-variant">
                        <span>SD_SLOT</span>
                        <span>BAT #2</span>
                      </div>
                      <div className="text-center">
                        <p className="font-mono text-mono-sm uppercase text-on-surface">
                          STANDALONE PLAYER
                        </p>
                        <p className="mt-1 font-mono text-[10px] text-on-surface-variant">
                          Desktop USB cable sync
                        </p>
                      </div>
                      <div className="h-1 w-full rounded-full bg-outline" />
                    </div>

                    <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-dashed border-outline-variant bg-surface sm:h-28 sm:w-28">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-outline-variant font-mono text-[9px] text-on-surface-variant">
                        HW
                      </div>
                    </div>

                    <div className="border-t border-outline pt-2 text-center font-mono text-[10px] uppercase text-on-surface-variant">
                      SCROLL OR TAP TO FLIP →
                    </div>
                  </div>

                  {/* BACK FACE (180deg + translateZ(1px) for crisp iOS WebKit compositing) */}
                  <div
                    style={{ transform: "rotateY(180deg) translateZ(1px)" }}
                    className="backface-hidden absolute inset-0"
                  >
                    <DeviceFrame
                      src="/images/screenshots/pages/player-modal.png"
                      alt="Native Sound running on your phone"
                      bezelVariant="elevated"
                      sizes="254px"
                    />
                  </div>
                </motion.div>
              </button>

              {/* Interactive Flip Control Pill */}
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={handleManualFlip}
                  className="inline-flex items-center gap-1.5 rounded-full border border-outline-variant bg-surface-container px-3.5 py-1.5 font-mono text-mono-sm text-on-surface transition-colors duration-invert-hover hover:bg-surface-inverted hover:text-on-surface-inverted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <RotateCw className="h-3.5 w-3.5" />
                  <span>
                    {flipOverride === "hardware"
                      ? "Showing: Separate MP3 Hardware (Flip)"
                      : flipOverride === "phone"
                      ? "Showing: Native Sound on Phone (Flip)"
                      : "Flip Hardware ↔ Phone"}
                  </span>
                </button>
                {flipOverride !== "scroll" && !prefersReducedMotion && (
                  <button
                    type="button"
                    onClick={() => setFlipOverride("scroll")}
                    className="font-mono text-mono-sm text-on-surface-variant underline-offset-4 hover:text-on-surface hover:underline"
                  >
                    Resume scroll sync
                  </button>
                )}
              </div>
            </div>

            {/* Right Column: One Less Device to Carry + 4 Verified Features */}
            <div className="flex flex-col gap-gutter-lg lg:col-span-7">
              <Reveal className="flex flex-col gap-gutter-sm">
                <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
                  POCKET CONSOLIDATION · ZERO COMPROMISE
                </span>
                <h3 className="font-headline text-headline-lg-mobile text-on-surface text-balance lg:text-headline-lg">
                  One less device to carry.
                </h3>
                <p className="max-w-2xl font-body text-body-lg text-on-surface-variant text-pretty">
                  People buy dedicated MP3 players today to escape notifications,
                  subscriptions, and streaming ads—not because they want another
                  battery to charge. Native Sound brings that exact offline
                  sanctuary to the phone already in your pocket.
                </p>
              </Reveal>

              <Stagger className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
                {HARDWARE_REPLACEMENT_FEATURES.map((feat) => (
                  <StaggerItem key={feat.code}>
                    <article className="flex h-full flex-col gap-gutter-xs rounded-md border border-outline bg-surface-container p-gutter-lg">
                      <span className="font-mono text-mono-sm text-on-surface-variant">
                        {feat.code}
                      </span>
                      <h4 className="font-title text-title-md text-on-surface">
                        {feat.title}
                      </h4>
                      <p className="font-body text-body-md text-on-surface-variant text-pretty">
                        {feat.description}
                      </p>
                    </article>
                  </StaggerItem>
                ))}
              </Stagger>

              <div className="pt-gutter-xs">
                <Link
                  href="/why"
                  className="inline-flex items-center gap-2 rounded border border-surface-inverted bg-surface-inverted px-gutter-lg py-gutter-md font-label text-label-lg text-on-surface-inverted transition-colors duration-invert-hover hover:bg-surface hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span>Compare Phone vs. MP3 Hardware vs. Streaming</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
