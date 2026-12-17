export interface CivicDashboardEntry {
  id: string;
  departmentEn: string;
  departmentHi: string;
  titleEn: string;
  titleHi: string;
  summaryEn: string;
  summaryHi: string;
  href: string;
  secondaryHref?: string;
  secondaryLabelEn?: string;
  secondaryLabelHi?: string;
  status: "LIVE" | "UPCOMING";
  categoryColor: "emerald" | "rose" | "sky" | "amber";
  authoritiesEn: string;
  highlightsEn: string[];
  highlightsHi: string[];
}

export const civicDashboards: CivicDashboardEntry[] = [
  {
    id: "trees-environment",
    departmentEn: "Environment, Forestry & Urban Canopy",
    departmentHi: "पर्यावरण, वन एवं शहरी हरियाली",
    titleEn: "Ranchi Tree Canopy & Corridor Dashboard",
    titleHi: "राँची वृक्ष एवं हरियाली डैशबोर्ड",
    summaryEn:
      "Citywide canopy tracking, CPCB AQI telemetry, 16% CAMPA survival audit, eBird species risk register, and the 8 Dec 2026 Dhurwa zero-felling breakthrough.",
    summaryHi:
      "संपूर्ण राँची की हरियाली, CPCB वायु गुणवत्ता, CAMPA ऑडिट, 38 पक्षी प्रजातियों का जोखिम और 8 दिसम्बर 2026 को धुर्वा पेड़ संरक्षण की बड़ी उपलब्धि।",
    href: "/dashboard",
    secondaryHref: "/victory",
    secondaryLabelEn: "Victory Milestone",
    secondaryLabelHi: "जीत व उपलब्धि",
    status: "LIVE",
    categoryColor: "emerald",
    authoritiesEn: "SHAJ • Road Construction Dept • Forest Dept • CPCB • FSI",
    highlightsEn: [
      "34,140 citywide trees audited (2019–2025)",
      "8 Dec Directive: Zero felling on 8.209 km Dhurwa route",
      "15 Ranchi hotspots mapped on interactive GIS",
    ],
    highlightsHi: [
      "2019–2025 में 34,140 कटे पेड़ों का आधिकारिक ऑडिट",
      "8 दिसम्बर निर्देश: धुर्वा स्मार्ट रोड में एक भी पेड़ नहीं कटेगा",
      "15 राँची हॉटस्पॉट का इंटरैक्टिव GIS मानचित्र",
    ],
  },
  {
    id: "health-blood-banks",
    departmentEn: "Healthcare & Emergency Services",
    departmentHi: "स्वास्थ्य एवं आपातकालीन सेवाएं",
    titleEn: "Ranchi Blood Bank & Component Dashboard",
    titleHi: "राँची ब्लड बैंक एवं घटक उपलब्धता डैशबोर्ड",
    summaryEn:
      "Verified directory of licensed government, Red Cross, charitable, and private blood centres across Ranchi with component capabilities, NBTC statutory fee ceilings, and freshness tracking.",
    summaryHi:
      "राँची के सरकारी, रेड क्रॉस, ट्रस्ट और निजी ब्लड बैंकों की सत्यापित निर्देशिका, रक्त-घटक (PRBC/प्लेटलेट्स) जानकारी, NBTC शुल्क सीमा व सीधी कॉल सुविधा।",
    href: "/blood-bank",
    secondaryHref: "https://eraktkosh.mohfw.gov.in/",
    secondaryLabelEn: "Live e-RaktKosh",
    secondaryLabelHi: "लाइव e-RaktKosh",
    status: "LIVE",
    categoryColor: "rose",
    authoritiesEn: "e-RaktKosh (MoHFW) • JSACS • NBTC • RIMS & Sadar Hospital",
    highlightsEn: [
      "11 licensed Ranchi centres mapped with 1-tap desk calling",
      "NBTC 2022 processing fee caps (Govt ₹1,100 / Pvt ₹1,550)",
      "Free blood rights for Thalassemia, Hemophilia & Sickle Cell",
    ],
    highlightsHi: [
      "11 प्रमुख राँची ब्लड बैंक, सीधे फोन नंबर और लोकेशन मैप",
      "NBTC 2022 सरकारी शुल्क सीमा (₹1,100 सरकारी / ₹1,550 निजी)",
      "थैलेसीमिया व सिकल-सेल रोगियों के लिए निःशुल्क रक्त अधिकार",
    ],
  },
  {
    id: "water-dams",
    departmentEn: "Water Resources & Urban Lakes",
    departmentHi: "जल संसाधन एवं झील संरक्षण",
    titleEn: "Ranchi Dams, Rivers & Groundwater Monitor",
    titleHi: "राँची बांध, नदी एवं भूजल निगरानी",
    summaryEn:
      "Planned dashboard monitoring Dhurwa (Hatia) Dam, Kanke Dam, Rukka Reservoir, Harmu River restoration, and monsoon drainage zones.",
    summaryHi:
      "धुर्वा (हटिया) बांध, कांके डैम, रुक्का जलाशय, हरमू नदी और जलजमाव क्षेत्रों की नागरिक निगरानी हेतु आगामी डैशबोर्ड।",
    href: "#upcoming-dashboards",
    status: "UPCOMING",
    categoryColor: "sky",
    authoritiesEn: "Water Resources Dept • Ranchi Municipal Corp • JSPCB",
    highlightsEn: [
      "Reservoir capacity & catchment encroachment tracking",
      "Citizen monsoon waterlogging reports",
    ],
    highlightsHi: [
      "जलाशय क्षमता और कैचमेंट क्षेत्र संरक्षण ट्रैकिंग",
      "मानसून जलजमाव और नाला सफाई नागरिक रिपोर्ट",
    ],
  },
  {
    id: "urban-mobility",
    departmentEn: "Urban Transport & Civic Amenities",
    departmentHi: "शहरी यातायात एवं नागरिक सुविधाएं",
    titleEn: "Ranchi Public Transit, Footpaths & Road Safety",
    titleHi: "राँची लोक परिवहन, फुटपाथ एवं सड़क सुरक्षा",
    summaryEn:
      "Planned dashboard tracking accessible footpaths, street lighting audits, city bus corridors, and school-zone safety across Ranchi.",
    summaryHi:
      "फुटपाथ अतिक्रमण, स्ट्रीट लाइट ऑडिट, सिटी बस मार्ग और स्कूल ज़ोन सुरक्षा की सहयोगात्मक निगरानी हेतु आगामी डैशबोर्ड।",
    href: "#upcoming-dashboards",
    status: "UPCOMING",
    categoryColor: "amber",
    authoritiesEn: "RMC • Ranchi Traffic Police • Urban Development Dept",
    highlightsEn: [
      "Pedestrian accessibility & signal audit",
      "Citizen hazard & pothole pin-mapping",
    ],
    highlightsHi: [
      "पैदल यात्री फुटपाथ व ट्रैफिक सिग्नल ऑडिट",
      "सड़क गड्ढों और स्ट्रीट लाइट की नागरिक मैपिंग",
    ],
  },
];
