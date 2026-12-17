import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "leaflet/dist/leaflet.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://save-dhurwa-trees.vercel.app"),
  title: "Ranchi Civic Portal | Citizen–Governance Data & Action Hub",
  description:
    "Universal open civic data portal for Ranchi citizens and government departments — hosting dedicated dashboards for Urban Tree Canopy & Environment, Ranchi Blood Banks & Healthcare Access, GIS mapping, and verified statutory records.",
  keywords: [
    "Ranchi Civic Portal",
    "Ranchi blood banks dashboard",
    "Ranchi tree canopy dashboard",
    "Save Dhurwa Trees",
    "Jharkhand civic data hub",
    "eRaktKosh Ranchi blood availability",
    "Ranchi AQI and urban greenery",
  ],
  openGraph: {
    title: "Ranchi Civic Portal — Citizen–Governance Data & Action Hub",
    description:
      "Multi-department public dashboards for Ranchi citizens & officials: Ranchi Tree Canopy Dashboard, Ranchi Blood Bank Dashboard, GIS records, and statutory transparency.",
    images: ["/images/social_banner.jpg"],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link
          rel="stylesheet"
          href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
          integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
          crossOrigin=""
        />
      </head>
      <body className="antialiased min-h-screen flex flex-col bg-[#fbfaf5] text-[#1c2826] font-sans selection:bg-[#2d6a4f] selection:text-white">
        <LanguageProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
