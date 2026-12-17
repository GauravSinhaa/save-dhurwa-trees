"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { Heart, ArrowRight, Camera, ShieldCheck } from "lucide-react";

export const GrassrootsSpotlight: React.FC = () => {
  const { language } = useLanguage();

  const civicHighlights = [
    {
      id: "reel-1",
      href: "/victory",
      badge: language === "hi" ? "नागरिक संरक्षण" : "Civic Action",
      titleEn: "Raksha Sutra & Heritage Canopy Care in Dhurwa",
      titleHi: "धुर्वा के पुराने पेड़ों का संरक्षण एवं नागरिक भागीदारी",
      descEn:
        "Residents and researchers documenting heritage Banyan and Sal avenues along the 8.209 km Dhurwa corridor.",
      descHi:
        "धुर्वा के 8.209 किमी मार्ग पर स्थित पुराने साल और बरगद के पेड़ों का जमीनी सर्वेक्षण एवं संरक्षण।",
      tags: ["#SaveDhurwaTrees", "#RanchiGreens"],
      metric: "Field Survey",
      thumbnail: "/images/citizen_movement.jpg",
    },
    {
      id: "reel-2",
      href: "/dashboard",
      badge: language === "hi" ? "डेटा दस्तावेज़ीकरण" : "Empirical Data",
      titleEn: "The Living Green Lung of Ranchi: Canopy & AQI Telemetry",
      titleHi: "रांची का फेफड़ा: हरियाली एवं वायु गुणवत्ता का डेटा विश्लेषण",
      descEn:
        "Integrating CPCB AQI trends, FSI canopy cover data, CAMPA survival audits, and bird habitat records into one transparent portal.",
      descHi:
        "CPCB वायु गुणवत्ता, वन सर्वेक्षण (FSI), CAMPA ऑडिट और पक्षी आवास डेटा का वैज्ञानिक संकलन।",
      tags: ["#RanchiCivicPortal", "#OpenData"],
      metric: "Verified Dossier",
      thumbnail: "/images/corridor_aerial.jpg",
    },
    {
      id: "reel-3",
      href: "/documents",
      badge: language === "hi" ? "प्रशासनिक संवाद" : "Policy Dialogue",
      titleEn: "Constructive Representations to State Authorities",
      titleHi: "राज्य प्रशासन को साक्ष्य-आधारित नागरिक ज्ञापन",
      descEn:
        "Independent technical representations supporting balanced infrastructure and zero-felling alignment designs in Ranchi.",
      descHi:
        "विकास के साथ-साथ पेड़ों को सुरक्षित रखने हेतु तकनीकी व संवैधानिक सुझाव।",
      tags: ["#CivicDialogue", "#SustainableRanchi"],
      metric: "Policy Record",
      thumbnail: "/images/field_survey.jpg",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-[#1b4332] text-white rounded-3xl p-6 sm:p-10 shadow-lg border border-[#2d6a4f]/50 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2d6a4f] text-amber-300 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4 text-amber-300" />
            <span>
              {language === "hi"
                ? "स्वतंत्र नागरिक डेटा एवं शोध पहल"
                : "Independent Citizen Data & Research Initiative"}
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
            {language === "hi"
              ? "राँची के नागरिकों के लिए साक्ष्य-आधारित मंच"
              : "Independent Research & Civic Action for Ranchi"}
          </h2>

          <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">
            {language === "hi"
              ? "यह पोर्टल नागरिकों द्वारा स्वतंत्र रूप से तैयार किया गया एक डेटा-आधारित जन-मंच है—जिसका उद्देश्य धुर्वा की हरियाली के संरक्षण से लेकर लाइव ब्लड बैंक उपलब्धता जैसी बुनियादी नागरिक सेवाओं को पारदर्शी रूप से एक स्थान पर लाना है।"
              : "Built independently as an open civic data and research initiative, this portal unites verified environmental telemetry, field surveys, and real-time public service dashboards so citizens and authorities can work from the same facts."}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs shadow-md transition-colors"
            >
              <span>{language === "hi" ? "ट्री डैशबोर्ड देखें" : "Explore Tree Dashboard"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/blood-bank"
              className="inline-flex items-center gap-2 px-4 py-2 bg-rose-700 hover:bg-rose-600 text-white font-bold rounded-xl text-xs shadow-md transition-colors"
            >
              <span>{language === "hi" ? "लाइव ब्लड बैंक देखें" : "Live Blood Banks"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Featured Citizen Action Photo */}
        <div className="lg:col-span-5 relative">
          <div className="relative rounded-2xl overflow-hidden border border-[#52b788]/40 shadow-2xl">
            <img
              src="/images/citizen_movement.jpg"
              alt="Citizens documenting and protecting heritage trees along Dhurwa road in Ranchi"
              className="w-full h-72 object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex flex-col justify-end p-4">
              <span className="text-[11px] font-bold text-amber-300">
                {language === "hi"
                  ? "विवेकानंद चौक व धुर्वा क्षेत्र में नागरिक वृक्ष संरक्षण"
                  : "Field Documentation at Vivekanand Chowk, Dhurwa"}
              </span>
              <p className="text-[10px] text-gray-300">
                {language === "hi"
                  ? "शांतिपूर्ण एवं साक्ष्य-आधारित नागरिक पहल, राँची, झारखंड"
                  : "Peaceful, evidence-led civic documentation in Ranchi, Jharkhand"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Field & Policy Highlight Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {civicHighlights.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
          >
            <div className="relative h-48 bg-gray-100 overflow-hidden">
              <img
                src={item.thumbnail}
                alt={item.titleEn}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3 bg-black/75 backdrop-blur-sm text-white px-2.5 py-1 rounded-full text-[10px] font-bold flex items-center gap-1.5">
                <Camera className="w-3 h-3 text-emerald-400" />
                <span>{item.badge}</span>
              </div>
              <div className="absolute bottom-3 right-3 bg-emerald-900/80 backdrop-blur-sm text-emerald-200 px-2 py-0.5 rounded text-[10px] font-semibold">
                {item.metric}
              </div>
            </div>

            <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <h3 className="font-bold text-sm text-gray-900 leading-snug group-hover:text-emerald-800 transition-colors">
                  {language === "hi" ? item.titleHi : item.titleEn}
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {language === "hi" ? item.descHi : item.descEn}
                </p>
              </div>

              <div className="pt-2 border-t border-gray-100 space-y-2">
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-mono font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1 text-xs text-emerald-800 hover:text-emerald-950 font-semibold pt-1"
                >
                  <span>{language === "hi" ? "विवरण देखें" : "Explore Section"}</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Community Action Quote */}
      <div className="p-4 bg-[#fbfaf5] rounded-2xl border border-[#e2dfd4] text-xs text-gray-700 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Heart className="w-4 h-4 text-emerald-700 shrink-0" />
          <span>
            <strong>
              {language === "hi"
                ? "नागरिक सहभागिता का संदेश:"
                : "Citizen Participation:"}
            </strong>{" "}
            {language === "hi"
              ? "राँची की हरियाली, सड़क, जल या जन-स्वास्थ्य डेटा साझा करने के लिए सीधे पोर्टल पर जुड़ें।"
              : "Contribute verified local field data or civic feedback directly through Ranchi Civic Portal."}
          </span>
        </div>

        <Link
          href="/get-involved"
          className="text-emerald-800 hover:underline font-semibold text-xs shrink-0"
        >
          {language === "hi" ? "संपर्क / जुड़ें →" : "Connect & Contribute →"}
        </Link>
      </div>
    </div>
  );
};
