import type { Metadata } from "next";
import { AppGuideTabs } from "@/components/sections/AppGuideTabs";

export const metadata: Metadata = {
  title: "App Guide — Screen-by-Screen Controls & Queue Gestures",
  description:
    "Complete interactive reference for Native Sound's Library, Local MP3 Import, Player Modal, Up Next Queue drag/swipe gestures, MiniPlayer, Liked Songs, and offline behaviors.",
};

export default function GuidePage() {
  return <AppGuideTabs />;
}
