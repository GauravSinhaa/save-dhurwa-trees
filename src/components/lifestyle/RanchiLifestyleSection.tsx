"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import {
  Sparkles,
  Calendar,
  MapPin,
  Waves,
  Trees,
  ArrowRight,
  CheckCircle2,
  Info,
  Compass,
  Ticket,
} from "lucide-react";

type LifestyleCategory = "all" | "events" | "waterfronts" | "parks";

interface LifestyleItem {
  id: string;
  category: Exclude<LifestyleCategory, "all">;
  badgeEn: string;
  badgeHi: string;
  badgeClass: string;
  titleEn: string;
  titleHi: string;
  dateOrStatusEn: string;
  dateOrStatusHi: string;
  locationEn: string;
  locationHi: string;
  summaryEn: string;
  summaryHi: string;
  sourceEn: string;
  sourceHi: string;
  verifiedLabelEn: string;
  verifiedLabelHi: string;
  href?: string;
}

const LIFESTYLE_ITEMS: LifestyleItem[] = [
  {
    id: "winter-magic-fiesta",
    category: "events",
    badgeEn: "Live Civic Festival",
    badgeHi: "शहर महोत्सव",
    badgeClass: "bg-amber-100 text-amber-900 border-amber-200",
    titleEn: "Winter Magic Fiesta — Ranchi",
    titleHi: "विंटर मैजिक फिएस्टा — राँची",
    dateOrStatusEn: "16 Dec – 31 Dec 2026",
    dateOrStatusHi: "16 दिसम्बर – 31 दिसम्बर 2026",
    locationEn: "Albert Ekka Chowk, Loyola Ground & Purulia Road",
    locationHi: "अल्बर्ट एक्का चौक, लोयोला ग्राउंड एवं पुरुलिया रोड",
    summaryEn:
      "District administration winter festival featuring evening decorative lighting, local cultural performances, and curated food & craft stalls across central Ranchi.",
    summaryHi:
      "राँची जिला प्रशासन द्वारा आयोजित शीतकालीन महोत्सव — आकर्षक रोशनी, सांस्कृतिक कार्यक्रम एवं स्थानीय फूड-शिल्प स्टॉल।",
    sourceEn: "Source: District Admin / NYOOOZ",
    sourceHi: "स्रोत: जिला प्रशासन / NYOOOZ",
    verifiedLabelEn: "Verified Schedule",
    verifiedLabelHi: "सत्यापित कार्यक्रम",
  },
  {
    id: "jharcraft-expo",
    category: "events",
    badgeEn: "Handloom & Craft",
    badgeHi: "हस्तशिल्प व खादी",
    badgeClass: "bg-emerald-100 text-emerald-900 border-emerald-200",
    titleEn: "Jharcraft Winter Expo 2026–27",
    titleHi: "झारक्राफ्ट विंटर एक्सपो 2026–27",
    dateOrStatusEn: "22 Dec 2026 – 4 Jan 2027",
    dateOrStatusHi: "22 दिसम्बर 2026 – 4 जनवरी 2027",
    locationEn: "Morabadi Maidan, Ranchi",
    locationHi: "मोरहाबादी मैदान, राँची",
    summaryEn:
      "Annual state artisan showcase celebrating Jharkhand's Kuchai Tussar silk, dokra craft, bamboo artistry, and direct weaver stalls in Morabadi.",
    summaryHi:
      "झारखंड के पारंपरिक तसर सिल्क, डोकरा कला, बांस शिल्प और स्थानीय बुनकरों का वार्षिक हस्तशिल्प मेला।",
    sourceEn: "Source: Jharcraft Official",
    sourceHi: "स्रोत: झारक्राफ्ट आधिकारिक",
    verifiedLabelEn: "Verified Dates",
    verifiedLabelHi: "सत्यापित तिथि",
  },
  {
    id: "ranchi-marathons-jan",
    category: "events",
    badgeEn: "Community Fitness",
    badgeHi: "स्वास्थ्य व दौड़",
    badgeClass: "bg-sky-100 text-sky-900 border-sky-200",
    titleEn: "News18 RUN Ranchi & Healthon Half Marathon",
    titleHi: "न्यूज़18 रन राँची एवं हेल्थॉन हाफ मैराथन",
    dateOrStatusEn: "17 Jan & 31 Jan 2027",
    dateOrStatusHi: "17 जनवरी एवं 31 जनवरी 2027",
    locationEn: "Morabadi Ground, Ranchi",
    locationHi: "मोरहाबादी ग्राउंड, राँची",
    summaryEn:
      "Two major January morning road-running events bringing Ranchi citizens together around green Morabadi avenues: News18 RUN (17 Jan) and Healthon Half Marathon (31 Jan).",
    summaryHi:
      "जनवरी 2027 में हरित मोरहाबादी क्षेत्र में दो बड़े सामुदायिक दौड़ आयोजन: न्यूज़18 रन (17 जन.) और हेल्थॉन हाफ मैराथन (31 जन.)।",
    sourceEn: "Source: District.in Event Listings",
    sourceHi: "स्रोत: District.in इवेंट सूची",
    verifiedLabelEn: "Verified Schedule",
    verifiedLabelHi: "सत्यापित तिथि",
  },
  {
    id: "nye-2027-evenings",
    category: "events",
    badgeEn: "Year-End Evenings",
    badgeHi: "नववर्ष संध्या",
    badgeClass: "bg-violet-100 text-violet-900 border-violet-200",
    titleEn: "New Year's Eve 2027 City Celebrations",
    titleHi: "नववर्ष स्वागत 2027 राँची आयोजन",
    dateOrStatusEn: "31 Dec 2026 Evening",
    dateOrStatusHi: "31 दिसम्बर 2026 संध्या",
    locationEn: "Main Rd (Hotel AVN Grand), Aangan Resort & Courtyard by Marriott",
    locationHi: "मेन रोड (AVN ग्रैंड), आंगन रिसॉर्ट व कोर्टयार्ड बाय मैरियट",
    summaryEn:
      "Family dinners, acoustic music, and open-air NYE events listed across Ranchi hospitality venues—check traffic advisories before heading out.",
    summaryHi:
      "शहर के प्रमुख होटलों एवं ओपन-एयर रिसॉर्ट्स में पारिवारिक नववर्ष संध्या कार्यक्रम। निकलने से पहले ट्रैफिक एडवाइजरी अवश्य देखें।",
    sourceEn: "Source: BookMyShow / AllEvents",
    sourceHi: "स्रोत: BookMyShow / AllEvents",
    verifiedLabelEn: "Verified Listings",
    verifiedLabelHi: "सत्यापित सूची",
  },
  {
    id: "jagannathpur-talab-upgrade",
    category: "waterfronts",
    badgeEn: "Pond & Night Market",
    badgeHi: "तालाब व नाइट मार्केट",
    badgeClass: "bg-teal-100 text-teal-900 border-teal-200",
    titleEn: "Jagannathpur Talab Beautification & Night Market Plan",
    titleHi: "जगन्नाथपुर तालाब सौंदर्यीकरण एवं नाइट मार्केट योजना",
    dateOrStatusEn: "Civic Redevelopment Active",
    dateOrStatusHi: "सौंदर्यीकरण व विकास कार्य प्रगति पर",
    locationEn: "Jagannathpur / Dhurwa Sector, Ranchi",
    locationHi: "जगन्नाथपुर / धुर्वा क्षेत्र, राँची",
    summaryEn:
      "Landscaped waterfront promenade, perimeter lighting, parking zones, and a planned 60-shop night market aimed at turning the tank precinct into a clean evening hub.",
    summaryHi:
      "तालाब के चारों ओर लैंडस्केपिंग, रोशनी, पार्किंग तथा 60 दुकानों वाले नाइट मार्केट के रूप में स्वच्छ संध्या स्थल का विकास।",
    sourceEn: "Source: Dainik Jagran Civic Report",
    sourceHi: "स्रोत: दैनिक जागरण रिपोर्ट",
    verifiedLabelEn: "Press Verified",
    verifiedLabelHi: "समाचार सत्यापित",
  },
  {
    id: "rmc-urban-ponds",
    category: "waterfronts",
    badgeEn: "AMRUT 2.0 & RMC Ponds",
    badgeHi: "तालाब जीर्णोद्धार",
    badgeClass: "bg-cyan-100 text-cyan-900 border-cyan-200",
    titleEn: "Ranchi Urban Pond Rejuvenation & Walking Tracks",
    titleHi: "राँची शहरी तालाब जीर्णोद्धार एवं मॉर्निंग वॉक ट्रैक",
    dateOrStatusEn: "Phased RMC Drives (Pending Full List)",
    dateOrStatusHi: "चरणबद्ध RMC कार्य (पूर्ण सूची प्रतीक्षित)",
    locationEn: "Bada Talab, Karamtoli, Chandwe (Ward 1), Line Tank & Argora Talab",
    locationHi: "बड़ा तालाब, करमटोली, चंदवे (वार्ड 1), लाइन टैंक व अरगोड़ा तालाब",
    summaryEn:
      "Ongoing municipal desilting, ghat repair, anti-encroachment wetland protection, and morning-walk pathways. Specific '9 upcoming ponds' municipal opening list awaits official RMC Gazette/tender publication.",
    summaryHi:
      "नियमित गाद निकासी, घाट सुधार व मॉर्निंग वॉक पाथवे। '9 नए/पुनर्विकसित तालाबों के उद्घाटन' की आधिकारिक वार्ड सूची व तिथि RMC अधिसूचना जारी होने पर यहाँ जोड़ी जाएगी।",
    sourceEn: "Source: Prabhat Khabar / Times of India / AMRUT 2.0",
    sourceHi: "स्रोत: प्रभात खबर / टाइम्स ऑफ इंडिया / AMRUT 2.0",
    verifiedLabelEn: "Partially Verified — See Note",
    verifiedLabelHi: "आंशिक सत्यापित — नीचे देखें",
  },
  {
    id: "patratu-lake-expansion",
    category: "parks",
    badgeEn: "Weekend Getaway",
    badgeHi: "सप्ताहांत पर्यटन",
    badgeClass: "bg-emerald-100 text-emerald-900 border-emerald-200",
    titleEn: "Patratu Lake Resort 25-Acre JTDC Expansion",
    titleHi: "पतरातू लेक रिसॉर्ट 25-एकड़ विस्तार योजना",
    dateOrStatusEn: "Major Tourism Upgrade Plan",
    dateOrStatusHi: "प्रमुख पर्यटन विस्तार योजना",
    locationEn: "Patratu Valley & Dam (~40 km from Ranchi)",
    locationHi: "पतरातू घाटी व डैम (राँची से ~40 किमी)",
    summaryEn:
      "JTDC expansion blueprint around Patratu Reservoir adding a planned 17-acre water park zone, lake-facing cottages, and boating/water-sport leisure infrastructure.",
    summaryHi:
      "JTDC द्वारा 25 एकड़ में विस्तार योजना — लेक-फेसिंग कॉटेज, वाटर स्पोर्ट्स और 17 एकड़ वाटर पार्क जोन प्रस्तावित।",
    sourceEn: "Source: Times of India / JTDC",
    sourceHi: "स्रोत: टाइम्स ऑफ इंडिया / JTDC",
    verifiedLabelEn: "Press Verified",
    verifiedLabelHi: "समाचार सत्यापित",
  },
  {
    id: "kanke-rock-birsa-parks",
    category: "parks",
    badgeEn: "Green & Nature Spaces",
    badgeHi: "हरित व प्रकृति स्थल",
    badgeClass: "bg-lime-100 text-lime-900 border-lime-200",
    titleEn: "Kanke Dam Waterfront, Rock Garden & Birsa Bio Park",
    titleHi: "कांके डैम, रॉक गार्डन एवं बिरसा जैविक उद्यान",
    dateOrStatusEn: "Open Daily for Visitors",
    dateOrStatusHi: "दैनिक भ्रमण हेतु खुला",
    locationEn: "Kanke Road & Ormanjhi Green Belt",
    locationHi: "कांके रोड व ओरमांझी हरित क्षेत्र",
    summaryEn:
      "Established winter picnic, birding, and sunset promenade spots demonstrating how clean waterbodies and mature urban tree cover elevate quality of life in Ranchi.",
    summaryHi:
      "शहर के लोकप्रिय हरित व जल-तट स्थल — जो दर्शाते हैं कि स्वच्छ तालाब और परिपक्व वृक्ष राँची के जीवन-स्तर को कैसे संवारते हैं।",
    sourceEn: "Source: Jharkhand Tourism / Forest Dept",
    sourceHi: "स्रोत: झारखंड पर्यटन / वन विभाग",
    verifiedLabelEn: "Open Now",
    verifiedLabelHi: "वर्तमान में खुला",
  },
];

