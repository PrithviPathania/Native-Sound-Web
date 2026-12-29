import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/PageTransition";
import { DownloadCards } from "@/components/sections/DownloadCards";
import { HowItWorks } from "@/components/sections/HowItWorks";

export const metadata: Metadata = {
  title: "Get Native Sound — Download & Build from Source",
  description:
    "Turn the phone in your pocket into a dedicated, ad-free MP3 player. Follow iOS App Store and Google Play release status or build Native Sound from GitHub source today.",
};

export default function DownloadPage() {
  return (
    <PageTransition className="overflow-x-clip">
      <DownloadCards />
      <HowItWorks />
    </PageTransition>
  );
}
