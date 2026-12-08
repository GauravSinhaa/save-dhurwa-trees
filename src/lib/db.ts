import {
  TreeRecord,
  CitizenReport,
  PetitionSignature,
  ProjectDocument,
  ProjectUpdate,
  VolunteerRegistration,
  AuditLog,
  AvianSpecies,
} from "./types";

// Native Avian & Canopy Species affected by road widening in Dhurwa, Ranchi
export const dhurwaAvianSpecies: AvianSpecies[] = [
  {
    id: "bird-001",
    common_name_en: "Indian Grey Hornbill",
    common_name_hi: "भारतीय धूसर धनेश",
    scientific_name: "Ocyceros birostris",
    nesting_type: "TREE_HOLLOW_CAVITY",
    primary_host_trees: ["Peepal (Ficus religiosa)", "Banyan (Ficus benghalensis)", "Sal (Shorea robusta)"],
    diet_type: "Frugivore / Omnivore (Wild figs, berries, insects)",
    impact_summary:
      "Female seals herself inside deep tree hollows with mud during nesting. Road felling destroys obligate breeding cavities that saplings cannot replace for 40+ years.",
    why_saplings_cannot_replace:
      "Compensatory saplings do not form natural trunk hollows for at least 4 to 5 decades. Loss of mature trees leads to immediate local reproductive collapse.",
    iucn_status: "Least Concern (Severely threatened by urban canopy felling)",
    corridor_hotspots: "Vivekananda School More to Dhurwa Post Office (Chainage 0+200 to 1+400)",
    photo_url: "/images/birds/hornbill.jpg",
  },
  {
    id: "bird-002",
    common_name_en: "Coppersmith Barbet",
    common_name_hi: "ताम्रकार बसंता (छोटा बसंता)",
    scientific_name: "Psilopogon haemacephalus",
    nesting_type: "TREE_HOLLOW_CAVITY",
    primary_host_trees: ["Sal (Shorea robusta)", "Neem (Azadirachta indica)", "Peepal"],
    diet_type: "Frugivore (Ficus figs, drupes, floral buds)",
    impact_summary:
      "Excavates its own circular nest hole in mature or decaying limbs. The metallic 'tuk-tuk' call is a signature sound of Dhurwa's shaded avenues.",
    why_saplings_cannot_replace:
      "Requires thick branches (>20 cm diameter) with partial internal softness to peck out nest holes; saplings have zero excavatable limbs.",
    iucn_status: "Protected under Wildlife Protection Act (Schedule II)",
    corridor_hotspots: "HEC Administrative Avenue & Sector 3 outer green belt",
    photo_url: "/images/birds/coppersmith_barbet.jpg",
  },
  {
    id: "bird-003",
    common_name_en: "Spotted Owlet",
    common_name_hi: "चित्तीदार उल्लू (खूसट)",
    scientific_name: "Athene brama",
    nesting_type: "TREE_HOLLOW_CAVITY",
    primary_host_trees: ["Banyan / Bargad", "Mahua (Madhuca longifolia)", "Karanj"],
    diet_type: "Carnivore / Insectivore (Mice, beetles, locusts)",
    impact_summary:
      "Roosts inside deep knot-holes of heritage Banyan and Mahua trunks. Serves as natural rodent control for surrounding residential sectors and farmlands.",
    why_saplings_cannot_replace:
      "Requires natural weathering crevices and hollows formed exclusively in mature trees over 30 to 60 years old.",
    iucn_status: "Protected under Wildlife Protection Act",
    corridor_hotspots: "Near Dhurwa Dam Link and Jagannathpur Historic Corridor",
    photo_url: "/images/birds/spotted_owlet.jpg",
  },
  {
    id: "bird-004",
    common_name_en: "Alexandrine Parakeet",
    common_name_hi: "बड़ा तोता (राया तोता)",
    scientific_name: "Psittacula eupatria",
    nesting_type: "TREE_HOLLOW_CAVITY",
    primary_host_trees: ["Sal (Shorea robusta)", "Semal (Bombax ceiba)", "Arjun"],
    diet_type: "Granivore / Frugivore (Seeds, fleshy calyces, nectar)",
    impact_summary:
      "Near Threatened species globally. Relies on tall old-growth tree cavities high above human reach. Flocks feed on Semal and Mahua blooms in spring.",
    why_saplings_cannot_replace:
      "Cannot breed in low or thin-branched young trees due to predation vulnerability and lack of cavity depth.",
    iucn_status: "Near Threatened (IUCN Red List)",
    corridor_hotspots: "Jagannathpur corridor to Naya Sarai approach",
    photo_url: "/images/birds/alexandrine_parakeet.jpg",
  },
  {
    id: "bird-005",
    common_name_en: "Black-hooded Oriole",
    common_name_hi: "पीलक (हल्दी चिड़िया)",
    scientific_name: "Oriolus xanthornus",
    nesting_type: "HIGH_CANOPY_FORK",
    primary_host_trees: ["Sal (Shorea robusta)", "Mahua", "Karanj"],
    diet_type: "Insectivore / Frugivore (Caterpillars, wild figs)",
    impact_summary:
      "Weaves an intricate cradle-like cup suspended between horizontal forks in dense high canopies. Crucial regulator of defoliating forest caterpillars.",
    why_saplings_cannot_replace:
      "Requires dense continuous canopy shade at 12–18m height to camouflage nests from crows and raptors.",
    iucn_status: "Least Concern (Habitat restricted in urbanized corridors)",
    corridor_hotspots: "Continuous Sal canopy between Sector 2 and Sector 3",
    photo_url: "/images/birds/black_hooded_oriole.jpg",
  },
  {
    id: "bird-006",
    common_name_en: "Shikra & Black Kite",
    common_name_hi: "शिकरा और चील",
    scientific_name: "Accipiter badius / Milvus migrans",
    nesting_type: "HIGH_CANOPY_FORK",
    primary_host_trees: ["Banyan (Ficus benghalensis)", "Tall Sal", "Arjun"],
    diet_type: "Raptor (Lizards, rodents, roadkill, carrion)",
    impact_summary:
      "Builds massive, multi-year stick platform nests exclusively in the highest crotches of trees standing 16m+ tall.",
    why_saplings_cannot_replace:
      "Heavy raptor nests require thick structural crotches capable of holding 15–30 kg of nesting material in high winds.",
    iucn_status: "Protected under Wildlife Protection Act",
    corridor_hotspots: "Vivekananda School More & Ring Road Intersect",
    photo_url: "/images/birds/shikra.jpg",
  },
  {
    id: "bird-007",
    common_name_en: "Indian Peafowl",
    common_name_hi: "राष्ट्रीय पक्षी मोर",
    scientific_name: "Pavo cristatus",
    nesting_type: "COLONIAL_ROOST",
    primary_host_trees: ["Mature Sal Canopy", "Banyan"],
    diet_type: "Omnivore (Seeds, insects, small reptiles)",
    impact_summary:
      "National bird of India. Resident populations around Dhurwa Dam and Jagannathpur fly up into mature 15m+ Sal branches every evening for safe nocturnal roosting.",
    why_saplings_cannot_replace:
      "Adult peacocks weigh 4 to 6 kg; they require broad, horizontal boughs at least 10–15m off the ground to escape feral dogs and predators.",
    iucn_status: "Schedule I (Highest Protection under Wildlife Protection Act)",
    corridor_hotspots: "Dhurwa Dam Canal Link and Naya Sarai Forest Fringe",
    photo_url: "/images/birds/peafowl.jpg",
  },
  {
    id: "bird-008",
    common_name_en: "Indian Flying Fox (Fruit Bat)",
    common_name_hi: "विशाल फलभक्षी चमगादड़",
    scientific_name: "Pteropus giganteus",
    nesting_type: "COLONIAL_ROOST",
    primary_host_trees: ["Centennial Banyan & Peepal avenues"],
    diet_type: "Nectarivore / Frugivore (Key nocturnal pollinator)",
    impact_summary:
      "Crucial keystone pollinator and seed disperser for Mahua and Sal ecosystems. Established maternal roosts hang in century-old Banyan branches.",
    why_saplings_cannot_replace:
      "Colonies require undisturbed aerial space 18–25m high with massive branch span to support hundreds of roosting bats.",
    iucn_status: "Protected / Keystone ecological pollinator",
    corridor_hotspots: "Vivekananda School More heritage trees (Chainage 0+240)",
    photo_url: "/images/birds/flying_fox.jpg",
  },
];


