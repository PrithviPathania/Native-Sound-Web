"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Scale, Terminal } from "lucide-react";
import { COMING_NEXT_ITEMS, VERIFIED_TECH_STACK } from "@/lib/features";
import { SITE_CONFIG } from "@/lib/site-config";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/motion/Reveal";

export function CreditsSection() {
  return (
    <section
      id="credits"
      className="bg-surface px-gutter-lg py-section-sm overflow-x-clip lg:px-section-sm lg:py-section-lg"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-section-lg">
        {/* Section Header */}
        <Reveal className="flex flex-col justify-between gap-gutter-md border-b border-outline pb-gutter-lg md:flex-row md:items-end">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
              CREDITS · VERIFIED ARCHITECTURE · OPEN SOURCE
            </span>
            <h2 className="font-headline text-headline-lg-mobile text-on-surface text-balance lg:text-headline-lg">
              Engineered in the open.
            </h2>
          </div>
          <a
            href={SITE_CONFIG.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-mono-sm uppercase text-on-surface underline-offset-4 hover:underline"
          >
            <span>Inspect PrithviPathania/Native-Sound</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </Reveal>

        {/* Two-Column Editorial Split: Verified Tech Stack + Transparent "Coming Next" */}
        <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
          {/* Left: Verified Tech Stack from CODE/package.json */}
          <div className="flex flex-col gap-gutter-md rounded-md border border-outline bg-surface-container p-gutter-lg sm:p-gutter-xl lg:col-span-7">
            <div className="flex items-center justify-between border-b border-outline pb-gutter-md">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-on-surface" />
                <h3 className="font-title text-title-md text-on-surface">
                  Verified Runtime &amp; Test Stack
                </h3>
              </div>
              <Badge variant="mono">CODE/package.json</Badge>
            </div>

            <div className="flex flex-col divide-y divide-outline">
              {VERIFIED_TECH_STACK.map((pkg) => (
                <div
                  key={pkg.name}
                  className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-baseline sm:gap-gutter-md"
                >
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="font-title text-base font-semibold text-on-surface">
                      {pkg.name}
                    </span>
                    <span className="font-mono text-mono-sm text-on-surface-variant">
                      {pkg.version}
                    </span>
                    <span className="rounded-sm border border-outline-variant px-1.5 py-0.5 font-mono text-[10px] text-on-surface-variant">
                      {pkg.license}
                    </span>
                  </div>
                  <p className="font-body text-body-md text-on-surface-variant sm:max-w-xs sm:text-right">
                    {pkg.role}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Transparent "Coming Next" List (–:–– markers + documented ADRs only) */}
          <div className="flex flex-col gap-gutter-lg lg:col-span-5">
            <div className="flex flex-col gap-gutter-md rounded-md border border-outline bg-surface-container p-gutter-lg sm:p-gutter-xl">
              <div className="flex items-center justify-between border-b border-outline pb-gutter-md">
                <h3 className="font-title text-title-md text-on-surface">
                  Coming Next
                </h3>
                <Badge variant="mono">DOCUMENTED ROADMAP</Badge>
              </div>

              <ul className="flex flex-col divide-y divide-outline">
                {COMING_NEXT_ITEMS.map((item) => (
                  <li key={item.title} className="flex flex-col gap-1 py-3.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-title text-base font-semibold text-on-surface">
                        {item.title}
                      </span>
                      <span className="shrink-0 font-mono text-mono-sm tabular-nums text-on-surface-variant">
                        {item.marker}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] uppercase text-on-surface-variant">
                      {item.status}
                    </span>
                    <p className="font-body text-body-md text-on-surface-variant text-pretty">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {/* MIT & Third-Party Notices Card */}
            <div className="flex flex-col gap-gutter-md rounded-md border border-outline-variant bg-surface p-gutter-lg sm:p-gutter-xl">
              <div className="flex items-center gap-2">
                <Scale className="h-4 w-4 text-on-surface" />
                <h3 className="font-title text-title-md text-on-surface">
                  MIT License &amp; Third-Party Notices
                </h3>
              </div>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Native Sound&apos;s original source code and documentation are
                released under the{" "}
                <strong className="font-semibold text-on-surface">
                  MIT License
                </strong>
                . Bundled theme fonts (Inter, Junge, Cinzel, Special Elite, IM
                Fell English, Pirata One, Syne) and third-party packages remain
                governed by their upstream SIL OFL 1.1, Apache-2.0, MIT, BSD,
                and ISC licenses.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <a
                  href={SITE_CONFIG.licenseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-sm border border-outline-variant px-3 py-1.5 font-mono text-mono-sm text-on-surface transition-colors duration-invert-hover hover:bg-surface-inverted hover:text-on-surface-inverted"
                >
                  <span>LICENSE (MIT)</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={SITE_CONFIG.thirdPartyLicensesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-sm border border-outline-variant px-3 py-1.5 font-mono text-mono-sm text-on-surface transition-colors duration-invert-hover hover:bg-surface-inverted hover:text-on-surface-inverted"
                >
                  <span>THIRD_PARTY_LICENSES.md</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={SITE_CONFIG.fontsLicenseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-sm border border-outline-variant px-3 py-1.5 font-mono text-mono-sm text-on-surface transition-colors duration-invert-hover hover:bg-surface-inverted hover:text-on-surface-inverted"
                >
                  <span>FONTS_LICENSE.md</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Editorial CTA Banner */}
        <div className="flex flex-col items-start justify-between gap-gutter-lg rounded-md border border-surface-inverted bg-surface-inverted p-gutter-lg text-on-surface-inverted sm:p-gutter-xl md:flex-row md:items-center">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-mono-sm uppercase text-on-surface-inverted-variant">
              READY TO LISTEN OFFLINE?
            </span>
            <h3 className="font-display text-headline-md text-on-surface-inverted sm:text-headline-lg">
              Reclaim your local MP3 library.
            </h3>
          </div>
          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
            <Link
              href="/download"
              className="inline-flex items-center justify-center gap-2 rounded border border-surface bg-surface px-gutter-lg py-gutter-md font-label text-label-lg text-on-surface transition-colors duration-invert-hover hover:bg-surface-inverted hover:text-on-surface-inverted"
            >
              <span>Get Native Sound</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/guide"
              className="inline-flex items-center justify-center gap-2 rounded border border-on-surface-inverted px-gutter-lg py-gutter-md font-label text-label-lg text-on-surface-inverted transition-colors duration-invert-hover hover:bg-surface hover:text-on-surface"
            >
              <span>Explore App Guide</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
