"use client";

import * as React from "react";
import Link from "next/link";
import { FileUp, Headphones, Heart, Terminal } from "lucide-react";
import { CodeBlock } from "@/components/ui/CodeBlock";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

const CLONE_AND_INSTALL_CODE = `git clone https://github.com/PrithviPathania/Native-Sound.git
cd Native-Sound/CODE
npm install`;

const RUN_EXPO_CODE = `# Start the Expo dev server (scan QR with Expo Go or press i / a)
npm start

# Or launch a target simulator / emulator directly
npm run ios
npm run android`;

const VERIFY_AND_TEST_CODE = `# Run the Vitest unit & component test suite
npm test

# Verify strict TypeScript types and third-party license attributions
npx tsc --noEmit
npm run license:check`;

export function HowItWorks() {
  return (
    <>
      {/* Stitch Blueprint "How it works" 3-Step Monochrome Cards */}
      <section
        id="how-it-works"
        className="border-b border-outline bg-surface-container px-gutter-lg py-section-sm lg:px-section-lg lg:py-section-lg"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-section-sm">
          <Reveal className="flex flex-col justify-between gap-gutter-md border-b border-outline pb-gutter-lg sm:flex-row sm:items-end">
            <h2 className="font-headline text-headline-lg-mobile text-on-surface lg:text-headline-lg">
              How it works
            </h2>
            <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
              3 SIMPLE STEPS · ZERO SETUP
            </span>
          </Reveal>

          <Stagger className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-3">
            {/* Step 01 */}
            <StaggerItem>
              <article className="flex h-full flex-col gap-gutter-md rounded-md border border-outline bg-surface p-gutter-lg sm:p-gutter-xl">
                <header className="flex items-center justify-between">
                  <span className="font-mono text-mono-sm tabular-nums text-on-surface-variant">
                    STEP 01
                  </span>
                  <FileUp
                    className="h-5 w-5 text-on-surface"
                    aria-hidden="true"
                  />
                </header>
                <h3 className="font-headline text-headline-md text-on-surface">
                  Import your MP3s
                </h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  Tap{" "}
                  <strong className="font-medium text-on-surface">
                    Import Songs
                  </strong>{" "}
                  and browse your device&apos;s local storage. Your tracks copy
                  into persistent app storage with ID3 cover art and track info
                  automatically organized.
                </p>
              </article>
            </StaggerItem>

            {/* Step 02 */}
            <StaggerItem>
              <article className="flex h-full flex-col gap-gutter-md rounded-md border border-outline bg-surface p-gutter-lg sm:p-gutter-xl">
                <header className="flex items-center justify-between">
                  <span className="font-mono text-mono-sm tabular-nums text-on-surface-variant">
                    STEP 02
                  </span>
                  <Heart
                    className="h-5 w-5 text-on-surface"
                    aria-hidden="true"
                  />
                </header>
                <h3 className="font-headline text-headline-md text-on-surface">
                  Organize your favorites
                </h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  Tap the heart on any song to build your{" "}
                  <strong className="font-medium text-on-surface">
                    Liked Songs
                  </strong>{" "}
                  collection, switch across 7 font-paired themes, or hit{" "}
                  <strong className="font-medium text-on-surface">
                    Shuffle All
                  </strong>{" "}
                  to dive straight in.
                </p>
              </article>
            </StaggerItem>

            {/* Step 03 */}
            <StaggerItem>
              <article className="flex h-full flex-col gap-gutter-md rounded-md border border-outline bg-surface p-gutter-lg sm:p-gutter-xl">
                <header className="flex items-center justify-between">
                  <span className="font-mono text-mono-sm tabular-nums text-on-surface-variant">
                    STEP 03
                  </span>
                  <Headphones
                    className="h-5 w-5 text-on-surface"
                    aria-hidden="true"
                  />
                </header>
                <h3 className="font-headline text-headline-md text-on-surface">
                  Listen anywhere
                </h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  Swipe down the player to keep browsing with the bottom
                  MiniPlayer, reorder{" "}
                  <strong className="font-medium text-on-surface">
                    Up Next
                  </strong>{" "}
                  on the fly, or lock your phone and take your library
                  completely offline.
                </p>
              </article>
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      {/* Verified Build from Source Section */}
      <section
        id="build-from-source"
        className="bg-surface px-gutter-lg py-section-sm lg:px-section-lg lg:py-section-lg"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-section-sm">
          <Reveal className="flex flex-col justify-between gap-gutter-md border-b border-outline pb-gutter-lg md:flex-row md:items-end">
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-on-surface" />
                <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
                  BUILD &amp; RUN FROM SOURCE · NODE 22
                </span>
              </div>
              <h2 className="font-headline text-headline-lg-mobile text-on-surface text-balance lg:text-headline-lg">
                Run Native Sound locally today.
              </h2>
              <p className="max-w-2xl font-body text-body-md text-on-surface-variant text-pretty">
                While iOS App Store and Google Play Store packages are being
                prepared, you can clone the MIT-licensed Expo project inside{" "}
                <code className="rounded-sm border border-outline bg-surface-container px-1.5 py-0.5 font-mono text-mono-sm text-on-surface">
                  CODE/
                </code>{" "}
                and run or test it directly on your device or simulator.
              </p>
            </div>
            <Badge variant="mono">CODE/package.json · Node 22</Badge>
          </Reveal>

          <div className="grid grid-cols-1 gap-gutter-lg lg:grid-cols-3">
            <Reveal delay={0.04} className="min-w-0 flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-sm uppercase text-on-surface">
                01 · CLONE &amp; INSTALL
              </span>
              <CodeBlock
                label="BASH · NATIVE-SOUND/CODE"
                code={CLONE_AND_INSTALL_CODE}
                className="max-w-full min-w-0"
              />
            </Reveal>

            <Reveal delay={0.1} className="min-w-0 flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-sm uppercase text-on-surface">
                02 · START EXPO PLAYER
              </span>
              <CodeBlock
                label="EXPO SDK 58 · IOS & ANDROID"
                code={RUN_EXPO_CODE}
                className="max-w-full min-w-0"
              />
            </Reveal>

            <Reveal delay={0.16} className="min-w-0 flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-sm uppercase text-on-surface">
                03 · RUN VITEST &amp; CHECKS
              </span>
              <CodeBlock
                label="VITEST 3 · TSC · LICENSES"
                code={VERIFY_AND_TEST_CODE}
                className="max-w-full min-w-0"
              />
            </Reveal>
          </div>

          {/* Stitch Download Footer Navigation Strip */}
          <div className="flex flex-col items-center justify-between gap-gutter-md border-t border-outline pt-gutter-lg text-on-surface-variant sm:flex-row">
            <span className="font-label text-label-sm uppercase">
              NATIVE SOUND · 100% FREE · ZERO ADS
            </span>
            <div className="flex flex-wrap items-center gap-gutter-lg">
              <Link
                href="/"
                className="font-label text-label-lg text-on-surface underline-offset-4 hover:underline"
              >
                ← Back to Cover
              </Link>
              <Link
                href="/guide"
                className="font-label text-label-lg text-on-surface underline-offset-4 hover:underline"
              >
                Interactive App Guide →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