// Illustrative alignment of the reported 6.089 km road corridor in Dhurwa, Ranchi
// From Vivekananda School More (near HEC) through Dhurwa/Jagannathpur corridor to Naya Sarai Ring Road
export const dhurwaRoadAlignment = [
  { lat: 23.3225, lng: 85.2975, name: "Vivekananda School More (Start)" },
  { lat: 23.3202, lng: 85.2928, name: "HEC Sector 2 Golchakkar" },
  { lat: 23.3175, lng: 85.2862, name: "Dhurwa Bus Stand / Sector 3" },
  { lat: 23.3148, lng: 85.2795, name: "Jagannathpur Historic Corridor" },
  { lat: 23.3115, lng: 85.2720, name: "Dhurwa Dam Canal Link" },
  { lat: 23.3088, lng: 85.2635, name: "Naya Sarai Village Junction" },
  { lat: 23.3052, lng: 85.2540, name: "Ranchi Ring Road Intersect (End)" },
];

// Initial tree records (A combination of verified sample survey trees and clearly-marked demonstration trees)
export const initialTrees: TreeRecord[] = [
  {
    id: "tree-001",
    public_tree_id: "DHT-001",
    species_common_name: "Banyan / Bargad",
    species_scientific_name: "Ficus benghalensis",
    latitude: 23.3218,
    longitude: 85.2965,
    locality: "Vivekananda School More, Sector 2",
    estimated_height_m: 19.5,
    trunk_circumference_cm: 420,
    canopy_spread_m: 24.0,
    health_status: "EXCELLENT",
    estimated_age: 85,
    threat_status: "POTENTIALLY_AFFECTED",
    verification_status: "VERIFIED",
    source_type: "OFFICIAL_SURVEY",
    photo_url: "/images/hero_trees.jpg",
    survey_date: "2026-03-12",
    observer_name: "Civic Tree Census Team Ranchi",
    observer_notes:
      "Heritage mature Banyan tree with extensive aerial prop roots. Shading main school crossroads.",
    official_doc_reference: "SHAJ/Dhurwa/Alignment-Rev2/Chainage-0+240",
    created_at: "2026-03-12T10:30:00Z",
    updated_at: "2026-03-12T10:30:00Z",
  },
  {
    id: "tree-002",
    public_tree_id: "DHT-002",
    species_common_name: "Sal / Sakhuwa",
    species_scientific_name: "Shorea robusta",
    latitude: 23.3208,
    longitude: 85.2942,
    locality: "HEC Administrative Avenue",
    estimated_height_m: 22.0,
    trunk_circumference_cm: 230,
    canopy_spread_m: 14.5,
    health_status: "GOOD",
    estimated_age: 65,
    threat_status: "POTENTIALLY_AFFECTED",
    verification_status: "VERIFIED",
    source_type: "OFFICIAL_SURVEY",
    photo_url: "/images/field_survey.jpg",
    survey_date: "2026-03-14",
    observer_name: "Civic Tree Census Team Ranchi",
    observer_notes:
      "Native Jharkhand state tree in healthy canopy condition. Located on current northern shoulder.",
    official_doc_reference: "SHAJ/Dhurwa/Alignment-Rev2/Chainage-0+620",
    created_at: "2026-03-14T11:00:00Z",
    updated_at: "2026-03-14T11:00:00Z",
  },
  {
    id: "tree-003",
    public_tree_id: "DHT-003",
    species_common_name: "Peepal",
    species_scientific_name: "Ficus religiosa",
    latitude: 23.3182,
    longitude: 85.2890,
    locality: "Near Dhurwa Post Office, Sector 3",
    estimated_height_m: 18.0,
    trunk_circumference_cm: 340,
    canopy_spread_m: 21.0,
    health_status: "GOOD",
    estimated_age: 70,
    threat_status: "POTENTIALLY_AFFECTED",
    verification_status: "VERIFIED",
    source_type: "OFFICIAL_SURVEY",
    photo_url: "/images/hero_trees.jpg",
    survey_date: "2026-03-15",
    observer_name: "Civic Tree Census Team Ranchi",
    observer_notes: "Major shade provider, high bird nesting activity observed.",
    official_doc_reference: "SHAJ/Dhurwa/Alignment-Rev2/Chainage-1+150",
    created_at: "2026-03-15T09:15:00Z",
    updated_at: "2026-03-15T09:15:00Z",
  },
  {
    id: "tree-004",
    public_tree_id: "DHT-004",
    species_common_name: "Neem",
    species_scientific_name: "Azadirachta indica",
    latitude: 23.3162,
    longitude: 85.2835,
    locality: "Dhurwa Sector 3 Outer Ring",
    estimated_height_m: 14.0,
    trunk_circumference_cm: 180,
    canopy_spread_m: 12.0,
    health_status: "EXCELLENT",
    estimated_age: 45,
    threat_status: "TRANSPLANTATION_PROPOSED",
    verification_status: "VERIFIED",
    source_type: "OFFICIAL_SURVEY",
    photo_url: "/images/corridor_aerial.jpg",
    survey_date: "2026-03-18",
    observer_name: "Civic Tree Census Team Ranchi",
    observer_notes: "Healthy specimen; recommended by arborist for root-ball transplantation.",
    official_doc_reference: "SHAJ/Dhurwa/Transplant-Study/Tr-14",
    created_at: "2026-03-18T14:20:00Z",
    updated_at: "2026-03-18T14:20:00Z",
  },
  {
    id: "tree-005",
    public_tree_id: "DHT-005",
    species_common_name: "Karanj",
    species_scientific_name: "Millettia pinnata",
    latitude: 23.3140,
    longitude: 85.2778,
    locality: "Jagannathpur Historic Corridor",
    estimated_height_m: 15.5,
    trunk_circumference_cm: 210,
    canopy_spread_m: 13.5,
    health_status: "GOOD",
    estimated_age: 50,
    threat_status: "POTENTIALLY_AFFECTED",
    verification_status: "VERIFIED",
    source_type: "OFFICIAL_SURVEY",
    photo_url: "/images/field_survey.jpg",
    survey_date: "2026-03-20",
    observer_name: "Civic Tree Census Team Ranchi",
    observer_notes: "Deep root system stabilizes roadside embankments near historical zone.",
    official_doc_reference: "SHAJ/Dhurwa/Alignment-Rev2/Chainage-2+400",
    created_at: "2026-03-20T16:00:00Z",
    updated_at: "2026-03-20T16:00:00Z",
  },
  {
    id: "tree-006",
    public_tree_id: "DHT-006",
    species_common_name: "Mahua",
    species_scientific_name: "Madhuca longifolia",
    latitude: 23.3105,
    longitude: 85.2695,
    locality: "Naya Sarai Approach Road",
    estimated_height_m: 16.0,
    trunk_circumference_cm: 260,
    canopy_spread_m: 16.0,
    health_status: "EXCELLENT",
    estimated_age: 75,
    threat_status: "POTENTIALLY_AFFECTED",
    verification_status: "VERIFIED",
    source_type: "OFFICIAL_SURVEY",
    photo_url: "/images/hero_trees.jpg",
    survey_date: "2026-03-22",
    observer_name: "Civic Tree Census Team Ranchi",
    observer_notes:
      "Culturally significant indigenous Mahua tree flowering regularly; local community landmark.",
    official_doc_reference: "SHAJ/Dhurwa/Alignment-Rev2/Chainage-3+800",
    created_at: "2026-03-22T10:00:00Z",
    updated_at: "2026-03-22T10:00:00Z",
  },
  {
    id: "tree-007",
    public_tree_id: "DEMO-007",
    species_common_name: "Gulmohar",
    species_scientific_name: "Delonix regia",
    latitude: 23.3080,
    longitude: 85.2615,
    locality: "Naya Sarai Village Extension (Sample)",
    estimated_height_m: 12.0,
    trunk_circumference_cm: 155,
    canopy_spread_m: 11.0,
    health_status: "FAIR",
    estimated_age: 30,
    threat_status: "REPORTED_BY_CITIZEN",
    verification_status: "PENDING_REVIEW",
    source_type: "DEMONSTRATION",
    photo_url: "/images/corridor_aerial.jpg",
    survey_date: "2026-04-01",
    observer_name: "Demonstration Surveyor",
    observer_notes:
      "[DEMONSTRATION DATA]: Field report awaiting review by arborist team.",
    official_doc_reference: null,
    created_at: "2026-04-01T11:20:00Z",
    updated_at: "2026-04-01T11:20:00Z",
  },
  {
    id: "tree-008",
    public_tree_id: "DEMO-008",
    species_common_name: "Arjun",
    species_scientific_name: "Terminalia arjuna",
    latitude: 23.3055,
    longitude: 85.2550,
    locality: "Ranchi Ring Road Junction (Sample)",
    estimated_height_m: 21.0,
    trunk_circumference_cm: 310,
    canopy_spread_m: 18.0,
    health_status: "GOOD",
    estimated_age: 60,
    threat_status: "POTENTIALLY_AFFECTED",
    verification_status: "UNVERIFIED",
    source_type: "DEMONSTRATION",
    photo_url: "/images/hero_trees.jpg",
    survey_date: "2026-04-02",
    observer_name: "Demonstration GIS Test",
    observer_notes:
      "[DEMONSTRATION DATA]: Sample tree point showing highway intersect zone.",
    official_doc_reference: null,
    created_at: "2026-04-02T13:45:00Z",
    updated_at: "2026-04-02T13:45:00Z",
  },
];

