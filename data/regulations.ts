// State-by-state vape regulation data (representative; for production wire to OpenStates API)
export type StateRegulation = {
  code: string;
  name: string;
  flavorBan: "full" | "partial" | "none";
  taxRate: string; // descriptor
  taxValue: number; // % of wholesale OR per ml — simplified for calculator
  taxType: "wholesale" | "perML" | "retail";
  minAge: number;
  onlineSales: "allowed" | "restricted" | "banned";
  pmtaRequired: boolean;
  status: "strict" | "moderate" | "lenient";
  lastUpdate: string;
  notes: string;
};

export const STATES: StateRegulation[] = [
  {
    code: "CA",
    name: "California",
    flavorBan: "full",
    taxRate: "61.74% wholesale",
    taxValue: 61.74,
    taxType: "wholesale",
    minAge: 21,
    onlineSales: "restricted",
    pmtaRequired: true,
    status: "strict",
    lastUpdate: "2024-07-01",
    notes:
      "SB 793 bans most flavored tobacco. Online sales heavily restricted.",
  },
  {
    code: "NY",
    name: "New York",
    flavorBan: "full",
    taxRate: "20% retail",
    taxValue: 20,
    taxType: "retail",
    minAge: 21,
    onlineSales: "banned",
    pmtaRequired: true,
    status: "strict",
    lastUpdate: "2024-03-15",
    notes: "Flavored e-cigs banned. Direct-to-consumer shipping prohibited.",
  },
  {
    code: "TX",
    name: "Texas",
    flavorBan: "none",
    taxRate: "No state excise",
    taxValue: 0,
    taxType: "wholesale",
    minAge: 21,
    onlineSales: "allowed",
    pmtaRequired: true,
    status: "lenient",
    lastUpdate: "2024-01-10",
    notes: "No e-cig excise tax. Standard sales tax applies.",
  },
  {
    code: "FL",
    name: "Florida",
    flavorBan: "none",
    taxRate: "No excise",
    taxValue: 0,
    taxType: "wholesale",
    minAge: 21,
    onlineSales: "allowed",
    pmtaRequired: true,
    status: "lenient",
    lastUpdate: "2023-11-20",
    notes: "Recreational vape legal. Pending PMTA-only enforcement.",
  },
  {
    code: "MA",
    name: "Massachusetts",
    flavorBan: "full",
    taxRate: "75% wholesale",
    taxValue: 75,
    taxType: "wholesale",
    minAge: 21,
    onlineSales: "banned",
    pmtaRequired: true,
    status: "strict",
    lastUpdate: "2024-06-01",
    notes: "Highest excise tax in US. Flavored ban includes menthol.",
  },
  {
    code: "IL",
    name: "Illinois",
    flavorBan: "partial",
    taxRate: "15% wholesale",
    taxValue: 15,
    taxType: "wholesale",
    minAge: 21,
    onlineSales: "restricted",
    pmtaRequired: true,
    status: "moderate",
    lastUpdate: "2024-02-01",
    notes: "Chicago has additional flavor restrictions.",
  },
  {
    code: "WA",
    name: "Washington",
    flavorBan: "none",
    taxRate: "$0.27/ml + 9¢/ml ≥5ml",
    taxValue: 0.27,
    taxType: "perML",
    minAge: 21,
    onlineSales: "restricted",
    pmtaRequired: true,
    status: "moderate",
    lastUpdate: "2023-10-01",
    notes: "Per-mL excise scheme.",
  },
  {
    code: "OR",
    name: "Oregon",
    flavorBan: "partial",
    taxRate: "65% wholesale",
    taxValue: 65,
    taxType: "wholesale",
    minAge: 21,
    onlineSales: "restricted",
    pmtaRequired: true,
    status: "moderate",
    lastUpdate: "2024-04-12",
    notes: "Multnomah County has full flavor ban.",
  },
  {
    code: "NJ",
    name: "New Jersey",
    flavorBan: "full",
    taxRate: "10% retail + $0.10/ml",
    taxValue: 10,
    taxType: "retail",
    minAge: 21,
    onlineSales: "banned",
    pmtaRequired: true,
    status: "strict",
    lastUpdate: "2024-05-22",
    notes: "Flavored vape ban since 2020.",
  },
  {
    code: "CO",
    name: "Colorado",
    flavorBan: "none",
    taxRate: "50% wholesale",
    taxValue: 50,
    taxType: "wholesale",
    minAge: 21,
    onlineSales: "allowed",
    pmtaRequired: true,
    status: "moderate",
    lastUpdate: "2024-01-01",
    notes: "Tax escalating to 62% by 2027.",
  },
  {
    code: "GA",
    name: "Georgia",
    flavorBan: "none",
    taxRate: "7% wholesale + 5¢/ml",
    taxValue: 7,
    taxType: "wholesale",
    minAge: 21,
    onlineSales: "allowed",
    pmtaRequired: true,
    status: "lenient",
    lastUpdate: "2023-07-01",
    notes: "Registry-based enforcement starting 2024.",
  },
  {
    code: "PA",
    name: "Pennsylvania",
    flavorBan: "none",
    taxRate: "40% wholesale",
    taxValue: 40,
    taxType: "wholesale",
    minAge: 21,
    onlineSales: "allowed",
    pmtaRequired: true,
    status: "moderate",
    lastUpdate: "2023-09-15",
    notes: "PMTA registry under consideration.",
  },
  {
    code: "OH",
    name: "Ohio",
    flavorBan: "none",
    taxRate: "$0.10/ml",
    taxValue: 0.1,
    taxType: "perML",
    minAge: 21,
    onlineSales: "allowed",
    pmtaRequired: true,
    status: "lenient",
    lastUpdate: "2023-07-01",
    notes: "Preempts local flavor bans by state law.",
  },
  {
    code: "MI",
    name: "Michigan",
    flavorBan: "none",
    taxRate: "No excise (proposed)",
    taxValue: 0,
    taxType: "wholesale",
    minAge: 21,
    onlineSales: "allowed",
    pmtaRequired: true,
    status: "lenient",
    lastUpdate: "2024-03-01",
    notes: "2019 flavor ban struck down by courts.",
  },
  {
    code: "NC",
    name: "North Carolina",
    flavorBan: "none",
    taxRate: "$0.05/ml",
    taxValue: 0.05,
    taxType: "perML",
    minAge: 21,
    onlineSales: "allowed",
    pmtaRequired: true,
    status: "lenient",
    lastUpdate: "2023-01-01",
    notes: "Among lowest per-mL taxes nationally.",
  },
  {
    code: "VA",
    name: "Virginia",
    flavorBan: "none",
    taxRate: "$0.066/ml",
    taxValue: 0.066,
    taxType: "perML",
    minAge: 21,
    onlineSales: "allowed",
    pmtaRequired: true,
    status: "lenient",
    lastUpdate: "2023-07-01",
    notes: "Registry pending enforcement.",
  },
  {
    code: "AZ",
    name: "Arizona",
    flavorBan: "none",
    taxRate: "No excise",
    taxValue: 0,
    taxType: "wholesale",
    minAge: 21,
    onlineSales: "allowed",
    pmtaRequired: true,
    status: "lenient",
    lastUpdate: "2023-01-01",
    notes: "No state-level vape tax.",
  },
  {
    code: "MN",
    name: "Minnesota",
    flavorBan: "none",
    taxRate: "95% wholesale",
    taxValue: 95,
    taxType: "wholesale",
    minAge: 21,
    onlineSales: "restricted",
    pmtaRequired: true,
    status: "strict",
    lastUpdate: "2023-08-01",
    notes: "Highest wholesale rate in nation.",
  },
  {
    code: "UT",
    name: "Utah",
    flavorBan: "partial",
    taxRate: "56% wholesale",
    taxValue: 56,
    taxType: "wholesale",
    minAge: 21,
    onlineSales: "restricted",
    pmtaRequired: true,
    status: "moderate",
    lastUpdate: "2024-01-01",
    notes: "Limits flavors to tobacco/menthol in retail.",
  },
  {
    code: "RI",
    name: "Rhode Island",
    flavorBan: "full",
    taxRate: "80% wholesale",
    taxValue: 80,
    taxType: "wholesale",
    minAge: 21,
    onlineSales: "banned",
    pmtaRequired: true,
    status: "strict",
    lastUpdate: "2024-01-01",
    notes: "Flavored vape sales prohibited.",
  },
];

