import { NextRequest, NextResponse } from "next/server";
import bloodBankData from "@/data/ranchi-blood-banks.json";

const ERATKOSH_URL = "https://eraktkosh.mohfw.gov.in/BLDAHIMS/bloodbank/nearbyBB.cnt";
const JHARKHAND_STATE_CODE = "20";
const RANCHI_DISTRICT_CODE = "364";

const SUPPORTED_COMPONENTS: Record<string, { label: string; labelHi: string }> = {
  "12": { label: "Packed Red Blood Cells (PRBC)", labelHi: "पैक्ड रेड ब्लड सेल्स (PRBC)" },
  "11": { label: "Whole Blood", labelHi: "संपूर्ण रक्त (Whole Blood)" },
  "20": { label: "Platelet Concentrate", labelHi: "प्लेटलेट कंसंट्रेट" },
  "13": { label: "Fresh Frozen Plasma (FFP)", labelHi: "फ्रेश फ्रोज़न प्लाज्मा (FFP)" },
  "14": { label: "Single Donor Platelet (SDP)", labelHi: "सिंगल डोनर प्लेटलेट (SDP)" },
  "23": { label: "Random Donor Platelets (RDP)", labelHi: "रैंडम डोनर प्लेटलेट्स (RDP)" },
  "28": { label: "SAGM Packed Red Blood Cells", labelHi: "SAGM पैक्ड रेड ब्लड सेल्स" },
  "17": { label: "Cryoprecipitate", labelHi: "क्रायोप्रेसिपिटेट" },
};

export interface LiveBloodBankCentre {
  srNo: number;
  name: string;
  address: string;
  category: string;
  phones: string[];
  email: string | null;
  available: boolean;
  units: Record<string, number>;
  totalUnits: number;
  rawStatus: string;
  lastUpdated: string;
  ageHours: number | null;
  freshnessTier: "LIVE" | "AGING" | "STALE" | "UNKNOWN";
  matchedDirectoryId: string | null;
  freeThalassemia: boolean;
  open24x7: boolean | null;
}

function cleanText(html: string): string {
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function cleanAddress(rawAddr: string): string {
  return rawAddr
    .replace(/<[^>]+>/g, " ")
    .replace(/\s*,\s*/g, ", ")
    .replace(/(,\s*){2,}/g, ", ")
    .replace(/^,\s*|,\s*$/g, "")
    .trim();
}

function parseUnits(rawStockHtml: string): {
  available: boolean;
  units: Record<string, number>;
  totalUnits: number;
  rawStatus: string;
} {
  const plain = cleanText(rawStockHtml);
  if (!/Available\s*,/i.test(plain) && !/Available$/i.test(plain)) {
    return {
      available: false,
      units: {},
      totalUnits: 0,
      rawStatus: plain.replace(/Search for another Component/i, "").trim(),
    };
  }

  const units: Record<string, number> = {};
  const pairRegex = /([A-Za-z]{1,3}[+-](?:Ve|VE)?)\s*:\s*(\d+)/g;
  let match: RegExpExecArray | null;
  let totalUnits = 0;

  while ((match = pairRegex.exec(plain)) !== null) {
    const group = match[1].replace(/ve$/i, "");
    const count = Number.parseInt(match[2], 10);
    if (!Number.isNaN(count)) {
      units[group] = count;
      totalUnits += count;
    }
  }

  return {
    available: Object.keys(units).length > 0,
    units,
    totalUnits,
    rawStatus: "Available",
  };
}

function parseAgeHoursIst(lastUpdated: string): number | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})\s+(\d{2}):(\d{2}):(\d{2})$/.exec(lastUpdated.trim());
  if (!m) return null;
  const isoIst = `${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:${m[6]}+05:30`;
  const ms = Date.parse(isoIst);
  if (Number.isNaN(ms)) return null;
  return Math.max(0, Math.round(((Date.now() - ms) / 3_600_000) * 10) / 10);
}

function getFreshnessTier(ageHours: number | null): "LIVE" | "AGING" | "STALE" | "UNKNOWN" {
  if (ageHours === null) return "UNKNOWN";
  if (ageHours <= 12) return "LIVE";
  if (ageHours <= 48) return "AGING";
  return "STALE";
}

function matchDirectoryCentre(eraktName: string) {
  const norm = eraktName.toLowerCase();
  const keywordMap: Array<{ id: string; pattern: RegExp }> = [
    { id: "rims", pattern: /\brims\b|rajendra institute/i },
    { id: "sadar", pattern: /\bsadar\b/i },
    { id: "ircs", pattern: /red cross|ircs/i },
    { id: "sevasadan", pattern: /seva sadan/i },
    { id: "devkamal", pattern: /devkamal/i },
    { id: "orchid", pattern: /orchid/i },
    { id: "gurunanak", pattern: /guru nanak/i },
    { id: "paras", pattern: /paras/i },
    { id: "ccl", pattern: /\bccl\b|gandhinagar/i },
    { id: "medica", pattern: /medica|manipal/i },
    { id: "military", pattern: /military/i },
  ];

  const found = keywordMap.find((k) => k.pattern.test(norm));
  if (!found) return null;
  return bloodBankData.centres.find((c) => c.id === found.id) ?? null;
}