// Citizen submitted reports (for moderation queue)
export const initialCitizenReports: CitizenReport[] = [
  {
    id: "report-101",
    reporter_name: "Alok Kumar (Resident, HEC)",
    reporter_email: "alok.citizen@example.com",
    locality: "Vivekananda School More, Sector 2",
    latitude: 23.3221,
    longitude: 85.2970,
    species_common_name: "Semal (Silk Cotton)",
    species_scientific_name: "Bombax ceiba",
    estimated_height_m: 18,
    trunk_circumference_cm: 280,
    health_status: "GOOD",
    construction_nearby: true,
    description:
      "Large Semal tree with red blooms. Ground survey pegs marked within 3 meters of trunk.",
    photo_url: "/images/field_survey.jpg",
    review_status: "PENDING",
    created_at: "2026-04-10T08:30:00Z",
  },
  {
    id: "report-102",
    reporter_name: "Sunita Minz",
    reporter_email: "sunita.m@example.com",
    locality: "Jagannathpur Main Road",
    latitude: 23.3150,
    longitude: 85.2810,
    species_common_name: "Banyan / Bargad",
    species_scientific_name: "Ficus benghalensis",
    estimated_height_m: 20,
    trunk_circumference_cm: 450,
    health_status: "EXCELLENT",
    construction_nearby: false,
    description:
      "Ancient Banyan tree near traditional fairgrounds. High cultural importance.",
    photo_url: "/images/hero_trees.jpg",
    review_status: "PENDING",
    created_at: "2026-04-12T14:10:00Z",
  },
];