export type PMTAProduct = {
  brand: string;
  product: string;
  category: string;
  status: "authorized" | "pending" | "denied" | "withdrawn";
  decisionDate: string;
  submissionId: string;
};

export const PMTA_PRODUCTS: PMTAProduct[] = [
  {
    brand: "Vuse",
    product: "Solo Original 4.8%",
    category: "Tobacco",
    status: "authorized",
    decisionDate: "2021-10-12",
    submissionId: "PM0000548",
  },
  {
    brand: "Vuse",
    product: "Solo Menthol 4.8%",
    category: "Menthol",
    status: "authorized",
    decisionDate: "2024-06-21",
    submissionId: "PM0000587",
  },
  {
    brand: "NJOY",
    product: "ACE 2.4%",
    category: "Tobacco",
    status: "authorized",
    decisionDate: "2022-04-26",
    submissionId: "PM0001144",
  },
  {
    brand: "NJOY",
    product: "ACE Menthol 2.4%",
    category: "Menthol",
    status: "authorized",
    decisionDate: "2024-06-21",
    submissionId: "PM0001167",
  },
  {
    brand: "Logic",
    product: "Power Tobacco",
    category: "Tobacco",
    status: "authorized",
    decisionDate: "2022-03-24",
    submissionId: "PM0001031",
  },
  {
    brand: "JUUL",
    product: "JUUL Tobacco 5%",
    category: "Tobacco",
    status: "pending",
    decisionDate: "—",
    submissionId: "PM0000553",
  },
  {
    brand: "JUUL",
    product: "JUUL Menthol 5%",
    category: "Menthol",
    status: "pending",
    decisionDate: "—",
    submissionId: "PM0000554",
  },
  {
    brand: "Elf Bar",
    product: "BC5000 Mango",
    category: "Fruit",
    status: "denied",
    decisionDate: "2023-05-15",
    submissionId: "PM0009823",
  },
  {
    brand: "Puff Bar",
    product: "Plus Lush Ice",
    category: "Fruit/Menthol",
    status: "denied",
    decisionDate: "2022-09-30",
    submissionId: "PM0007211",
  },
  {
    brand: "Lost Mary",
    product: "OS5000 Blueberry",
    category: "Fruit",
    status: "denied",
    decisionDate: "2024-02-08",
    submissionId: "PM0011402",
  },
  {
    brand: "Breeze",
    product: "Pro Strawberry",
    category: "Fruit",
    status: "withdrawn",
    decisionDate: "2023-08-12",
    submissionId: "PM0008871",
  },
  {
    brand: "Geek Bar",
    product: "Pulse Watermelon",
    category: "Fruit",
    status: "denied",
    decisionDate: "2024-09-05",
    submissionId: "PM0012044",
  },
];

