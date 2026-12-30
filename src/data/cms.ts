export interface CaseStudySection {
  number: string;
  title: string;
  content: string;
  flowSteps?: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  slug: string;
  number: string;
  role: string;
  year: string;
  client: string;
  status?: string;
  cover: string;
  summary: string;
  tags: string;
  body: string;
  galleryA: string;
  galleryB: string;
  liveDemoUrl?: string;
  sourceCodeUrl?: string;
  videoDemoUrl?: string;
  caseStudy?: CaseStudySection[];
}

export interface ExperimentItem {
  id: string;
  title: string;
  slug: string;
  number: string;
  sketch: "orbit" | "flow" | "scan" | "dither" | "rain" | "pulse";
  year: string;
  note: string;
}

export interface RecognitionItem {
  id: string;
  title: string;
  slug: string;
  year: string;
  label: string;
  order: number;
}

export const academicSnapshot = "SAT 1600 (800M / 800EBRW) · IELTS 7.0";

export const projects: ProjectItem[] = [
  {
    id: "medguard-01",
    title: "MedGuard",
    slug: "medguard",
    number: "01",
    role: "Full-Stack Web App",
    year: "2026",
    client: "Counterfeit Medicine Alert",
    status: "Prototype",
    cover: "https://framerusercontent.com/images/mXIAhAiFTGBgD7XP7L9aFm2k.webp",
    summary:
      "A counterfeit medicine alert web application designed to help users verify medication authenticity and spot anomalies early.",
    tags: "TypeScript · React · Verification API",
    body: "MedGuard addresses the real-world gap in accessible medication verification. Users enter or scan packaging details, cross-reference against structured registry records, and receive immediate risk alerts with clear next-step guidance.",
    galleryA: "https://framerusercontent.com/images/y8S8aCGTSrcbBdEnw9zMRnIUl8.webp",
    galleryB: "https://framerusercontent.com/images/IlIxe8vKDIQiFXeVz536CoxnNA.webp",
    liveDemoUrl: "https://newportfolio-omega-flax.vercel.app/work/medguard",
    sourceCodeUrl: "https://github.com/",
    caseStudy: [
      {
        number: "01",
        title: "Problem / Context",
        content:
          "Counterfeit and substandard medications pose serious health risks, yet everyday consumers lack a fast, understandable interface to verify batch numbers and packaging details before taking a dose.",
      },
      {
        number: "02",
        title: "Core Features",
        content:
          "Batch & registration lookup · Automated mismatch & expiry cross-checking · High-contrast alert states separating verified, caution, and high-risk results.",
      },
      {
        number: "03",
        title: "Workflow / Architecture",
        content: "Structured three-stage verification pipeline from user input to actionable alert.",
        flowSteps: ["Input (Code / Batch)", "Cross-Check & Validation", "Alert Result & Guidance"],
      },
      {
        number: "04",
        title: "Technical Challenges",
        content:
          "Normalizing inconsistent batch code formats across manufacturers required building a tolerant parser and fallback matching layer so minor formatting differences do not trigger false negatives.",
      },
      {
        number: "05",
        title: "Limitations & Next Steps",
        content:
          "Currently relies on curated reference records; next steps include integrating official national pharmacy APIs and adding offline-ready barcode scanning.",
      },
      {
        number: "06",
        title: "Personal Reflection",
        content:
          "Building MedGuard shifted how I think about interface clarity: when a user is checking whether medicine is safe, visual hierarchy and unambiguous warning copy matter just as much as backend accuracy.",
      },
    ],
  },
  {
    id: "personal-finance-02",
    title: "Personal Finance",
    slug: "personal-finance",
    number: "02",
    role: "Budgeting Web App",
    year: "2026",
    client: "Expense & Budget Tracker",
    status: "Beta",
    cover: "https://framerusercontent.com/images/3VZgjuQVS8hoNLvZ8XYTEqoGkIg.webp",
    summary:
      "A personal finance and budgeting web app built for fast transaction entry, category limits, and calm spending visibility.",
    tags: "React · TypeScript · Data Visualization",
    body: "Designed for students and young builders who abandon bloated spreadsheets. The interface prioritizes a zero-friction transaction log, real-time remaining budget indicators, and monthly trend breakdowns.",
    galleryA: "https://framerusercontent.com/images/INIwIiN78qxUdBiMJR2ZurhkqSM.webp",
    galleryB: "https://framerusercontent.com/images/qZrqfLPouf4dSfyX7jDvkBO8Q.webp",
    liveDemoUrl: "https://newportfolio-omega-flax.vercel.app/work/personal-finance",
    sourceCodeUrl: "https://github.com/",
    caseStudy: [
      {
        number: "01",
        title: "Problem & Target User",
        content:
          "Students and first-time earners often quit budgeting tools because logging a single coffee takes too many taps. This app targets daily habit consistency over complex accounting.",
      },
      {
        number: "02",
        title: "Key Features & UI",
        content:
          "Unified overview dashboard · Quick-add transaction flow · Category breakdown & monthly spending analytics.",
      },
      {
        number: "03",
        title: "Design Decisions",
        content:
          "Kept the transaction input form visible at the top of the workflow with smart category defaults, reducing entry time to under five seconds while keeping charts secondary and calm.",
      },
      {
        number: "04",
        title: "Challenges & Iterations",
        content:
          "Early testing showed users forgot to log small recurring purchases; I added one-click recurring templates and simplified category editing directly inside the ledger.",
      },
      {
        number: "05",
        title: "Personal Reflection",
        content:
          "Coding a budgeting tool made me notice how interface friction shapes financial habits—making the numbers immediately legible without guilt encourages honest daily tracking.",
      },
    ],
  },
  {
    id: "fPnkVPAVm",
    title: "Concrete Sky",
    slug: "concrete-sky",
    number: "03",
    role: "Spatial web",
    year: "2025",
    client: "Marrow Architects",
    cover: "https://framerusercontent.com/images/psINh1Uw29lmMqhylnZe3CvgGo4.webp",
    summary: "An architecture practice told through framed skies.",
    tags: "Spatial · Web",
    body: "Marrow Architects photograph the sky through their buildings. The site frames every project the same way, so the architecture becomes the window and the sky becomes the content.",
    galleryA: "https://framerusercontent.com/images/3VZgjuQVS8hoNLvZ8XYTEqoGkIg.webp",
    galleryB: "https://framerusercontent.com/images/u9TUm0fgBwJqEXdnhv4bIp1TwjY.webp",
  },
  {
    id: "J82vTHYCw",
    title: "First Light",
    slug: "first-light",
    number: "04",
    role: "Product launch",
    year: "2025",
    client: "Lumen Optics",
    cover: "https://framerusercontent.com/images/XWhKQtLOblppfZ3XwlcI35Y3rAQ.webp",
    summary: "A launch site where the product is the light source.",
    tags: "Launch · Interface",
    body: "Lumen Optics launched a lens that sees in near darkness. The launch site starts black and lets the product's own light reveal the page as you move.",
    galleryA: "https://framerusercontent.com/images/mXIAhAiFTGBgD7XP7L9aFm2k.webp",
    galleryB: "https://framerusercontent.com/images/y8S8aCGTSrcbBdEnw9zMRnIUl8.webp",
  },
  {
    id: "UQOEhGHsw",
    title: "Lunar Index",
    slug: "lunar-index",
    number: "05",
    role: "Data story",
    year: "2024",
    client: "Tidewater Lab",
    cover: "https://framerusercontent.com/images/qZrqfLPouf4dSfyX7jDvkBO8Q.webp",
    summary: "Fifty years of lunar data, one scroll.",
    tags: "Data · Story",
    body: "Fifty years of lunar observations from Tidewater Lab, told as one continuous scroll that waxes and wanes with the data.",
    galleryA: "https://framerusercontent.com/images/kxObPPSZ3Vi5kXP2Jb1wPMciQc.webp",
    galleryB: "https://framerusercontent.com/images/INIwIiN78qxUdBiMJR2ZurhkqSM.webp",
  },
  {
    id: "xQqTadvP5",
    title: "Dune Notation",
    slug: "dune-notation",
    number: "06",
    role: "Generative type",
    year: "2024",
    client: "Ostra Studio",
    cover: "https://framerusercontent.com/images/kxObPPSZ3Vi5kXP2Jb1wPMciQc.webp",
    summary: "A typeface grown from wind patterns in sand.",
    tags: "Type · Generative",
    body: "Ostra Studio recorded wind patterns in desert sand and grew a variable typeface from them. Every weight is a different wind speed.",
    galleryA: "https://framerusercontent.com/images/XWhKQtLOblppfZ3XwlcI35Y3rAQ.webp",
    galleryB: "https://framerusercontent.com/images/psINh1Uw29lmMqhylnZe3CvgGo4.webp",
  },
];

