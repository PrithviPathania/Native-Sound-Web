"use client";

import * as React from "react";
import { Check, Minus } from "lucide-react";
import { WHY_COMPARISON_ROWS } from "@/lib/features";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

export function ComparisonMatrix() {
  return (
    <section
      aria-labelledby="comparison-matrix-heading"
      className="border-b border-outline bg-surface px-gutter-lg py-section-sm lg:px-section-sm lg:py-section-lg"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-section-sm">
        <Reveal className="flex flex-col justify-between gap-gutter-md border-b border-outline pb-gutter-lg md:flex-row md:items-end">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
              OBJECTIVE 3-WAY ARCHITECTURE MATRIX
            </span>
            <h2
              id="comparison-matrix-heading"
              className="font-headline text-headline-lg-mobile text-on-surface text-balance lg:text-headline-lg"
            >
              How Native Sound compares.
            </h2>
          </div>
          <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
            7 VERIFIABLE TRAITS · ZERO MARKETING FLUFF
          </span>
        </Reveal>

        {/* Mobile Stacked Cards (< md) — Zero Horizontal Scroll on 320px+ */}
        <Stagger className="flex flex-col gap-gutter-md md:hidden">
          {WHY_COMPARISON_ROWS.map((row, idx) => (
            <StaggerItem key={row.criterion}>
              <article className="flex flex-col gap-gutter-md rounded-md border border-outline bg-surface-container p-gutter-lg">
                <header className="flex items-baseline justify-between gap-2 border-b border-outline pb-gutter-sm">
                  <h3 className="font-title text-title-md text-on-surface">
                    {row.criterion}
                  </h3>
                  <span className="font-mono text-mono-sm tabular-nums text-on-surface-variant">
                    0{idx + 1}
                  </span>
                </header>

                {/* Highlighted Native Sound Row */}
                <div className="rounded-sm border border-surface-inverted bg-surface p-gutter-md">
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <span className="font-label text-label-sm uppercase text-on-surface">
                      Native Sound (Your Phone)
                    </span>
                    <Check
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0 text-on-surface"
                    />
                  </div>
                  <p className="font-body text-body-md text-on-surface text-pretty">
                    {row.nativeSound}
                  </p>
                </div>

                {/* Standalone MP3 Player Row */}
                <div className="rounded-sm border border-outline bg-surface-container-high p-gutter-md">
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
                      Standalone MP3 Player
                    </span>
                    <Minus
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0 text-on-surface-variant"
                    />
                  </div>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {row.dedicatedHardware}
                  </p>
                </div>

                {/* Streaming Apps Row */}
                <div className="rounded-sm border border-outline bg-surface-container-high p-gutter-md">
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
                      Streaming Apps
                    </span>
                    <Minus
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0 text-on-surface-variant"
                    />
                  </div>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {row.streamingApps}
                  </p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>

        {/* Desktop Monochrome Hairline Table (md+) */}
        <Reveal className="hidden overflow-hidden rounded-md border border-outline bg-surface-container md:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-outline bg-surface">
                <th
                  scope="col"
                  className="w-[19%] px-gutter-lg py-gutter-md font-mono text-mono-sm uppercase text-on-surface-variant"
                >
                  Trait
                </th>
                <th
                  scope="col"
                  className="w-[26%] border-l border-outline px-gutter-lg py-gutter-md font-mono text-mono-sm uppercase text-on-surface-variant"
                >
                  Standalone MP3 Player
                </th>
                <th
                  scope="col"
                  className="w-[26%] border-l border-outline px-gutter-lg py-gutter-md font-mono text-mono-sm uppercase text-on-surface-variant"
                >
                  Streaming Apps
                </th>
                <th
                  scope="col"
                  className="w-[29%] border-l border-surface-inverted bg-surface-inverted px-gutter-lg py-gutter-md font-label text-label-sm uppercase text-on-surface-inverted"
                >
                  Native Sound (On Your Phone)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline">
              {WHY_COMPARISON_ROWS.map((row, idx) => (
                <tr
                  key={row.criterion}
                  className="transition-colors duration-invert-hover hover:bg-surface-container-high/60"
                >
                  <th
                    scope="row"
                    className="px-gutter-lg py-gutter-lg align-top font-title text-base font-semibold text-on-surface"
                  >
                    <span className="mr-2 block font-mono text-mono-sm text-on-surface-variant">
                      0{idx + 1}
                    </span>
                    {row.criterion}
                  </th>
                  <td className="border-l border-outline px-gutter-lg py-gutter-lg align-top font-body text-body-md text-on-surface-variant">
                    {row.dedicatedHardware}
                  </td>
                  <td className="border-l border-outline px-gutter-lg py-gutter-lg align-top font-body text-body-md text-on-surface-variant">
                    {row.streamingApps}
                  </td>
                  <td className="border-l border-outline-variant bg-surface px-gutter-lg py-gutter-lg align-top font-body text-body-md font-medium text-on-surface">
                    <div className="flex items-start gap-2">
                      <Check
                        aria-hidden="true"
                        className="mt-1 h-4 w-4 shrink-0 text-on-surface"
                      />
                      <span>{row.nativeSound}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  );
}