interface RanchiLifestyleSectionProps {
  compact?: boolean;
}

export const RanchiLifestyleSection: React.FC<RanchiLifestyleSectionProps> = ({
  compact = false,
}) => {
  const { language } = useLanguage();
  const isHi = language === "hi";
  const [activeCategory, setActiveCategory] = useState<LifestyleCategory>("all");

  const filteredItems = useMemo(() => {
    const base =
      activeCategory === "all"
        ? LIFESTYLE_ITEMS
        : LIFESTYLE_ITEMS.filter((item) => item.category === activeCategory);
    return compact && activeCategory === "all" ? base.slice(0, 6) : base;
  }, [activeCategory, compact]);

  const filterTabs: {
    id: LifestyleCategory;
    labelEn: string;
    labelHi: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: "all", labelEn: "All Highlights", labelHi: "सभी अपडेट्स", icon: Compass },
    { id: "events", labelEn: "Events & Fairs", labelHi: "मेले व कार्यक्रम", icon: Ticket },
    { id: "waterfronts", labelEn: "Waterfronts & Ponds", labelHi: "तालाब व झीलें", icon: Waves },
    { id: "parks", labelEn: "Parks & Getaways", labelHi: "पार्क व पर्यटन", icon: Trees },
  ];

  return (
    <div className="bg-white rounded-2xl border border-emerald-200/80 shadow-sm overflow-hidden">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#123524] via-[#1b4332] to-[#1e4d3b] text-white px-6 py-7 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-300/35 text-amber-200 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {isHi
                  ? "राँची लाइफस्टाइल • उत्सव, हरित स्थल एवं जलस्रोत"
                  : "Ranchi Lifestyle • Positive Events, Green Spaces & Waterbodies"}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              {isHi
                ? "राँची के आगामी उत्सव, नए पर्यटन स्थल एवं तालाब पुनर्जीवन"
                : "Upcoming Ranchi Events, Waterfronts & Rejuvenated Green Spaces"}
            </h2>
            <p className="text-sm text-emerald-100/90 leading-relaxed">
              {isHi
                ? "गंभीर नागरिक डैशबोर्ड्स से अलग एक समर्पित अनुभाग — जहाँ शहर के सकारात्मक मेले, सप्ताहांत पर्यटन, और तालाब-पार्क सुधार से जुड़ी सत्यापित खबरें मिलेंगी।"
                : "A dedicated lifestyle hub alongside our civic data dashboards—highlighting verified city festivals, winter marathons, lakefront upgrades, and urban pond restoration."}
            </p>
          </div>

          {compact && (
            <Link
              href="/lifestyle"
              className="inline-flex items-center gap-2 self-start lg:self-center px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-gray-950 font-bold text-xs sm:text-sm shadow-md transition-colors shrink-0"
            >
              <span>{isHi ? "पूर्ण लाइफस्टाइल पेज देखें" : "Explore Full Lifestyle Hub"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        {/* Category Filter Pills */}
        <div className="mt-5 flex flex-wrap gap-2">
          {filterTabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  active
                    ? "bg-white text-[#1b4332] shadow-sm"
                    : "bg-white/10 hover:bg-white/20 text-emerald-100 border border-white/15"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{isHi ? tab.labelHi : tab.labelEn}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Cards Grid */}
      <div className="p-6 sm:p-8 space-y-6 bg-[#fbfaf5]/60">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between bg-white rounded-xl border border-gray-200/90 p-5 shadow-xs hover:shadow-md hover:border-emerald-300 transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${item.badgeClass}`}
                  >
                    {isHi ? item.badgeHi : item.badgeEn}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>{isHi ? item.verifiedLabelHi : item.verifiedLabelEn}</span>
                  </span>
                </div>

                <h3 className="text-base font-bold text-gray-900 leading-snug">
                  {isHi ? item.titleHi : item.titleEn}
                </h3>

                <div className="space-y-1.5 text-xs text-gray-600">
                  <div className="flex items-center gap-1.5 font-semibold text-[#1b4332]">
                    <Calendar className="w-3.5 h-3.5 shrink-0 text-amber-600" />
                    <span>{isHi ? item.dateOrStatusHi : item.dateOrStatusEn}</span>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <MapPin className="w-3.5 h-3.5 shrink-0 text-emerald-600 mt-0.5" />
                    <span>{isHi ? item.locationHi : item.locationEn}</span>
                  </div>
                </div>

                <p className="text-xs text-gray-600 leading-relaxed">
                  {isHi ? item.summaryHi : item.summaryEn}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-500 font-medium">
                <span>{isHi ? item.sourceHi : item.sourceEn}</span>
              </div>
            </article>
          ))}
        </div>

        {/* Transparent Verification Note on "9 Ponds Opening Soon" */}
        <div className="rounded-xl bg-sky-50/90 border border-sky-200 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs sm:text-sm text-sky-950">
              <p className="font-bold">
                {isHi
                  ? "RMC तालाब उद्घाटन ('9 तालाब खुलने वाले हैं') — सत्यापन स्थिति"
                  : "Municipal Pond Openings Tracker ('9 Ponds Opening Soon') — Verification Note"}
              </p>
              <p className="text-xs text-sky-900/90 leading-relaxed">
                {isHi
                  ? "हम इस पोर्टल पर केवल सत्यापित सरकारी अधिसूचना या विश्वसनीय प्रेस स्रोतों से पुष्ट जानकारी ही प्रकाशित करते हैं। राँची के प्रमुख तालाबों (बड़ा तालाब, करमटोली, जगन्नाथपुर, चंदवे वार्ड 1, लाइन टैंक आदि) का पुनर्विकास सक्रिय है, किंतु विशेष रूप से '9 तालाबों के एक साथ उद्घाटन' की आधिकारिक वार्ड-वार सूची अभी सार्वजनिक रिकॉर्ड में उपलब्ध नहीं है। यदि आपके पास संबंधित RMC/अखबारी सूचना या वार्ड विवरण है, तो कृपया साझा करें ताकि हम सभी 9 तालाबों के सटीक नाम और उद्घाटन तिथि यहाँ जोड़ सकें।"
                  : "To keep this portal strictly accurate, we only publish pond lists backed by official RMC/Government notifications or press sources. Rejuvenation drives at Bada Talab, Karamtoli, Jagannathpur, Chandwe Ward 1, Line Tank & Argora Talab are verified, while a standalone municipal press release naming a specific '9 ponds opening soon' batch is not yet publicly indexed. Know the exact 9 ponds or official notice? Share the ward/locality details so we can verify and publish every name cleanly."}
              </p>
            </div>
          </div>
          <Link
            href="/report"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-xs font-bold shrink-0 self-start sm:self-center transition-colors"
          >
            <span>{isHi ? "वार्ड/तालाब विवरण भेजें" : "Submit Ward Notice"}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};