export type Recall = {
  id: string;
  date: string;
  brand: string;
  product: string;
  reason: string;
  severity: "I" | "II" | "III";
  units: string;
};

export const RECALLS: Recall[] = [
  {
    id: "F-2024-2841",
    date: "2024-11-18",
    brand: "Esco Bars",
    product: "Mega 5000 — Multiple Flavors",
    reason: "Battery thermal runaway risk",
    severity: "I",
    units: "184,000",
  },
  {
    id: "F-2024-2719",
    date: "2024-10-04",
    brand: "Hyde",
    product: "Edge Recharge 3300",
    reason: "Mislabeled nicotine concentration (8% vs 5%)",
    severity: "II",
    units: "62,500",
  },
  {
    id: "F-2024-2588",
    date: "2024-08-22",
    brand: "Funky Republic",
    product: "Ti7000 Cherry",
    reason: "Heavy metal contamination above limits",
    severity: "I",
    units: "41,200",
  },
  {
    id: "F-2024-2401",
    date: "2024-06-30",
    brand: "Lost Mary",
    product: "MO20000 Pro",
    reason: "Charging port short circuit",
    severity: "II",
    units: "118,000",
  },
  {
    id: "F-2024-2199",
    date: "2024-04-12",
    brand: "Geek Bar",
    product: "Skyview 25k",
    reason: "Counterfeit units in distribution",
    severity: "III",
    units: "9,800",
  },
  {
    id: "F-2024-1944",
    date: "2024-02-09",
    brand: "RAZ",
    product: "TN9000 Strawberry",
    reason: "Leaking e-liquid reservoir",
    severity: "II",
    units: "23,400",
  },
];