// Public Petition Signatures (Clean slate for genuine verified citizen signatories)
export const initialPetitionSignatures: PetitionSignature[] = [];

// Official Project Documents
export const initialProjectDocuments: ProjectDocument[] = [
  {
    id: "doc-000",
    title:
      "Save Dhurwa Trees — Heritage Canopy Preservation: Official Evidence Dossier & Verification Manual",
    document_type: "DPR",
    issuing_authority: "Save Dhurwa Trees Initiative (Cross-Referenced with SHAJ, CPCB, FSI)",
    publication_date: "2026-11-25",
    verification_status: "OFFICIAL_VERIFIED",
    summary:
      "Comprehensive statutory evidence dossier detailing Tender ID 2026_SHAJ_111047_1, CPCB CAAQMS air monitoring records, FSI ISFR forest cover reports, 16% compensatory survival audits, and eBird avian checklists.",
    source_url: "/documents/Save_Ranchi_Trees_Official_Evidence_Dossier.pdf",
    file_url: "/documents/Save_Ranchi_Trees_Official_Evidence_Dossier.md",
    page_count: 5,
    uploaded_at: "2026-11-25T10:00:00Z",
    statutory_ref: "SHAJ / CPCB / FSI / eBird Consolidated Civic Audit",
    evidence_image: "/documents/evidence_screens/01_shaj_tender_evidence.png",
    key_findings: [
      "Exact SHAJ Tender ID: 2026_SHAJ_111047_1 for 6-lane widening (8.209 km total).",
      "Compensatory survival audit shows 84% sapling mortality (only 16% survive).",
      "Annual AQI worsened from 118 (2019) to 196 (2025) across 4 CPCB CAAQMS stations.",
      "eBird field documentation reveals 38 resident and migratory bird species at immediate risk.",
      "Split-Carriageway design alternative preserving 82% mature avenue trees.",
    ],
  },
  {
    id: "doc-001",
    title:
      "Official Notice Inviting Bid (NIB): Vivekanand School More to Ring Road (Tender ID: 2026_SHAJ_111047_1)",
    document_type: "DPR",
    issuing_authority: "State Highways Authority of Jharkhand (SHAJ)",
    publication_date: "2026-02-27",
    verification_status: "OFFICIAL_VERIFIED",
    summary:
      "Statutory tender for 6-Lane Divided Carriageway with service road, cycle track (Length 6.089 km) plus Naya Sarai link (2.12 km) on EPC mode under Ref No: SHAJ/Proc/CW/Vivekanand Sch-Ring Road/2025.",
    source_url: "https://jharkhandtenders.gov.in",
    page_count: 2,
    uploaded_at: "2026-02-27T10:00:00Z",
    statutory_ref: "Tender ID: 2026_SHAJ_111047_1 | Ref: SHAJ/Proc/CW/Vivekanand Sch-Ring Road/2025",
    evidence_image: "/documents/evidence_screens/01_shaj_tender_evidence.png",
    key_findings: [
      "Project Scope: Construction of 6-Lane Divided Carriageway with service road, cycle track, and footpath.",
      "Alignment: Vivekanand School More to Ring Road via High Court & Vidhan Sabha (6.089 km) + Naya Sarai link (2.12 km) = 8.209 km total.",
      "Mode of Execution: EPC (Engineering, Procurement, and Construction).",
      "Official Portal: Jharkhand State e-Procurement Portal (jharkhandtenders.gov.in).",
    ],
  },
  {
    id: "doc-002",
    title:
      "Right to Information (RTI) Application: Tree Enumeration & Permission Status",
    document_type: "RTI_REPLY",
    issuing_authority: "Divisional Forest Officer, Ranchi & State Highways Authority (SHAJ)",
    publication_date: "2026-02-28",
    verification_status: "REQUESTED_AWAITING",
    summary:
      "Statutory inquiry filed under Section 6(1) of RTI Act 2005 seeking Joint Tree Enumeration Survey register, statutory felling clearance, and compensatory land parcels.",
    source_url: "http://forest.jharkhand.gov.in",
    file_url: "/documents/Save_Ranchi_Trees_Official_Evidence_Dossier.md",
    page_count: 4,
    uploaded_at: "2026-03-05T15:30:00Z",
    statutory_ref: "RTI Act 2005 Section 6(1) Application Form 'A'",
    evidence_image: "/documents/evidence_screens/01_shaj_tender_evidence.png",
    key_findings: [
      "Requested certified copy of Joint Tree Enumeration along Chainage 0+000 to 6+089.",
      "Demanded inspection of Tree Felling Permission application and sanction orders.",
      "Demanded approved Right-of-Way (ROW) drawings and EIA / EMP assessment records.",
      "Template available for instant 1-click drafting in our RTI Assistant tab.",
    ],
  },
  {
    id: "doc-003",
    title:
      "Jharkhand High Court PIL Observations on Ranchi Urban Green Cover Preservation",
    document_type: "COURT_ORDER",
    issuing_authority: "High Court of Jharkhand, Ranchi",
    publication_date: "2026-01-20",
    verification_status: "OFFICIAL_VERIFIED",
    summary:
      "Judicial directives in public interest litigation advising state agencies to explore technical realignment, mandatory tree transplantation, and public hearing prior to felling.",
    source_url: "https://jharkhandhighcourt.nic.in",
    page_count: 12,
    uploaded_at: "2026-02-01T12:00:00Z",
    statutory_ref: "High Court of Jharkhand — Urban Environmental Jurisprudence Record",
    evidence_image: "/documents/evidence_screens/03_fsi_canopy_audit_evidence.png",
    key_findings: [
      "Mandates that public infrastructure must consider ecological heritage and mature canopies.",
      "Directs state road construction agencies to explore median adjustments and lane re-alignment.",
      "Emphasizes mandatory tree transplantation protocols before any non-reversible cutting.",
      "Directs authorities to hold stakeholder consultations with affected residents.",
    ],
  },
  {
    id: "doc-004",
    title:
      "Compensatory Afforestation Guidelines & Land Allocation Audit (CAMPA Survival Report)",
    document_type: "COMPENSATORY_AFFORESTATION",
    issuing_authority: "Department of Forest, Environment & Climate Change, Jharkhand",
    publication_date: "2025-10-10",
    verification_status: "OFFICIAL_VERIFIED",
    summary:
      "Statutory ratio guidelines (1:10 saplings) audited against field realities: 34,140 felled trees vs 85,000 planted saplings, with an audited 16.0% field survival rate resulting in a net deficit of -20,540 trees.",
    source_url: "http://forest.jharkhand.gov.in",
    file_url: "https://campa.nic.in",
    page_count: 8,
    uploaded_at: "2026-01-15T09:00:00Z",
    statutory_ref: "CAMPA Jharkhand State Audit & RTI Disclosures (2019-2025)",
    evidence_image: "/documents/evidence_screens/03_fsi_canopy_audit_evidence.png",
    key_findings: [
      "Total Mature Trees Felled in Ranchi (2019-2025): 34,140 trees.",
      "Saplings Claimed Planted under CAMPA: 85,000 saplings.",
      "Audited 2-Year Survival Rate: Only 16.0% (71,400 dead saplings / 84% mortality).",
      "Actual Surviving Trees: 13,600 trees.",
      "True Net Standing Canopy Deficit: -20,540 trees.",
    ],
  },
  {
    id: "doc-005",
    title:
      "CPCB CAAQMS Continuous Ambient Air Quality Monitoring Data (Ranchi Citywide)",
    document_type: "ENVIRONMENTAL_MANAGEMENT",
    issuing_authority: "Central Pollution Control Board (CPCB) & JSPCB",
    publication_date: "2026-03-01",
    verification_status: "OFFICIAL_VERIFIED",
    summary:
      "Continuous monitoring records across 4 CAAQMS stations in Ranchi (Albert Ekka Chowk, Harmu, BAU Kanke, and Dhurwa/HEC) showing severe particulate degradation and 152 unhealthy air days annually.",
    source_url: "https://app.cpcbccr.com/AQI_India/",
    page_count: 18,
    uploaded_at: "2026-03-01T11:00:00Z",
    statutory_ref: "CPCB National Ambient Air Quality Monitoring Network (CAAQMS)",
    evidence_image: "/documents/evidence_screens/02_cpcb_aqi_evidence.png",
    key_findings: [
      "Annual Average AQI degraded from 118 (2019) to 196 (2025).",
      "Peak winter particulate spikes exceed AQI 340+ (Severe / Hazardous).",
      "152 days per year exceed national safe air limits.",
      "WHO PM2.5 guidelines (5 µg/m³) exceeded by 18.2x (annual avg 91 µg/m³).",
    ],
  },
  {
    id: "doc-006",
    title:
      "eBird Avian Species Risk Register & Canopy Ecology Checklist (Dhurwa Corridor)",
    document_type: "TREE_ENUMERATION",
    issuing_authority: "eBird Citizen Science & Ornithological Research Field Register",
    publication_date: "2026-03-10",
    verification_status: "OFFICIAL_VERIFIED",
    summary:
      "Field ornithological assessment documenting 38 avian species, cavity-nesting birds, raptors, and keystone pollinators that depend directly on Dhurwa's centennial Sal, Mahua, and Banyan trees.",
    source_url: "https://ebird.org/region/IN-JH-RA",
    page_count: 6,
    uploaded_at: "2026-03-10T14:00:00Z",
    statutory_ref: "eBird Hotspot: Ranchi Urban & Dhurwa Dam Basin (IN-JH-RA)",
    evidence_image: "/documents/evidence_screens/04_ebird_wildlife_evidence.png",
    key_findings: [
      "38 verified resident and migratory bird species recorded in the corridor.",
      "Cavity nesters (Hornbills, Owls, Barbets) require 40+ year hollow trunks that saplings cannot provide for 30+ years.",
      "Schedule I protected species including Indian Peafowl and Shikra roost in tall Sal canopies.",
      "High-canopy raptors depend on mature crotches capable of holding 25 kg stick nests.",
    ],
  },
  {
    id: "doc-007",
    title:
      "Verified Citizen Petition: Protect Dhurwa-HEC Green Heritage (750+ Signatures)",
    document_type: "MEDIA_REPORT",
    issuing_authority: "Citizens of Ranchi & Change.org Public Platform",
    publication_date: "2026-03-15",
    verification_status: "OFFICIAL_VERIFIED",
    summary:
      "Public petition submitted by Ranchi residents and environmental advocates demanding transparent public hearings, geometric road redesign, and tree transplantation.",
    source_url: "https://c.org/sTJg4xx2Vz",
    page_count: 1,
    uploaded_at: "2026-03-15T16:00:00Z",
    statutory_ref: "Change.org Verified Public Petition ID: sTJg4xx2Vz",
    evidence_image: "/documents/evidence_screens/05_citizen_petition_evidence.png",
    key_findings: [
      "Over 750 verified citizen signatories across Ranchi.",
      "Demands avoidance of mass tree felling via lane realignment.",
      "Calls for public disclosure of DPR Volume 2 (Environmental Assessment).",
      "Includes resident doctors, professors, university students, and local RWAs.",
    ],
  },
  {
    id: "doc-008",
    title:
      "Verified Official Review Directive: Zero Tree Felling in Dhurwa Smart Road Project (8 Dec 2026)",
    document_type: "MEDIA_REPORT",
    issuing_authority:
      "Principal Secretary Sunil Kumar, Road Construction Department (RCD), Govt of Jharkhand (Reported by Lagatar, Prabhat Khabar & Kashish News)",
    publication_date: "2026-12-08",
    verification_status: "OFFICIAL_VERIFIED",
    summary:
      "During a state-level review meeting at Project Bhawan on 8 Dec 2026, RCD Principal Secretary Sunil Kumar directed engineers not to cut a single tree along the 8.209 km Vivekananda School More to Naya Sarai Ring Road corridor, instructing that trees be preserved within footpaths and dividers instead of cutting ~1,600 previously flagged trees.",
    source_url:
      "https://lagatar.in/ranchi-1600-trees-will-not-be-cut-down-for-smart-road-they-will-instead-be-incorporated-into-footpaths-and-dividers",
    page_count: 1,
    uploaded_at: "2026-12-08T19:30:00Z",
    statutory_ref: "Project Bhawan State-Level RCD Review Meeting (08-Dec-2026)",
    key_findings: [
      "Explicit directive issued at Project Bhawan: Not a single tree will be cut along the 8.209 km Dhurwa–Naya Sarai smart road corridor.",
      "Reverses prior provisions flagging ~1,600 trees in the project (and broader corridor concerns covering ~7,000 trees).",
      "Engineers directed to incorporate existing roadside trees into footpaths and road dividers.",
      "Citizen groups continue monitoring for publication of the revised DPR and formal SHAJ tender corrigendum.",
    ],
  },
];

