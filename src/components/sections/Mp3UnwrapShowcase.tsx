"use client";

import * as React from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from "lucide-react";
import { MP3_SHOWCASE_FEATURES } from "@/lib/features";
import { SITE_CONFIG } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";

type CordControlMode = "scroll" | "coiled" | "unwrapped";

export function Mp3UnwrapShowcase() {
  const stageRef = React.useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [autoCycle, setAutoCycle] = React.useState(false);
  const [cordMode, setCordMode] = React.useState<CordControlMode>("scroll");

  const activeFeature = MP3_SHOWCASE_FEATURES[activeIndex];
  const total = MP3_SHOWCASE_FEATURES.length;

  const stepPrev = React.useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const stepNext = React.useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handleMenuPress = React.useCallback(() => {
    setAutoCycle(false);
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  React.useEffect(() => {
    if (!autoCycle) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 3400);
    return () => window.clearInterval(id);
  }, [autoCycle, total]);

  // Bind scroll directly to the MP3 stage itself so mobile stacked layout unwraps while on screen
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start 92%", "end 34%"],
  });

  // Unified driver MotionValue so both scroll-sync and mobile tap-to-unwrap animate identically
  const targetProgress = useMotionValue(0);

  React.useEffect(() => {
    if (prefersReducedMotion) {
      targetProgress.set(1);
      return;
    }
    if (cordMode === "coiled") {
      targetProgress.set(0);
      return;
    }
    if (cordMode === "unwrapped") {
      targetProgress.set(1);
      return;
    }

    targetProgress.set(scrollYProgress.get());
    return scrollYProgress.on("change", (latest) => {
      targetProgress.set(latest);
    });
  }, [cordMode, prefersReducedMotion, scrollYProgress, targetProgress]);

  const smoothProgress = useSpring(targetProgress, {
    stiffness: 110,
    damping: 22,
    mass: 0.55,
  });

  // Coiled loops around the MP3 player unwind & fade out smoothly
  const coilPathLength = useTransform(smoothProgress, [0.02, 0.38], [1, 0]);
  const coilOpacity = useTransform(
    smoothProgress,
    [0.02, 0.34, 0.42],
    [0.95, 0.5, 0]
  );

  // Main 3.5mm cord unspools from top audio jack out to the Y-splitter arc
  const mainCordLength = useTransform(
    smoothProgress,
    [0.04, 0.5],
    prefersReducedMotion ? [1, 1] : [0.14, 1]
  );
  const splitterOpacity = useTransform(
    smoothProgress,
    [0.36, 0.5],
    prefersReducedMotion ? [1, 1] : [0, 1]
  );

  // Left & Right Y-split earbud leads unspool right after the splitter arrives
  const branchCordLength = useTransform(
    smoothProgress,
    [0.44, 0.74],
    prefersReducedMotion ? [1, 1] : [0, 1]
  );
  const earbudsOpacity = useTransform(
    smoothProgress,
    [0.54, 0.76],
    prefersReducedMotion ? [1, 1] : [0, 1]
  );
  const earbudsLiftY = useTransform(
    smoothProgress,
    [0.54, 0.78],
    prefersReducedMotion ? [0, 0] : [16, 0]
  );

  const handleToggleCordDemo = () => {
    setCordMode((prev) => {
      if (prev === "scroll") return "coiled";
      if (prev === "coiled") return "unwrapped";
      return "coiled";
    });
  };

  return (
    <section
      id="features"
      className="border-b border-outline bg-surface px-gutter-lg py-section-sm overflow-x-clip lg:px-section-sm lg:py-section-lg"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-section-sm lg:grid-cols-12">
        {/* Left / Center Stage: Pocket MP3 Player + Scroll-Unwrapping Wired Earbuds */}
        <div
          ref={stageRef}
          className="flex flex-col items-center justify-center lg:col-span-6"
        >
          <div className="relative mx-auto aspect-[560/600] w-full max-w-[470px] select-none">
            {/* Layer 1: Background SVG (3.5mm Jack, Coiled Back Loops, Unspooled Cord & Wired Earbuds) */}
            <svg
              viewBox="0 0 560 600"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              {/* Subtle technical stage grid frame */}
              <rect
                x="16"
                y="16"
                width="528"
                height="568"
                rx="16"
                stroke="#262626"
                strokeDasharray="4 6"
              />

              {/* 3.5mm Top Audio Plug & Machined Jack Collar at (196, 74..108) */}
              <g>
                <rect
                  x="193"
                  y="62"
                  width="6"
                  height="16"
                  rx="2"
                  fill="#FFFFFF"
                />
                <line
                  x1="193"
                  y1="68"
                  x2="199"
                  y2="68"
                  stroke="#000000"
                  strokeWidth="1.5"
                />
                <line
                  x1="193"
                  y1="73"
                  x2="199"
                  y2="73"
                  stroke="#000000"
                  strokeWidth="1.5"
                />
                <rect
                  x="189"
                  y="76"
                  width="14"
                  height="22"
                  rx="4"
                  fill="#161616"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                />
                <rect
                  x="185"
                  y="98"
                  width="22"
                  height="10"
                  rx="2"
                  fill="#121212"
                  stroke="#404040"
                  strokeWidth="1.5"
                />
              </g>

              {/* Back Coiled Cable Segments behind chassis (hidden in reduced-motion) */}
              {!prefersReducedMotion && (
                <motion.g style={{ opacity: coilOpacity }}>
                  <motion.path
                    d="M 196 62 C 196 34, 62 42, 62 292 C 62 346, 338 352, 338 310 C 338 272, 64 276, 64 342 C 64 392, 336 396, 336 360"
                    stroke="#8E8E93"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    style={{ pathLength: coilPathLength }}
                  />
                </motion.g>
              )}

              {/* Unwrapping Main 3.5mm Wired Cord from Top Plug (196,62) -> Y-Splitter (436,278) */}
              <motion.path
                d="M 196 62 C 196 24, 378 20, 424 88 C 464 148, 420 214, 436 278"
                stroke="#FFFFFF"
                strokeWidth="3.5"
                strokeLinecap="round"
                style={{ pathLength: mainCordLength }}
              />

              {/* Y-Splitter Machined Barrel at (436, 278) */}
              <motion.g style={{ opacity: splitterOpacity }}>
                <rect
                  x="429"
                  y="270"
                  width="14"
                  height="24"
                  rx="5"
                  fill="#121212"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                />
                <line
                  x1="431"
                  y1="282"
                  x2="441"
                  y2="282"
                  stroke="#8E8E93"
                  strokeWidth="1"
                />
              </motion.g>

              {/* Y-Split Left & Right Branch Leads */}
              <motion.path
                d="M 433 294 C 424 344, 378 368, 386 432"
                stroke="#FFFFFF"
                strokeWidth="2.6"
                strokeLinecap="round"
                style={{ pathLength: branchCordLength }}
              />
              <motion.path
                d="M 439 294 C 454 338, 506 352, 494 410"
                stroke="#FFFFFF"
                strokeWidth="2.6"
                strokeLinecap="round"
                style={{ pathLength: branchCordLength }}
              />

              {/* Sculpted Monochrome Left (L) & Right (R) Wired Earbuds */}
              <motion.g
                style={{
                  opacity: earbudsOpacity,
                  y: earbudsLiftY,
                }}
              >
                {/* Left Earbud (L) at (386, 432) */}
                <g transform="translate(386, 432)">
                  <rect
                    x="-4"
                    y="0"
                    width="8"
                    height="28"
                    rx="4"
                    fill="#FFFFFF"
                  />
                  <path
                    d="M -4 12 C -26 10, -32 34, -10 38 C 2 40, 8 30, 4 18 Z"
                    fill="#121212"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                  <ellipse
                    cx="-15"
                    cy="25"
                    rx="5"
                    ry="7"
                    fill="#000000"
                    stroke="#8E8E93"
                    strokeWidth="1.2"
                  />
                  <text
                    x="0"
                    y="45"
                    textAnchor="middle"
                    fill="#8E8E93"
                    fontSize="11"
                    fontFamily="monospace"
                    fontWeight="600"
                  >
                    L
                  </text>
                </g>

                {/* Right Earbud (R) at (494, 410) */}
                <g transform="translate(494, 410)">
                  <rect
                    x="-4"
                    y="0"
                    width="8"
                    height="28"
                    rx="4"
                    fill="#FFFFFF"
                  />
                  <path
                    d="M 4 12 C 26 10, 32 34, 10 38 C -2 40, -8 30, -4 18 Z"
                    fill="#121212"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                  <ellipse
                    cx="15"
                    cy="25"
                    rx="5"
                    ry="7"
                    fill="#000000"
                    stroke="#8E8E93"
                    strokeWidth="1.2"
                  />
                  <text
                    x="0"
                    y="45"
                    textAnchor="middle"
                    fill="#8E8E93"
                    fontSize="11"
                    fontFamily="monospace"
                    fontWeight="600"
                  >
                    R
                  </text>
                </g>
              </motion.g>
            </svg>

            {/* Layer 2: Matte-Black Pocket MP3 Player Chassis */}
            <div
              style={{
                left: "15.35%",
                top: "18%",
                width: "40.71%",
                height: "68%",
              }}
              className="absolute z-10 flex flex-col justify-between rounded-[24px] border border-outline-variant bg-surface-container p-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.9)] xs:p-3 sm:rounded-[28px] sm:p-3.5"
            >
              {/* Top Bezel Header */}
              <div className="flex items-center justify-between px-1 pb-1">
                <div className="flex items-center gap-1.5">
                  <Image
                    src={SITE_CONFIG.logoPath}
                    alt="Native Sound"
                    width={14}
                    height={14}
                    className="h-3.5 w-3.5 object-contain"
                  />
                  <span className="font-mono text-[8px] uppercase tracking-wider text-on-surface-variant xs:text-[9px]">
                    NS-MP3
                  </span>
                </div>
                <span className="font-mono text-[8px] uppercase tracking-wider text-on-surface xs:text-[9px]">
                  {activeFeature.code}/0{total}
                </span>
              </div>

              {/* Recessed Top Display Screen */}
              <div className="relative h-[53%] w-full overflow-hidden rounded-[12px] border border-outline bg-surface-screen sm:rounded-[14px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeFeature.code}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, scale: 0.96 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 1.02 }
                    }
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={activeFeature.screenshot}
                      alt={activeFeature.title}
                      fill
                      sizes="220px"
                      className="object-cover object-top"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-surface via-surface/90 to-transparent px-2 pb-1.5 pt-4">
                      <p className="truncate font-mono text-[8px] uppercase tracking-wider text-on-surface xs:text-[9px]">
                        {activeFeature.screenLabel}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Interactive Monochrome Click-Wheel */}
              <div className="flex flex-1 items-center justify-center pt-1.5">
                <div
                  role="group"
                  aria-label="Pocket MP3 player click wheel controls"
                  className="relative aspect-square h-[88%] max-h-[144px] rounded-full border border-outline-variant bg-surface-container-high shadow-inner"
                >
                  <button
                    type="button"
                    onClick={handleMenuPress}
                    aria-label="Menu: advance feature preview"
                    className="absolute left-1/2 top-1.5 -translate-x-1/2 rounded px-1.5 py-0.5 font-label text-[8px] font-semibold uppercase tracking-[1.4px] text-on-surface-variant transition-colors duration-invert-hover active:scale-95 hover:text-on-surface focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring sm:text-[9px]"
                  >
                    MENU
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setAutoCycle(false);
                      stepPrev();
                    }}
                    aria-label="Previous feature"
                    className="absolute left-1.5 top-1/2 -translate-y-1/2 rounded p-1 text-on-surface-variant transition-colors duration-invert-hover active:scale-90 hover:text-on-surface focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  >
                    <SkipBack className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setAutoCycle(false);
                      stepNext();
                    }}
                    aria-label="Next feature"
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded p-1 text-on-surface-variant transition-colors duration-invert-hover active:scale-90 hover:text-on-surface focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  >
                    <SkipForward className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setAutoCycle((prev) => !prev)}
                    aria-label={
                      autoCycle
                        ? "Pause automatic feature cycle"
                        : "Auto-cycle through features"
                    }
                    aria-pressed={autoCycle}
                    className="absolute bottom-1.5 left-1/2 -translate-x-1/2 rounded p-1 text-on-surface-variant transition-colors duration-invert-hover active:scale-90 hover:text-on-surface focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  >
                    {autoCycle ? (
                      <Pause className="h-3 w-3 text-on-surface sm:h-3.5 sm:w-3.5" />
                    ) : (
                      <Play className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                    )}
                  </button>

                  <motion.button
                    type="button"
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.9 }}
                    onClick={stepNext}
                    aria-label="Select next MP3 player feature"
                    className="absolute left-1/2 top-1/2 flex h-[38%] w-[38%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-outline-variant bg-surface transition-colors duration-invert-hover hover:border-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <Image
                      src={SITE_CONFIG.logoPath}
                      alt=""
                      width={18}
                      height={18}
                      className="h-4 w-4 object-contain opacity-90"
                    />
                  </motion.button>
                </div>
              </div>
            </div>

            {/* Layer 3: Foreground Coiled Cable Loops crossing OVER the chassis */}
            {!prefersReducedMotion && (
              <svg
                viewBox="0 0 560 600"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 h-full w-full"
              >
                <motion.g style={{ opacity: coilOpacity }}>
                  <motion.path
                    d="M 62 292 C 62 326, 338 330, 338 300"
                    stroke="#FFFFFF"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    style={{ pathLength: coilPathLength }}
                  />
                  <motion.path
                    d="M 64 344 C 64 378, 336 382, 336 352"
                    stroke="#FFFFFF"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    style={{ pathLength: coilPathLength }}
                  />
                </motion.g>
              </svg>
            )}
          </div>

          {/* Interactive Stage Controls (Scroll-synced + Mobile Tap Replay) */}
          <div className="mt-gutter-md flex flex-wrap items-center justify-center gap-2 text-center font-mono text-mono-sm text-on-surface-variant">
            {!prefersReducedMotion && (
              <button
                type="button"
                onClick={handleToggleCordDemo}
                className="inline-flex items-center gap-1.5 rounded-full border border-outline-variant bg-surface-container px-3 py-1 text-on-surface transition-colors duration-invert-hover hover:bg-surface-inverted hover:text-on-surface-inverted"
              >
                <RotateCcw className="h-3 w-3" />
                <span>
                  {cordMode === "coiled"
                    ? "Unwrap 3.5mm Earbuds"
                    : "Coil / Replay Earbuds"}
                </span>
              </button>
            )}
            {cordMode !== "scroll" && !prefersReducedMotion && (
              <button
                type="button"
                onClick={() => setCordMode("scroll")}
                className="underline-offset-4 hover:text-on-surface hover:underline"
              >
                Resume scroll sync
              </button>
            )}
          </div>
        </div>

        {/* Right Column: Editorial Heading & Synced 01–06 Feature List */}
        <div className="flex flex-col gap-gutter-lg lg:col-span-6">
          <Reveal className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
              HARDWARE DISCIPLINE · SOFTWARE FLEXIBILITY
            </span>
            <h2 className="font-headline text-headline-lg-mobile text-on-surface text-balance lg:text-headline-lg">
              Built to replace your MP3 player.
            </h2>
            <p className="max-w-prose font-body text-body-lg text-on-surface-variant text-pretty">
              Every capability of a dedicated pocket audio player—built natively
              into the device already in your hand, without bloat or network
              dependencies.
            </p>
          </Reveal>

          {/* Interactive Monochrome Numbered Feature List (01–06) */}
          <div
            role="listbox"
            aria-label="Native Sound MP3 player features"
            className="flex flex-col border-t border-outline"
          >
            {MP3_SHOWCASE_FEATURES.map((feature, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={feature.code}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    setAutoCycle(false);
                    setActiveIndex(idx);
                  }}
                  onMouseEnter={() => {
                    if (!autoCycle) setActiveIndex(idx);
                  }}
                  className={cn(
                    "group flex w-full flex-col gap-1.5 border-b border-outline px-gutter-md py-gutter-md text-left transition-colors duration-invert-hover ease-invert-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
                    isSelected
                      ? "bg-surface-inverted text-on-surface-inverted"
                      : "bg-surface text-on-surface hover:bg-surface-container-high"
                  )}
                >
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline sm:gap-gutter-md">
                    <div className="flex items-baseline gap-gutter-md">
                      <span
                        className={cn(
                          "font-mono text-mono-sm tabular-nums",
                          isSelected
                            ? "text-on-surface-inverted-variant"
                            : "text-on-surface-variant"
                        )}
                      >
                        {feature.code}
                      </span>
                      <span className="font-title text-title-md">
                        {feature.title}
                      </span>
                    </div>
                    <span
                      className={cn(
                        "font-body text-body-md sm:text-right",
                        isSelected
                          ? "text-on-surface-inverted-variant"
                          : "text-on-surface-variant"
                      )}
                    >
                      {feature.summary}
                    </span>
                  </div>

                  {isSelected && (
                    <p className="pt-1 font-body text-body-md text-on-surface-inverted-variant sm:pl-8">
                      {feature.detail}
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
