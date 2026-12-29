"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BatteryCharging,
  CloudOff,
  Smartphone,
} from "lucide-react";
import { PageTransition } from "@/components/motion/PageTransition";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { DeviceFrame } from "@/components/ui/DeviceFrame";
import { ComparisonMatrix } from "@/components/sections/ComparisonMatrix";
import {
  ScreenshotLightbox,
  type LightboxSlide,
} from "@/components/sections/ScreenshotLightbox";
import { SITE_CONFIG } from "@/lib/site-config";

const RECLAIMED_SLIDES: LightboxSlide[] = [
  {
    src: "/images/screenshots/themes/bw-tracks.png",
    title: "BW Theme — Pure Monochrome Library",
    subtitle: "FONT: JUNGE-REGULAR (SIL OFL 1.1) · SQLITE PERSISTED",
    caption:
      "Your local MP3 library rendered in zero-chroma black and white with Import Songs, Liked Songs, Play All, and Shuffle All.",
    width: 1170,
    height: 2532,
  },
  {
    src: "/images/screenshots/pages/player-queue.jpg",
    title: "Player Modal — Live Up Next Queue",
    subtitle: "DRAG-TO-REORDER · SWIPE-TO-REMOVE",
    caption:
      "Full tactile control over your upcoming tracks without algorithmic recommendations or network checks.",
    width: 1170,
    height: 2532,
  },
];

