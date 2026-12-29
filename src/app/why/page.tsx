import type { Metadata } from "next";
import { WhyPageContent } from "@/components/sections/WhyPageContent";

export const metadata: Metadata = {
  title: "Why Native Sound — Replace Your Pocket MP3 Player",
  description:
    "Don't buy a separate MP3 player—you already carry one. Compare Native Sound on your phone against standalone MP3 hardware and cloud streaming apps.",
};

export default function WhyPage() {
  return <WhyPageContent />;
}
