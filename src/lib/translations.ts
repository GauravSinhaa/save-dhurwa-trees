export type Language = "en" | "hi";

export interface Translations {
  siteTitle: string;
  tagline: string;
  taglineAlt: string;
  supportingMessage: string;
  nav: {
    home: string;
    project: string;
    map: string;
    impact: string;
    report: string;
    petition: string;
    documents: string;
    news: string;
    getInvolved: string;
    about: string;
    admin: string;
  };
  hero: {
    headline: string;
    subheadline: string;
    ctaMap: string;
    ctaPetition: string;
    ctaReport: string;
    disclaimer: string;
  };
  stats: {
    reportedAffected: string;
    reportedSubtitle: string;
    verifiedTrees: string;
    verifiedSubtitle: string;
    citizenReports: string;
    citizenSubtitle: string;
    supporters: string;
    supportersSubtitle: string;
    officialDocs: string;
    officialDocsSubtitle: string;
    pendingReview: string;
    pendingReviewSubtitle: string;
    awaitingVerification: string;
  };
  whyItMatters: {
    title: string;
    subtitle: string;
    urbanHeat: {
      title: string;
      desc: string;
    };
    biodiversity: {
      title: string;
      desc: string;
    };
    waterSoil: {
      title: string;
      desc: string;
    };
    publicHealth: {
      title: string;
      desc: string;
    };
  };
  badges: {
    verified: string;
    reported: string;
    pending: string;
    disputed: string;
    demo: string;
  };
  footer: {
    disclaimer: string;
    peacefulStance: string;
    rights: string;
    privacy: string;
    terms: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    siteTitle: "RANCHI CIVIC PORTAL",
    tagline: "Citizen–Governance Data & Action Hub.",
    taglineAlt: "Open Dashboards for Citizens & Authorities.",
    supportingMessage: "Verified civic records. Departmental dashboards. Shared solutions.",
    nav: {
      home: "Civic Hub",
      project: "Dhurwa Corridor",
      map: "Tree GIS Map",
      impact: "Env. Impact",
      report: "Report Issue",
      petition: "Petition",
      documents: "Documents",
      news: "News & Orders",
      getInvolved: "Get Involved",
      about: "About",
      admin: "Admin",
    },
    hero: {
      headline: "One Civic Data Portal for Ranchi Citizens & Authorities.",
      subheadline:
        "Independent, fact-based dashboards highlighting real public issues and solutions across Ranchi — from protecting urban tree cover and air quality to locating licensed blood banks and emergency medical components.",
      ctaMap: "Explore Tree GIS Map",
      ctaPetition: "Tree Preservation Petition",
      ctaReport: "Report Local Issue",
      disclaimer:
        "Every dashboard links directly to official Government of Jharkhand and Government of India portals for transparent public verification.",
    },
    stats: {
      reportedAffected: "Reported Trees Affected",
      reportedSubtitle: "Unverified estimate (~7,000)",
      verifiedTrees: "Individually Verified Trees",
      verifiedSubtitle: "Field survey database count",
      citizenReports: "Citizen Tree Reports",
      citizenSubtitle: "Submitted by Ranchi residents",
      supporters: "Public Supporters",
      supportersSubtitle: "Verified citizen signatures",
      officialDocs: "Official Records Obtained",
      officialDocsSubtitle: "DPR, notices & RTI replies",
      pendingReview: "Tree Records Under Review",
      pendingReviewSubtitle: "Field verification in queue",
      awaitingVerification: "Awaiting official verification",
    },
    whyItMatters: {
      title: "Why Mature Urban Trees Matter to Ranchi",
      subtitle:
        "Established trees in Dhurwa represent decades of natural cooling, soil stabilization, and public health protection that saplings cannot replace immediately.",
      urbanHeat: {
        title: "Urban Heat Regulation",
        desc: "Mature canopy shade lowers ambient air temperatures by 2°C to 5°C and surface asphalt temperatures by up to 15°C, cushioning Ranchi's intensifying summer heatwaves.",
      },
      biodiversity: {
        title: "Biodiversity & Avian Nesting Habitats",
        desc: "Centennial Sal, Peepal, Banyan, and Mahua trees provide obligate nesting hollows and wild figs for native birds — including the Indian Grey Hornbill, Coppersmith Barbet, Spotted Owlet, Alexandrine Parakeet, Black-hooded Oriole, and colonial Indian Flying Foxes. Saplings cannot replicate these cavity habitats for 40+ years.",
      },
      waterSoil: {
        title: "Water Infiltration & Soil Retention",
        desc: "Extensive root networks absorb monsoon runoff, replenish the shallow aquifer around Dhurwa Dam, and shield red laterite soils from severe erosion during downpours.",
      },
      publicHealth: {
        title: "Public Health & Living Spaces",
        desc: "Lush roadside canopies filter particulate dust, buffer traffic noise, and preserve walkable shaded public spaces for school children, elders, and commuters.",
      },
    },
    badges: {
      verified: "Verified Official Record",
      reported: "Media / Unverified Report",
      pending: "Awaiting Verification",
      disputed: "Disputed / Superseded",
      demo: "Demonstration Data",
    },
    footer: {
      disclaimer:
        "Ranchi Civic Portal is an independent, fact-based public data and documentation hub built by Ranchi researchers and citizens to assist both residents and government authorities. It is not an official government website.",
      peacefulStance:
        "CIVIC CLARIFICATION: This platform hosts strictly lawful, constructive, evidence-driven dashboards across environment, healthcare, and urban services through transparent data and institutional dialogue.",
      rights: "Open Civic Data Hub. All records cross-referenced with official statutory sources.",
      privacy: "Privacy Policy",
      terms: "Terms of Use",
    },
  },
  hi: {
    siteTitle: "राँची नागरिक पोर्टल",
    tagline: "नागरिक एवं शासन डेटा व समाधान मंच।",
    taglineAlt: "जनता और प्रशासन के लिए खुले तथ्य-आधारित डैशबोर्ड।",
    supportingMessage: "सत्यापित आँकड़े। विभागीय डैशबोर्ड। सकारात्मक समाधान।",
    nav: {
      home: "नागरिक हब",
      project: "धुर्वा कॉरिडोर",
      map: "वृक्ष मानचित्र",
      impact: "पर्यावरण प्रभाव",
      report: "समस्या दर्ज करें",
      petition: "जन याचिका",
      documents: "दस्तावेज़",
      news: "समाचार व आदेश",
      getInvolved: "जुड़ें",
      about: "हमारे बारे में",
      admin: "प्रशासन",
    },
    hero: {
      headline: "राँची के नागरिकों और प्रशासन के लिए एक साझा डेटा पोर्टल।",
      subheadline:
        "शहरी पेड़ों व वायु गुणवत्ता संरक्षण से लेकर राँची के लाइसेंस प्राप्त ब्लड बैंकों की उपलब्धता तक — हर जनहित मुद्दे के लिए अलग, तथ्य-आधारित और पारदर्शी डैशबोर्ड।",
      ctaMap: "वृक्ष मानचित्र देखें",
      ctaPetition: "वृक्ष संरक्षण याचिका",
      ctaReport: "स्थानीय मुद्दा दर्ज करें",
      disclaimer:
        "प्रत्येक डैशबोर्ड पारदर्शी सत्यापन के लिए सीधे झारखंड सरकार और भारत सरकार के आधिकारिक पोर्टलों से जुड़ा है।",
    },
    stats: {
      reportedAffected: "रिपोर्ट किए गए प्रभावित वृक्ष",
      reportedSubtitle: "अपुष्ट अनुमान (~7,000)",
      verifiedTrees: "व्यक्तिगत रूप से सत्यापित वृक्ष",
      verifiedSubtitle: "क्षेत्रीय सर्वेक्षण डेटाबेस गणना",
      citizenReports: "नागरिक वृक्ष रिपोर्ट",
      citizenSubtitle: "रांची निवासियों द्वारा सबमिट",
      supporters: "सार्वजनिक समर्थक",
      supportersSubtitle: "सत्यापित नागरिक हस्ताक्षर",
      officialDocs: "प्राप्त आधिकारिक दस्तावेज़",
      officialDocsSubtitle: "डीपीआर, नोटिस एवं आरटीआई उत्तर",
      pendingReview: "समीक्षाधीन वृक्ष रिकॉर्ड",
      pendingReviewSubtitle: "सत्यापन कतार में",
      awaitingVerification: "आधिकारिक सत्यापन की प्रतीक्षा",
    },
    whyItMatters: {
      title: "रांची के लिए पुराने शहरी पेड़ क्यों महत्वपूर्ण हैं?",
      subtitle:
        "धुर्वा में दशकों पुराने पेड़ प्राकृतिक शीतलन, मिट्टी संरक्षण और सार्वजनिक स्वास्थ्य सुरक्षा का काम करते हैं जिसे केवल नए पौधे तुरंत प्रतिस्थापित नहीं कर सकते।",
      urbanHeat: {
        title: "शहरी तापमान नियंत्रण",
        desc: "घने कैनोपी वाले पेड़ परिवेशी वायु के तापमान को 2°C से 5°C तक कम करते हैं और डामर की सतह के तापमान को 15°C तक घटाकर गर्मी से राहत दिलाते हैं।",
      },
      biodiversity: {
        title: "जैव विविधता एवं पक्षी आवास (Avian Habitats)",
        desc: "पुराने साल, पीपल, बरगद और महुआ के पेड़ स्थानीय पक्षियों — जैसे भारतीय धूसर धनेश (हॉर्नबिल), ताम्रकार बसंता, चित्तीदार उल्लू, बड़ा तोता (राया तोता), पीलक और फलभक्षी चमगादड़ों — के लिए प्राकृतिक घोंसलों (tree hollows) का एकमात्र आश्रय हैं। नए पौधे कम से कम 40 वर्षों तक ऐसे खोह नहीं बना सकते।",
      },
      waterSoil: {
        title: "जल संचयन एवं मृदा संरक्षण",
        desc: "वृक्षों की जड़ें मानसून के पानी को सोखती हैं, धुर्वा बांध के निकट भूजल स्तर को सुधारती हैं और मिट्टी के कटाव को रोकती हैं।",
      },
      publicHealth: {
        title: "सार्वजनिक स्वास्थ्य एवं रहने योग्य स्थान",
        desc: "सड़क किनारे लगे छायादार पेड़ धूल कणों को छानते हैं, वाहनों के शोर को कम करते हैं और पैदल यात्रियों एवं स्कूली बच्चों को छाया प्रदान करते हैं।",
      },
    },
    badges: {
      verified: "सत्यापित आधिकारिक रिकॉर्ड",
      reported: "मीडिया / अपुष्ट रिपोर्ट",
      pending: "सत्यापन की प्रतीक्षा",
      disputed: "विवादित / संशोधित",
      demo: "डेमोंस्ट्रेशन डेटा",
    },
    footer: {
      disclaimer:
        "राँची नागरिक पोर्टल (Ranchi Civic Portal) राँची के नागरिकों और शोधकर्ताओं द्वारा संचालित एक स्वतंत्र, साक्ष्य-आधारित जनहित डेटा मंच है। यह कोई आधिकारिक सरकारी पोर्टल नहीं है।",
      peacefulStance:
        "नागरिक स्पष्टीकरण: यह मंच पर्यावरण, स्वास्थ्य और शहरी सेवाओं से जुड़े जनहित के मुद्दों पर रचनात्मक संवाद और प्रमाणिक डेटा साझा करने हेतु बनाया गया है।",
      rights: "खुला नागरिक डेटा हब। सभी रिकॉर्ड आधिकारिक स्रोतों से संदर्भित हैं।",
      privacy: "गोपनीयता नीति",
      terms: "उपयोग की शर्तें",
    },
  },
};