export type NewsItem = {
  source: string;
  title: string;
  excerpt: string;
  time: string;
  category: "Federal" | "State" | "Industry" | "Health" | "Litigation";
};

export const NEWS: NewsItem[] = [
  {
    source: "Reuters",
    title: "FDA authorizes first menthol e-cigarettes from NJOY and Vuse",
    excerpt:
      "Marking a significant policy shift, the agency cited evidence that menthol products help adult smokers transition.",
    time: "2h ago",
    category: "Federal",
  },
  {
    source: "AP News",
    title: "Massachusetts proposes raising vape excise tax to 90%",
    excerpt:
      "Senate Bill 2841 would push wholesale tax 15 points higher than current rate, the highest in the nation.",
    time: "6h ago",
    category: "State",
  },
  {
    source: "Bloomberg",
    title: "Altria writes down $2.6B on NJOY acquisition amid PMTA delays",
    excerpt:
      "Tobacco giant reports impairment as authorization timeline slips for menthol portfolio.",
    time: "1d ago",
    category: "Industry",
  },
  {
    source: "NEJM",
    title:
      "New cohort study links daily vaping to elevated cardiovascular markers",
    excerpt:
      "Five-year longitudinal data from 14,200 participants published this week.",
    time: "1d ago",
    category: "Health",
  },
  {
    source: "Law360",
    title:
      "Fifth Circuit denies Triton Distribution rehearing on flavored e-liquid PMTA",
    excerpt:
      "Sets up potential Supreme Court review of FDA marketing denial orders.",
    time: "2d ago",
    category: "Litigation",
  },
  {
    source: "Politico",
    title: "House subcommittee schedules hearing on illicit disposable imports",
    excerpt:
      "Customs intercepted record 1.4M units in October alone, bipartisan concern grows.",
    time: "3d ago",
    category: "Federal",
  },
];

export type QuitResource = {
  name: string;
  type: "Hotline" | "App" | "Program" | "Therapy";
  contact: string;
  description: string;
  free: boolean;
};

export const QUIT_RESOURCES: QuitResource[] = [
  {
    name: "1-800-QUIT-NOW",
    type: "Hotline",
    contact: "1-800-784-8669",
    description:
      "Free coaching from trained quit specialists, 24/7 in all 50 states.",
    free: true,
  },
  {
    name: "This is Quitting",
    type: "App",
    contact: "Text DITCHVAPE to 88709",
    description:
      "Truth Initiative SMS program with 600k+ enrollees, designed for teens & young adults.",
    free: true,
  },
  {
    name: "smokefree.gov",
    type: "Program",
    contact: "smokefree.gov/vapefree",
    description:
      "HHS-backed digital toolkit including quit plans, craving trackers, and live chat.",
    free: true,
  },
  {
    name: "EX Program",
    type: "Program",
    contact: "becomeanex.org",
    description:
      "Mayo Clinic + Truth Initiative joint program, proven 5x quit rate vs cold turkey.",
    free: true,
  },
  {
    name: "Nicotine Replacement Therapy",
    type: "Therapy",
    contact: "Patches / gum / lozenges",
    description:
      "FDA-approved NRT roughly doubles quit success when combined with counseling.",
    free: false,
  },
  {
    name: "Bupropion / Varenicline",
    type: "Therapy",
    contact: "Rx via clinician",
    description:
      "Prescription cessation aids with documented efficacy for nicotine dependence.",
    free: false,
  },
];
