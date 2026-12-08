"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import {
  Trees,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  ArrowRight,
  Copy,
  Check,
  Award,
  BarChart3,
  FileText,
  Compass,
  Bird,
  Users,
  Clock,
  Sparkles,
  BookOpen,
  Share2,
} from "lucide-react";

export default function VictoryPage() {
  const { language } = useLanguage();
  const [copiedStatement, setCopiedStatement] = useState(false);

  const isHi = language === "hi";

  const shareableStatement = `Progress in urban governance doesn't always look like a confrontation — sometimes, it looks like a design correction backed by science.

In a review at Project Bhawan on 8 December 2026, Jharkhand's Road Construction Department Principal Secretary Sunil Kumar directed that NOT a single tree will be felled along the 8.209 km Dhurwa–Naya Sarai smart road corridor, instructing engineers to incorporate existing roadside trees into footpaths and road dividers instead.

Cities do not have to liquidate decades-old ecological capital to build modern infrastructure. We continue tracking the revised DPR and formal tender corrigendum to verify on-ground execution.

Verified Milestone & Official Records:
https://save-dhurwa-trees.vercel.app/victory`;

  const whatsappShareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareableStatement)}`;

  const handleCopyStatement = () => {
    navigator.clipboard.writeText(shareableStatement);
    setCopiedStatement(true);
    setTimeout(() => setCopiedStatement(false), 2500);
  };

  const milestones = [
    {
      phase: isHi ? "चरण 1 • फ़रवरी 2026" : "Phase 1 • February 2026",
      title: isHi
        ? "टेंडर समीक्षा एवं पारदर्शिता की मांग"
        : "Tender Audit & Identification of the Canopy Corridor",
      desc: isHi
        ? "SHAJ टेंडर (2026_SHAJ_111047_1) के सामने आने के बाद नागरिकों और शोधकर्ताओं ने विवेकानंद स्कूल मोड़ से नया सराय रिंग रोड तक 8.209 किमी मार्ग में पेड़ों की संख्या, तने की परिधि (GBH) और GPS मानचित्रण शुरू किया।"
        : "Following SHAJ Tender 2026_SHAJ_111047_1 (8.209 km corridor), citizens and independent researchers initiated GPS tree mapping, trunk-girth documentation, and public calls for transparent environmental disclosure.",
      tag: isHi ? "डेटा संकलन" : "Empirical Documentation",
    },
    {
      phase: isHi ? "चरण 2 • मार्च – नवंबर 2026" : "Phase 2 • March – November 2026",
      title: isHi
        ? "वैज्ञानिक साक्ष्य डॉसियर एवं शांतिपूर्ण जन-संवाद"
        : "Statutory Evidence Dossier & Lawful Civic Mobilization",
      desc: isHi
        ? "CPCB के AQI आँकड़ों (118 से 196), FSI वन रिपोर्ट, CAMPA पौधरोपण उत्तरजीविता ऑडिट (16% जीवित) और eBird की 38 पक्षी प्रजातियों का दस्तावेज़ीकरण तैयार किया गया। @hamari.ranchi सहित युवाओं की शांतिपूर्ण पहल और 750+ नागरिकों के हस्ताक्षरों ने इस मुद्दे को मजबूती दी।"
        : "Citizens synthesized CPCB air quality telemetry (AQI 118 → 196), FSI canopy contraction data, CAMPA sapling survival audits (16% survival), and eBird avian records (38 species at risk) into a verifiable Evidence Dossier, backed by grassroots awareness (@hamari.ranchi) and 750+ petition signatories.",
      tag: isHi ? "नागरिक सहभागिता" : "Civic Evidence & Consensus",
    },
    {
      phase: isHi ? "चरण 3 • 8 दिसम्बर 2026" : "Phase 3 • 8 December 2026",
      title: isHi
        ? "प्रोजेक्ट भवन समीक्षा में ऐतिहासिक निर्देश: एक भी पेड़ नहीं कटेगा"
        : "Turning Point at Project Bhawan: 'Not a Single Tree Will Be Cut'",
      desc: isHi
        ? "मंगलवार, 8 दिसम्बर 2026 को प्रोजेक्ट भवन में राज्य स्तरीय समीक्षा बैठक के दौरान पथ निर्माण विभाग (RCD) के प्रधान सचिव सुनील कुमार ने अभियंताओं को स्पष्ट निर्देश दिया कि धुर्वा स्मार्ट रोड के लिए एक भी पेड़ नहीं काटा जाएगा — सभी पेड़ों को फुटपाथ और रोड डिवाइडर में समायोजित किया जाएगा।"
        : "During a state-level review meeting at Project Bhawan on 8 December 2026, Road Construction Department Principal Secretary Sunil Kumar explicitly directed engineers that NOT a single tree will be cut along the 8.209 km Dhurwa smart road, ordering trees to be preserved within footpaths and road dividers instead.",
      tag: isHi ? "आधिकारिक निर्देश" : "Verified Policy Breakthrough",
      highlight: true,
    },
    {
      phase: isHi ? "चरण 4 • वर्तमान एवं आगे" : "Phase 4 • Ongoing Vigilance",
      title: isHi
        ? "संशोधित DPR एवं जमीनी क्रियान्वयन की नागरिक निगरानी"
        : "Institutional Follow-Through: Revised DPR & Corrigendum Verification",
      desc: isHi
        ? "यह जीत संवाद और विज्ञान की शुरुआत है। एक जिम्मेदार नागरिक समुदाय के रूप में हम तब तक पारदर्शी निगरानी जारी रखेंगे जब तक संशोधित डीपीआर (DPR) और औपचारिक टेंडर शुद्धिपत्र सार्वजनिक रूप से उपलब्ध न हो जाएँ।"
        : "True stewardship continues beyond headlines. Citizens now monitor constructively for the formal public release of the revised Detailed Project Report (DPR), amended cross-section drawings, and SHAJ tender corrigendum ensuring on-ground compliance.",
      tag: isHi ? "सतत निगरानी" : "Accountability & Verification",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Hero Banner */}
      <section className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#0d2319] via-[#1b4332] to-[#0f2f21] text-white p-8 sm:p-14 border-2 border-emerald-400/50 shadow-2xl">
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-emerald-400/15 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-amber-400/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-400/20 border border-emerald-400/50 text-emerald-200 text-xs font-bold uppercase tracking-wider">
            <Award className="w-4 h-4 text-amber-300" />
            <span>
              {isHi
                ? "नागरिक उपलब्धि • 8 दिसम्बर 2026"
                : "Verified Civic Milestone • 8 December 2026"}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.15]">
            {isHi
              ? "तथ्य, संवाद और विज्ञान की जीत: धुर्वा रोड पर एक भी पेड़ नहीं कटेगा"
              : "When Data, Dialogue, and Stewardship Converged: Zero Trees Will Be Cut"}
          </h1>

          <p className="text-sm sm:text-lg text-emerald-100/90 leading-relaxed max-w-3xl">
            {isHi
              ? "राँची के नागरिकों, शोधकर्ताओं और प्रशासनिक संवेदनशीलता के संयुक्त प्रयास से यह सिद्ध हुआ कि आधुनिक सड़क विकास और विरासत वृक्षों का संरक्षण एक साथ संभव है।"
              : "What Ranchi achieved along the 8.209 km Dhurwa smart road corridor proves that civic patience, empirical evidence, and an administration willing to refine design can preserve living urban ecology without halting modern transit."}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <a
              href="https://lagatar.in/ranchi-1600-trees-will-not-be-cut-down-for-smart-road-they-will-instead-be-incorporated-into-footpaths-and-dividers"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#1b4332] hover:bg-emerald-50 font-extrabold text-xs sm:text-sm transition-all shadow-lg"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              <span>{isHi ? "आधिकारिक समाचार रिपोर्ट देखें" : "Verify Official News Report"}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <a
              href={whatsappShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-gray-950 font-extrabold text-xs sm:text-sm transition-all shadow-lg"
            >
              <Share2 className="w-4 h-4 text-gray-950" />
              <span>{isHi ? "व्हाट्सएप पर शेयर करें" : "Share on WhatsApp"}</span>
            </a>

            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-700/80 hover:bg-emerald-600 text-white font-bold text-xs sm:text-sm border border-emerald-400/40 transition-all"
            >
              <BarChart3 className="w-4 h-4 text-emerald-200" />
              <span>{isHi ? "राँची ट्री डैशबोर्ड देखें" : "Explore Ranchi Tree Dashboard"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4 Stat Cards: What Was Protected */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white rounded-2xl border border-[#e2dfd4] p-5 shadow-sm space-y-1.5">
          <div className="flex items-center justify-between text-emerald-800">
            <span className="text-[11px] font-bold uppercase tracking-wider">
              {isHi ? "सुरक्षित कॉरिडोर" : "Corridor Preserved"}
            </span>
            <Compass className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-[#1b4332]">8.209 km</div>
          <p className="text-xs text-gray-600">
            {isHi
              ? "विवेकानंद स्कूल मोड़ से हाईकोर्ट होते हुए नया सराय रिंग रोड"
              : "Vivekananda School More via High Court to Naya Sarai Ring Road"}
          </p>
        </div>

        <div className="bg-emerald-50/70 rounded-2xl border-2 border-emerald-300 p-5 shadow-sm space-y-1.5">
          <div className="flex items-center justify-between text-emerald-900">
            <span className="text-[11px] font-bold uppercase tracking-wider">
              {isHi ? "बचाए गए वृक्ष" : "Trees Spared Felling"}
            </span>
            <Trees className="w-4 h-4 text-emerald-700" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-emerald-800">1,600 – 7,000</div>
          <p className="text-xs text-emerald-900/80">
            {isHi
              ? "परियोजना प्रावधान के ~1,600 व व्यापक कॉरिडोर के ~7,000 पेड़"
              : "~1,600 in project scope (~7,000 wider corridor); incorporated in dividers"}
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#e2dfd4] p-5 shadow-sm space-y-1.5">
          <div className="flex items-center justify-between text-amber-800">
            <span className="text-[11px] font-bold uppercase tracking-wider">
              {isHi ? "नागरिक समर्थन" : "Civic Consensus"}
            </span>
            <Users className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-gray-900">750+</div>
          <p className="text-xs text-gray-600">
            {isHi
              ? "याचिका हस्ताक्षर, जमीनी ट्री मैपिंग और शांतिपूर्ण संवाद"
              : "Verified petition signatures, field census & constructive outreach"}
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#e2dfd4] p-5 shadow-sm space-y-1.5">
          <div className="flex items-center justify-between text-rose-800">
            <span className="text-[11px] font-bold uppercase tracking-wider">
              {isHi ? "संरक्षित जैव-विविधता" : "Avian Habitat Spared"}
            </span>
            <Bird className="w-4 h-4 text-rose-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-gray-900">38 Species</div>
          <p className="text-xs text-gray-600">
            {isHi
              ? "धनेश (हॉर्नबिल), उल्लू और बसंता जैसे कोटर-निवासी पक्षियों का आवास"
              : "Cavity-nesting Hornbills, Owlets & Barbets relying on 40+ yr trunks"}
          </p>
        </div>
      </section>

      {/* Intellectual Reflection & Callout Block */}
      <section className="bg-[#fbfaf5] rounded-3xl border border-[#e2dfd4] p-6 sm:p-10 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 pb-4">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-[#1b4332]" />
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#1b4332]">
              {isHi
                ? "यह उपलब्धि क्यों मायने रखती है: विकास बनाम प्रकृति के मिथक का अंत"
                : "Why This Milestone Matters: Moving Beyond a False Choice"}
            </h2>
          </div>

          <button
            onClick={handleCopyStatement}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1b4332] hover:bg-[#2d6a4f] text-white text-xs font-bold transition-colors self-start sm:self-auto shrink-0 shadow-sm"
          >
            {copiedStatement ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-300" />
                <span>{isHi ? "बयान कॉपी हो गया" : "Statement Copied"}</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>{isHi ? "बयान कॉपी करें" : "Copy Shareable Statement"}</span>
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs sm:text-sm text-gray-700 leading-relaxed">
          <div className="bg-white p-5 rounded-2xl border border-gray-200 space-y-2">
            <h3 className="font-bold text-gray-900 text-sm flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span>{isHi ? "1. शून्य-योग सोच से बाहर" : "1. Rejecting Zero-Sum Planning"}</span>
            </h3>
            <p>
              {isHi
                ? "शहरी प्रगति का अर्थ विरासत पारिस्थितिकी को मिटाना नहीं है। धुर्वा का निर्णय दर्शाता है कि स्मार्ट रोड और 50 साल पुराने छायादार वृक्ष फुटपाथ और डिवाइडर डिज़ाइन के साथ सह-अस्तित्व में रह सकते हैं।"
                : "Modern cities do not have to liquidate half-century-old ecological infrastructure to build 21st-century transit. Retaining roadside trees inside dividers and footpaths proves mobility and canopy coexist."}
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-gray-200 space-y-2">
            <h3 className="font-bold text-gray-900 text-sm flex items-center gap-1.5">
              <BarChart3 className="w-4 h-4 text-emerald-600" />
              <span>{isHi ? "2. आँकड़ों की ताकत" : "2. Evidence Over Emotion"}</span>
            </h3>
            <p>
              {isHi
                ? "CPCB वायु गुणवत्ता आँकड़ों, CAMPA की 16% पौध उत्तरजीविता ऑडिट और eBird अभिलेखों ने स्पष्ट किया कि कागजी पौधरोपण पुराने पेड़ों का विकल्प नहीं है — और तथ्यात्मक तर्क ने नीतिगत सुधार की राह खोली।"
                : "Ground-truthed CPCB AQI curves, CAMPA's 16% sapling survival records, and eBird habitat checklists replaced emotion with measurable policy evidence — inviting constructive technical course correction."}
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-gray-200 space-y-2">
            <h3 className="font-bold text-gray-900 text-sm flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>{isHi ? "3. संवेदनशील प्रशासनिक संवाद" : "3. Institutional Responsiveness"}</span>
            </h3>
            <p>
              {isHi
                ? "यह जीत किसी व्यक्ति या विभाग के विरुद्ध नहीं, बल्कि राँची के भविष्य की साझा जीत है — जहाँ नागरिक सरोकारों को प्रोजेक्ट भवन की समीक्षा बैठक में ठोस इंजीनियरिंग निर्देश का रूप मिला।"
                : "This outcome belongs equally to persistent civic researchers and an administration willing to adapt its engineering brief. When dialogue stays factual, both governance and citizens win."}
            </p>
          </div>
        </div>
      </section>

      {/* Chronological Journey */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
              {isHi ? "संवाद की यात्रा" : "The Arc of Civic Stewardship"}
            </span>
            <h2 className="text-2xl font-extrabold text-[#1b4332]">
              {isHi ? "संघर्ष से समाधान तक: 4 प्रमुख चरण" : "From Concern to Design Correction: 4 Key Stages"}
            </h2>
          </div>
          <Link
            href="/news"
            className="text-xs font-bold text-emerald-800 hover:underline inline-flex items-center gap-1"
          >
            <span>{isHi ? "पूर्ण समाचार समयरेखा देखें" : "Full News Timeline"}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {milestones.map((m, i) => (
            <div
              key={i}
              className={`rounded-3xl p-6 border shadow-sm space-y-2.5 ${
                m.highlight
                  ? "bg-emerald-50 border-2 border-emerald-400 shadow-md"
                  : "bg-white border-gray-200"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono font-bold text-gray-500 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-emerald-700" />
                  {m.phase}
                </span>
                <span
                  className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                    m.highlight
                      ? "bg-emerald-700 text-white"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {m.tag}
                </span>
              </div>
              <h3 className="text-base font-extrabold text-gray-900">{m.title}</h3>
              <p className="text-xs text-gray-700 leading-relaxed">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Verified Sources & Next Steps */}
      <section className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 shadow-sm space-y-5">
        <h2 className="text-lg font-extrabold text-[#1b4332] flex items-center gap-2">
          <FileText className="w-5 h-5 text-emerald-700" />
          <span>
            {isHi
              ? "सत्यापित समाचार स्रोत एवं आगे की पारदर्शी निगरानी"
              : "Verified Media Records & Continuing Transparency"}
          </span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <a
            href="https://lagatar.in/ranchi-1600-trees-will-not-be-cut-down-for-smart-road-they-will-instead-be-incorporated-into-footpaths-and-dividers"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-2xl bg-emerald-50/60 hover:bg-emerald-50 border border-emerald-200 transition-colors flex flex-col justify-between gap-2"
          >
            <div className="space-y-1">
              <span className="font-bold text-emerald-900 block">Lagatar (8 Dec 2026)</span>
              <span className="text-gray-600 line-clamp-2">
                स्मार्ट रोड के लिए नहीं कटेंगे 1600 पेड़, फुटपाथ और डिवाइडर में होंगे शामिल
              </span>
            </div>
            <span className="text-emerald-700 font-bold inline-flex items-center gap-1">
              Read Article <ExternalLink className="w-3 h-3" />
            </span>
          </a>

          <a
            href="https://www.prabhatkhabar.com/state/jharkhand/ranchi/no-trees-cut-for-ranchi-smart-road-project-official-orders-protection"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-2xl bg-emerald-50/60 hover:bg-emerald-50 border border-emerald-200 transition-colors flex flex-col justify-between gap-2"
          >
            <div className="space-y-1">
              <span className="font-bold text-emerald-900 block">Prabhat Khabar (8 Dec 2026)</span>
              <span className="text-gray-600 line-clamp-2">
                Official directive ordering zero tree felling &amp; footpath/divider integration
              </span>
            </div>
            <span className="text-emerald-700 font-bold inline-flex items-center gap-1">
              Read Article <ExternalLink className="w-3 h-3" />
            </span>
          </a>

          <a
            href="https://kashishnews.com/news/ranchi-me-siramtoli-canecting-flyover-february-tak-hofga-pura-smart-road-nirman-me-sk-bhi-ped-nahi-katega-804930"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-2xl bg-emerald-50/60 hover:bg-emerald-50 border border-emerald-200 transition-colors flex flex-col justify-between gap-2"
          >
            <div className="space-y-1">
              <span className="font-bold text-emerald-900 block">Kashish News (8 Dec 2026)</span>
              <span className="text-gray-600 line-clamp-2">
                स्मार्ट रोड निर्माण में एक भी पेड़ नहीं कटेगा — प्रधान सचिव निर्देश
              </span>
            </div>
            <span className="text-emerald-700 font-bold inline-flex items-center gap-1">
              Read Article <ExternalLink className="w-3 h-3" />
            </span>
          </a>
        </div>

        <div className="pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3 text-xs">
          <span className="text-gray-600">
            {isHi
              ? "स्रोत सत्यापन और जमीनी वृक्ष डेटा के लिए हमारे खुले पोर्टल देखें:"
              : "Explore our verified statutory evidence & citywide tree monitoring tools:"}
          </span>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/project"
              className="px-3.5 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold transition-colors"
            >
              Project Registry
            </Link>
            <Link
              href="/map"
              className="px-3.5 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold transition-colors"
            >
              GIS Tree Map
            </Link>
            <a
              href="/documents/Save_Ranchi_Trees_Official_Evidence_Dossier.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-xl bg-[#1b4332] hover:bg-[#2d6a4f] text-white font-bold transition-colors"
            >
              Evidence Dossier (.PDF)
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
