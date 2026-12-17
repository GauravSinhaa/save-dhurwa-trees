"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { Pause, Play, Radio } from "lucide-react";

interface TickerItem {
  id: string;
  tagEn: string;
  tagHi: string;
  tagStyle: string;
  textEn: string;
  textHi: string;
  sourceEn: string;
  sourceHi: string;
  href: string;
  external?: boolean;
}

const RANCHI_TICKER_ITEMS: TickerItem[] = [
  {
    id: "dhurwa-trees",
    tagEn: "TREES & DPR",
    tagHi: "वृक्ष एवं DPR",
    tagStyle: "bg-emerald-400 text-emerald-950",
    textEn:
      "Dhurwa Smart Road revised to 8 lanes with zero tree felling directed by RCD; revised DPR commissioned to keep ~1,600 trees inside footpaths & dividers (formal written order awaited).",
    textHi:
      "धुर्वा स्मार्ट रोड को 8 लेन में संशोधित कर एक भी पेड़ न काटने का निर्देश; ~1,600 पेड़ों को फुटपाथ व डिवाइडर में बचाने हेतु संशोधित DPR तैयार हो रही है।",
    sourceEn: "Source: IANS / Lagatar / Prabhat Khabar",
    sourceHi: "स्रोत: IANS / लगातार / प्रभात खबर",
    href: "/victory",
  },
  {
    id: "aqi-alert",
    tagEn: "AQI ALERT",
    tagHi: "प्रदूषण अलर्ट",
    tagStyle: "bg-rose-500 text-white",
    textEn:
      "Ranchi winter Air Quality (AQI) spiked near 'Severe' levels (~399) in mid-December due to thermal inversion & particulate dust — limit prolonged outdoor exertion.",
    textHi:
      "सर्दियों के कोहरे और धूल से राँची का AQI मध्य दिसम्बर में 'गंभीर' श्रेणी (~399) के करीब पहुँचा — संवेदनशील नागरिक व बच्चे सावधानी बरतें।",
    sourceEn: "Source: Times of India / IQAir",
    sourceHi: "स्रोत: टाइम्स ऑफ़ इंडिया / IQAir",
    href: "/dashboard",
  },
  {
    id: "assembly-session",
    tagEn: "ASSEMBLY",
    tagHi: "विधानसभा",
    tagStyle: "bg-amber-400 text-gray-950",
    textEn:
      "Jharkhand Legislative Assembly Winter Session underway in Dhurwa (17–23 Dec 2026) covering key state bills, public infrastructure & recruitment debates.",
    textHi:
      "धुर्वा में झारखंड विधानसभा का शीतकालीन सत्र (17–23 दिसम्बर 2026) जारी — राज्य के प्रमुख विधेयकों, विकास कार्यों व जनहित मुद्दों पर चर्चा।",
    sourceEn: "Source: Dainik Jagran",
    sourceHi: "स्रोत: दैनिक जागरण",
    href: "/news",
  },
  {
    id: "morabadi-traffic",
    tagEn: "TRAFFIC & CIVIC",
    tagHi: "यातायात सूचना",
    tagStyle: "bg-orange-400 text-gray-950",
    textEn:
      "Prohibitory orders & heavy barricading around Morabadi Ground following 17 Dec JPSC–JSSC student protest calls; commuters advised to use alternate central routes.",
    textHi:
      "17 दिसम्बर को JPSC-JSSC छात्र आंदोलन के चलते मोराबादी मैदान क्षेत्र में निषेधाज्ञा व बैरिकेडिंग; यात्रियों को वैकल्पिक मार्ग चुनने की सलाह।",
    sourceEn: "Source: The Hindu / New Indian Express",
    sourceHi: "स्रोत: द हिंदू / न्यू इंडियन एक्सप्रेस",
    href: "/news",
  },
  {
    id: "flyovers-roads",
    tagEn: "ROADS & FLYOVERS",
    tagHi: "सड़क व फ्लाईओवर",
    tagStyle: "bg-sky-400 text-slate-950",
    textEn:
      "RCD fast-tracks 1.25 km Siramtoli–Mecon–Kantatoli connecting flyover to finish by Feb 2027, sets 1-month Newari–Namkum ROB (15.2 km) target & Main/Harmu/Bariatu Rd resurfacing.",
    textHi:
      "सिरमटोली–मेकन–कांटाटोली कनेक्टिंग फ्लाईओवर फरवरी तक पूरा करने व मेन रोड, हरमू व बरियातू रोड के नवीनीकरण का पथ निर्माण विभाग ने निर्देश दिया।",
    sourceEn: "Source: Lagatar / Dainik Jagran",
    sourceHi: "स्रोत: लगातार / दैनिक जागरण",
    href: "/project",
  },
  {
    id: "weather-imd",
    tagEn: "WEATHER",
    tagHi: "मौसम",
    tagStyle: "bg-teal-300 text-teal-950",
    textEn:
      "Night temperatures dipped to ~8°C–11°C (~5°C in Kanke) with morning mist; overall 2026–27 winter forecast slightly milder due to El Niño.",
    textHi:
      "राँची मौसम: रात का तापमान ~8°C–11°C (कांके में ~5°C के करीब) व सुबह हल्का कोहरा; अल नीनो प्रभाव से इस वर्ष सर्दी अपेक्षाकृत हल्की रहने का अनुमान।",
    sourceEn: "Source: IMD Ranchi / Times of India",
    sourceHi: "स्रोत: IMD राँची / टाइम्स ऑफ़ इंडिया",
    href: "/dashboard",
  },
  {
    id: "ranchi-lifestyle-events",
    tagEn: "LIFESTYLE & OPENING SOON",
    tagHi: "राँची लाइफस्टाइल",
    tagStyle: "bg-lime-400 text-gray-950",
    textEn:
      "Nine Ponds (4.5-acre nature sanctuary with 9 ponds, yoga, café & live BBQ) opening soon in Chuttu • Winter Magic Fiesta (16–31 Dec) & Jharcraft Expo at Morabadi (22 Dec–4 Jan).",
    textHi:
      "राँची लाइफस्टाइल: चुटू में 4.5 एकड़ में 'नाइन पॉन्ड्स' (9 तालाब, योग, कैफे व BBQ) शीघ्र प्रारंभ • विंटर मैजिक फिएस्टा (16–31 दिस.) व झारक्राफ्ट एक्सपो।",
    sourceEn: "Source: Nine Ponds Chuttu / Jharcraft / NYOOOZ",
    sourceHi: "स्रोत: नाइन पॉन्ड्स चुटू / झारक्राफ्ट / NYOOOZ",
    href: "/lifestyle",
  },
];

