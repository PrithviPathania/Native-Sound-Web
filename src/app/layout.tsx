import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display, Source_Code_Pro } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarRail } from "@/components/layout/SidebarRail";
import { Footer } from "@/components/layout/Footer";
import { SITE_CONFIG } from "@/lib/site-config";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-playfair",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-inter",
});

const sourceCodePro = Source_Code_Pro({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: {
    default: "Native Sound — Offline Local MP3 Player for Mobile",
    template: "%s — Native Sound",
  },
  description: SITE_CONFIG.description,
  applicationName: SITE_CONFIG.name,
  keywords: [
    "Native Sound",
    "offline MP3 player",
    "local music player",
    "ad-free mobile music player",
    "React Native",
    "Expo",
    "SQLite music library",
  ],
  openGraph: {
    title: "Native Sound — Turn Your Phone Into an MP3 Player",
    description: SITE_CONFIG.description,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${sourceCodePro.variable} dark`}
    >
      <body className="min-h-[100svh] bg-surface text-on-surface font-body antialiased">
        <MotionProvider>
          <TooltipProvider delayDuration={150}>
            <div className="flex min-h-[100svh] flex-col overflow-x-clip lg:flex-row">
              <SidebarRail />
              <div className="flex min-w-0 flex-1 flex-col lg:pl-rail">
                <main className="min-w-0 flex-1">{children}</main>
                <Footer />
              </div>
            </div>
          </TooltipProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
