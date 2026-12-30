export interface ProjectItem {
  id: string;
  title: string;
  slug: string;
  number: string;
  role: string;
  year: string;
  client: string;
  cover: string;
  summary: string;
  tags: string;
  body: string;
  galleryA: string;
  galleryB: string;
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

export const projects: ProjectItem[] = [
  {
    "id": "SQBNwpFQR",
    "title": "Afterimage",
    "slug": "afterimage",
    "number": "01",
    "role": "Motion system",
    "year": "2026",
    "client": "Halden Records",
    "cover": "https://framerusercontent.com/images/mXIAhAiFTGBgD7XP7L9aFm2k.webp",
    "summary": "A motion identity drawn from long-exposure dance.",
    "tags": "Motion · Identity",
    "body": "Halden Records wanted an identity that never sits still. We shot dancers on long exposures and turned the trails into a motion system: logo, type and transitions all move like the light did.",
    "galleryA": "https://framerusercontent.com/images/y8S8aCGTSrcbBdEnw9zMRnIUl8.webp",
    "galleryB": "https://framerusercontent.com/images/IlIxe8vKDIQiFXeVz536CoxnNA.webp"
  },
  {
    "id": "Z09V5QWAm",
    "title": "Long Hall",
    "slug": "long-hall",
    "number": "02",
    "role": "Interactive film",
    "year": "2026",
    "client": "Sorrel Transit",
    "cover": "https://framerusercontent.com/images/3VZgjuQVS8hoNLvZ8XYTEqoGkIg.webp",
    "summary": "A scroll-driven film down a single concrete corridor.",
    "tags": "WebGL · Film",
    "body": "A single concrete corridor, filmed once and rebuilt as a scroll. Each step forward reveals a new chapter of Sorrel Transit's history, lit only by the strip lights overhead.",
    "galleryA": "https://framerusercontent.com/images/INIwIiN78qxUdBiMJR2ZurhkqSM.webp",
    "galleryB": "https://framerusercontent.com/images/qZrqfLPouf4dSfyX7jDvkBO8Q.webp"
  },
  {
    "id": "fPnkVPAVm",
    "title": "Concrete Sky",
    "slug": "concrete-sky",
    "number": "03",
    "role": "Spatial web",
    "year": "2025",
    "client": "Marrow Architects",
    "cover": "https://framerusercontent.com/images/psINh1Uw29lmMqhylnZe3CvgGo4.webp",
    "summary": "An architecture practice told through framed skies.",
    "tags": "Spatial · Web",
    "body": "Marrow Architects photograph the sky through their buildings. The site frames every project the same way, so the architecture becomes the window and the sky becomes the content.",
    "galleryA": "https://framerusercontent.com/images/3VZgjuQVS8hoNLvZ8XYTEqoGkIg.webp",
    "galleryB": "https://framerusercontent.com/images/u9TUm0fgBwJqEXdnhv4bIp1TwjY.webp"
  },
  {
    "id": "J82vTHYCw",
    "title": "First Light",
    "slug": "first-light",
    "number": "04",
    "role": "Product launch",
    "year": "2025",
    "client": "Lumen Optics",
    "cover": "https://framerusercontent.com/images/XWhKQtLOblppfZ3XwlcI35Y3rAQ.webp",
    "summary": "A launch site where the product is the light source.",
    "tags": "Launch · Interface",
    "body": "Lumen Optics launched a lens that sees in near darkness. The launch site starts black and lets the product's own light reveal the page as you move.",
    "galleryA": "https://framerusercontent.com/images/mXIAhAiFTGBgD7XP7L9aFm2k.webp",
    "galleryB": "https://framerusercontent.com/images/y8S8aCGTSrcbBdEnw9zMRnIUl8.webp"
  },
  {
    "id": "UQOEhGHsw",
    "title": "Lunar Index",
    "slug": "lunar-index",
    "number": "05",
    "role": "Data story",
    "year": "2024",
    "client": "Tidewater Lab",
    "cover": "https://framerusercontent.com/images/qZrqfLPouf4dSfyX7jDvkBO8Q.webp",
    "summary": "Fifty years of lunar data, one scroll.",
    "tags": "Data · Story",
    "body": "Fifty years of lunar observations from Tidewater Lab, told as one continuous scroll that waxes and wanes with the data.",
    "galleryA": "https://framerusercontent.com/images/kxObPPSZ3Vi5kXP2Jb1wPMciQc.webp",
    "galleryB": "https://framerusercontent.com/images/INIwIiN78qxUdBiMJR2ZurhkqSM.webp"
  },
  {
    "id": "xQqTadvP5",
    "title": "Dune Notation",
    "slug": "dune-notation",
    "number": "06",
    "role": "Generative type",
    "year": "2024",
    "client": "Ostra Studio",
    "cover": "https://framerusercontent.com/images/kxObPPSZ3Vi5kXP2Jb1wPMciQc.webp",
    "summary": "A typeface grown from wind patterns in sand.",
    "tags": "Type · Generative",
    "body": "Ostra Studio recorded wind patterns in desert sand and grew a variable typeface from them. Every weight is a different wind speed.",
    "galleryA": "https://framerusercontent.com/images/XWhKQtLOblppfZ3XwlcI35Y3rAQ.webp",
    "galleryB": "https://framerusercontent.com/images/psINh1Uw29lmMqhylnZe3CvgGo4.webp"
  }
];

export const experiments: ExperimentItem[] = [
  {
    "id": "SCkm5A9iI",
    "title": "Event horizon",
    "slug": "event-horizon",
    "number": "01",
    "sketch": "orbit",
    "year": "2026",
    "note": "Particles orbiting an empty centre."
  },
  {
    "id": "FEMB0Umuj",
    "title": "Current",
    "slug": "current",
    "number": "02",
    "sketch": "flow",
    "year": "2026",
    "note": "A flow field drawn in grain."
  },
  {
    "id": "RbF8uhIZX",
    "title": "Terrain read",
    "slug": "terrain-read",
    "number": "03",
    "sketch": "scan",
    "year": "2025",
    "note": "A scanline reading a noise landscape."
  },
  {
    "id": "tp37LGVSI",
    "title": "Bayer tide",
    "slug": "bayer-tide",
    "number": "04",
    "sketch": "dither",
    "year": "2025",
    "note": "Ordered dither riding a moving wave."
  },
  {
    "id": "CXVRVuncj",
    "title": "Static fall",
    "slug": "static-fall",
    "number": "05",
    "sketch": "rain",
    "year": "2024",
    "note": "Grain falling in quiet columns."
  },
  {
    "id": "oJsj9dxit",
    "title": "Sonar",
    "slug": "sonar",
    "number": "06",
    "sketch": "pulse",
    "year": "2024",
    "note": "Rings sent out into the void."
  }
];

export const recognition: RecognitionItem[] = [
  {
    "id": "fGgXsCtvg",
    "title": "Afterimage",
    "slug": "afterimage",
    "year": "2026",
    "label": "Honour · Motion",
    "order": 1
  },
  {
    "id": "nb2wbltDM",
    "title": "Long Hall",
    "slug": "long-hall",
    "year": "2026",
    "label": "Shortlist · Interactive film",
    "order": 2
  },
  {
    "id": "lMZvrfrfl",
    "title": "Concrete Sky",
    "slug": "concrete-sky",
    "year": "2025",
    "label": "Feature · Spatial web",
    "order": 3
  },
  {
    "id": "QjXRx5TE1",
    "title": "First Light",
    "slug": "first-light",
    "year": "2025",
    "label": "Selection · Interface",
    "order": 4
  },
  {
    "id": "Uzwfc8ApX",
    "title": "Dune Notation",
    "slug": "dune-notation",
    "year": "2024",
    "label": "Mention · Typography",
    "order": 5
  }
];