export const RanchiNewsTicker: React.FC = () => {
  const { language } = useLanguage();
  const [paused, setPaused] = useState(false);
  const isHi = language === "hi";

  const renderFeed = (prefix: string) =>
    RANCHI_TICKER_ITEMS.map((item) => {
      const content = (
        <span className="inline-flex items-center gap-2 whitespace-nowrap text-xs text-gray-100 hover:text-amber-300 transition-colors">
          <span
            className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider shrink-0 ${item.tagStyle}`}
          >
            {isHi ? item.tagHi : item.tagEn}
          </span>
          <span className="font-medium">{isHi ? item.textHi : item.textEn}</span>
          <span className="px-2 py-0.5 rounded-full bg-white/10 border border-white/15 text-[10px] font-semibold text-emerald-300 shrink-0">
            {isHi ? item.sourceHi : item.sourceEn}
          </span>
          <span className="text-emerald-500/70 px-4 font-bold" aria-hidden="true">
            •
          </span>
        </span>
      );

      if (item.external) {
        return (
          <a
            key={`${prefix}-${item.id}`}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center focus:outline-none"
          >
            {content}
          </a>
        );
      }

      return (
        <Link
          key={`${prefix}-${item.id}`}
          href={item.href}
          className="inline-flex items-center focus:outline-none"
        >
          {content}
        </Link>
      );
    });

  return (
    <div
      className="bg-[#091c14] border-t border-emerald-500/30 text-white h-9 flex items-center overflow-hidden select-none"
      role="region"
      aria-label={isHi ? "राँची महत्वपूर्ण समाचार पट्टी" : "Ranchi Live Civic News Ticker"}
    >
      {/* Left Fixed Broadcast Badge */}
      <div className="bg-emerald-500 text-[#071911] h-full px-3 sm:px-4 flex items-center gap-1.5 shrink-0 font-black text-[11px] uppercase tracking-wider z-10 shadow-md">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-600 opacity-85" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-red-700" />
        </span>
        <Radio className="w-3.5 h-3.5 hidden sm:inline" />
        <span>{isHi ? "राँची अपडेट्स" : "RANCHI LIVE"}</span>
      </div>

      {/* Scrolling Track */}
      <div
        className="flex-1 overflow-hidden relative h-full flex items-center group"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          className={`ranchi-ticker-track flex items-center ${
            paused ? "ranchi-ticker-paused" : ""
          }`}
        >
          <div className="flex items-center shrink-0 pl-4">{renderFeed("a")}</div>
          <div className="flex items-center shrink-0 pl-4" aria-hidden="true">
            {renderFeed("b")}
          </div>
        </div>

        {/* Subtle Right & Left Edge Fade Masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-[#091c14] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-[#091c14] to-transparent" />
      </div>

      {/* Pause / Play Control */}
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        className="h-full px-2.5 sm:px-3 bg-[#0e2a1e] hover:bg-[#163d2c] text-emerald-300 border-l border-emerald-500/30 flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider shrink-0 transition-colors cursor-pointer z-10"
        title={paused ? (isHi ? "चलाएँ" : "Resume ticker") : isHi ? "रोकें" : "Pause ticker"}
        aria-label={paused ? "Resume news ticker" : "Pause news ticker"}
      >
        {paused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
        <span className="hidden md:inline">{paused ? (isHi ? "चलाएँ" : "Play") : isHi ? "रोकें" : "Pause"}</span>
      </button>
    </div>
  );
};
