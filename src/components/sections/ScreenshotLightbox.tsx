"use client";

import * as React from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export interface LightboxSlide {
  src: string;
  title: string;
  subtitle?: string;
  caption: string;
  width?: number;
  height?: number;
}

export interface ScreenshotLightboxProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  slide: LightboxSlide | null;
  onPrev?: () => void;
  onNext?: () => void;
  hasNavigation?: boolean;
}

export function ScreenshotLightbox({
  open,
  onOpenChange,
  slide,
  onPrev,
  onNext,
  hasNavigation = false,
}: ScreenshotLightboxProps) {
  if (!slide) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92dvh] w-[calc(100vw-1.5rem)] max-w-xl overflow-y-auto border-outline-variant bg-surface p-gutter-md sm:p-gutter-lg">
        <DialogHeader>
          {slide.subtitle && (
            <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
              {slide.subtitle}
            </span>
          )}
          <DialogTitle className="font-headline text-xl text-on-surface">
            {slide.title}
          </DialogTitle>
          <DialogDescription className="font-body text-body-md text-on-surface-variant">
            {slide.caption}
          </DialogDescription>
        </DialogHeader>

        <div className="relative flex items-center justify-center rounded-md border border-outline bg-surface-container p-gutter-sm sm:p-gutter-md">
          {hasNavigation && onPrev && (
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous screenshot"
              className="absolute left-2 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-outline-variant bg-surface/90 text-on-surface transition-colors duration-invert-hover hover:bg-surface-inverted hover:text-on-surface-inverted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          )}

          <Image
            src={slide.src}
            alt={slide.title}
            width={slide.width ?? 1170}
            height={slide.height ?? 2532}
            sizes="(max-width: 640px) 85vw, 420px"
            className="max-h-[68dvh] w-auto rounded-lg border border-outline object-contain"
          />

          {hasNavigation && onNext && (
            <button
              type="button"
              onClick={onNext}
              aria-label="Next screenshot"
              className="absolute right-2 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-outline-variant bg-surface/90 text-on-surface transition-colors duration-invert-hover hover:bg-surface-inverted hover:text-on-surface-inverted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
