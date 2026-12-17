"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import bloodBankData from "@/data/ranchi-blood-banks.json";
import { downloadCsv } from "@/lib/csvExport";
import { BloodBankInteractiveMap } from "@/components/blood-bank/BloodBankInteractiveMap";
import type { BloodBankRecord } from "@/components/blood-bank/BloodBankMapInner";
import type { LiveBloodBankCentre } from "@/app/api/blood-bank/live/route";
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
  RefreshCw,
} from "lucide-react";

type TabId = "directory" | "map" | "rates" | "audit";

interface LiveApiResponse {
  success: boolean;
  source?: string;
  fetchedAtUtc?: string;
  componentId?: string;
  componentLabel?: string;
  componentLabelHi?: string;
  totalCentres?: number;
  centresWithUnits?: number;
  updatedWithin24h?: number;
  staleOver48h?: number;
  centres?: LiveBloodBankCentre[];
  error?: string;
}

const COMPONENT_OPTIONS = [
  { id: "12", en: "Packed Red Blood Cells (PRBC)", hi: "पैक्ड रेड ब्लड सेल्स (PRBC)" },
  { id: "11", en: "Whole Blood", hi: "संपूर्ण रक्त (Whole Blood)" },
  { id: "20", en: "Platelet Concentrate", hi: "प्लेटलेट कंसंट्रेट" },
  { id: "13", en: "Fresh Frozen Plasma (FFP)", hi: "फ्रेश फ्रोज़न प्लाज्मा (FFP)" },
  { id: "14", en: "Single Donor Platelet (SDP)", hi: "सिंगल डोनर प्लेटलेट (SDP)" },
  { id: "23", en: "Random Donor Platelets (RDP)", hi: "रैंडम डोनर प्लेटलेट्स (RDP)" },
  { id: "28", en: "SAGM Packed Red Blood Cells", hi: "SAGM पैक्ड रेड ब्लड सेल्स" },
  { id: "17", en: "Cryoprecipitate", hi: "क्रायोप्रेसिपिटेट" },
];

function formatPortalTimestamp(lastUpdated: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})\s+(\d{2}):(\d{2}):(\d{2})$/.exec(lastUpdated.trim());
  if (!m) return lastUpdated || "Timestamp unavailable";
  const dt = new Date(`${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:${m[6]}+05:30`);
  if (Number.isNaN(dt.getTime())) return lastUpdated;
  return dt.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  });
}

function formatAgeLabel(ageHours: number | null, isHi: boolean): string {
  if (ageHours === null) return isHi ? "समय अज्ञात" : "Unknown age";
  if (ageHours < 1) {
    const mins = Math.max(1, Math.round(ageHours * 60));
    return isHi ? `${mins} मिनट पहले` : `${mins}m ago`;
  }
  if (ageHours < 48) {
    const h = Math.round(ageHours * 10) / 10;
    return isHi ? `${h} घंटे पहले` : `${h}h ago`;
  }
  const days = Math.round(ageHours / 24);
  return isHi ? `${days} दिन पुराना` : `${days}d old`;
}

