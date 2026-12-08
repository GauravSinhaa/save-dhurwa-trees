import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Victory Milestone: Zero Trees Will Be Cut in Dhurwa | Save Dhurwa Trees",
  description:
    "Verified 8 Dec 2026 Directive: Jharkhand Road Construction Department ordered that NOT a single tree will be cut along the 8.209 km Dhurwa smart road corridor — trees will be preserved inside footpaths and road dividers.",
  openGraph: {
    title: "Zero Trees Will Be Cut: How Ranchi Protected the Dhurwa Canopy",
    description:
      "Verified 8 Dec 2026 Milestone: Jharkhand RCD Principal Secretary directed engineers to preserve all trees inside footpaths and dividers along the 8.209 km Dhurwa smart road corridor.",
    url: "https://save-dhurwa-trees.vercel.app/victory",
    siteName: "Save Dhurwa Trees",
    type: "article",
    images: [
      {
        url: "https://save-dhurwa-trees.vercel.app/images/victory-og.jpg",
        width: 1200,
        height: 630,
        alt: "Zero Trees Will Be Cut — Verified Civic Milestone (8 Dec 2026)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zero Trees Will Be Cut: Dhurwa Smart Road Milestone (8 Dec 2026)",
    description:
      "When data, dialogue, and stewardship converged: zero tree felling ordered along the 8.209 km Dhurwa smart road corridor in Ranchi.",
    images: ["https://save-dhurwa-trees.vercel.app/images/victory-og.jpg"],
  },
};

export default function VictoryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
