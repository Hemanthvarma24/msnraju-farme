import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileStickyBar from "@/components/MobileStickyBar";
import { ScrollProgressBar } from "@/components/Scroll3DAnimations";
import SplashScreen from "@/components/SplashScreen";
import {
  ScrollFloatingParticles,
  FloatingHarvestCompanion,
} from "@/components/ScrollAnimationEffects";

export const metadata: Metadata = {
  title: "MSN Farms | Pasture-Raised Country Chicken & Fresh Eggs in Hyderabad",
  description:
    "Experience 100% natural, antibiotic-free poultry, pasture-raised country chicken, and farm-fresh desi eggs delivered daily across Hyderabad directly from MSN Farms.",
  keywords: [
    "msn farms",
    "msn poultry farm",
    "poultry farm hyderabad",
    "free range chicken",
    "desi eggs hyderabad",
    "pasture raised poultry",
    "antibiotic free chicken",
    "kadaknath chicken",
    "fresh farm eggs delivery",
  ],
  authors: [{ name: "MSN Farms" }],
  openGraph: {
    title: "MSN Farms | Pasture-Raised Poultry & Farm-Fresh Eggs",
    description: "Pure, natural goodness delivered daily from our Telangana farm to your family table.",
    url: "https://msnfarms.com",
    siteName: "MSN Farms",
    locale: "en_IN",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0e2417",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <SplashScreen />
        <ScrollProgressBar />
        <ScrollFloatingParticles />
        <Header />
        {children}
        <Footer />
        <FloatingHarvestCompanion />
        <MobileStickyBar />
      </body>
    </html>
  );
}
