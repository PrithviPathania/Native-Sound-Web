"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { RAIL_ITEMS, SITE_CONFIG } from "@/lib/site-config";

const ASCII_FREQUENCY_BARS = [
  16, 34, 24, 52, 74, 42, 88, 64, 30, 70, 96, 54, 38, 82, 60, 28, 76, 92, 46,
  66, 36, 84, 50, 24, 68, 44, 78, 32, 58, 22, 48, 18,
];

export function Footer() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <footer className="border-t border-outline bg-surface text-on-surface overflow-x-clip">
      <div className="mx-auto max-w-7xl px-gutter-lg py-section-sm lg:px-section-sm lg:py-section-lg">
        {/* Top Metadata Strip */}
        <div className="flex flex-col justify-between gap-gutter-sm border-b border-outline pb-gutter-md sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <Image
              src={SITE_CONFIG.logoPath}
              alt="Native Sound"
              width={22}
              height={22}
              className="h-5 w-5 object-contain"
            />
            <span className="font-mono text-mono-sm uppercase text-on-surface">
              NATIVE SOUND · DEDICATED OFFLINE MP3 PLAYER
            </span>
          </div>
          <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
            100% LOCAL · ZERO ADS · ZERO ACCOUNTS
          </span>
        </div>

        {/* Centerpiece: Responsive Animated Monochrome Typographic / ASCII Mark */}
        <div className="my-gutter-xl overflow-hidden rounded-md border border-outline bg-surface-container p-gutter-md sm:p-gutter-xl">
          {/* Top ASCII Ruler */}
          <div
            aria-hidden="true"
            className="flex items-center justify-between border-b border-outline pb-gutter-sm font-mono text-[10px] tracking-[0.2em] text-on-surface-variant sm:text-mono-sm"
          >
            <span className="truncate">[00:00.00 // LOCAL_STORAGE/SONGS/*.MP3]</span>
            <span className="hidden sm:inline">SQLITE_WAL :: 7_THEMES :: 0_TELEMETRY</span>
          </div>

          {/* Animated Monochrome Frequency Matrix + Architectural Wordmark */}
          <div className="py-gutter-lg sm:py-gutter-xl">
            <div
              aria-hidden="true"
              className="mb-gutter-md flex h-10 items-end justify-between gap-[2px] sm:h-14 sm:gap-1"
            >
              {ASCII_FREQUENCY_BARS.map((pct, i) => (
                <motion.span
                  key={i}
                  initial={
                    prefersReducedMotion
                      ? { scaleY: pct / 100 }
                      : { scaleY: 0.2 }
                  }
                  whileInView={{ scaleY: pct / 100 }}
                  viewport={{ once: false, amount: "some" }}
                  transition={{
                    duration: 0.65,
                    delay: prefersReducedMotion ? 0 : i * 0.014,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ transformOrigin: "bottom center" }}
                  className="h-full flex-1 rounded-[1px] bg-on-surface/85"
                />
              ))}
            </div>

            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="select-none"
            >
              <p className="font-display text-[clamp(2rem,10.2vw,8.25rem)] font-medium leading-[0.92] tracking-[-0.03em] text-on-surface">
                NATIVE SOUND
              </p>
            </motion.div>

            {/* Bottom ASCII Track / Signal Strip */}
            <div
              aria-hidden="true"
              className="mt-gutter-md overflow-hidden whitespace-nowrap border-t border-outline pt-gutter-sm font-mono text-[10px] tracking-[0.16em] text-on-surface-variant sm:text-mono-sm"
            >
              +---[MP3_IMPORT]---[ID3_ARTWORK]---[TRUE_SHUFFLE]---[UP_NEXT_QUEUE]---[LOCK_SCREEN_AUDIO]---+
            </div>
          </div>
        </div>

        {/* Navigation & Legal Links Grid */}
        <div className="grid grid-cols-1 gap-gutter-xl border-b border-outline pb-gutter-xl md:grid-cols-12">
          <div className="flex flex-col gap-gutter-sm md:col-span-5">
            <span className="font-label text-label-sm uppercase text-on-surface">
              THE PITCH
            </span>
            <p className="max-w-md font-body text-body-md text-on-surface-variant text-pretty">
              Ditch the second pocket device and streaming distractions. Native
              Sound turns the phone you already carry into a tactile, offline
              MP3 player where your library stays 100% yours.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-sm md:col-span-3">
            <span className="font-label text-label-sm uppercase text-on-surface">
              INDEX
            </span>
            <ul className="flex flex-col gap-1.5">
              {RAIL_ITEMS.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="font-mono text-mono-sm text-on-surface-variant transition-colors duration-invert-hover hover:text-on-surface"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-gutter-sm md:col-span-4">
            <span className="font-label text-label-sm uppercase text-on-surface">
              REPOSITORY &amp; NOTICES
            </span>
            <ul className="flex flex-col gap-1.5">
              <li>
                <a
                  href={SITE_CONFIG.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-mono-sm text-on-surface-variant transition-colors duration-invert-hover hover:text-on-surface"
                >
                  <span>PrithviPathania/Native-Sound</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.licenseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-mono-sm text-on-surface-variant transition-colors duration-invert-hover hover:text-on-surface"
                >
                  <span>MIT License (Original Code &amp; Docs)</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.thirdPartyLicensesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-mono-sm text-on-surface-variant transition-colors duration-invert-hover hover:text-on-surface"
                >
                  <span>THIRD_PARTY_LICENSES.md</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.fontsLicenseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-mono-sm text-on-surface-variant transition-colors duration-invert-hover hover:text-on-surface"
                >
                  <span>Bundled Theme Font Licenses</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.adrUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-mono-sm text-on-surface-variant transition-colors duration-invert-hover hover:text-on-surface"
                >
                  <span>Architecture Decision Records (ADRs)</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & License Notice */}
        <div className="flex flex-col justify-between gap-gutter-sm pt-gutter-lg text-on-surface-variant sm:flex-row sm:items-center">
          <p className="max-w-3xl font-body text-xs leading-relaxed">
            Native Sound&apos;s original source code and documentation are
            licensed under the{" "}
            <a
              href={SITE_CONFIG.licenseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-on-surface underline underline-offset-4"
            >
              MIT License
            </a>
            . Bundled theme fonts and third-party software dependencies are not
            relicensed under MIT and remain governed by their respective
            licenses (SIL OFL 1.1, Apache-2.0, MIT, BSD, and ISC).
          </p>
          <span className="shrink-0 font-mono text-mono-sm uppercase">
            MIT · OPEN SOURCE
          </span>
        </div>
      </div>
    </footer>
  );
}