export const experiments: ExperimentItem[] = [
  {
    id: "SCkm5A9iI",
    title: "Event horizon",
    slug: "event-horizon",
    number: "01",
    sketch: "orbit",
    year: "2026",
    note: "Particles orbiting an empty centre.",
  },
  {
    id: "FEMB0Umuj",
    title: "Current",
    slug: "current",
    number: "02",
    sketch: "flow",
    year: "2026",
    note: "A flow field drawn in grain.",
  },
  {
    id: "RbF8uhIZX",
    title: "Terrain read",
    slug: "terrain-read",
    number: "03",
    sketch: "scan",
    year: "2025",
    note: "A scanline reading a noise landscape.",
  },
  {
    id: "tp37LGVSI",
    title: "Bayer tide",
    slug: "bayer-tide",
    number: "04",
    sketch: "dither",
    year: "2025",
    note: "Ordered dither riding a moving wave.",
  },
  {
    id: "CXVRVuncj",
    title: "Static fall",
    slug: "static-fall",
    number: "05",
    sketch: "rain",
    year: "2024",
    note: "Grain falling in quiet columns.",
  },
  {
    id: "oJsj9dxit",
    title: "Sonar",
    slug: "sonar",
    number: "06",
    sketch: "pulse",
    year: "2024",
    note: "Rings sent out into the void.",
  },
];

export const recognition: RecognitionItem[] = [
  {
    id: "fGgXsCtvg",
    title: "Afterimage",
    slug: "afterimage",
    year: "2026",
    label: "Honour · Motion",
    order: 1,
  },
  {
    id: "nb2wbltDM",
    title: "Long Hall",
    slug: "long-hall",
    year: "2026",
    label: "Shortlist · Interactive film",
    order: 2,
  },
  {
    id: "lMZvrfrfl",
    title: "Concrete Sky",
    slug: "concrete-sky",
    year: "2025",
    label: "Feature · Spatial web",
    order: 3,
  },
  {
    id: "QjXRx5TE1",
    title: "First Light",
    slug: "first-light",
    year: "2025",
    label: "Selection · Interface",
    order: 4,
  },
  {
    id: "Uzwfc8ApX",
    title: "Dune Notation",
    slug: "dune-notation",
    year: "2024",
    label: "Mention · Typography",
    order: 5,
  },
];
