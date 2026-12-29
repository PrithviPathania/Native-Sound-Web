"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { PlaybackHighlight } from "@/lib/features";

const TRACK_ONE_HEIGHTS = [38, 66, 48, 84, 58, 96, 68, 50, 82, 44, 72, 54];
const TRACK_TWO_HEIGHTS = [56, 80, 44, 96, 66, 50, 84, 58, 76, 48, 88, 62];

export function WaveformTimeline({
  highlight,
}: {
  highlight: PlaybackHighlight;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="flex flex-col gap-gutter-lg rounded-md border border-outline bg-surface-container p-gutter-lg lg:p-gutter-xl">
      {/* Top Timeline Header */}
      <div className="flex flex-col justify-between gap-1 border-b border-outline pb-gutter-md sm:flex-row sm:items-center">
        <span className="font-mono text-mono-sm uppercase text-on-surface">
          UNINTERRUPTED PLAYBACK TIMELINE
        </span>
        <div className="flex items-center gap-3 font-mono text-mono-sm tabular-nums text-on-surface-variant">
          <span>{highlight.modeTag}</span>
          <span aria-hidden="true">·</span>
          <span className="text-on-surface">{highlight.timelineReadout}</span>
        </div>
      </div>

      {/* Animated Monochrome Waveform Stage */}
      <div className="relative overflow-hidden rounded-sm border border-outline bg-surface px-gutter-md py-gutter-xl">
        {/* Gliding Monochrome White Playhead */}
        <div
          aria-hidden="true"
          className="playhead-track pointer-events-none absolute inset-y-0 left-0 z-20 w-full"
        >
          <div className="relative h-full w-[2px] bg-surface-inverted">
            <div className="h-2.5 w-2.5 -translate-x-[4px] rounded-full bg-surface-inverted" />
          </div>
        </div>

        <div className="grid grid-cols-1 items-center gap-gutter-md md:grid-cols-12 md:gap-gutter-sm">
          {/* Track 1 Waveform */}
          <div className="flex flex-col gap-gutter-xs md:col-span-5">
            <div
              aria-hidden="true"
              className="flex h-20 items-end justify-between gap-1 border-b border-outline-variant px-1 sm:h-24"
            >
              {TRACK_ONE_HEIGHTS.map((pct, i) => (
                <span
                  key={i}
                  style={{
                    height: `${pct}%`,
                    animationDelay: `${i * 105}ms`,
                  }}
                  className="eq-bar w-1.5 rounded-[1px] bg-surface-inverted"
                />
              ))}
            </div>
            <div className="flex items-center justify-between font-mono text-mono-sm">
              <span className="text-on-surface">TRACK 01</span>
              <span className="text-on-surface-variant">LOCAL MP3</span>
            </div>
          </div>

          {/* Collapsing Crossed-Out Hatched Ad / Buffering Block */}
          <div className="flex flex-col items-center gap-gutter-xs md:col-span-2">
            <motion.div
              key={highlight.code}
              initial={
                prefersReducedMotion ? { scaleX: 1 } : { scaleX: 1, opacity: 0.7 }
              }
              animate={{ scaleX: 0.94, opacity: 1 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="hatched-blocked relative flex h-14 w-full items-center justify-center rounded-sm border border-outline-variant px-2 text-center md:h-24"
            >
              <span className="font-mono text-[11px] leading-tight text-on-surface-variant line-through">
                No Ads / No Buffering
              </span>
            </motion.div>
            <span className="font-mono text-[11px] uppercase text-on-surface-variant">
              0 ADS · 0 NET
            </span>
          </div>

          {/* Track 2 Waveform */}
          <div className="flex flex-col gap-gutter-xs md:col-span-5">
            <div
              aria-hidden="true"
              className="flex h-20 items-end justify-between gap-1 border-b border-outline-variant px-1 sm:h-24"
            >
              {TRACK_TWO_HEIGHTS.map((pct, i) => (
                <span
                  key={i}
                  style={{
                    height: `${pct}%`,
                    animationDelay: `${140 + i * 110}ms`,
                  }}
                  className="eq-bar w-1.5 rounded-[1px] bg-surface-inverted"
                />
              ))}
            </div>
            <div className="flex items-center justify-between font-mono text-mono-sm">
              <span className="text-on-surface">TRACK 02</span>
              <span className="text-on-surface-variant">AUTO-ADVANCE</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Animated Caption Swap */}
      <div className="min-h-[76px] border-t border-outline pt-gutter-lg">
        <AnimatePresence mode="wait">
          <motion.div
            key={highlight.code}
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={
              prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }
            }
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-gutter-sm sm:flex-row sm:items-baseline sm:gap-gutter-md"
          >
            <div className="flex shrink-0 items-baseline gap-gutter-sm">
              <span className="font-mono text-mono-sm font-semibold text-on-surface">
                {highlight.code}
              </span>
              <span className="font-title text-title-md text-on-surface">
                {highlight.title}
              </span>
            </div>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {highlight.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
