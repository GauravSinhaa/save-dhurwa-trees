import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ranchi Lifestyle | Nine Ponds (Chuttu), Upcoming Events & Green Spaces",
  description:
    "Discover Nine Ponds (4.5-acre nature sanctuary with 9 ponds opening soon in Chuttu, Ranchi), Winter Magic Fiesta, Jharcraft Expo, Jagannathpur Pond upgrade, and Patratu Lake expansion.",
  openGraph: {
    title: "Ranchi Lifestyle — Nine Ponds (Chuttu) Opening Soon & City Events",
    description:
      "4.5 acres, 9 serene ponds, sunrise yoga, ghar-jaisa café, live BBQ, pondside library & upcoming Ranchi festivals.",
    url: "https://save-dhurwa-trees.vercel.app/lifestyle",
    images: ["/images/nine-ponds/hero-ponds.jpg"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nine Ponds (Chuttu) & Ranchi Lifestyle Hub",
    description:
      "Explore Nine Ponds opening soon in Chuttu, Ranchi alongside verified festivals, marathons & rejuvenated waterfronts.",
    images: ["/images/nine-ponds/hero-ponds.jpg"],
  },
};

export default function LifestyleLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
