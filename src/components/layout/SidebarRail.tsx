"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { ArrowUpRight, Menu } from "lucide-react";
import { RAIL_ITEMS, SITE_CONFIG, type RailNavItem } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const COVER_SECTION_SHORTCUTS = [
  { label: "01 · Pocket MP3 Showcase", href: "/#features" },
  { label: "02 · 7 Curated Themes", href: "/#themes" },
  { label: "03 · Screens & Queue Stepper", href: "/#inside-app" },
  { label: "04 · Offline Playback & Flip", href: "/#playback" },
  { label: "05 · Stack, Roadmap & License", href: "/#credits" },
] as const;

export function SidebarRail() {
  const pathname = usePathname();
  const [creditsInView, setCreditsInView] = React.useState(false);
  const [sheetOpen, setSheetOpen] = React.useState(false);

  React.useEffect(() => {
    if (pathname !== "/") {
      setCreditsInView(false);
      return;
    }

    const creditsEl = document.getElementById("credits");
    if (!creditsEl || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setCreditsInView(entry.isIntersecting);
        }
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: 0.05 }
    );

    observer.observe(creditsEl);
    return () => observer.disconnect();
  }, [pathname]);

  const activeId: RailNavItem["id"] = React.useMemo(() => {
    if (pathname.startsWith("/why")) return "why";
    if (pathname.startsWith("/download")) return "download";
    if (pathname.startsWith("/guide")) return "guide";
    if (pathname === "/" && creditsInView) return "credits";
    return "cover";
  }, [pathname, creditsInView]);

  return (
    <>
      {/* Desktop Fixed 56px Left Vertical Rail (lg+) */}
      <aside
        aria-label="Primary vertical navigation"
        className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-40 lg:flex lg:w-rail lg:flex-col lg:items-center lg:justify-between lg:border-r lg:border-outline lg:bg-surface lg:py-gutter-lg"
      >
        {/* Top: Official Outlined Native Sound SVG Logo */}
        <Link
          href="/"
          aria-label="Native Sound Cover"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm transition-opacity duration-invert-hover hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Image
            src={SITE_CONFIG.logoPath}
            alt="Native Sound Logo"
            width={32}
            height={32}
            priority
            className="h-8 w-8 object-contain"
          />
        </Link>

        {/* Center: 5 Centered Vertical-Rotated Labels with Shared layoutId Pill */}
        <nav
          aria-label="Site sections"
          className="my-gutter-md flex w-full flex-col items-center justify-center gap-1"
        >
          {RAIL_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "group relative flex w-full items-center justify-center py-3.5 transition-colors duration-invert-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
                  isActive
                    ? "text-on-surface-inverted"
                    : "text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="rail-active-indicator"
                    aria-hidden="true"
                    className="absolute inset-0 bg-surface-inverted"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 36,
                    }}
                  />
                )}
                <span
                  style={{
                    writingMode: "vertical-rl",
                    transform: "rotate(180deg)",
                  }}
                  className="relative z-10 block select-none whitespace-nowrap font-label text-label-sm uppercase leading-none tracking-[1.5px]"
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom: Subtle Animated Monochrome 4-Bar EQ Glyph */}
        <div
          aria-hidden="true"
          title="100% Offline Local Audio"
          className="flex h-9 w-9 shrink-0 items-end justify-center gap-[3px] pb-1.5"
        >
          <span
            className="eq-bar h-3.5 w-[2px] rounded-full bg-on-surface-variant"
            style={{ animationDelay: "0ms" }}
          />
          <span
            className="eq-bar h-5 w-[2px] rounded-full bg-on-surface"
            style={{ animationDelay: "220ms" }}
          />
          <span
            className="eq-bar h-2.5 w-[2px] rounded-full bg-on-surface-variant"
            style={{ animationDelay: "440ms" }}
          />
          <span
            className="eq-bar h-4 w-[2px] rounded-full bg-on-surface-variant"
            style={{ animationDelay: "660ms" }}
          />
        </div>
      </aside>

      {/* Mobile & Tablet Sticky Top Bar (<lg) — Zero Clipping on 320px+ */}
      <header className="sticky top-0 z-40 flex h-14 w-full items-center justify-between border-b border-outline bg-surface/95 px-gutter-md backdrop-blur-md lg:hidden">
        <Link
          href="/"
          aria-label="Native Sound Home"
          className="flex min-w-0 items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Image
            src={SITE_CONFIG.logoPath}
            alt="Native Sound Logo"
            width={28}
            height={28}
            priority
            className="h-7 w-7 shrink-0 object-contain"
          />
          <span className="truncate font-display text-lg font-medium tracking-tight text-on-surface">
            Native Sound
          </span>
        </Link>

        {/* Compact inline links on tablet (md..lg) */}
        <nav
          aria-label="Compact navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {RAIL_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "rounded-sm px-2.5 py-1.5 font-label text-label-sm uppercase transition-colors duration-invert-hover",
                  isActive
                    ? "bg-surface-inverted text-on-surface-inverted"
                    : "text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Live Monochrome EQ Glyph + Current Section Indicator + Sheet Drawer Trigger */}
        <div className="flex items-center gap-2.5 md:hidden">
          <div
            aria-hidden="true"
            className="flex h-5 items-end gap-[2px] pb-0.5"
          >
            <span
              className="eq-bar h-2.5 w-[2px] rounded-full bg-on-surface-variant"
              style={{ animationDelay: "0ms" }}
            />
            <span
              className="eq-bar h-4 w-[2px] rounded-full bg-on-surface"
              style={{ animationDelay: "220ms" }}
            />
            <span
              className="eq-bar h-2 w-[2px] rounded-full bg-on-surface-variant"
              style={{ animationDelay: "440ms" }}
            />
            <span
              className="eq-bar h-3.5 w-[2px] rounded-full bg-on-surface-variant"
              style={{ animationDelay: "660ms" }}
            />
          </div>

          <span className="hidden xs:inline-flex items-center rounded-sm border border-outline px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-on-surface-variant">
            {activeId}
          </span>

          <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-outline bg-surface-container text-on-surface transition-colors duration-invert-hover hover:bg-surface-inverted hover:text-on-surface-inverted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Menu className="h-4 w-4" />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="flex w-[86vw] max-w-xs flex-col justify-between overflow-y-auto border-l border-outline bg-surface p-gutter-lg"
            >
              <div className="flex flex-col gap-gutter-lg">
                <SheetHeader className="border-b border-outline pb-gutter-md pr-10">
                  <div className="flex items-center gap-2.5">
                    <Image
                      src={SITE_CONFIG.logoPath}
                      alt="Native Sound"
                      width={26}
                      height={26}
                      className="h-6 w-6 object-contain"
                    />
                    <SheetTitle className="font-display text-xl text-on-surface">
                      Native Sound
                    </SheetTitle>
                  </div>
                  <SheetDescription className="font-mono text-mono-sm uppercase text-on-surface-variant">
                    100% Offline · Local MP3 Player
                  </SheetDescription>
                </SheetHeader>

                <nav aria-label="Mobile drawer navigation" className="flex flex-col">
                  {RAIL_ITEMS.map((item, idx) => {
                    const isActive = activeId === item.id;
                    return (
                      <SheetClose asChild key={item.id}>
                        <Link
                          href={item.href}
                          aria-current={isActive ? "page" : undefined}
                          className={cn(
                            "flex flex-col gap-0.5 border-b border-outline px-gutter-sm py-3 transition-colors duration-invert-hover",
                            isActive
                              ? "bg-surface-inverted text-on-surface-inverted"
                              : "text-on-surface hover:bg-surface-container-high"
                          )}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-label text-label-sm uppercase">
                              {item.label}
                            </span>
                            <span
                              className={cn(
                                "font-mono text-mono-sm",
                                isActive
                                  ? "text-on-surface-inverted-variant"
                                  : "text-on-surface-variant"
                              )}
                            >
                              0{idx + 1}
                            </span>
                          </div>
                          <span
                            className={cn(
                              "font-body text-xs",
                              isActive
                                ? "text-on-surface-inverted-variant"
                                : "text-on-surface-variant"
                            )}
                          >
                            {item.description}
                          </span>
                        </Link>
                      </SheetClose>
                    );
                  })}
                </nav>

                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
                    On Cover Page
                  </span>
                  <div className="flex flex-col border-t border-outline">
                    {COVER_SECTION_SHORTCUTS.map((shortcut) => (
                      <SheetClose asChild key={shortcut.href}>
                        <Link
                          href={shortcut.href}
                          className="border-b border-outline py-2 font-mono text-mono-sm text-on-surface-variant transition-colors duration-invert-hover hover:text-on-surface"
                        >
                          {shortcut.label}
                        </Link>
                      </SheetClose>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-gutter-lg border-t border-outline pt-gutter-md">
                <a
                  href={SITE_CONFIG.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-between rounded border border-surface-inverted bg-surface-inverted px-gutter-md py-2.5 font-label text-label-lg text-on-surface-inverted transition-colors duration-invert-hover hover:bg-surface hover:text-on-surface"
                >
                  <span>GitHub Repository</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>
    </>
  );
}