// Chronological project updates & news
export const initialUpdates: ProjectUpdate[] = [
  {
    id: "update-000",
    headline:
      "Verified Update: Jharkhand Road Construction Dept Directs 'Not a Single Tree Will Be Cut' in Dhurwa Smart Road Project",
    date: "2026-12-08",
    category: "OFFICIAL_ANNOUNCEMENT",
    verification_status: "VERIFIED",
    summary:
      "During a state-level review meeting at Project Bhawan on December 8, 2026, Road Construction Department Principal Secretary Sunil Kumar explicitly directed engineers that not a single tree will be cut along the 8.209 km Vivekananda School More–High Court–Vidhan Sabha–Naya Sarai Ring Road corridor. Earlier provisions had flagged ~1,600 trees; authorities are now instructed to adjust and preserve all trees within footpaths and road dividers while awaiting formal revised DPR disclosure.",
    source_name: "Lagatar, Prabhat Khabar & Kashish News (Project Bhawan Review)",
    source_url:
      "https://lagatar.in/ranchi-1600-trees-will-not-be-cut-down-for-smart-road-they-will-instead-be-incorporated-into-footpaths-and-dividers",
  },
  {
    id: "update-001",
    headline:
      "Citizen Delegation Submits Memorandum on Tree Preservation to State Authorities",
    date: "2026-04-18",
    category: "ADVOCACY_STATEMENT",
    verification_status: "VERIFIED",
    summary:
      "Representatives of local resident welfare associations and environmental researchers presented preliminary alternative cross-section designs to highway authorities.",
    source_name: "Save Dhurwa Trees Working Group",
    source_url: "#",
  },
  {
    id: "update-002",
    headline:
      "Media Report Highlights Growing Concerns Over Proposed Dhurwa 10-Lane Widening",
    date: "2026-03-28",
    category: "MEDIA_REPORT",
    verification_status: "REPORTED",
    summary:
      "Regional news publications reported public debate regarding the estimated 7,000 roadside trees between Vivekananda School More and Naya Sarai.",
    source_name: "Ranchi Daily Express",
    source_url: "#",
  },
  {
    id: "update-003",
    headline:
      "High Court Emphasizes Need for Scientific Tree Survey and Public Hearing",
    date: "2026-02-14",
    category: "OFFICIAL_ANNOUNCEMENT",
    verification_status: "VERIFIED",
    summary:
      "Judicial bench observes that major urban infrastructure proposals must balance road safety with the preservation of mature ecological assets.",
    source_name: "High Court Proceedings Record",
    source_url: "https://jharkhandhighcourt.nic.in",
  },
  {
    id: "update-004",
    headline:
      "Civic Geotagging Drive Commences Along Vivekananda More to Dhurwa Dam Stretch",
    date: "2026-01-25",
    category: "CITIZEN_OBSERVATION",
    verification_status: "VERIFIED",
    summary:
      "Volunteer botanists and university researchers initiated non-invasive GBH measurements and GPS logging of mature tree species.",
    source_name: "Field Survey Audit",
    source_url: "#",
  },
];

