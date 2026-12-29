import { PageTransition } from "@/components/motion/PageTransition";
import { HeroSection } from "@/components/sections/HeroSection";
import { Mp3UnwrapShowcase } from "@/components/sections/Mp3UnwrapShowcase";
import { ThemeShowcase } from "@/components/sections/ThemeShowcase";
import { AppScreensGallery } from "@/components/sections/AppScreensGallery";
import { PlaybackShowcase } from "@/components/sections/PlaybackShowcase";
import { CreditsSection } from "@/components/sections/CreditsSection";

export default function CoverPage() {
  return (
    <PageTransition className="overflow-x-clip">
      <HeroSection />
      <Mp3UnwrapShowcase />
      <ThemeShowcase />
      <AppScreensGallery />
      <PlaybackShowcase />
      <CreditsSection />
    </PageTransition>
  );
}
