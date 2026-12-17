"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { SocialShareBar } from "@/components/common/SocialShareBar";
import {
  Sparkles,
  Calendar,
  MapPin,
  Waves,
  Trees,
  ArrowRight,
  CheckCircle2,
  Compass,
  Ticket,
  ExternalLink,
  Phone,
  Clock,
  BookOpen,
  Music,
  Utensils,
  Sun,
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
    badgeHi: "शहरी तालाब जीर्णोद्धार",
    badgeClass: "bg-cyan-100 text-cyan-900 border-cyan-200",
    titleEn: "Ranchi Municipal Pond Restoration & Morning Walkways",
    titleHi: "राँची शहरी तालाब जीर्णोद्धार एवं मॉर्निंग वॉक ट्रैक",
    dateOrStatusEn: "Ongoing RMC Drives",
    dateOrStatusHi: "RMC द्वारा निरंतर सुधार कार्य",
    locationEn: "Bada Talab, Karamtoli, Chandwe (Ward 1), Line Tank & Argora Talab",
    locationHi: "बड़ा तालाब, करमटोली, चंदवे (वार्ड 1), लाइन टैंक व अरगोड़ा तालाब",
    summaryEn:
      "Active municipal desilting, ghat upkeep, anti-encroachment wetland protection, and morning-walk corridors upgrading Ranchi's traditional waterbodies.",
    summaryHi:
      "प्रमुख शहरी तालाबों की नियमित सफाई, घाट सुधार, अतिक्रमण-रोधी संरक्षण और मॉर्निंग वॉक कॉरिडोर का सुदृढ़ीकरण।",
    sourceEn: "Source: Prabhat Khabar / Times of India",
    sourceHi: "स्रोत: प्रभात खबर / टाइम्स ऑफ इंडिया",
    verifiedLabelEn: "Press Verified",
    verifiedLabelHi: "समाचार सत्यापित",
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

  const showNinePondsSpotlight =
    activeCategory === "all" ||
    activeCategory === "waterfronts" ||
    activeCategory === "parks";

  const ninePondsPillars = [
    {
      img: "/images/nine-ponds/wellness-yoga.jpg",
      icon: Sun,
      titleEn: "Sunrise Yoga & Trails (6:00–9:30 AM)",
      titleHi: "प्रातः योग, ध्यान व रनिंग ट्रैक (6:00–9:30 AM)",
      descEn: "Mindfulness decks, 9-pond jogging/cycling loops & pet-friendly lawns",
      descHi: "तालाब किनारे योग डेक, रनिंग/साइकिलिंग पाथ एवं पेट-फ्रेंडली लॉन",
    },
    {
      img: "/images/nine-ponds/food-bbq.jpg",
      icon: Utensils,
      titleEn: "Ghar-Jaisa Café & Live BBQ (9:30 AM–10:30 PM)",
      titleHi: "देसी स्वाद कैफे व लाइव BBQ (9:30 AM–10:30 PM)",
      descEn: "Triangle parathas, aloo bhujiya, Indian thalis, burgers & charcoal grill",
      descHi: "त्रिकोण पराठा, आलू भुजिया, देसी थाली, कैफे और संध्या लाइव बारबेक्यू",
    },
    {
      img: "/images/nine-ponds/evening-music.jpg",
      icon: Music,
      titleEn: "Acoustic Nights, Art & Train-View Edge",
      titleHi: "अकूस्टिक संगीत, कला एवं सुरक्षित ट्रेन-व्यू",
      descEn: "Unplugged evenings, sunset stargazing, camping & safe railway lookout",
      descHi: "लैंटर्न शाम, संगीत, कला कार्यशालाएँ एवं सुरक्षित रेलवे लुकआउट",
    },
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
                  ? "राँची लाइफस्टाइल • नए गंतव्य, उत्सव एवं जलस्रोत"
                  : "Ranchi Lifestyle • New Destinations, Events & Waterbodies"}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              {isHi
                ? "नाइन पॉन्ड्स (चुटू) — शीघ्र प्रारंभ, राँची के उत्सव एवं हरित स्थल"
                : "Nine Ponds (Chuttu) — Opening Soon, Upcoming Ranchi Events & Green Spaces"}
            </h2>
            <p className="text-sm text-emerald-100/90 leading-relaxed">
              {isHi
                ? "गंभीर नागरिक डैशबोर्ड्स से अलग एक समर्पित अनुभाग — चुटू में खुलने जा रहे 4.5 एकड़ 'नाइन पॉन्ड्स' नेचर सैंक्चुअरी सहित शहर के उत्सव, पर्यटन और तालाब पुनर्जीवन की सत्यापित झलक।"
                : "A dedicated Ranchi Lifestyle hub alongside our civic trackers—spotlighting Nine Ponds opening soon in Chuttu alongside city festivals, marathons, and waterfront upgrades."}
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

      {/* Content Area */}
      <div className="p-6 sm:p-8 space-y-7 bg-[#fbfaf5]/60">
        {/* FLAGSHIP SPOTLIGHT: NINE PONDS CHUTTU */}
        {showNinePondsSpotlight && (
          <div className="rounded-2xl overflow-hidden border-2 border-amber-300/80 bg-gradient-to-br from-[#0f291e] via-[#173b2c] to-[#1d4534] text-white shadow-lg">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Hero Photo Side */}
              <div className="lg:col-span-5 relative min-h-[240px] sm:min-h-[280px]">
                <img
                  src="/images/nine-ponds/hero-ponds.jpg"
                  alt="Nine Ponds Chuttu Ranchi — 4.5-acre nature sanctuary and nine calm ponds"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400 text-gray-950 text-xs font-extrabold shadow-md">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{isHi ? "नया गंतव्य • शीघ्र प्रारंभ" : "OPENING SOON IN RANCHI"}</span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3">
                  <img
                    src="/images/nine-ponds/logo-emblem.png"
                    alt="Nine Ponds Crest"
                    className="w-11 h-11 rounded-full bg-white/95 p-1 shadow-md object-contain shrink-0"
                  />
                  <div>
                    <p className="text-lg font-extrabold tracking-tight text-white leading-tight">
                      NINE PONDS — CHUTTU
                    </p>
                    <p className="text-xs text-amber-200 italic font-medium">
                      &ldquo;A Little Wild, A Lot of Life.&rdquo;
                    </p>
                  </div>
                </div>
              </div>

              {/* Details Side */}
              <div className="lg:col-span-7 p-6 sm:p-7 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-200">
                      {isHi ? "4.5 एकड़ • 9 इंटरकनेक्टेड तालाब" : "4.5 Acres • 9 Serene Ponds"}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/20 text-amber-100">
                      {isHi
                        ? "सह-संस्थापक: गौरव सिन्हा एवं पंकज पवन कच्छप"
                        : "Co-Founders: Gaurav Sinha & Pankaj Pawan Kachhap"}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-snug">
                    {isHi
                      ? "नाइन पॉन्ड्स नेचर सैंक्चुअरी एंड सोशल ग्राउंड, चुटू"
                      : "Nine Ponds — Nature Sanctuary & Social Ground, Chuttu"}
                  </h3>

                  <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
                    {isHi
                      ? "राँची रिंग रोड के पास चुटू (शहर केंद्र से ~12–14 किमी, बूटी मोड़ से ~8–10 किमी) में 4.5 एकड़ खुले हरित मैदान और 9 शांत तालाबों के बीच एक नया लाइफस्टाइल डेस्टिनेशन तैयार हो रहा है — जहाँ सुबह योग-रनिंग, दिन में ओपन-एयर लाइब्रेरी व देसी कैफे, पौधारोपण, और शाम को लाइव चारकोल BBQ व अकूस्टिक संगीत का अनुभव मिलेगा।"
                      : "Just ~12–14 km from central Ranchi off Ranchi Ring Road (~8–10 km from Booty More), this 4.5-acre nature sanctuary around nine interconnected ponds brings sunrise yoga & running trails, honest ghar-jaisa khana & live BBQ, an open-air pondside library, community tree-planting, pet-friendly lawns, and twilight acoustic gatherings."}
                  </p>

                  {/* Quick Key Meta */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs text-emerald-50">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>
                        {isHi
                          ? "चुटू (रिंग रोड के पास), राँची 835217 • मेसरा स्टेशन से ~2.8 किमी"
                          : "Chuttu (Off Ring Road), Ranchi 835217 (~2.8 km from Mesra Rly Stn)"}
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>
                        {isHi
                          ? "वेलनेस: 6:00–9:30 AM • कैफे व BBQ: 9:30 AM–10:30 PM"
                          : "Wellness: 6:00–9:30 AM • Café & BBQ: 9:30 AM–10:30 PM"}
                      </span>
                    </div>
                    <div className="flex items-start gap-2 sm:col-span-2">
                      <BookOpen className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
                      <span className="text-emerald-200">
                        {isHi
                          ? "सामुदायिक आमंत्रण: ओपन-एयर पॉन्डसाइड लाइब्रेरी हेतु पुस्तक दान करें एवं परिसर में पौधारोपण करें।"
                          : "Open Community Invite: Donate books for the Pondside Library, plant a tree on the grounds, or bring your pets."}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Experience Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {ninePondsPillars.map((pillar) => {
                    const PIcon = pillar.icon;
                    return (
                      <div
                        key={pillar.titleEn}
                        className="rounded-xl overflow-hidden bg-white/10 border border-white/15 flex flex-col"
                      >
                        <img
                          src={pillar.img}
                          alt={isHi ? pillar.titleHi : pillar.titleEn}
                          className="w-full h-24 object-cover"
                        />
                        <div className="p-2.5 space-y-1">
                          <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-200">
                            <PIcon className="w-3.5 h-3.5 shrink-0" />
                            <span className="line-clamp-1">
                              {isHi ? pillar.titleHi : pillar.titleEn}
                            </span>
                          </div>
                          <p className="text-[11px] text-emerald-100/80 leading-snug line-clamp-2">
                            {isHi ? pillar.descHi : pillar.descEn}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* CTAs */}
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <a
                    href="https://nine-ponds.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-gray-950 font-bold text-xs shadow-sm transition-colors"
                  >
                    <span>{isHi ? "Nine Ponds वेबसाइट देखें" : "Visit Nine Ponds Website"}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="https://wa.me/919738391009?text=Hi%2C%20saw%20Nine%20Ponds%20on%20Hamari%20Ranchi%20Lifestyle%20and%20would%20like%20to%20enquire%20about%20visiting!"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{isHi ? "WhatsApp / कॉल: 9738391009" : "WhatsApp / Call: +91 9738391009"}</span>
                  </a>
                  <a
                    href="https://maps.app.goo.gl/b8McvN4NMGcPGKog6"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-xs border border-white/20 transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{isHi ? "Google Maps लोकेशन" : "Google Maps Pin"}</span>
                  </a>
                </div>

                {/* Share Nine Ponds on Social Media */}
                <div className="pt-3 border-t border-white/15">
                  <SocialShareBar
                    variant="dark"
                    compact
                    url="https://save-dhurwa-trees.vercel.app/lifestyle"
                    title="Nine Ponds — A Little Wild, A Lot of Life. (Chuttu, Ranchi)"
                    text={
                      isHi
                        ? "राँची (चुटू) में शीघ्र प्रारंभ: 'नाइन पॉन्ड्स' — 4.5 एकड़, 9 शांत तालाब, प्रातः योग, देसी कैफे व लाइव BBQ (सह-संस्थापक: गौरव सिन्हा व पंकज पवन कच्छप)।"
                        : "Opening soon in Chuttu, Ranchi: Nine Ponds — 4.5 acres, 9 serene ponds, sunrise yoga, ghar-jaisa café, live charcoal BBQ & acoustic evenings (Co-founders: Gaurav Sinha & Pankaj Pawan Kachhap)."
                    }
                    labelEn="Share Nine Ponds:"
                    labelHi="शेयर करें:"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* City Events, Waterfronts & Green Spaces Grid */}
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

        {/* Share Ranchi Lifestyle Section */}
        <div className="rounded-xl bg-emerald-50/80 border border-emerald-200 p-4 sm:px-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="text-xs text-emerald-950">
            <strong className="font-bold block sm:inline sm:mr-1.5">
              {isHi ? "राँची लाइफस्टाइल साझा करें:" : "Spread the word about Ranchi's good news:"}
            </strong>
            <span className="text-emerald-800">
              {isHi
                ? "नाइन पॉन्ड्स (चुटू), विंटर मैजिक फिएस्टा व शहर के प्रमुख आयोजनों की जानकारी मित्रों व सोशल मीडिया पर भेजें।"
                : "Share Nine Ponds (Chuttu), Winter Magic Fiesta, Jharcraft Expo & waterfront updates across WhatsApp and social media."}
            </span>
          </div>
          <SocialShareBar
            variant="light"
            url="https://save-dhurwa-trees.vercel.app/lifestyle"
            title="Ranchi Lifestyle — Nine Ponds (Chuttu), Events & Green Spaces"
            text={
              isHi
                ? "राँची लाइफस्टाइल देखें: चुटू में 'नाइन पॉन्ड्स' शीघ्र प्रारंभ, विंटर मैजिक फिएस्टा, झारक्राफ्ट एक्सपो व राँची के हरित स्थल!"
                : "Check out Ranchi Lifestyle — Nine Ponds opening soon in Chuttu, Winter Magic Fiesta, Jharcraft Expo & rejuvenated waterfronts!"
            }
            labelEn="Share via:"
            labelHi="शेयर करें:"
          />
        </div>
      </div>
    </div>
  );
};