const EXTRA_VERIFIED_PHONES: Array<{ pattern: RegExp; phones: string[]; address?: string }> = [
  {
    pattern: /lake view/i,
    phones: ["9523331720", "9386374854"],
  },
  {
    pattern: /tulip/i,
    phones: ["9304199005"],
  },
  {
    pattern: /samford/i,
    phones: ["7360080040", "8877188771"],
  },
  {
    pattern: /medi hope|medihope/i,
    phones: ["9507198140", "7411797149"],
  },
  {
    pattern: /advance blood|shonit/i,
    phones: ["9234303420"],
    address: "Irba, Ormanjhi–Kanke Corridor, Ranchi, Jharkhand",
  },
  {
    pattern: /manipal|medica/i,
    phones: ["7033097311", "0651-6606000"],
  },
];

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const componentParam = searchParams.get("component") || "12";
  const componentId = Object.prototype.hasOwnProperty.call(SUPPORTED_COMPONENTS, componentParam)
    ? componentParam
    : "12";

  const upstreamUrl =
    `${ERATKOSH_URL}?hmode=GETNEARBYSTOCKDETAILS` +
    `&stateCode=${JHARKHAND_STATE_CODE}` +
    `&districtCode=${RANCHI_DISTRICT_CODE}` +
    `&bloodGroup=all&bloodComponent=${componentId}&lang=0`;

  try {
    const res = await fetch(upstreamUrl, {
      cache: "no-store",
      signal: AbortSignal.timeout(12000),
      headers: {
        Accept: "application/json, text/javascript, */*; q=0.01",
      },
    });

    if (!res.ok) {
      return NextResponse.json(
        {
          success: false,
          error: `e-RaktKosh portal returned HTTP ${res.status}`,
        },
        { status: 502 }
      );
    }

    const payload = (await res.json()) as { data?: Array<{ value?: string[] } | string[]> };
    const rawRows = Array.isArray(payload?.data) ? payload.data : [];

    const centres: LiveBloodBankCentre[] = [];

    for (const row of rawRows) {
      const v = Array.isArray(row) ? row : row?.value;
      if (!Array.isArray(v) || v.length < 5) continue;

      const srNo = Number.parseInt(String(v[0]), 10) || centres.length + 1;
      const parts = String(v[1] || "").split(/<br\s*\/?>/i);
      const name = cleanText(parts[0] || "Unknown Blood Centre");
      const address = cleanAddress(parts[1] || "Ranchi, Jharkhand");
      const contactLine = cleanText(parts.slice(2).join(" "));

      const phoneMatch = /Phone:\s*([0-9,\-\s/+]+)/i.exec(contactLine);
      const rawPhone = phoneMatch ? phoneMatch[1].trim() : "";
      const extractedPhones =
        rawPhone && rawPhone !== "-"
          ? rawPhone
              .split(",")
              .map((p) => p.trim())
              .filter((p) => p.length >= 6)
          : [];

      const emailMatch = /Email:\s*([^\s,<]+)/i.exec(contactLine);
      const email = emailMatch && emailMatch[1] !== "-" ? emailMatch[1].trim() : null;

      const dirMatch = matchDirectoryCentre(name);
      const extraMatch = EXTRA_VERIFIED_PHONES.find((e) => e.pattern.test(name));
      const phones = Array.from(
        new Set([
          ...extractedPhones,
          ...(dirMatch ? dirMatch.phones : []),
          ...(extraMatch ? extraMatch.phones : []),
        ])
      );

      let category = String(v[2] || "").trim();
      if (!category || category.toLowerCase() === "null") {
        if (dirMatch) {
          category =
            dirMatch.category === "GOVT"
              ? "Government / PSU"
              : dirMatch.category === "CHARITABLE"
              ? "Charitable / Red Cross"
              : "Private";
        } else if (/rims|sadar|ccl|govt|district/i.test(name)) {
          category = "Government / PSU";
        } else if (/red cross|seva sadan|trust|shonit/i.test(name)) {
          category = "Charitable / Vol";
        } else {
          category = "Hospital / Centre";
        }
      }

      const lastUpdated = String(v[4] || "").trim();
      const ageHours = parseAgeHoursIst(lastUpdated);
      const freshnessTier = getFreshnessTier(ageHours);
      const parsedStock = parseUnits(String(v[3] || ""));

      centres.push({
        srNo,
        name,
        address:
          dirMatch && address.length < 25
            ? dirMatch.address
            : extraMatch?.address && (address === "-" || address.length < 6)
            ? extraMatch.address
            : address,
        category,
        phones,
        email,
        available: parsedStock.available,
        units: parsedStock.units,
        totalUnits: parsedStock.totalUnits,
        rawStatus: parsedStock.rawStatus,
        lastUpdated,
        ageHours,
        freshnessTier,
        matchedDirectoryId: dirMatch ? dirMatch.id : null,
        freeThalassemia: dirMatch ? dirMatch.free_thalassemia : /rims|sadar|red cross/i.test(name),
        open24x7: dirMatch ? dirMatch.open_24x7 : null,
      });
    }

    const updatedWithin24h = centres.filter(
      (c) => c.ageHours !== null && c.ageHours <= 24
    ).length;
    const staleOver48h = centres.filter((c) => c.freshnessTier === "STALE").length;
    const centresWithUnits = centres.filter((c) => c.available && c.totalUnits > 0).length;

    return NextResponse.json(
      {
        success: true,
        source: "e-RaktKosh (MoHFW) Live Feed — Ranchi (District 364, Jharkhand 20)",
        fetchedAtUtc: new Date().toISOString(),
        componentId,
        componentLabel: SUPPORTED_COMPONENTS[componentId].label,
        componentLabelHi: SUPPORTED_COMPONENTS[componentId].labelHi,
        totalCentres: centres.length,
        centresWithUnits,
        updatedWithin24h,
        staleOver48h,
        centres,
      },
      {
        headers: {
          "Cache-Control": "no-store, max-age=0",
        },
      }
    );
  } catch (err) {
    return NextResponse.json(
      {
        success: false,
        error:
          err instanceof Error
            ? `Unable to reach e-RaktKosh portal (${err.message})`
            : "Unable to reach e-RaktKosh portal",
      },
      { status: 503 }
    );
  }
}
