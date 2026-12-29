"use client";

import * as React from "react";
import { ArrowUpRight, Code2, Cpu, Smartphone } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

export function DownloadCards() {
  return (
    <section className="border-b border-outline bg-surface px-gutter-lg py-section-sm lg:px-section-lg lg:py-section-lg">
      <div className="mx-auto flex max-w-7xl flex-col gap-section-sm">
        {/* Editorial Header (Faithful to Stitch Download Blueprint + MP3 Replacement Pitch) */}
        <Reveal className="flex max-w-2xl flex-col gap-gutter-md">
          <span className="font-label text-label-sm uppercase text-on-surface-variant">
            MOBILE RELEASES
          </span>
          <h1 className="font-display text-display-xl-mobile text-on-surface text-balance sm:text-display-lg lg:text-display-xl">
            Get Native Sound
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            Turn the phone in your pocket into a dedicated, ad-free MP3 player.
            App store releases are on the way—explore or build Native Sound from
            GitHub today.
          </p>
        </Reveal>

        {/* 3-Column Monochrome Platform Cards */}
        <Stagger className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-3">
          {/* Card 1: iOS (App Store) */}
          <StaggerItem>
            <article className="flex h-full flex-col justify-between gap-gutter-xl rounded-md border border-outline bg-surface-container p-gutter-lg sm:p-gutter-xl">
              <div className="flex flex-col gap-gutter-md">
                <header className="flex items-center justify-between gap-gutter-sm">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-outline bg-surface-container-high text-on-surface">
                    <Smartphone className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <span
                    role="status"
                    className="inline-flex items-center rounded-full border border-outline-variant bg-surface-container-high px-gutter-md py-gutter-xs text-on-surface-variant"
                  >
                    <span className="font-label text-label-sm uppercase">
                      {SITE_CONFIG.platforms.ios.status}
                    </span>
                  </span>
                </header>
                <div className="flex flex-col gap-gutter-sm">
                  <h2 className="font-headline text-headline-md text-on-surface-container">
                    {SITE_CONFIG.platforms.ios.name}
                  </h2>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {SITE_CONFIG.platforms.ios.summary}
                  </p>
                </div>
              </div>
              <footer>
                <button
                  type="button"
                  disabled
                  className="inline-flex w-full cursor-not-allowed items-center justify-center gap-gutter-sm rounded border border-outline bg-surface-container-high px-gutter-lg py-gutter-md font-label text-label-lg text-on-surface-variant"
                >
                  <span>Coming Soon to iOS</span>
                </button>
              </footer>
            </article>
          </StaggerItem>

          {/* Card 2: Android (Google Play) */}
          <StaggerItem>
            <article className="flex h-full flex-col justify-between gap-gutter-xl rounded-md border border-outline bg-surface-container p-gutter-lg sm:p-gutter-xl">
              <div className="flex flex-col gap-gutter-md">
                <header className="flex items-center justify-between gap-gutter-sm">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-outline bg-surface-container-high text-on-surface">
                    <Cpu className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <span
                    role="status"
                    className="inline-flex items-center rounded-full border border-outline-variant bg-surface-container-high px-gutter-md py-gutter-xs text-on-surface-variant"
                  >
                    <span className="font-label text-label-sm uppercase">
                      {SITE_CONFIG.platforms.android.status}
                    </span>
                  </span>
                </header>
                <div className="flex flex-col gap-gutter-sm">
                  <h2 className="font-headline text-headline-md text-on-surface-container">
                    {SITE_CONFIG.platforms.android.name}
                  </h2>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {SITE_CONFIG.platforms.android.summary}
                  </p>
                </div>
              </div>
              <footer>
                <button
                  type="button"
                  disabled
                  className="inline-flex w-full cursor-not-allowed items-center justify-center gap-gutter-sm rounded border border-outline bg-surface-container-high px-gutter-lg py-gutter-md font-label text-label-lg text-on-surface-variant"
                >
                  <span>Coming Soon to Android</span>
                </button>
              </footer>
            </article>
          </StaggerItem>

          {/* Card 3: GitHub (Featured Active White-Bordered Card) */}
          <StaggerItem>
            <article className="flex h-full flex-col justify-between gap-gutter-xl rounded-md border border-surface-inverted bg-surface-container p-gutter-lg sm:p-gutter-xl">
              <div className="flex flex-col gap-gutter-md">
                <header className="flex items-center justify-between gap-gutter-sm">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-inverted text-on-surface-inverted">
                    <Code2 className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <span className="rounded-full border border-surface-inverted bg-surface-inverted/10 px-gutter-md py-gutter-xs font-label text-label-sm uppercase text-on-surface">
                    {SITE_CONFIG.platforms.github.status}
                  </span>
                </header>
                <div className="flex flex-col gap-gutter-sm">
                  <h2 className="font-headline text-headline-md text-on-surface-container">
                    {SITE_CONFIG.platforms.github.name}
                  </h2>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {SITE_CONFIG.platforms.github.summary}
                  </p>
                </div>
              </div>
              <footer className="flex flex-col gap-gutter-sm">
                <a
                  href={SITE_CONFIG.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-gutter-sm rounded border border-surface-inverted bg-surface-inverted px-gutter-lg py-gutter-md font-label text-label-lg text-on-surface-inverted transition-colors duration-invert-hover ease-invert-hover hover:bg-surface hover:text-on-surface"
                >
                  <span>View on GitHub</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={SITE_CONFIG.releasesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded border border-outline-variant bg-surface px-gutter-md py-2 font-mono text-mono-sm text-on-surface-variant transition-colors duration-invert-hover hover:border-surface-inverted hover:text-on-surface"
                >
                  <span>Check GitHub Releases</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </footer>
            </article>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  );
}