export default function RanchiBloodBankDashboardPage() {
  const { language } = useLanguage();
  const isHi = language === "hi";

  const mapCentres: BloodBankRecord[] = bloodBankData.centres;
  const nbtcCaps = bloodBankData.nbtc_fee_caps;

  const [activeTab, setActiveTab] = useState<TabId>("directory");
  const [componentId, setComponentId] = useState<string>("12");
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("ALL");
  const [groupFilter, setGroupFilter] = useState<string>("ALL");
  const [onlyAvailable, setOnlyAvailable] = useState<boolean>(false);
  const [onlyRecent48h, setOnlyRecent48h] = useState<boolean>(false);

  const [liveData, setLiveData] = useState<LiveApiResponse | null>(null);
  const [loadingLive, setLoadingLive] = useState<boolean>(true);
  const [liveError, setLiveError] = useState<string | null>(null);

  const [selectedMapId, setSelectedMapId] = useState<string>(mapCentres[0].id);
  const [modalLiveCentre, setModalLiveCentre] = useState<LiveBloodBankCentre | null>(null);

  const fetchLiveStock = useCallback(async (compId: string) => {
    setLoadingLive(true);
    setLiveError(null);
    try {
      const res = await fetch(`/api/blood-bank/live?component=${encodeURIComponent(compId)}`, {
        cache: "no-store",
      });
      const json = (await res.json()) as LiveApiResponse;
      if (!res.ok || !json.success) {
        throw new Error(json.error || `HTTP ${res.status}`);
      }
      setLiveData(json);
    } catch (err) {
      setLiveError(
        err instanceof Error ? err.message : "Could not connect to e-RaktKosh live feed"
      );
    } finally {
      setLoadingLive(false);
    }
  }, []);

  useEffect(() => {
    fetchLiveStock(componentId);
  }, [componentId, fetchLiveStock]);

  const liveCentres = useMemo(() => liveData?.centres ?? [], [liveData]);

  const activeComponentMeta =
    COMPONENT_OPTIONS.find((c) => c.id === componentId) || COMPONENT_OPTIONS[0];

  const filteredLiveCentres = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return liveCentres.filter((c) => {
      if (q) {
        const hay = `${c.name} ${c.address} ${c.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (categoryFilter === "GOVT" && !/govt|government|psu|ccl|military/i.test(c.category + c.name)) {
        return false;
      }
      if (
        categoryFilter === "CHARITABLE" &&
        !/charitable|red cross|trust|vol|seva sadan|shonit/i.test(c.category + c.name)
      ) {
        return false;
      }
      if (categoryFilter === "PRIVATE" && /govt|government|psu|charitable|red cross/i.test(c.category)) {
        return false;
      }
      if (onlyAvailable && (!c.available || c.totalUnits <= 0)) return false;
      if (onlyRecent48h && (c.ageHours === null || c.ageHours > 48)) return false;
      if (groupFilter !== "ALL" && !(c.units[groupFilter] > 0)) return false;
      return true;
    });
  }, [liveCentres, searchQuery, categoryFilter, groupFilter, onlyAvailable, onlyRecent48h]);

  const handleExportCsv = () => {
    downloadCsv(
      `ranchi_eraktkosh_live_${componentId}`,
      [
        "Sr No",
        "Blood Centre Name",
        "Category",
        "Component",
        "e-RaktKosh Last Updated (IST)",
        "Freshness Status",
        "Total Available Units",
        "Units By Blood Group",
        "Address",
        "Phone",
      ],
      liveCentres.map((c) => [
        c.srNo,
        c.name,
        c.category,
        activeComponentMeta.en,
        c.lastUpdated,
        c.freshnessTier,
        c.totalUnits,
        c.available
          ? Object.entries(c.units)
              .map(([g, n]) => `${g}: ${n} units`)
              .join(" | ")
          : c.rawStatus,
        c.address,
        c.phones.join(" | ") || "Check e-RaktKosh",
      ])
    );
  };

  const getFreshnessBadge = (c: LiveBloodBankCentre) => {
    const age = formatAgeLabel(c.ageHours, isHi);
    const ts = formatPortalTimestamp(c.lastUpdated);
    if (c.freshnessTier === "LIVE") {
      return {
        dot: "bg-emerald-500",
        cls: "text-emerald-900 bg-emerald-50 border-emerald-200",
        label: isHi ? `e-RaktKosh अपडेट: ${age} (${ts})` : `e-RaktKosh Updated: ${age} • ${ts}`,
      };
    }
    if (c.freshnessTier === "AGING") {
      return {
        dot: "bg-amber-500",
        cls: "text-amber-900 bg-amber-50 border-amber-200",
        label: isHi ? `e-RaktKosh: ${age} (${ts}) • कॉल करें` : `e-RaktKosh: ${age} • ${ts} (Call Desk)`,
      };
    }
    return {
      dot: "bg-rose-500",
      cls: "text-rose-900 bg-rose-50 border-rose-200",
      label: isHi ? `e-RaktKosh पुराना (${age}) • कॉल आवश्यक` : `e-RaktKosh Stale (${age}) • Must Call`,
    };
  };

  const getCategoryStyle = (cat: string) => {
    if (/govt|government|psu/i.test(cat)) {
      return "bg-emerald-100 text-emerald-900 border-emerald-300";
    }
    if (/charitable|red cross|vol/i.test(cat)) {
      return "bg-amber-100 text-amber-900 border-amber-300";
    }
    return "bg-rose-100 text-rose-900 border-rose-300";
  };

  const fetchedTimeIst = liveData?.fetchedAtUtc
    ? new Date(liveData.fetchedAtUtc).toLocaleTimeString("en-IN", {
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
        timeZone: "Asia/Kolkata",
      })
    : null;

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
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 font-bold uppercase tracking-wider text-[11px]">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                {isHi ? "लाइव e-RaktKosh (MoHFW) फ़ीड" : "Live e-RaktKosh (MoHFW) Feed"}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => fetchLiveStock(componentId)}
                disabled={loadingLive}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 disabled:opacity-60 text-white text-xs font-bold border border-white/25 transition-colors"
              >
                <RefreshCw className={`w-3.5 h-3.5 text-emerald-300 ${loadingLive ? "animate-spin" : ""}`} />
                <span>{isHi ? "लाइव डेटा रिफ्रेश करें" : "Refresh Live Stock"}</span>
              </button>
              <button
                onClick={handleExportCsv}
                disabled={liveCentres.length === 0}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-50 text-white text-xs font-bold border border-white/20 transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-rose-300" />
                <span>{isHi ? "लाइव CSV डाउनलोड" : "Download Live CSV"}</span>
              </button>
              <a
                href="https://eraktkosh.mohfw.gov.in/BLDAHIMS/bloodbank/stockAvailability.cnt"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-extrabold shadow-lg transition-colors"
              >
                <span>{isHi ? "e-RaktKosh पोर्टल" : "Official e-RaktKosh"}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Title & Description */}
          <div className="max-w-4xl space-y-3">
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              {isHi
                ? "राँची लाइव ब्लड बैंक एवं रक्त-यूनिट डैशबोर्ड"
                : "Ranchi Live Blood Bank & Unit Availability Dashboard"}
            </h1>
            <p className="text-sm sm:text-base text-rose-100/90 leading-relaxed max-w-3xl">
              {isHi
                ? "स्वास्थ्य एवं परिवार कल्याण मंत्रालय (e-RaktKosh) के आधिकारिक पोर्टल से सीधे राँची (जिला कोड 364) के सभी 24 लाइसेंस प्राप्त ब्लड बैंकों के लाइव यूनिट (बैग) और उनका अंतिम अपडेट समय देखें।"
                : "Real-time unit counts (bags) and exact Last Updated timestamps fetched directly from the official MoHFW e-RaktKosh portal across all Ranchi blood centres (District 364, Jharkhand 20), alongside NBTC fee ceilings."}
            </p>
          </div>

          {/* Citizen Clarity Notice */}
          <div className="bg-amber-950/60 border border-amber-400/50 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-amber-100">
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                <strong>{isHi ? "यूनिट व समय स्पष्टता:" : "Citizen Data Clarity:"}</strong>{" "}
                {isHi
                  ? "प्रत्येक अंक उपलब्ध जाँच किए गए रक्त बैगों की संख्या (1 यूनिट ≈ 350–450 मिली) दर्शाता है और चुने गए घटक (PRBC / Whole Blood / प्लेटलेट्स / FFP) के अनुसार बदलता है। यदि किसी केंद्र का पोर्टल अपडेट 24 घंटे से अधिक पुराना है (पीला/लाल संकेत), तो जाने से पहले डेस्क पर फ़ोन करके पुष्टि अवश्य करें।"
                  : "Every count shows tested blood bags (1 unit ≈ 350–450 ml) reported to e-RaktKosh for the selected component, paired with that centre's exact portal Last Updated timestamp. Always call the blood bank desk before travelling—especially if a centre's portal sync is over 24 hours old."}
              </p>
            </div>
            {fetchedTimeIst && (
              <span className="shrink-0 font-mono text-[11px] bg-black/30 border border-white/15 px-3 py-1.5 rounded-xl text-emerald-200">
                Fetched {fetchedTimeIst} IST
              </span>
            )}
          </div>

          {/* 4 Live KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-1">
            <div className="bg-white/10 border border-white/15 rounded-2xl p-4 space-y-1 backdrop-blur-sm">
              <span className="text-[11px] font-bold uppercase tracking-wider text-rose-200 block">
                {isHi ? "e-RaktKosh पर राँची केंद्र" : "Live Ranchi Centres"}
              </span>
              <span className="text-3xl font-black text-white">
                {liveData?.totalCentres ?? mapCentres.length}
              </span>
              <span className="text-[11px] text-rose-200/80 block">
                {isHi ? "जिला 364 आधिकारिक सूची" : "District 364 Official Feed"}
              </span>
            </div>

            <div className="bg-white/10 border border-white/15 rounded-2xl p-4 space-y-1 backdrop-blur-sm">
              <span className="text-[11px] font-bold uppercase tracking-wider text-rose-200 block">
                {isHi ? "चयनित घटक में स्टॉक" : "Stocking Selected Component"}
              </span>
              <span className="text-3xl font-black text-amber-300">
                {liveData ? liveData.centresWithUnits : "…"}
              </span>
              <span className="text-[11px] text-rose-200/80 block truncate">
                {isHi ? activeComponentMeta.hi : activeComponentMeta.en}
              </span>
            </div>

            <div className="bg-white/10 border border-white/15 rounded-2xl p-4 space-y-1 backdrop-blur-sm">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-300 block">
                {isHi ? "24 घंटे के भीतर अपडेट" : "Synced Within 24h"}
              </span>
              <span className="text-3xl font-black text-emerald-300">
                {liveData ? liveData.updatedWithin24h : "…"}
              </span>
              <span className="text-[11px] text-emerald-100/80 block">
                {liveData
                  ? `${liveData.staleOver48h} ${isHi ? "केंद्र >48h पुराने" : "centres >48h stale"}`
                  : "Checking portal lag..."}
              </span>
            </div>

            <div className="bg-white/10 border border-white/15 rounded-2xl p-4 space-y-1 backdrop-blur-sm">
              <span className="text-[11px] font-bold uppercase tracking-wider text-rose-200 block">
                {isHi ? "NBTC शुल्क सीमा / यूनिट" : "NBTC Processing Cap / Unit"}
              </span>
              <div className="flex items-baseline gap-1.5">
                <span className="text-3xl font-black text-white">₹1,100</span>
                <span className="text-xs font-bold text-rose-200">
                  {isHi ? "/ यूनिट (सरकारी)" : "/ unit (Govt)"}
                </span>
              </div>
              <span className="text-[11px] text-rose-200/85 block leading-snug">
                {isHi
                  ? "WB/PRBC: निजी अधिकतम ₹1,550/यूनिट • FFP/प्लेटलेट्स ₹300–₹400/यूनिट"
                  : "WB/PRBC: Private max ₹1,550/unit • FFP/Platelets ₹300–₹400/unit"}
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
              label: isHi ? "लाइव यूनिट व निर्देशिका" : "Live Units & Directory",
              icon: Droplets,
            },
            {
              id: "map" as TabId,
              label: isHi ? "प्रमुख केंद्र GIS मैप" : "Interactive Ranchi GIS Map",
              icon: MapPin,
            },
            {
              id: "rates" as TabId,
              label: isHi ? "NBTC शुल्क सीमा व अधिकार" : "NBTC Fee Caps & Rights",
              icon: ShieldCheck,
            },
            {
              id: "audit" as TabId,
              label: isHi ? "पोर्टल अपडेट ऑडिट व हेल्पलाइन" : "Live Sync Audit & Helplines",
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

        {/* TAB 1: LIVE DIRECTORY */}
        {activeTab === "directory" && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl border border-gray-200 p-5 shadow-sm space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-gray-600 mb-1">
                    {isHi ? "1. रक्त घटक चुनें (लाइव e-RaktKosh)" : "1. Blood Component (Live Query)"}
                  </label>
                  <select
                    value={componentId}
                    onChange={(e) => setComponentId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-rose-50/70 border border-rose-300 text-xs font-bold text-rose-950 focus:ring-2 focus:ring-rose-600"
                  >
                    {COMPONENT_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {isHi ? opt.hi : opt.en}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-600 mb-1">
                    {isHi ? "2. ब्लड ग्रुप फ़िल्टर (>0 यूनिट)" : "2. Blood Group (>0 Units Live)"}
                  </label>
                  <select
                    value={groupFilter}
                    onChange={(e) => setGroupFilter(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-300 text-xs focus:ring-2 focus:ring-rose-600"
                  >
                    <option value="ALL">{isHi ? "सभी ब्लड ग्रुप" : "All Blood Groups"}</option>
                    <option value="A+">A+</option>
                    <option value="A-">A- (Rare)</option>
                    <option value="B+">B+</option>
                    <option value="B-">B- (Rare)</option>
                    <option value="O+">O+</option>
                    <option value="O-">O- (Universal Donor)</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB- (Rare)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-600 mb-1">
                    {isHi ? "3. केंद्र श्रेणी" : "3. Centre Category"}
                  </label>
                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-300 text-xs focus:ring-2 focus:ring-rose-600"
                  >
                    <option value="ALL">{isHi ? "सभी श्रेणियाँ" : "All Categories"}</option>
                    <option value="GOVT">{isHi ? "सरकारी / PSU (RIMS, Sadar, CCL)" : "Government / PSU"}</option>
                    <option value="CHARITABLE">{isHi ? "धर्मार्थ / रेड क्रॉस / ट्रस्ट" : "Charitable / Red Cross / Trust"}</option>
                    <option value="PRIVATE">{isHi ? "निजी अस्पताल" : "Private Hospital"}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-600 mb-1">
                    {isHi ? "4. नाम या पता खोजें" : "4. Search Name or Locality"}
                  </label>
                  <div className="relative">
                    <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="RIMS, Sadar, Dhurwa, Bariatu..."
                      className="w-full pl-9 pr-3 py-2 rounded-xl bg-gray-50 border border-gray-300 text-xs focus:ring-2 focus:ring-rose-600 focus:bg-white"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3 text-xs text-gray-600">
                <div className="flex flex-wrap items-center gap-4">
                  <span className="font-bold text-gray-900">
                    {loadingLive
                      ? isHi
                        ? "e-RaktKosh से लाइव स्टॉक लोड हो रहा है..."
                        : "Fetching live units from e-RaktKosh..."
                      : isHi
                      ? `${liveCentres.length} में से ${filteredLiveCentres.length} केंद्र प्रदर्शित`
                      : `Showing ${filteredLiveCentres.length} of ${liveCentres.length} Live Ranchi Centres`}
                  </span>
                  <label className="inline-flex items-center gap-1.5 cursor-pointer select-none font-medium text-gray-700">
                    <input
                      type="checkbox"
                      checked={onlyAvailable}
                      onChange={(e) => setOnlyAvailable(e.target.checked)}
                      className="rounded border-gray-300 text-rose-700 focus:ring-rose-600"
                    />
                    <span>{isHi ? "केवल उपलब्ध स्टॉक (>0 यूनिट)" : "Only in-stock (>0 units)"}</span>
                  </label>
                  <label className="inline-flex items-center gap-1.5 cursor-pointer select-none font-medium text-gray-700">
                    <input
                      type="checkbox"
                      checked={onlyRecent48h}
                      onChange={(e) => setOnlyRecent48h(e.target.checked)}
                      className="rounded border-gray-300 text-rose-700 focus:ring-rose-600"
                    />
                    <span>{isHi ? "केवल 48 घंटे में अपडेट केंद्र" : "Updated within 48h only"}</span>
                  </label>
                </div>

                <span className="inline-flex items-center gap-1.5 text-[11px] text-gray-500">
                  <Clock className="w-3.5 h-3.5 text-emerald-700" />
                  <span>
                    {isHi
                      ? "1 यूनिट = 1 रक्त बैग (~350–450 मिली) • e-RaktKosh अपडेट समय के अनुसार क्रमबद्ध"
                      : "1 unit = 1 blood bag (~350–450 ml) • Sorted by e-RaktKosh Last Updated"}
                  </span>
                </span>
              </div>
            </div>

            {liveError && (
              <div className="bg-rose-50 border border-rose-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-rose-900">
                <div className="space-y-1">
                  <div className="font-extrabold">
                    {isHi ? "e-RaktKosh सर्वर अभी उपलब्ध नहीं है" : "Live e-RaktKosh Feed Temporarily Unreachable"}
                  </div>
                  <p className="text-rose-800">{liveError}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => fetchLiveStock(componentId)}
                    className="px-4 py-2 rounded-xl bg-rose-700 text-white font-bold"
                  >
                    Retry
                  </button>
                  <a
                    href="https://eraktkosh.mohfw.gov.in/BLDAHIMS/bloodbank/stockAvailability.cnt"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl bg-white border border-rose-300 text-rose-900 font-bold"
                  >
                    Open e-RaktKosh
                  </a>
                </div>
              </div>
            )}

            {loadingLive && liveCentres.length === 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <div
                    key={n}
                    className="bg-white rounded-3xl border border-gray-200 p-5 h-64 animate-pulse space-y-4"
                  >
                    <div className="flex justify-between">
                      <div className="h-5 w-24 bg-gray-200 rounded-full" />
                      <div className="h-5 w-36 bg-gray-200 rounded-full" />
                    </div>
                    <div className="h-5 w-3/4 bg-gray-200 rounded" />
                    <div className="h-16 bg-gray-100 rounded-2xl" />
                    <div className="h-10 bg-gray-100 rounded-xl" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredLiveCentres.map((c) => {
                  const fresh = getFreshnessBadge(c);
                  const catCls = getCategoryStyle(c.category);
                  return (
                    <div
                      key={`${c.srNo}-${c.name}`}
                      className="bg-white rounded-3xl border border-gray-200 p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${catCls}`}
                          >
                            {c.category}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${fresh.cls}`}
                          >
                            <span className={`w-2 h-2 rounded-full ${fresh.dot}`} />
                            {fresh.label}
                          </span>
                        </div>

                        <div>
                          <h3 className="text-base font-extrabold text-gray-900 leading-snug">
                            {c.name}
                          </h3>
                          <p className="text-xs text-gray-600 mt-1 flex items-start gap-1">
                            <MapPin className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                            <span>{c.address}</span>
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {c.open24x7 && (
                            <span className="px-2 py-0.5 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-bold">
                              24×7 Desk
                            </span>
                          )}
                          {c.freeThalassemia && (
                            <span className="px-2 py-0.5 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-bold">
                              Free Thalassemia / Sickle Cell
                            </span>
                          )}
                          {c.available && (
                            <span className="px-2 py-0.5 rounded-lg bg-rose-50 text-rose-900 border border-rose-200 text-[11px] font-bold">
                              {c.totalUnits} total units
                            </span>
                          )}
                        </div>

                        {/* Phones + Live e-RaktKosh Units Breakdown */}
                        {c.phones.length > 0 && (
                          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                            <span className="font-bold text-gray-600">
                              {isHi ? "संपर्क:" : "Desk Phone:"}
                            </span>
                            {c.phones.slice(0, 2).map((ph) => (
                              <a
                                key={ph}
                                href={`tel:${ph}`}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-900 border border-rose-200 font-mono font-bold transition-colors"
                              >
                                <Phone className="w-3 h-3" />
                                <span>{ph}</span>
                              </a>
                            ))}
                          </div>
                        )}

                        <div className="rounded-2xl bg-gray-50 border border-gray-200/80 p-3 space-y-2">
                          <div className="flex items-center justify-between gap-2 text-[11px]">
                            <span className="font-bold text-gray-700">
                              {isHi ? activeComponentMeta.hi : activeComponentMeta.en}
                            </span>
                            <span className="text-gray-500 font-mono text-[10px]">
                              e-RaktKosh: {c.lastUpdated}
                            </span>
                          </div>

                          {c.available ? (
                            <div className="flex flex-wrap gap-1.5">
                              {Object.entries(c.units)
                                .filter(([grp]) => groupFilter === "ALL" || grp === groupFilter)
                                .map(([grp, cnt]) => (
                                  <span
                                    key={grp}
                                    className="px-2 py-1 rounded-lg border border-rose-200 text-rose-950 bg-white text-[11px] font-mono font-bold shadow-2xs"
                                  >
                                    {grp}: {cnt} {cnt === 1 ? "unit" : "units"}
                                  </span>
                                ))}
                            </div>
                          ) : (
                            <p className="text-[11px] text-gray-600 leading-relaxed">
                              {isHi
                                ? `इस समय e-RaktKosh पर '${activeComponentMeta.hi}' में 0 यूनिट दर्ज हैं — ऊपर अन्य घटक (जैसे PRBC / Platelets / FFP) चुनकर देखें या सीधे फ़ोन करें।`
                                : `Not listed under ${activeComponentMeta.en} on e-RaktKosh right now — switch component above (e.g. PRBC / Platelets / FFP) or call desk.`}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                        {c.phones.length > 0 ? (
                          <a
                            href={`tel:${c.phones[0]}`}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-700 hover:bg-rose-800 text-white font-bold shadow-sm transition-colors"
                          >
                            <Phone className="w-3.5 h-3.5" />
                            <span>Call {c.phones[0]}</span>
                          </a>
                        ) : (
                          <a
                            href="https://eraktkosh.mohfw.gov.in/BLDAHIMS/bloodbank/stockAvailability.cnt"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-900 border border-rose-200 font-bold transition-colors"
                          >
                            <span>Check Contact</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}

                        <button
                          onClick={() => setModalLiveCentre(c)}
                          className="px-3 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold transition-colors"
                        >
                          {c.matchedDirectoryId
                            ? isHi
                              ? "विवरण व मैप →"
                              : "Details & Map →"
                            : isHi
                            ? "पूर्ण विवरण →"
                            : "Full Details →"}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: INTERACTIVE GIS MAP */}
        {activeTab === "map" && (
          <BloodBankInteractiveMap
            centres={mapCentres}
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
                    <th className="p-3.5 font-bold">
                      {isHi ? "रक्त / घटक (1 यूनिट)" : "Blood / Component (Per 1 Unit)"}
                    </th>
                    <th className="p-3.5 font-bold">
                      {isHi ? "सरकारी ब्लड बैंक (अधिकतम / यूनिट)" : "Government Centres (Max / Unit)"}
                    </th>
                    <th className="p-3.5 font-bold">
                      {isHi ? "निजी / ट्रस्ट ब्लड बैंक (अधिकतम / यूनिट)" : "Private / Charitable Centres (Max / Unit)"}
                    </th>
                    <th className="p-3.5 font-bold">
                      {isHi ? "थैलेसीमिया / हीमोफीलिया / सिकल सेल" : "Thalassemia / Hemophilia / Sickle Cell"}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {nbtcCaps.map((row) => (
                    <tr key={row.component} className="hover:bg-gray-50/70">
                      <td className="p-3.5 font-bold text-gray-900">{row.component}</td>
                      <td className="p-3.5 font-mono font-bold text-emerald-700">
                        ₹{row.govt_cap_inr.toLocaleString()} {isHi ? "/ यूनिट" : "/ unit"}
                      </td>
                      <td className="p-3.5 font-mono font-bold text-gray-900">
                        ₹{row.private_cap_inr.toLocaleString()} {isHi ? "/ यूनिट" : "/ unit"}
                      </td>
                      <td className="p-3.5 font-bold text-emerald-800">
                        {row.thalassemia_policy}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 text-xs text-gray-700 leading-relaxed">
              <strong className="text-gray-900">
                {isHi
                  ? "नोट (प्रति यूनिट मानक एवं विशेष घटक):"
                  : "Per-Unit Coverage & Specialized Components (NBTC 2022 Guidelines):"}
              </strong>{" "}
              {isHi
                ? "उपरोक्त अधिकतम शुल्क प्रति 1 बैग/यूनिट के लिए हैं (जिसमें अनिवार्य जांच—HIV, हेपेटाइटिस B/C, सिफिलिस, मलेरिया—ग्रुपिंग व क्रॉस-मैचिंग शामिल हैं)। सिंगल डोनर प्लेटलेट (SDP / एफरेसिस) के लिए किट लागत सहित अधिकतम सीमा सामान्यतः ₹11,000 प्रति यूनिट तक होती है; NAT टेस्टिंग जैसे वैकल्पिक उन्नत परीक्षण अलग से लागू हो सकते हैं।"
                : "All ceilings above apply per 1 bag/unit (inclusive of mandatory TTI screening for HIV, Hepatitis B/C, Syphilis, Malaria, blood grouping, and cross-matching). For Single Donor Platelet (SDP / Apheresis), the NBTC 2022 ceiling is up to ₹11,000 per unit (reflecting specialized single-use apheresis kits), and optional advanced tests like NAT screening may carry approved add-on charges."}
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

        {/* TAB 4: LIVE SYNC COMPLIANCE AUDIT & HELPLINES */}
        {activeTab === "audit" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm space-y-4">
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-rose-700">
                  {isHi ? "लाइव e-RaktKosh जवाबदेही ऑडिट" : "Live e-RaktKosh Reporting Audit"}
                </span>
                <h2 className="text-lg font-extrabold text-gray-900">
                  {isHi
                    ? "राँची के 24 ब्लड बैंकों की वास्तविक अपडेट स्थिति"
                    : "Real-Time Portal Sync Lag Across Ranchi Blood Centres"}
                </h2>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {isHi
                    ? "नीचे प्रत्येक ब्लड बैंक का वास्तविक समय सीधे MoHFW e-RaktKosh पोर्टल से लिया गया है—ताकि नागरिकों को पता रहे कौन-सा केंद्र नियमित अपडेट करता है और स्वास्थ्य विभाग पुराने केंद्रों पर निगरानी रख सके।"
                    : "Every timestamp below is pulled live from MoHFW e-RaktKosh so citizens can see which centres reported today versus centres whose portal records have gone stale for days or months."}
                </p>
              </div>

              <div className="space-y-3 text-xs max-h-[540px] overflow-y-auto pr-1">
                {liveCentres.map((c) => {
                  const age = c.ageHours ?? 999;
                  const pct = Math.max(6, Math.round(100 - Math.min(age, 168) / 168 * 92));
                  const barCls =
                    c.freshnessTier === "LIVE"
                      ? "bg-emerald-600"
                      : c.freshnessTier === "AGING"
                      ? "bg-amber-500"
                      : "bg-rose-600";
                  return (
                    <div key={`${c.srNo}-${c.name}`} className="space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-gray-900 truncate">{c.name}</span>
                        <span className="font-mono text-[11px] text-gray-600 shrink-0">
                          {c.lastUpdated} ({formatAgeLabel(c.ageHours, isHi)})
                        </span>
                      </div>
                      <div className="w-full h-2.5 rounded-full bg-gray-100 overflow-hidden">
                        <div className={`h-full ${barCls} rounded-full`} style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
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
                    <div className="text-gray-600">Select State: Jharkhand (20) → District: Ranchi (364)</div>
                  </div>
                  <a
                    href="https://eraktkosh.mohfw.gov.in/BLDAHIMS/bloodbank/stockAvailability.cnt"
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

      {/* Live Centre Detail Modal */}
      {modalLiveCentre && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl border border-gray-200 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-3 border-b border-gray-100 pb-3">
              <div>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${getCategoryStyle(
                    modalLiveCentre.category
                  )}`}
                >
                  {modalLiveCentre.category}
                </span>
                <h3 className="text-lg font-extrabold text-gray-900 mt-2">
                  {modalLiveCentre.name}
                </h3>
                <p className="text-xs text-gray-600 mt-0.5">{modalLiveCentre.address}</p>
              </div>
              <button
                onClick={() => setModalLiveCentre(null)}
                className="p-1.5 rounded-xl hover:bg-gray-100 text-gray-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              {modalLiveCentre.phones.length > 0 && (
                <div className="bg-gray-50 rounded-2xl border border-gray-200 p-4 space-y-2">
                  <div className="font-bold text-gray-900">Desk Helpline Numbers:</div>
                  <div className="flex flex-wrap gap-2">
                    {modalLiveCentre.phones.map((p) => (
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
              )}

              <div className="bg-rose-50/70 rounded-2xl border border-rose-200 p-4 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="font-bold text-rose-950">
                    Live Units on e-RaktKosh ({activeComponentMeta.en}):
                  </div>
                  <span className="font-mono text-[11px] text-rose-800">
                    Updated: {modalLiveCentre.lastUpdated}
                  </span>
                </div>
                {modalLiveCentre.available ? (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {Object.entries(modalLiveCentre.units).map(([g, n]) => (
                      <div
                        key={g}
                        className="p-2 rounded-xl bg-white border border-rose-200 text-center font-mono"
                      >
                        <b>{g}</b>: {n} {n === 1 ? "unit" : "units"}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-rose-900">
                    No units currently reported under {activeComponentMeta.en}. Switch component filter or call the desk directly.
                  </p>
                )}
                <p className="text-[11px] text-rose-900/80">
                  Note: 1 unit = 1 tested blood bag (~350–450 ml). Always call the blood bank desk to confirm cross-matching before leaving.
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap justify-between gap-2">
              {modalLiveCentre.matchedDirectoryId ? (
                <button
                  onClick={() => {
                    setSelectedMapId(modalLiveCentre.matchedDirectoryId!);
                    setModalLiveCentre(null);
                    setActiveTab("map");
                  }}
                  className="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold"
                >
                  Show on GIS Map
                </button>
              ) : (
                <span className="text-[11px] text-gray-500 self-center">
                  Listed via MoHFW e-RaktKosh (Ranchi 364)
                </span>
              )}
              <a
                href="https://eraktkosh.mohfw.gov.in/BLDAHIMS/bloodbank/stockAvailability.cnt"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-rose-700 hover:bg-rose-800 text-white text-xs font-bold inline-flex items-center gap-1.5"
              >
                <span>Open e-RaktKosh Portal</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