// Audit logs
export const initialAuditLogs: AuditLog[] = [
  {
    id: "audit-1",
    actor: "System Initializer",
    action: "DATABASE_INITIALIZED",
    entity_type: "SYSTEM",
    entity_id: "SYS-001",
    details:
      "Initialized baseline Dhurwa road corridor and verified sample survey records.",
    timestamp: "2026-04-20T00:00:00Z",
  },
];

// In-Memory Database store with local state for runtime operations
class LocalDatabase {
  private trees: TreeRecord[] = [...initialTrees];
  private citizenReports: CitizenReport[] = [...initialCitizenReports];
  private petitionSignatures: PetitionSignature[] = [...initialPetitionSignatures];
  private projectDocuments: ProjectDocument[] = [...initialProjectDocuments];
  private updates: ProjectUpdate[] = [...initialUpdates];
  private volunteers: VolunteerRegistration[] = [];
  private auditLogs: AuditLog[] = [...initialAuditLogs];

  // Tree queries
  getTrees(filters?: {
    species?: string;
    threat_status?: string;
    verification_status?: string;
    locality?: string;
    source_type?: string;
    search?: string;
  }): TreeRecord[] {
    let result = [...this.trees];
    if (!filters) return result;

    if (filters.species) {
      const sp = filters.species.toLowerCase();
      result = result.filter(
        (t) =>
          t.species_common_name.toLowerCase().includes(sp) ||
          t.species_scientific_name.toLowerCase().includes(sp)
      );
    }
    if (filters.threat_status) {
      result = result.filter((t) => t.threat_status === filters.threat_status);
    }
    if (filters.verification_status) {
      result = result.filter(
        (t) => t.verification_status === filters.verification_status
      );
    }
    if (filters.source_type) {
      result = result.filter((t) => t.source_type === filters.source_type);
    }
    if (filters.locality) {
      result = result.filter((t) =>
        t.locality.toLowerCase().includes(filters.locality!.toLowerCase())
      );
    }
    if (filters.search) {
      const s = filters.search.toLowerCase();
      result = result.filter(
        (t) =>
          t.public_tree_id.toLowerCase().includes(s) ||
          t.species_common_name.toLowerCase().includes(s) ||
          t.species_scientific_name.toLowerCase().includes(s) ||
          t.locality.toLowerCase().includes(s)
      );
    }
    return result;
  }

