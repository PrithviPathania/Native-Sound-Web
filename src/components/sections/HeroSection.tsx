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
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { DeviceFrame } from "@/components/ui/DeviceFrame";
import { useFinePointer } from "@/components/motion/MotionProvider";
import { SITE_CONFIG } from "@/lib/site-config";

export function HeroSection() {
  const sectionRef = React.useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const hasFinePointer = useFinePointer();

  // Pointer parallax (desktop fine pointer only, GPU x/y transforms)
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 180, damping: 26, mass: 0.6 });
  const smoothY = useSpring(pointerY, { stiffness: 180, damping: 26, mass: 0.6 });

  const frontPointerX = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const frontPointerY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);
  const backPointerX = useTransform(smoothX, [-0.5, 0.5], [10, -10]);
  const backPointerY = useTransform(smoothY, [-0.5, 0.5], [8, -8]);

  // Vertical scroll parallax + subtle sticker rotation
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const frontScrollY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, -22]
  );
  const backScrollY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 24]
  );
  const stickerRotate = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [-12, -12] : [-12, 8]
  );

  const handlePointerMove = React.useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!hasFinePointer || prefersReducedMotion) return;
      const rect = e.currentTarget.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
      pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
    },
    [hasFinePointer, prefersReducedMotion, pointerX, pointerY]
  );

  const handlePointerLeave = React.useCallback(() => {
    pointerX.set(0);
    pointerY.set(0);
  }, [pointerX, pointerY]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="grid min-h-[100svh] grid-cols-1 border-b border-outline bg-surface overflow-x-clip lg:grid-cols-12"
    >
      {/* Left / Center Dark Stage (#000000) */}
      <div
        onMouseMove={handlePointerMove}
        onMouseLeave={handlePointerLeave}
        className="relative flex flex-col justify-between overflow-hidden bg-surface p-gutter-lg sm:p-gutter-xl lg:col-span-8 lg:p-section-sm"
      >
        <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-between">
          {/* Top Header Row: Staggered Editorial Display Title + Circular Sticker */}
          <div className="relative z-20 flex items-start justify-between gap-gutter-md sm:items-center">
            <div className="min-w-0">
              <motion.span
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="mb-gutter-xs block font-mono text-mono-sm uppercase text-on-surface-variant"
              >
                DEDICATED LOCAL MP3 PLAYER
              </motion.span>
              <h1 className="font-display text-display-xl-mobile text-on-surface sm:text-[52px] sm:leading-[56px] lg:text-display-xl">
                <motion.span
                  initial={
                    prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block mr-3"
                >
                  Native
                </motion.span>
                <motion.span
                  initial={
                    prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.14,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block"
                >
                  Sound
                </motion.span>
              </h1>
            </div>

            {/* Scroll & Hover-Responsive Monochrome Circular Sticker */}
            <motion.div
              style={{ rotate: stickerRotate }}
              whileHover={prefersReducedMotion ? undefined : { rotate: 0, scale: 1.05 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="flex h-20 w-20 shrink-0 select-none flex-col items-center justify-center rounded-full border border-outline bg-surface-inverted p-1.5 text-center text-on-surface-inverted sm:h-24 sm:w-24 sm:p-gutter-sm lg:h-28 lg:w-28"
            >
              <span className="font-headline text-[11px] font-semibold leading-tight sm:text-body-md">
                100% Offline
              </span>
              <span className="mt-1 border-t border-on-surface-inverted pt-1 font-label text-[9px] uppercase tracking-[1.2px] sm:text-label-sm">
                ZERO ADS
              </span>
            </motion.div>
          </div>

          {/* Centerpiece: Dual Overlapping Real Native Sound DeviceFrames */}
          <div className="relative my-gutter-xl flex min-h-[360px] items-center justify-center xs:min-h-[420px] sm:min-h-[500px] lg:my-gutter-lg lg:min-h-[540px]">
            {/* Subtle Monochrome Coordinate Hairline Crosshair */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-outline/50"
            />

            {/* Back Tilted Phone: Full-Screen Player Modal */}
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 28, rotate: 6 }
              }
              animate={{ opacity: 1, y: 0, rotate: 6 }}
              transition={{
                duration: 0.65,
                delay: 0.18,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{
                x: hasFinePointer && !prefersReducedMotion ? backPointerX : 0,
                y: backScrollY,
              }}
              className="relative z-10 w-[142px] translate-x-9 translate-y-4 rotate-6 xs:w-[168px] xs:translate-x-12 sm:w-[220px] sm:translate-x-20 sm:translate-y-6 xl:w-[242px] xl:translate-x-24"
            >
              <motion.div
                style={{
                  y: hasFinePointer && !prefersReducedMotion ? backPointerY : 0,
                }}
              >
                <DeviceFrame
                  src="/images/screenshots/pages/player-modal.png"
                  alt="Native Sound Full-Screen Player Modal"
                  priority
                  sizes="(max-width: 375px) 145px, (max-width: 640px) 170px, 245px"
                />
              </motion.div>
            </motion.div>

            {/* Front Upright Phone: Classic Library with Tracks */}
            <motion.div
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{
                x: hasFinePointer && !prefersReducedMotion ? frontPointerX : 0,
                y: frontScrollY,
              }}
              className="relative z-20 -ml-[136px] w-[154px] -translate-x-6 -translate-y-2 xs:-ml-[160px] xs:w-[182px] xs:-translate-x-8 sm:-ml-[210px] sm:w-[236px] sm:-translate-x-16 xl:-ml-[232px] xl:w-[260px] xl:-translate-x-20"
            >
              <motion.div
                style={{
                  y: hasFinePointer && !prefersReducedMotion ? frontPointerY : 0,
                }}
              >
                <DeviceFrame
                  src="/images/screenshots/themes/classic-tracks.png"
                  alt="Native Sound Home Library Screen"
                  priority
                  bezelVariant="elevated"
                  sizes="(max-width: 375px) 155px, (max-width: 640px) 185px, 260px"
                />
              </motion.div>
            </motion.div>
          </div>

          {/* Bottom Stage Metadata Bar */}
          <div className="flex flex-col justify-between gap-1 border-t border-outline pt-gutter-md text-on-surface-variant sm:flex-row sm:items-center">
            <span className="font-mono text-mono-sm uppercase">
              POCKET MP3 REPLACEMENT
            </span>
            <span className="font-mono text-mono-sm uppercase">
              LOCAL MP3 STORAGE · SQLITE · 7 THEMES
            </span>
          </div>
        </div>
      </div>

      {/* Full-Height Inverted White Right Panel (#FFFFFF) */}
      <div className="flex flex-col justify-between gap-section-sm border-t border-outline bg-surface-inverted p-gutter-lg text-on-surface-inverted sm:p-gutter-xl lg:col-span-4 lg:border-l lg:border-t-0 lg:p-section-sm">
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-between gap-section-sm">
          {/* Top Editorial Pitch Block */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-gutter-lg pt-gutter-xs lg:pt-gutter-xl"
          >
            <span className="font-mono text-mono-sm uppercase text-on-surface-inverted-variant">
              NO SECOND DEVICE · NO STREAMING NOISE
            </span>
            <h2 className="font-display text-display-lg-mobile text-on-surface-inverted text-balance xl:text-display-lg">
              Turn your phone into an MP3 player.
            </h2>
            <p className="max-w-prose font-body text-body-lg text-on-surface-inverted-variant text-pretty">
              Skip buying and charging a separate pocket MP3 player—and stop
              renting songs interrupted by ads, buffering, and vanishing
              streaming catalogs. Import local MP3s straight from your phone and
              listen 100% offline with zero accounts.
            </p>
          </motion.div>

          {/* Bottom Action & Repository Block */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-gutter-lg"
          >
            {/* Primary CTA -> /download */}
            <div className="flex flex-col gap-gutter-sm">
              <Link
                href="/download"
                className="inline-flex w-full items-center justify-between rounded border border-surface bg-surface px-gutter-lg py-gutter-md font-label text-label-lg text-on-surface transition-colors duration-invert-hover ease-invert-hover hover:bg-surface-inverted hover:text-on-surface-inverted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface-inverted"
              >
                <span>Get Native Sound</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>

              <Link
                href="/why"
                className="inline-flex items-center justify-between rounded border border-outline-variant/30 px-gutter-md py-2.5 font-label text-label-lg text-on-surface-inverted transition-colors duration-invert-hover hover:bg-surface hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface-inverted"
              >
                <span>Why replace your MP3 player?</span>
                <span aria-hidden="true">→</span>
              </Link>

              <span className="pt-0.5 font-body text-body-md text-on-surface-inverted-variant">
                iOS &amp; Android Store Releases · Coming Soon
              </span>
            </div>

            {/* GitHub Availability */}
            <div className="flex flex-col gap-gutter-xs border-t border-outline-variant/30 pt-gutter-md">
              <a
                href={SITE_CONFIG.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-label text-label-lg text-on-surface-inverted underline-offset-4 hover:underline"
              >
                <span>Available now on GitHub</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </a>
              <span className="font-body text-body-md text-on-surface-inverted-variant">
                100% Free · Zero Ads · MIT Open Source
              </span>
            </div>

            {/* Crisp Editorial Panel Footer */}
            <div className="flex items-center justify-between border-t border-on-surface-inverted pt-gutter-md">
              <span className="font-label text-label-sm uppercase text-on-surface-inverted">
                NATIVE SOUND
              </span>
              <span className="font-label text-label-sm uppercase text-on-surface-inverted">
                LOCAL MP3 APP
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
