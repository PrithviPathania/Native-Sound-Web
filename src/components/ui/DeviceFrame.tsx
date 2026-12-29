"use client";

import * as React from "react";
import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface DeviceFrameProps {
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
  screenClassName?: string;
  bezelVariant?: "default" | "elevated";
  onZoom?: () => void;
  zoomLabel?: string;
}

export function DeviceFrame({
  src,
  alt,
  priority = false,
  sizes = "(max-width: 640px) 220px, (max-width: 1024px) 240px, 260px",
  className,
  screenClassName,
  bezelVariant = "default",
  onZoom,
  zoomLabel,
}: DeviceFrameProps) {
  const inner = (
    <div
      className={cn(
        "relative aspect-[9/19.5] w-full select-none rounded-[28px] sm:rounded-device bg-surface p-1.5 sm:p-2 transition-colors duration-invert-hover",
        bezelVariant === "elevated"
          ? "border border-outline-variant shadow-[0_24px_64px_rgba(0,0,0,0.85)]"
          : "border border-outline hover:border-outline-variant",
        onZoom && "group cursor-zoom-in",
        className
      )}
    >
      {/* Subtle monochrome hardware side button ticks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-[2px] top-[20%] h-6 w-[2px] rounded-l-sm bg-outline-variant"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-[2px] top-[29%] h-10 w-[2px] rounded-l-sm bg-outline-variant"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-[2px] top-[25%] h-12 w-[2px] rounded-r-sm bg-outline-variant"
      />

      {/* Recessed screen cavity */}
      <div
        className={cn(
          "relative h-full w-full overflow-hidden rounded-[22px] sm:rounded-screen border border-outline bg-surface-screen",
          screenClassName
        )}
      >
        {/* Subtle centered earpiece/island capsule between status bar clock & icons */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1.5 z-10 h-2.5 w-12 -translate-x-1/2 rounded-full border border-outline/80 bg-surface/95 sm:h-3 sm:w-14"
        />

        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover object-top"
        />

        {onZoom && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2.5 right-2.5 z-20 inline-flex items-center gap-1 rounded-full border border-outline-variant bg-surface/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-on-surface opacity-0 backdrop-blur-sm transition-opacity duration-invert-hover group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            <Maximize2 className="h-3 w-3" />
            <span>Zoom</span>
          </div>
        )}
      </div>
    </div>
  );

  if (onZoom) {
    return (
      <button
        type="button"
        onClick={onZoom}
        aria-label={zoomLabel ?? `Inspect ${alt} in full size`}
        className="group block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-surface rounded-[28px] sm:rounded-device"
      >
        {inner}
      </button>
    );
  }

  return inner;
}
