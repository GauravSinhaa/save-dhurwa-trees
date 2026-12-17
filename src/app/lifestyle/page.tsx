"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { RanchiLifestyleSection } from "@/components/lifestyle/RanchiLifestyleSection";
import { ArrowLeft, Sparkles, Trees, Waves } from "lucide-react";

export default function RanchiLifestylePage() {
  const { language } = useLanguage();
  const isHi = language === "hi";

  return (
    <div className="min-h-screen bg-[#fbfaf5] py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1b4332] hover:text-emerald-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{isHi ? "होमपेज पर वापस जाएँ" : "Back to Portal Home"}</span>
          </Link>

          <div className="inline-flex items-center gap-2 text-xs text-gray-600 bg-white px-3 py-1 rounded-full border border-gray-200">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>
              {isHi
                ? "नागरिक व जीवनशैली खंड • सत्यापित शहर समाचार"
                : "Citizen & Lifestyle Desk • Verified Ranchi Updates"}
            </span>
          </div>
        </div>

        {/* Intro Note explaining separation from urgent civic dashboards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl border border-emerald-200 p-4 flex items-start gap-3">
            <Trees className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
            <div className="text-xs text-gray-700 leading-relaxed">
              <strong className="text-gray-900 block mb-0.5">
                {isHi ? "हरित शहर, बेहतर जीवन" : "Nine Ponds (Chuttu) & Ranchi Lifestyle"}
              </strong>
              {isHi
                ? "हमारा मानना है कि केवल समस्याएँ उठाना ही नहीं, बल्कि चुटू के आगामी 'नाइन पॉन्ड्स' जैसे प्रकृति-आधारित स्थलों, सकारात्मक आयोजनों और हरित सार्वजनिक स्थलों का उत्सव मनाना भी नागरिकों को जोड़ता है।"
                : "From upcoming nature-led destinations like Nine Ponds in Chuttu (Co-founded by Gaurav Sinha & Pankaj Pawan Kachhap) to seasonal fairs and lakefront walks, celebrating Ranchi's green spaces unites citizens constructively."}
            </div>
          </div>
          <div className="bg-white rounded-xl border border-sky-200 p-4 flex items-start gap-3">
            <Waves className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
            <div className="text-xs text-gray-700 leading-relaxed">
              <strong className="text-gray-900 block mb-0.5">
                {isHi ? "गंभीर डैशबोर्ड अलग रखे गए हैं" : "Serious Civic Trackers Stay Focused"}
              </strong>
              {isHi
                ? "वृक्ष संरक्षण डेटा, एयर क्वालिटी, और ब्लड बैंक शुल्क/उपलब्धता जैसे आवश्यक डेटा अलग समर्पित डैशबोर्ड्स में व्यवस्थित हैं।"
                : "Critical datasets—the Tree Canopy Dashboard, Blood Bank NBTC Fee Cap Audit, and Verified Victory Records—remain dedicated in their respective dashboards."}
            </div>
          </div>
        </div>

        {/* Full Lifestyle Directory */}
        <RanchiLifestyleSection compact={false} />
      </div>
    </div>
  );
}
