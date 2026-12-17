"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import bloodBankData from "@/data/ranchi-blood-banks.json";
import { downloadCsv } from "@/lib/csvExport";
import { BloodBankInteractiveMap } from "@/components/blood-bank/BloodBankInteractiveMap";
import type { BloodBankRecord } from "@/components/blood-bank/BloodBankMapInner";
import {
  Droplets,
  Phone,
  MapPin,
  ExternalLink,
  AlertTriangle,
  ShieldCheck,
  Search,
  Download,
  Clock,
  CheckCircle2,
  HeartPulse,
  ArrowLeft,
  X,
} from "lucide-react";

type TabId = "directory" | "map" | "rates" | "audit";

export default function RanchiBloodBankDashboardPage() {
  const { language } = useLanguage();
  const isHi = language === "hi";

  const centres: BloodBankRecord[] = bloodBankData.centres;
  const nbtcCaps = bloodBankData.nbtc_fee_caps;

  const [activeTab, setActiveTab] = useState<TabId>("directory");
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("ALL");
  const [hoursFilter, setHoursFilter] = useState<string>("ALL");
  const [componentFilter, setComponentFilter] = useState<string>("ALL");
  const [showSamplePreview, setShowSamplePreview] = useState(false);
  const [selectedMapId, setSelectedMapId] = useState<string>(centres[0].id);
  const [modalCentre, setModalCentre] = useState<BloodBankRecord | null>(null);

  const verifiedDateLabel = bloodBankData.metadata.last_updated;

  const filteredCentres = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return centres.filter((c) => {
      if (categoryFilter !== "ALL" && c.category !== categoryFilter) return false;
      if (q) {
        const hay = `${c.name_en} ${c.name_hi} ${c.area} ${c.address}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (hoursFilter === "24x7" && !c.open_24x7) return false;
      if (hoursFilter === "DAY" && c.open_24x7) return false;
      if (componentFilter === "FreeThal" && !c.free_thalassemia) return false;
      if (
        componentFilter !== "ALL" &&
        componentFilter !== "FreeThal" &&
        !c.components.some((cp) => cp.toLowerCase().includes(componentFilter.toLowerCase()))
      ) {
        return false;
      }
      return true;
    });
  }, [centres, searchQuery, categoryFilter, hoursFilter, componentFilter]);

  const handleExportCsv = () => {
    downloadCsv(
      "ranchi_licensed_blood_banks_directory",
      [
        "Centre ID",
        "Blood Bank Name",
        "Category",
        "Locality",
        "Address",
        "Primary Phone",
        "All Phones",
        "Components Supported",
        "24x7 Open",
        "Free Thalassemia / Sickle Cell",
        "Verification Note",
      ],
      centres.map((c) => [
        c.id,
        c.name_en,
        c.category,
        c.area,
        c.address,
        c.phones[0],
        c.phones.join(" | "),
        c.components.join(" | "),
        c.open_24x7 ? "Yes" : "Day Hours",
        c.free_thalassemia ? "Yes" : "As per NBTC rules",
        "Verify live units on eraktkosh.mohfw.gov.in or call desk before travelling",
      ])
    );
  };

  const getDeskStatusMeta = (open24x7: boolean) => {
    if (open24x7) {
      return {
        dot: "bg-emerald-500",
        text: "text-emerald-800 bg-emerald-50 border-emerald-200",
        label: isHi ? "24×7 आपातकालीन डेस्क" : "24×7 Emergency Desk",
      };
    }
    return {
      dot: "bg-amber-500",
      text: "text-amber-900 bg-amber-50 border-amber-200",
      label: isHi ? "दैनिक समय • पहले कॉल करें" : "Day Hours • Call First",
    };
  };

  const getCategoryBadge = (cat: string) => {
    if (cat === "GOVT") {
      return {
        label: isHi ? "सरकारी / PSU" : "Government / PSU",
        cls: "bg-emerald-100 text-emerald-900 border-emerald-300",
      };
    }
    if (cat === "CHARITABLE") {
      return {
        label: isHi ? "धर्मार्थ / रेड क्रॉस" : "Charitable / Red Cross",
        cls: "bg-amber-100 text-amber-900 border-amber-300",
      };
    }
    return {
      label: isHi ? "निजी अस्पताल" : "Private Hospital",
      cls: "bg-rose-100 text-rose-900 border-rose-300",
    };
  };

  const govtCharitableCount = centres.filter(
    (c) => c.category === "GOVT" || c.category === "CHARITABLE"
  ).length;
  const componentBankCount = centres.filter((c) => c.components.includes("PRBC")).length;

  return (
    <div className="min-h-screen bg-[#fbfaf5] text-[#1c2826] pb-20 space-y-10">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#2b0912] via-[#4a1020] to-[#1f0b12] text-white pt-10 pb-14 px-4 sm:px-6 lg:px-8 border-b border-rose-900/50">
        <div className="max-w-7xl mx-auto space-y-6 relative z-10">
          {/* Breadcrumb & Quick Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-rose-100 font-semibold transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{isHi ? "नागरिक पोर्टल होम" : "Ranchi Civic Portal Home"}</span>
              </Link>
              <span className="text-rose-300/60">•</span>
              <span className="px-3 py-1 rounded-full bg-rose-500/20 border border-rose-400/40 text-rose-200 font-bold uppercase tracking-wider text-[11px]">
                {isHi ? "स्वास्थ्य एवं आपातकालीन विभाग" : "Department of Health & Emergency Services"}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={handleExportCsv}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/20 transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-rose-300" />
                <span>{isHi ? "निर्देशिका डाउनलोड (CSV)" : "Download Directory (CSV)"}</span>
              </button>
              <a
                href="https://eraktkosh.mohfw.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-extrabold shadow-lg transition-colors"
              >
                <span>{isHi ? "लाइव e-RaktKosh पोर्टल" : "Live e-RaktKosh Stock"}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Title & Description */}
          <div className="max-w-4xl space-y-3">
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              {isHi
                ? "राँची ब्लड बैंक एवं रक्त-घटक उपलब्धता डैशबोर्ड"
                : "Ranchi Blood Bank & Component Access Dashboard"}
            </h1>
            <p className="text-sm sm:text-base text-rose-100/90 leading-relaxed max-w-3xl">
              {isHi
                ? "राँची के सरकारी, रेड क्रॉस, धर्मार्थ और निजी ब्लड बैंकों के पते, सीधी फोन हेल्पलाइन, रक्त-घटक (PRBC, प्लेटलेट्स, FFP) सुविधा, और NBTC की वैधानिक शुल्क सीमा एक ही स्थान पर।"
                : "Verified directory of licensed blood banks across Ranchi (RIMS, Sadar, IRCS, Seva Sadan, and hospital centres), searchable by blood component, NBTC 2022 processing fee caps, and free Thalassemia / Sickle-Cell rights."}
            </p>
          </div>

          {/* Safety & Live Data Disclaimer */}
          <div className="bg-amber-950/60 border border-amber-400/50 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-amber-100">
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                <strong>{isHi ? "आपातकालीन सत्यापन सूचना:" : "Emergency Verification Notice:"}</strong>{" "}
                {isHi
                  ? `पते, फ़ोन नंबर, लाइसेंस प्राप्त रक्त-घटक और NBTC 2022 शुल्क सीमा आधिकारिक/सार्वजनिक अभिलेखों से सत्यापित हैं (निर्देशिका सत्यापन: ${verifiedDateLabel})। किसी भ्रम से बचने के लिए यहाँ अनुमानित स्टॉक संख्याएँ नहीं दिखाई गई हैं—अस्पताल जाने से पहले सीधे फ़ोन करें या e-RaktKosh पर लाइव यूनिट जाँचें।`
                  : `Addresses, helpline numbers, licensed blood components, and NBTC 2022 fee ceilings are verified public records (Directory verified: ${verifiedDateLabel}). Real-time bag inventory changes hourly and is intentionally not simulated on citizen cards—always call the desk or verify live units on e-RaktKosh before travelling.`}
              </p>
            </div>
          </div>

          {/* 4 KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-1">
            <div className="bg-white/10 border border-white/15 rounded-2xl p-4 space-y-1 backdrop-blur-sm">
              <span className="text-[11px] font-bold uppercase tracking-wider text-rose-200 block">
                {isHi ? "कुल पंजीकृत केंद्र" : "Licensed Centres Mapped"}
              </span>
              <span className="text-3xl font-black text-white">{centres.length}</span>
              <span className="text-[11px] text-rose-200/80 block">
                {isHi ? "सरकारी, रेड क्रॉस व निजी" : "Govt, Red Cross, Trust & Private"}
              </span>
            </div>

            <div className="bg-white/10 border border-white/15 rounded-2xl p-4 space-y-1 backdrop-blur-sm">
              <span className="text-[11px] font-bold uppercase tracking-wider text-rose-200 block">
                {isHi ? "घटक पृथक्करण केंद्र" : "Component Separation"}
              </span>
              <span className="text-3xl font-black text-amber-300">{componentBankCount}</span>
              <span className="text-[11px] text-rose-200/80 block">
                {isHi ? "PRBC, FFP व प्लेटलेट्स" : "Centres with PRBC / FFP / RDP"}
              </span>
            </div>

            <div className="bg-white/10 border border-white/15 rounded-2xl p-4 space-y-1 backdrop-blur-sm">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-300 block">
                {isHi ? "सरकारी व धर्मार्थ केंद्र" : "Govt & Charitable"}
              </span>
              <span className="text-3xl font-black text-emerald-300">{govtCharitableCount}</span>
              <span className="text-[11px] text-emerald-100/80 block">
                {isHi ? "निःशुल्क थैलेसीमिया सुविधा" : "Free Thalassemia / Sickle Cell"}
              </span>
            </div>

            <div className="bg-white/10 border border-white/15 rounded-2xl p-4 space-y-1 backdrop-blur-sm">
              <span className="text-[11px] font-bold uppercase tracking-wider text-rose-200 block">
                {isHi ? "NBTC सरकारी शुल्क सीमा" : "NBTC Govt Fee Cap"}
              </span>
              <span className="text-3xl font-black text-white">₹1,100</span>
              <span className="text-[11px] text-rose-200/80 block">
                {isHi ? "निजी सीमा ₹1,550 (WB/PRBC)" : "Private max ₹1,550 (WB/PRBC)"}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Workspace */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {[
            {
              id: "directory" as TabId,
              label: isHi ? "निर्देशिका व रक्त खोजें" : "Directory & Component Finder",
              icon: Droplets,
            },
            {
              id: "map" as TabId,
              label: isHi ? "इंटरैक्टिव राँची GIS मैप" : "Interactive Ranchi GIS Map",
              icon: MapPin,
            },
            {
              id: "rates" as TabId,
              label: isHi ? "NBTC शुल्क सीमा व अधिकार" : "NBTC Fee Caps & Rights",
              icon: ShieldCheck,
            },
            {
              id: "audit" as TabId,
              label: isHi ? "e-RaktKosh लाइव सिंक व हेल्पलाइन" : "e-RaktKosh Live Sync & Helplines",
              icon: HeartPulse,
            },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold border transition-all shrink-0 ${
                  active
                    ? "bg-[#4a1020] text-white border-[#4a1020] shadow-md"
                    : "bg-white text-gray-700 border-gray-200 hover:bg-rose-50"
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? "text-rose-300" : "text-rose-700"}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: DIRECTORY */}
        {activeTab === "directory" && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl border border-gray-200 p-5 shadow-sm space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-gray-600 mb-1">
                    {isHi ? "नाम या क्षेत्र खोजें" : "Search Centre or Locality"}
                  </label>
                  <div className="relative">
                    <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="RIMS, Sadar, Dhurwa, Lalpur..."
                      className="w-full pl-9 pr-3 py-2 rounded-xl bg-gray-50 border border-gray-300 text-xs focus:ring-2 focus:ring-rose-600 focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-600 mb-1">
                    {isHi ? "श्रेणी चुनें" : "Centre Category"}
                  </label>
                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-300 text-xs focus:ring-2 focus:ring-rose-600"
                  >
                    <option value="ALL">All Categories</option>
                    <option value="GOVT">Government / PSU / Defence</option>
                    <option value="CHARITABLE">Charitable / Red Cross</option>
                    <option value="PRIVATE">Private Hospital</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-600 mb-1">
                    {isHi ? "संचालन समय / उपलब्धता" : "Operating Hours"}
                  </label>
                  <select
                    value={hoursFilter}
                    onChange={(e) => setHoursFilter(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-300 text-xs focus:ring-2 focus:ring-rose-600"
                  >
                    <option value="ALL">{isHi ? "सभी समय" : "All Operating Hours"}</option>
                    <option value="24x7">{isHi ? "केवल 24×7 आपातकालीन डेस्क" : "24×7 Emergency Desk Only"}</option>
                    <option value="DAY">{isHi ? "दिन के कार्य घंटे (पहले कॉल करें)" : "Day Hours Only (Call First)"}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-600 mb-1">
                    {isHi ? "आवश्यक घटक" : "Component / Policy"}
                  </label>
                  <select
                    value={componentFilter}
                    onChange={(e) => setComponentFilter(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-300 text-xs focus:ring-2 focus:ring-rose-600"
                  >
                    <option value="ALL">Any Component / Whole Blood</option>
                    <option value="PRBC">Packed Red Blood Cells (PRBC)</option>
                    <option value="Platelets">Platelets (RDP / SDP)</option>
                    <option value="FFP">Fresh Frozen Plasma (FFP)</option>
                    <option value="FreeThal">Free Thalassemia / Sickle Cell</option>
                  </select>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-600">
                <span className="font-bold text-gray-900">
                  {isHi
                    ? `${centres.length} में से ${filteredCentres.length} ब्लड केंद्र प्रदर्शित`
                    : `Showing ${filteredCentres.length} of ${centres.length} Licensed Ranchi Blood Centres`}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] text-gray-500">
                  <Clock className="w-3.5 h-3.5 text-emerald-700" />
                  <span>
                    {isHi
                      ? `सत्यापित निर्देशिका (${verifiedDateLabel}) • लाइव यूनिट जानने के लिए कॉल करें या e-RaktKosh देखें`
                      : `Directory Verified (${verifiedDateLabel}) • Call Desk or Check e-RaktKosh for Live Units`}
                  </span>
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {filteredCentres.map((c) => {
                const cat = getCategoryBadge(c.category);
                const desk = getDeskStatusMeta(c.open_24x7);
                return (
                  <div
                    key={c.id}
                    className="bg-white rounded-3xl border border-gray-200 p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${cat.cls}`}
                        >
                          {cat.label}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${desk.text}`}
                        >
                          <span className={`w-2 h-2 rounded-full ${desk.dot}`}></span>
                          {desk.label}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-base font-extrabold text-gray-900 leading-snug">
                          {isHi ? c.name_hi : c.name_en}
                        </h3>
                        <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                          <span>
                            {c.area} • {c.open_24x7 ? "24×7" : "Day Hours"}
                          </span>
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {c.components.map((cp) => (
                          <span
                            key={cp}
                            className="px-2 py-0.5 rounded-lg bg-gray-100 text-gray-800 text-[11px] font-medium"
                          >
                            {cp}
                          </span>
                        ))}
                        {c.free_thalassemia && (
                          <span className="px-2 py-0.5 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-bold">
                            Free Thalassemia
                          </span>
                        )}
                      </div>

                      <div className="rounded-2xl bg-gray-50 border border-gray-200/80 p-3 space-y-1.5 text-[11px] text-gray-600">
                        <p className="leading-snug text-gray-700 font-medium">{c.address}</p>
                        <p className="text-[11px] text-rose-800 font-semibold">
                          {isHi
                            ? "लाइव रक्त यूनिट (बैग) हर घंटे बदलती हैं — जाने से पहले कॉल करें।"
                            : "Live bag counts change hourly — call desk or check e-RaktKosh for current units."}
                        </p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <a
                        href={`tel:${c.phones[0]}`}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-700 hover:bg-rose-800 text-white font-bold shadow-sm transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>Call {c.phones[0]}</span>
                      </a>
                      <button
                        onClick={() => setModalCentre(c)}
                        className="px-3 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold transition-colors"
                      >
                        Details &amp; Map →
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: INTERACTIVE GIS MAP */}
        {activeTab === "map" && (
          <BloodBankInteractiveMap
            centres={centres}
            selectedId={selectedMapId}
            onSelect={setSelectedMapId}
            language={language}
          />
        )}

        {/* TAB 3: NBTC STATUTORY FEE CAPS */}
        {activeTab === "rates" && (
          <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 shadow-sm space-y-6">
            <div className="space-y-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-rose-700 bg-rose-50 px-3 py-1 rounded-full border border-rose-200">
                NBTC Circular F.No. IM 11012/07/2022/NBTC (14 June 2022)
              </span>
              <h2 className="text-2xl font-extrabold text-gray-900 pt-1">
                {isHi
                  ? "सरकारी एवं निजी ब्लड बैंक वैधानिक प्रोसेसिंग शुल्क सीमा"
                  : "Maximum Government & Private Processing Charge Ceilings"}
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-3xl">
                Human blood cannot legally be bought or sold in India. Licensed blood centres may only charge regulated processing fees up to NBTC ceilings covering mandatory infectious disease screening, grouping, cross-matching, and sterile storage.
              </p>
            </div>

            <div className="overflow-x-auto border border-gray-200 rounded-2xl">
              <table className="w-full text-left text-xs border-collapse min-w-[540px]">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200 text-gray-800">
                    <th className="p-3.5 font-bold">Blood / Component</th>
                    <th className="p-3.5 font-bold">Government Blood Centres (Max)</th>
                    <th className="p-3.5 font-bold">Private / Charitable Centres (Max)</th>
                    <th className="p-3.5 font-bold">Thalassemia / Hemophilia / Sickle Cell</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {nbtcCaps.map((row) => (
                    <tr key={row.component} className="hover:bg-gray-50/70">
                      <td className="p-3.5 font-bold text-gray-900">{row.component}</td>
                      <td className="p-3.5 font-mono font-bold text-emerald-700">
                        ₹{row.govt_cap_inr.toLocaleString()}
                      </td>
                      <td className="p-3.5 font-mono font-bold text-gray-900">
                        ₹{row.private_cap_inr.toLocaleString()}
                      </td>
                      <td className="p-3.5 font-bold text-emerald-800">
                        {row.thalassemia_policy}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 space-y-1.5">
                <h3 className="font-bold text-emerald-950 flex items-center gap-1.5 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                  <span>Mandatory Free Provision Rights</span>
                </h3>
                <p className="text-emerald-900/90 leading-relaxed">
                  Under NBTC 2022 directives, patients diagnosed with <strong>Thalassemia</strong>,{" "}
                  <strong>Hemophilia</strong>, or <strong>Sickle Cell Anemia</strong> are entitled to free blood components without replacement donor mandates.
                </p>
              </div>
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 space-y-1.5">
                <h3 className="font-bold text-amber-950 flex items-center gap-1.5 text-sm">
                  <AlertTriangle className="w-4 h-4 text-amber-700" />
                  <span>Anti-Tout &amp; Receipt Safeguard</span>
                </h3>
                <p className="text-amber-900/90 leading-relaxed">
                  Always collect a printed/stamped receipt displaying the bag unit number and itemized NBTC processing charge. Report middlemen or overcharging near hospital gates to the RIMS Medical Superintendent, Sadar Civil Surgeon, or JSACS.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: LIVE SYNC PROPOSAL & HELPLINES */}
        {activeTab === "audit" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm space-y-4">
              <div className="space-y-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-rose-700">
                  {isHi ? "नागरिक–प्रशासन सुधार प्रस्ताव" : "Governance & Citizen Data Proposal"}
                </span>
                <h2 className="text-lg font-extrabold text-gray-900">
                  {isHi
                    ? "रक्त यूनिट (बैग) विवरण और लाइव e-RaktKosh एकीकरण"
                    : "Understanding Blood Unit Counts & Live e-RaktKosh Sync"}
                </h2>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {isHi
                    ? "ब्लड बैंकों में दिखने वाले अंक (जैसे A+: 7 यूनिट) उस ब्लड ग्रुप के उपलब्ध जाँच किए गए रक्त बैग (1 यूनिट ≈ 350–450 मिली) दर्शाते हैं—जो Whole Blood, PRBC या प्लेटलेट्स के रूप में अलग-अलग होते हैं।"
                    : "When viewing blood bank availability (for example, A+: 7 units), each number represents the count of tested blood bags (1 unit ≈ 350–450 ml) currently available for that group and specific component (Whole Blood, PRBC, Platelets, or FFP)."}
                </p>
              </div>

              <div className="rounded-2xl bg-rose-50/70 border border-rose-200 p-4 space-y-2 text-xs text-rose-950">
                <div className="font-bold">
                  {isHi
                    ? "राँची के 11 केंद्रों के लिए प्रस्तावित लाइव सिंक मानक:"
                    : "Proposed Live Sync Standard for Ranchi's 11 Licensed Centres:"}
                </div>
                <ul className="space-y-1.5 text-rose-900/90 list-disc pl-4">
                  <li>
                    <strong>{isHi ? "≤ 2 घंटे:" : "≤ 2 hours:"}</strong>{" "}
                    {isHi
                      ? "रीयल-टाइम e-RaktKosh अपडेट (हरा संकेत)"
                      : "Freshly synchronized on e-RaktKosh (Green status)"}
                  </li>
                  <li>
                    <strong>{isHi ? "2–12 घंटे:" : "2–12 hours:"}</strong>{" "}
                    {isHi
                      ? "मध्यम अंतराल — जाने से पहले फ़ोन पुष्टि आवश्यक"
                      : "Moderate lag — desk phone confirmation required"}
                  </li>
                  <li>
                    <strong>{isHi ? "> 12 घंटे:" : "> 12 hours:"}</strong>{" "}
                    {isHi
                      ? "पुराना डेटा चेतावनी — JSACS दैनिक रिपोर्टिंग अनुपालन हेतु"
                      : "Stale alert — flagged for daily JSACS / Civil Surgeon compliance"}
                  </li>
                </ul>
              </div>

              <div className="pt-1 space-y-3">
                <button
                  onClick={() => setShowSamplePreview((prev) => !prev)}
                  className="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-900 text-xs font-bold border border-gray-200 transition-colors"
                >
                  {showSamplePreview
                    ? isHi
                      ? "नमूना लेआउट छुपाएँ"
                      : "Hide Sample Live-Feed Layout"
                    : isHi
                    ? "प्रस्तावित लाइव यूनिट लेआउट (नमूना देखें)"
                    : "Preview Proposed Live-Feed Layout (Sample Only)"}
                </button>

                {showSamplePreview && (
                  <div className="rounded-2xl border border-dashed border-amber-400 bg-amber-50/60 p-4 space-y-3 text-xs">
                    <div className="font-bold text-amber-950">
                      {isHi
                        ? "⚠️ केवल लेआउट नमूना (वास्तविक अस्पताल स्टॉक नहीं):"
                        : "⚠️ Sample Layout Only — Not Live Hospital Inventory:"}
                    </div>
                    <p className="text-[11px] text-amber-900">
                      {isHi
                        ? "सरकारी API जुड़ने पर प्रत्येक केंद्र के कार्ड में घटक के अनुसार उपलब्ध बैग की संख्या इस प्रकार दिखेगी:"
                        : "Once connected to an official JSACS / e-RaktKosh API feed, each centre will show verified bag counts per component with exact timestamps:"}
                    </p>
                    <div className="space-y-2.5">
                      {centres.slice(0, 2).map((c) => (
                        <div key={c.id} className="bg-white rounded-xl border border-amber-200 p-3 space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-bold text-gray-900 truncate">{c.name_en}</span>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900">
                              Sample Sync Timestamp
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {Object.entries(c.demo_stock).map(([grp, cnt]) => (
                              <span
                                key={grp}
                                className="px-2 py-0.5 rounded-lg border border-gray-200 bg-gray-50 text-[11px] font-mono text-gray-800"
                              >
                                <strong>{grp}</strong>: {cnt} {cnt === 1 ? "unit" : "units"}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm space-y-4">
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                  Direct Statutory Portals &amp; Camp Coordination
                </span>
                <h2 className="text-lg font-extrabold text-gray-900">
                  Voluntary Donation &amp; Grievance Routing
                </h2>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Organized voluntary camps across Ranchi RWAs, colleges, and offices help reduce acute emergency pressure on RIMS and Sadar Hospital.
                </p>
              </div>

              <div className="space-y-3 text-xs">
                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="font-bold text-gray-900">e-RaktKosh Live Portal (MoHFW)</div>
                    <div className="text-gray-600">Select State: Jharkhand → District: Ranchi</div>
                  </div>
                  <a
                    href="https://eraktkosh.mohfw.gov.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-xl bg-rose-700 text-white font-bold inline-flex items-center gap-1.5 shrink-0"
                  >
                    <span>Open e-RaktKosh</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="font-bold text-gray-900">Jharkhand State AIDS Control Society (JSACS)</div>
                    <div className="text-gray-600">Blood safety compliance, licensing &amp; voluntary camps</div>
                  </div>
                  <a
                    href="https://jsacs.org.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-xl bg-white border border-gray-300 text-gray-800 font-bold inline-flex items-center gap-1.5 shrink-0"
                  >
                    <span>jsacs.org.in</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="font-bold text-gray-900">Indian Red Cross Society, Morabadi</div>
                    <div className="text-gray-600">Host an institutional / RWA blood donation camp</div>
                  </div>
                  <a
                    href="tel:06512360587"
                    className="px-3.5 py-2 rounded-xl bg-emerald-700 text-white font-bold inline-flex items-center gap-1.5 shrink-0"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>0651-2360587</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Centre Detail Modal */}
      {modalCentre && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl border border-gray-200 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-3 border-b border-gray-100 pb-3">
              <div>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                    getCategoryBadge(modalCentre.category).cls
                  }`}
                >
                  {getCategoryBadge(modalCentre.category).label}
                </span>
                <h3 className="text-lg font-extrabold text-gray-900 mt-2">
                  {isHi ? modalCentre.name_hi : modalCentre.name_en}
                </h3>
                <p className="text-xs text-gray-600 mt-0.5">{modalCentre.address}</p>
              </div>
              <button
                onClick={() => setModalCentre(null)}
                className="p-1.5 rounded-xl hover:bg-gray-100 text-gray-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="bg-gray-50 rounded-2xl border border-gray-200 p-4 space-y-2">
                <div className="font-bold text-gray-900">Verified Helpline Numbers:</div>
                <div className="flex flex-wrap gap-2">
                  {modalCentre.phones.map((p) => (
                    <a
                      key={p}
                      href={`tel:${p}`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white border border-gray-300 font-mono font-bold text-rose-700 hover:bg-rose-50"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>{p}</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="bg-gray-50 rounded-2xl border border-gray-200 p-4 space-y-1">
                <div className="font-bold text-gray-900">NBTC Processing Fee Ceiling:</div>
                <p className="text-gray-700">
                  {modalCentre.category === "GOVT"
                    ? "Government Centre Cap: ₹1,100 Whole Blood / PRBC • ₹300 FFP / Platelets (Free for Thalassemia / Hemophilia / Sickle Cell)"
                    : `Private/Trust Centre Cap: ₹1,550 Whole Blood / PRBC • ₹400 FFP / Platelets${
                        modalCentre.free_thalassemia ? " (Free Thalassemia policy)" : ""
                      }`}
                </p>
              </div>

              <div className="bg-rose-50/70 rounded-2xl border border-rose-200 p-4 space-y-2">
                <div className="font-bold text-rose-950">
                  {isHi
                    ? "अस्पताल जाने से पहले लाइव रक्त उपलब्धता कैसे जाँचें:"
                    : "How to Confirm Live Blood Units Before Travelling:"}
                </div>
                <p className="text-rose-900/90 leading-relaxed">
                  {isHi
                    ? "रक्त की उपलब्धता यूनिट (बैग, लगभग 350–450 मिली प्रति यूनिट) और घटक (Whole Blood, PRBC, Platelets, FFP) के अनुसार हर घंटे बदलती है। गलत जानकारी से बचने के लिए सीधे ऊपर दिए हेल्पलाइन नंबर पर कॉल करें या e-RaktKosh पोर्टल पर लाइव यूनिट जाँचें।"
                    : "Availability changes hourly by both blood group and component (Whole Blood, PRBC, Platelets, FFP), measured in tested units (1 unit ≈ 350–450 ml bag). Always call the desk helpline above or check e-RaktKosh live to confirm exact cross-matchable units before travelling."}
                </p>
              </div>

              <p className="text-gray-600">{modalCentre.notes}</p>
            </div>

            <div className="pt-2 flex flex-wrap justify-between gap-2">
              <button
                onClick={() => {
                  setSelectedMapId(modalCentre.id);
                  setModalCentre(null);
                  setActiveTab("map");
                }}
                className="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold"
              >
                Show on GIS Map
              </button>
              <a
                href="https://eraktkosh.mohfw.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-rose-700 hover:bg-rose-800 text-white text-xs font-bold inline-flex items-center gap-1.5"
              >
                <span>Check Live Stock on e-RaktKosh</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