export function WhyPageContent() {
  const [lightboxIdx, setLightboxIdx] = React.useState<number | null>(null);

  return (
    <PageTransition className="overflow-x-clip">
      {/* Upper Editorial Manifesto Header */}
      <section className="border-b border-outline bg-surface px-gutter-lg py-section-sm lg:px-section-sm lg:py-section-lg">
        <div className="mx-auto flex max-w-7xl flex-col gap-gutter-xl">
          <Reveal className="flex max-w-4xl flex-col gap-gutter-md">
            <span className="font-label text-label-sm uppercase text-on-surface-variant">
              WHY NATIVE SOUND · POCKET CONSOLIDATION
            </span>
            <h1 className="font-display text-display-xl-mobile text-on-surface text-balance sm:text-display-lg lg:text-display-xl">
              Don&apos;t buy an MP3 player. You already carry one.
            </h1>
            <p className="max-w-2xl font-body text-body-lg text-on-surface-variant text-pretty">
              Your phone already holds gigabytes of fast flash storage, a
              capable audio pipeline, lock-screen transport controls, and your
              wired or wireless headphones. The only thing missing was a
              dedicated, ad-free local MP3 player that treats your files as
              yours.
            </p>
          </Reveal>

          <Reveal
            delay={0.1}
            className="flex flex-wrap items-center gap-3 border-t border-outline pt-gutter-lg"
          >
            <Link
              href="/download"
              className="inline-flex items-center gap-2 rounded border border-surface-inverted bg-surface-inverted px-gutter-lg py-3 font-label text-label-lg text-on-surface-inverted transition-colors duration-invert-hover hover:bg-surface hover:text-on-surface"
            >
              <span>Get Native Sound</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={SITE_CONFIG.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded border border-outline-variant bg-surface-container px-gutter-lg py-3 font-label text-label-lg text-on-surface transition-colors duration-invert-hover hover:bg-surface-inverted hover:text-on-surface-inverted"
            >
              <span>Inspect Source on GitHub</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>
      </section>

      {/* 3-Act Staggered Editorial Breakdown */}
      <section
        aria-label="Three-part rationale for Native Sound"
        className="border-b border-outline bg-surface-container px-gutter-lg py-section-sm lg:px-section-sm lg:py-section-lg"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-section-lg">
          {/* Acts 01 & 02 Side-by-Side Cards */}
          <Stagger className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-2">
            {/* Act 01: The Streaming Trap */}
            <StaggerItem>
              <article className="flex h-full flex-col justify-between gap-gutter-lg rounded-md border border-outline bg-surface p-gutter-lg sm:p-gutter-xl">
                <div className="flex flex-col gap-gutter-md">
                  <header className="flex items-center justify-between border-b border-outline pb-gutter-md">
                    <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
                      ACT 01 · THE STREAMING TRAP
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-outline bg-surface-container-high text-on-surface">
                      <CloudOff className="h-4 w-4" />
                    </div>
                  </header>

                  <h2 className="font-headline text-headline-md text-on-surface text-balance">
                    Renting access is not owning a library.
                  </h2>
                  <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                    Modern streaming platforms optimize for engagement loops
                    rather than quiet album listening—turning a simple music
                    session into accounts, upsells, and expiring caches.
                  </p>
                </div>

                <ul className="flex flex-col divide-y divide-outline border-t border-outline font-body text-body-md text-on-surface-variant">
                  <li className="py-3">
                    <strong className="font-semibold text-on-surface">
                      Vanishing tracks &amp; altered mixes:
                    </strong>{" "}
                    Licensing disputes silently grey out songs, while unreleased
                    demos, personal rips, and DJ mixes never existed in cloud
                    catalogs to begin with.
                  </li>
                  <li className="py-3">
                    <strong className="font-semibold text-on-surface">
                      Ads, subscriptions &amp; feed noise:
                    </strong>{" "}
                    Free tiers inject audio ads between tracks; paid tiers crowd
                    the screen with algorithmic carousels, short-form video, and
                    podcast banners.
                  </li>
                  <li className="pt-3">
                    <strong className="font-semibold text-on-surface">
                      Connectivity &amp; account lock-in:
                    </strong>{" "}
                    Subways, flights, and dead zones expose how fragile cloud
                    libraries become when offline playback depends on periodic
                    account verification.
                  </li>
                </ul>
              </article>
            </StaggerItem>

            {/* Act 02: The Standalone MP3 Player Compromise */}
            <StaggerItem>
              <article className="flex h-full flex-col justify-between gap-gutter-lg rounded-md border border-outline bg-surface p-gutter-lg sm:p-gutter-xl">
                <div className="flex flex-col gap-gutter-md">
                  <header className="flex items-center justify-between border-b border-outline pb-gutter-md">
                    <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
                      ACT 02 · THE HARDWARE COMPROMISE
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-outline bg-surface-container-high text-on-surface">
                      <BatteryCharging className="h-4 w-4" />
                    </div>
                  </header>

                  <h2 className="font-headline text-headline-md text-on-surface text-balance">
                    A second device solves the wrong problem.
                  </h2>
                  <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                    Dedicated pocket MP3 players promise focus, but reintroduce
                    daily hardware friction for capabilities your phone already
                    handles effortlessly.
                  </p>
                </div>

                <ul className="flex flex-col divide-y divide-outline border-t border-outline font-body text-body-md text-on-surface-variant">
                  <li className="py-3">
                    <strong className="font-semibold text-on-surface">
                      Two pockets, two batteries:
                    </strong>{" "}
                    You still carry your phone everywhere—so a standalone player
                    means a second battery to keep charged and another device to
                    pack or misplace.
                  </li>
                  <li className="py-3">
                    <strong className="font-semibold text-on-surface">
                      Upfront cost &amp; cable transfers:
                    </strong>{" "}
                    Buying separate hardware plus microSD cards locks you into
                    plugging into a computer every time you want to add a single
                    new MP3.
                  </li>
                  <li className="pt-3">
                    <strong className="font-semibold text-on-surface">
                      Rigid, dated firmware UI:
                    </strong>{" "}
                    Small low-refresh screens, clunky queue management, and a
                    single fixed system font make everyday browsing and live
                    reordering tedious.
                  </li>
                </ul>
              </article>
            </StaggerItem>
          </Stagger>

          {/* Act 03: Your Phone, Reclaimed (Full-Width Showcase + Dual Real Screenshots) */}
          <Reveal className="rounded-md border border-outline-variant bg-surface p-gutter-lg sm:p-gutter-xl lg:p-section-sm">
            <div className="grid grid-cols-1 items-center gap-section-sm lg:grid-cols-12">
              <div className="flex flex-col gap-gutter-lg lg:col-span-7">
                <header className="flex items-center justify-between border-b border-outline pb-gutter-md">
                  <span className="font-mono text-mono-sm uppercase text-on-surface">
                    ACT 03 · YOUR PHONE, RECLAIMED
                  </span>
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-surface-inverted text-on-surface-inverted">
                    <Smartphone className="h-4 w-4" />
                  </div>
                </header>

                <h2 className="font-headline text-headline-lg-mobile text-on-surface text-balance lg:text-headline-lg">
                  Hardware simplicity. Modern touch choreography.
                </h2>
                <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                  Native Sound strips away everything except local audio
                  craftsmanship—built with React Native, Expo, and on-device
                  SQLite so your phone behaves like a dedicated pocket player
                  the moment you press play.
                </p>

                <div className="grid grid-cols-1 gap-gutter-md border-t border-outline pt-gutter-lg sm:grid-cols-2">
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-mono-sm text-on-surface">
                      01 · LOCAL MP3 &amp; ID3 IMPORT
                    </span>
                    <p className="font-body text-body-md text-on-surface-variant">
                      Pick MP3s straight from device storage. Tracks copy to
                      persistent app storage with embedded cover art, title,
                      artist, album, and duration extracted automatically.
                    </p>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-mono-sm text-on-surface">
                      02 · TACTILE UP NEXT QUEUE
                    </span>
                    <p className="font-body text-body-md text-on-surface-variant">
                      Drag handles vertically to reorder upcoming songs, swipe
                      left to skip a track from the queue, or trigger
                      non-repeating Fisher–Yates True Shuffle.
                    </p>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-mono-sm text-on-surface">
                      03 · 7 SQLITE-PERSISTED THEMES
                    </span>
                    <p className="font-body text-body-md text-on-surface-variant">
                      Switch globally between Classic, BW, Crimson Crypt, Asylum
                      Tape, Spectral Fog, Occult Grimoire, and Abyssal Void—each
                      with its own bundled offline font.
                    </p>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-mono-sm text-on-surface">
                      04 · POCKET &amp; LOCK-SCREEN AUDIO
                    </span>
                    <p className="font-body text-body-md text-on-surface-variant">
                      Swipe down the Player Modal into the persistent bottom
                      MiniPlayer, or lock your screen and keep listening
                      completely offline with zero battery-draining feeds.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right: Paired Real App Previews (BW Theme + Up Next Queue) */}
              <div className="grid grid-cols-2 items-center gap-gutter-md lg:col-span-5">
                <div className="mx-auto w-full max-w-[205px]">
                  <DeviceFrame
                    src={RECLAIMED_SLIDES[0].src}
                    alt={RECLAIMED_SLIDES[0].title}
                    bezelVariant="elevated"
                    onZoom={() => setLightboxIdx(0)}
                    sizes="(max-width: 640px) 42vw, 205px"
                  />
                  <p className="mt-2 text-center font-mono text-[11px] text-on-surface-variant">
                    BW Theme · Junge
                  </p>
                </div>
                <div className="mx-auto w-full max-w-[205px]">
                  <DeviceFrame
                    src={RECLAIMED_SLIDES[1].src}
                    alt={RECLAIMED_SLIDES[1].title}
                    onZoom={() => setLightboxIdx(1)}
                    sizes="(max-width: 640px) 42vw, 205px"
                  />
                  <p className="mt-2 text-center font-mono text-[11px] text-on-surface-variant">
                    Up Next Queue
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Factual 3-Way Comparison Matrix */}
      <ComparisonMatrix />

      {/* Closing Inverted Monochrome CTA Banner */}
      <section className="bg-surface px-gutter-lg py-section-sm lg:px-section-sm lg:py-section-lg">
        <div className="mx-auto max-w-7xl">
          <Reveal className="flex flex-col items-start justify-between gap-gutter-lg rounded-md border border-surface-inverted bg-surface-inverted p-gutter-lg text-on-surface-inverted sm:p-gutter-xl md:flex-row md:items-center">
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-mono-sm uppercase text-on-surface-inverted-variant">
                ZERO HARDWARE TO BUY · ZERO SUBSCRIPTION
              </span>
              <h2 className="font-display text-headline-md text-on-surface-inverted sm:text-headline-lg">
                Turn the phone in your hand into your MP3 player.
              </h2>
            </div>
            <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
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
                <span>Read App Guide</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <ScreenshotLightbox
        open={lightboxIdx !== null}
        onOpenChange={(open) => {
          if (!open) setLightboxIdx(null);
        }}
        slide={lightboxIdx !== null ? RECLAIMED_SLIDES[lightboxIdx] : null}
        hasNavigation
        onPrev={() =>
          setLightboxIdx((prev) =>
            prev === null
              ? 0
              : (prev - 1 + RECLAIMED_SLIDES.length) % RECLAIMED_SLIDES.length
          )
        }
        onNext={() =>
          setLightboxIdx((prev) =>
            prev === null ? 0 : (prev + 1) % RECLAIMED_SLIDES.length
          )
        }
      />
    </PageTransition>
  );
}