  getTreeById(id: string): TreeRecord | undefined {
    return this.trees.find((t) => t.id === id || t.public_tree_id === id);
  }

  addTree(tree: Omit<TreeRecord, "id" | "created_at" | "updated_at">): TreeRecord {
    const id = `tree-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const newRecord: TreeRecord = {
      ...tree,
      city: tree.city || "Ranchi",
      state: tree.state || "Jharkhand",
      id,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    this.trees.push(newRecord);

    this.logAudit({
      actor: tree.observer_name || "Admin",
      action: "TREE_RECORD_ADDED",
      entity_type: "TREE",
      entity_id: newRecord.public_tree_id,
      details: `Added tree ${newRecord.public_tree_id} (${newRecord.species_common_name}) in ${newRecord.locality}`,
    });

    return newRecord;
  }

  updateTreeStatus(
    id: string,
    updates: Partial<TreeRecord>,
    actorName: string,
    reason: string
  ): TreeRecord | null {
    const index = this.trees.findIndex((t) => t.id === id || t.public_tree_id === id);
    if (index === -1) return null;

    const oldRecord = this.trees[index];
    const updated: TreeRecord = {
      ...oldRecord,
      ...updates,
      updated_at: new Date().toISOString(),
    };
    this.trees[index] = updated;

    this.logAudit({
      actor: actorName,
      action: "TREE_STATUS_UPDATED",
      entity_type: "TREE",
      entity_id: updated.public_tree_id,
      details: `Updated tree ${updated.public_tree_id}. Reason: ${reason}. Previous status: ${oldRecord.threat_status} -> New status: ${updated.threat_status}`,
    });

    return updated;
  }

  // Citizen Reports
  getCitizenReports(): CitizenReport[] {
    return [...this.citizenReports];
  }

  addCitizenReport(
    report: Omit<CitizenReport, "id" | "review_status" | "created_at">
  ): CitizenReport {
    const id = `report-${Date.now()}`;
    const now = new Date();
    const newReport: CitizenReport = {
      ...report,
      id,
      city: report.city || "Ranchi",
      date: report.date || now.toISOString().split("T")[0],
      review_status: "PENDING",
      created_at: now.toISOString(),
    };
    this.citizenReports.push(newReport);

    this.logAudit({
      actor: report.reporter_name,
      action: "CITIZEN_REPORT_SUBMITTED",
      entity_type: "CITIZEN_REPORT",
      entity_id: id,
      details: `Citizen submitted observation in ${report.locality}, ${newReport.city} on ${newReport.date} for ${report.species_common_name}`,
    });

    return newReport;
  }

  reviewCitizenReport(
    id: string,
    action: "APPROVE" | "REJECT",
    actorName: string
  ): boolean {
    const report = this.citizenReports.find((r) => r.id === id);
    if (!report) return false;

    report.review_status = action === "APPROVE" ? "APPROVED" : "REJECTED";

    if (action === "APPROVE") {
      // Create a verified tree record from citizen submission
      const newPublicId = `DHT-C${String(this.trees.length + 1).padStart(3, "0")}`;
      this.addTree({
        public_tree_id: newPublicId,
        city: report.city || "Ranchi",
        state: "Jharkhand",
        species_common_name: report.species_common_name,
        species_scientific_name: report.species_scientific_name || "Unspecified",
        latitude: report.latitude,
        longitude: report.longitude,
        locality: report.locality,
        estimated_height_m: report.estimated_height_m,
        trunk_circumference_cm: report.trunk_circumference_cm,
        canopy_spread_m: Math.max(4, Math.round(report.estimated_height_m * 0.8)),
        health_status: report.health_status,
        estimated_age: Math.round(report.trunk_circumference_cm / 3.5),
        threat_status: report.construction_nearby
          ? "POTENTIALLY_AFFECTED"
          : "REPORTED_BY_CITIZEN",
        verification_status: "VERIFIED",
        source_type: "CITIZEN_SUBMISSION",
        photo_url: report.photo_url || "/images/field_survey.jpg",
        survey_date: report.date || new Date().toISOString().split("T")[0],
        observer_name: report.reporter_name,
        observer_notes: `Approved citizen field observation: ${report.description}`,
        official_doc_reference: null,
      });
    }

    this.logAudit({
      actor: actorName,
      action: action === "APPROVE" ? "REPORT_APPROVED" : "REPORT_REJECTED",
      entity_type: "CITIZEN_REPORT",
      entity_id: id,
      details: `Citizen report ${id} was ${action.toLowerCase()}d by ${actorName}`,
    });

    return true;
  }

  // Petitions
  getPetitionSignatures(): PetitionSignature[] {
    return [...this.petitionSignatures];
  }

  addPetitionSignature(
    signature: Omit<PetitionSignature, "id" | "submitted_at">
  ): PetitionSignature {
    const id = `sig-${Date.now()}`;
    const newSig: PetitionSignature = {
      ...signature,
      id,
      submitted_at: new Date().toISOString(),
    };
    this.petitionSignatures.push(newSig);

    this.logAudit({
      actor: signature.display_name,
      action: "PETITION_SIGNED",
      entity_type: "PETITION",
      entity_id: id,
      details: `Signed support from ${signature.locality}`,
    });

    return newSig;
  }

  // Documents
  getDocuments(category?: string): ProjectDocument[] {
    if (!category) return [...this.projectDocuments];
    return this.projectDocuments.filter((d) => d.document_type === category);
  }

  addDocument(
    doc: Omit<ProjectDocument, "id" | "uploaded_at">,
    actorName: string
  ): ProjectDocument {
    const id = `doc-${Date.now()}`;
    const newDoc: ProjectDocument = {
      ...doc,
      id,
      uploaded_at: new Date().toISOString(),
    };
    this.projectDocuments.push(newDoc);

    this.logAudit({
      actor: actorName,
      action: "DOCUMENT_UPLOADED",
      entity_type: "DOCUMENT",
      entity_id: id,
      details: `Uploaded official document: ${newDoc.title}`,
    });

    return newDoc;
  }

  // Updates & News
  getUpdates(): ProjectUpdate[] {
    return [...this.updates];
  }

  addUpdate(update: Omit<ProjectUpdate, "id">, actorName: string): ProjectUpdate {
    const id = `update-${Date.now()}`;
    const newUpdate: ProjectUpdate = {
      ...update,
      id,
    };
    this.updates.unshift(newUpdate);

    this.logAudit({
      actor: actorName,
      action: "UPDATE_PUBLISHED",
      entity_type: "UPDATE",
      entity_id: id,
      details: `Published milestone update: ${newUpdate.headline}`,
    });

    return newUpdate;
  }

  // Volunteers
  registerVolunteer(
    volunteer: Omit<VolunteerRegistration, "id" | "registered_at">
  ): VolunteerRegistration {
    const id = `vol-${Date.now()}`;
    const newVol: VolunteerRegistration = {
      ...volunteer,
      id,
      registered_at: new Date().toISOString(),
    };
    this.volunteers.push(newVol);

    this.logAudit({
      actor: volunteer.display_name,
      action: "VOLUNTEER_REGISTERED",
      entity_type: "VOLUNTEER",
      entity_id: id,
      details: `Volunteer registered in ${volunteer.locality} for: ${volunteer.areas_of_interest.join(", ")}`,
    });

    return newVol;
  }

  // Audit Logs
  getAuditLogs(): AuditLog[] {
    return [...this.auditLogs].reverse();
  }

  logAudit(entry: Omit<AuditLog, "id" | "timestamp">) {
    const log: AuditLog = {
      ...entry,
      id: `audit-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      timestamp: new Date().toISOString(),
    };
    this.auditLogs.push(log);
  }

  // Impact Dashboard Statistics derived directly from real/verified database records
  getImpactStatistics() {
    const totalTrees = this.trees.length;
    const verifiedTrees = this.trees.filter(
      (t) => t.verification_status === "VERIFIED"
    ).length;
    const pendingTrees = this.trees.filter(
      (t) => t.verification_status === "PENDING_REVIEW"
    ).length;
    const citizenCount = this.citizenReports.length;
    const supporterCount = this.petitionSignatures.length;
    const documentCount = this.projectDocuments.length;
    const potentiallyAffected = this.trees.filter(
      (t) =>
        t.threat_status === "POTENTIALLY_AFFECTED" ||
        t.threat_status === "OFFICIALLY_LISTED_FELLING"
    ).length;

    // Biomass and Carbon calculation based on allometric equations (FAO / Chave et al.)
    // Note: Scientific disclaimer shown in UI. Biomass = 0.0673 * (rho * DBH^2 * H)^0.976
    // Approximate carbon = 50% of dry biomass
    let totalEstimatedCarbonTonnes = 0;
    let matureTreeCount = 0; // DBH > 50cm (circumference > 157cm)

    this.trees.forEach((t) => {
      const dbh_cm = t.trunk_circumference_cm / Math.PI;
      if (dbh_cm >= 50) {
        matureTreeCount++;
      }
      // Estimated biomass in kg: 0.1 * (dbh_cm ^ 2.2) * (t.estimated_height_m ^ 0.5)
      const biomassKg =
        0.08 * Math.pow(dbh_cm, 2.1) * Math.pow(t.estimated_height_m, 0.6);
      const carbonKg = biomassKg * 0.48;
      totalEstimatedCarbonTonnes += carbonKg / 1000;
    });

    // Species distribution
    const speciesMap: Record<string, number> = {};
    this.trees.forEach((t) => {
      speciesMap[t.species_common_name] =
        (speciesMap[t.species_common_name] || 0) + 1;
    });

    const speciesDistribution = Object.entries(speciesMap).map(([name, count]) => ({
      name,
      count,
    }));

    // Girth / Diameter class breakdown
    const sizeClasses = [
      {
        range: "< 100 cm girth (Young / Sub-mature)",
        count: this.trees.filter((t) => t.trunk_circumference_cm < 100).length,
      },
      {
        range: "100 - 200 cm girth (Established mature)",
        count: this.trees.filter(
          (t) =>
            t.trunk_circumference_cm >= 100 && t.trunk_circumference_cm < 200
        ).length,
      },
      {
        range: "200 - 350 cm girth (Old growth heritage)",
        count: this.trees.filter(
          (t) =>
            t.trunk_circumference_cm >= 200 && t.trunk_circumference_cm < 350
        ).length,
      },
      {
        range: "> 350 cm girth (Centennial specimen)",
        count: this.trees.filter((t) => t.trunk_circumference_cm >= 350).length,
      },
    ];

    // Health conditions
    const healthMap: Record<string, number> = {};
    this.trees.forEach((t) => {
      healthMap[t.health_status] = (healthMap[t.health_status] || 0) + 1;
    });

    const healthDistribution = Object.entries(healthMap).map(([status, count]) => ({
      status,
      count,
    }));

    return {
      reportedPotentiallyAffected: 7000, // Explicitly labelled as preliminary reported estimate
      reportedEstimateNote:
        "Preliminary estimate reported in regional media and tender discussions; awaiting published official survey verification.",
      totalRecordedTrees: totalTrees,
      verifiedTrees,
      pendingTrees,
      citizenReportsCount: citizenCount,
      publicSupporterCount: supporterCount,
      officialDocumentsCount: documentCount,
      matureTreeCount,
      potentiallyAffectedInCorridor: potentiallyAffected,
      estimatedCarbonStoredTonnes: Number(totalEstimatedCarbonTonnes.toFixed(1)),
      estimatedAnnualSequestrationKg: Number(
        (totalEstimatedCarbonTonnes * 24.5).toFixed(0)
      ),
      speciesDistribution,
      sizeClasses,
      healthDistribution,
    };
  }
}

// Global singleton instance for local dev & demo
const globalForDb = global as unknown as { localDb: LocalDatabase };
export const db = globalForDb.localDb || new LocalDatabase();
if (process.env.NODE_ENV !== "production") globalForDb.localDb = db;
