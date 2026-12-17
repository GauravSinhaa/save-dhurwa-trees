import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ranchi Blood Bank & Component Dashboard | Ranchi Civic Portal",
  description:
    "Verified directory of licensed government, Red Cross, charitable, and private blood banks in Ranchi with component availability (PRBC, Platelets, FFP), NBTC 2022 ceiling processing fees, and live e-RaktKosh links.",
  openGraph: {
    title: "Ranchi Blood Bank & Component Access Dashboard | Ranchi Civic Portal",
    description:
      "Locate licensed blood centres across Ranchi, check NBTC statutory fee ceilings & free Thalassemia/Sickle-Cell rights, and verify stock directly on e-RaktKosh.",
    url: "https://save-dhurwa-trees.vercel.app/blood-bank",
    type: "website",
  },
};

export default function BloodBankLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
