/* All copy is drawn from MMA's own LinkedIn, Facebook and Instagram. */

export const site = {
  name: 'Mitchel Marshall Architect PLLC',
  short: 'MMA',
  url: 'https://mmarch.design',
  email: 'dream@mmarch.design',
  location: 'Greater Birmingham, Alabama',
  coords: '33.5186° N, 86.8104° W',
  licenses: ['Alabama', 'Georgia', 'Mississippi'],
  tagline: 'Bringing vision to each project.',
  intro:
    'Mitchel Marshall is a conscientious architect with a keenness for bringing vision to each project.',
  about:
    'MMA is an experienced architecture practice licensed in Alabama, Georgia and Mississippi that excels in problem solving and communication. We are always open to challenging opportunities and collaborative efforts.',
  socials: {
    facebook: 'https://www.facebook.com/p/Mitchel-Marshall-Architect-PLLC-61556335357072/',
    instagram: 'https://www.instagram.com/mitchelmarshallarchitect/',
    linkedin: 'https://www.linkedin.com/in/mitchel-marshall-aia-ncarb-96456b9a/',
  },
};

/* HD atmosphere photography (Unsplash, free licence). Used for mood and sector
   imagery only — never presented as MMA's own projects. */
const u = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=2400&q=85`;

export const media = {
  hero: { src: u('1460574283810-2aab119d8511'), alt: 'Stepped white facade of a modern building against a pale sky' },
  drafting: { src: u('1503387762-592deb58ef4e'), alt: 'An architect drafting with a pencil and ruler at a drawing table' },
  blueprint: { src: u('1603901622056-0a5bee231395'), alt: 'Architectural blueprints with drafting pencils and a metal ruler' },
  plan: { src: u('1698846296220-e44d9d4b9100'), alt: 'A floor plan being sketched by hand on paper' },
  concrete: { src: u('1546414701-81cc6963c67f'), alt: 'Brutalist concrete building in soft daylight' },
  facade: { src: u('1488972685288-c3fd157d7c7a'), alt: 'Repeating diagonal lines of a dark building facade' },
};

export const sectors = [
  {
    code: 'A-1',
    title: 'Commercial',
    lead: 'Built to open on schedule.',
    body: 'Offices, tech facilities and fast-track builds, from a single tenant fit-out to the 45,000 sq ft B&A facility in Madison. Drawings that keep pace with the contractor and answers that come back the same day.',
    tags: ['Offices', 'Tech facilities', 'Fast-track'],
    image: { src: u('1554435493-93422e8220c8'), alt: 'Glass office building with palm trees under a blue sky' },
  },
  {
    code: 'A-2',
    title: 'Institutional',
    lead: 'Public buildings that last.',
    body: 'Civic and institutional work designed and documented as a project architect at CMH Architects, where durability, code and long-term upkeep matter as much as the first impression.',
    tags: ['Public', 'Civic', 'Code-driven'],
    image: { src: u('1562774053-701939374585'), alt: 'Symmetrical brick institutional building behind a wide green lawn' },
  },
  {
    code: 'A-3',
    title: 'Collegiate & Athletics',
    lead: 'Campus scale, student life.',
    body: 'Eight years at LPK Architects on large collegiate housing and athletics projects, many at Mississippi State, from master plans down to the construction documents.',
    tags: ['Student housing', 'Athletics', 'Master planning'],
    image: { src: u('1607237138185-eedd9c632b0b'), alt: 'Brick campus building with a path across a green quad' },
  },
  {
    code: 'A-4',
    title: 'Retail & Interiors',
    lead: 'Space that sells.',
    body: 'Shops, storefronts and local businesses like Foxhound Bee Company, planned so the product is the hero and the customer feels welcome the moment they walk in.',
    tags: ['Shops', 'Storefronts', 'Local business'],
    image: { src: u('1441986300917-64674bd600d8'), alt: 'Warmly lit boutique interior with clothing rails and display tables' },
  },
];

export const milestones = [
  { year: '1999', label: 'Begins architecture at Mississippi State' },
  { year: '2007', label: 'Joins LPK Architects: collegiate & athletics' },
  { year: '2011', label: 'Licensed architect' },
  { year: '2015', label: 'Founds Mitchel Marshall Architect PLLC' },
  { year: '2020', label: 'Project architect at CMH Architects' },
  { year: '2023', label: 'MMA reopens in Birmingham' },
];

export const stats = [
  { value: 15, suffix: '+', label: 'Years as a licensed architect' },
  { value: 3, suffix: '', label: 'State licenses: AL, GA, MS' },
  { value: 25, suffix: '+', label: 'Years of experience' },
  { value: 45, suffix: 'k', label: 'Sq ft: B&A facility, Madison' },
];

export const services = [
  {
    no: '01',
    title: 'Architecture',
    body: 'Commercial, institutional, retail and residential building design, drawn and coordinated by a licensed architect in AL, GA and MS.',
    icon: 'M8 56 V24 L32 8 L56 24 V56 Z M24 56 V38 H40 V56',
    deliverables: ['Schematic design', 'Construction documents', 'Code review'],
    image: media.drafting,
  },
  {
    no: '02',
    title: '3D Design',
    body: 'Models and renderings that show you the space before it is built, so decisions get made early, while they are still cheap to change.',
    icon: 'M32 6 L56 19 V45 L32 58 L8 45 V19 Z M8 19 L32 32 L56 19 M32 32 V58',
    deliverables: ['3D models', 'Renderings', 'Design options'],
    image: media.hero,
  },
  {
    no: '03',
    title: 'Project Management',
    body: "Coordination with owners, consultants and contractors through construction, informed by years of estimating and field work on the builder's side.",
    icon: 'M10 14 H54 V54 H10 Z M10 26 H54 M22 8 V20 M42 8 V20 M18 38 L26 46 L44 32',
    deliverables: ['Bidding support', 'Contractor coordination', 'Construction administration'],
    image: media.blueprint,
  },
  {
    no: '04',
    title: 'Strategic Planning',
    body: 'Programming, site and master planning that set the project up right, from campus-scale plans to a single storefront.',
    icon: 'M8 8 H56 V56 H8 Z M8 30 H34 V56 M34 30 V8 M34 42 H56',
    deliverables: ['Programming', 'Site planning', 'Master planning'],
    image: media.plan,
  },
];

export const process = [
  { title: 'Programming', body: 'We listen first: who uses the building, what it has to do, and what your budget and schedule really are.' },
  { title: 'Planning', body: 'Site, code and layout studies turn the program into a clear plan, with 3D views so you can see where it is heading.' },
  { title: 'Design & documents', body: "We develop the design and draw the construction documents, and pull in the right consultants for your project's parameters." },
  { title: 'Project execution', body: 'We stay with you through bidding and construction, working alongside the contractor until the doors open.' },
];

export const timeline = [
  {
    years: '2023 — Now',
    title: 'Mitchel Marshall Architect PLLC (MMA)',
    role: 'Owner, Architect · Birmingham, AL',
    body: 'Reopened the practice in Birmingham to help clients through all stages of building design, programming, planning and project execution.',
  },
  {
    years: '2020 — 2023',
    title: 'CMH Architects',
    role: 'Project Architect · Birmingham, AL',
    body: 'Project architect on a range of commercial and institutional design projects.',
  },
  {
    years: '2017 — 2018',
    title: 'Construction Services Inc.',
    role: 'Project Estimator · Meridian, MS',
    body: "Estimated upcoming bids, coordinated subcontractors in the field, ordered materials and drew projects the company then built. It gave an architect the builder's view.",
  },
  {
    years: '2015',
    title: 'MMA founded',
    role: 'Self-employed',
    body: 'First opened Mitchel Marshall Architect PLLC as an independent practice.',
  },
  {
    years: '2007 — 2015',
    title: 'LPK Architects, PA',
    role: 'Co-op → Project Manager → Project Architect',
    body: 'Specialized in large-scale collegiate housing and athletics projects, including master planning. Many of them were at his alma mater, Mississippi State.',
  },
  {
    years: '1999 — 2007',
    title: 'Mississippi State University',
    role: 'Bachelor of Architecture',
    body: 'Studied architecture and joined LPK as a co-op student. Hail State.',
  },
];

export const credentials = [
  { k: 'Licensed', v: 'Alabama · Georgia · Mississippi' },
  { k: 'Education', v: 'B.Arch, Mississippi State University' },
  { k: 'Member', v: 'American Institute of Architects' },
  { k: 'Certified', v: 'NCARB' },
];

export type Drawing = 'facility' | 'gable';

export type Project = {
  slug: string;
  title: string;
  category: string;
  location?: string;
  year?: string;
  summary: string;
  body: string[];
  specs: { label: string; value: string }[];
  drawing: Drawing;
  drawingLabel?: string;
};

export const projects: Project[] = [
  {
    slug: 'ba-tech-facility',
    title: 'B&A Tech Facility',
    category: 'Commercial',
    location: 'Madison, Alabama',
    year: '2026',
    summary: 'A new 45,000-square-foot facility for tech firm B&A, delivered on a fast-paced schedule with Fite.',
    body: [
      'A new 45,000-square-foot facility for tech firm B&A in Madison, Alabama. MMA enjoyed working with Fite on this fast-paced one.',
      'On a fast-track job the drawings have to keep up with the build. Clear documents and quick answers in the field keep the schedule moving.',
    ],
    specs: [
      { label: 'Size', value: '45,000 sq ft' },
      { label: 'Builder', value: 'Fite' },
      { label: 'Location', value: 'Madison, AL' },
    ],
    drawing: 'facility',
    drawingLabel: '45,000 SF',
  },
  {
    slug: 'foxhound-bee-company',
    title: 'Foxhound Bee Company',
    category: 'Retail & teaching',
    location: 'Irondale, Alabama',
    year: '2025',
    summary: 'A new home for an Irondale beekeeping business, made to inspire, teach and bring beekeepers together.',
    body: [
      'A new home for Foxhound Bee Company, a beekeeping business in Irondale, made to inspire, teach and bring beekeepers together.',
      'The building is a shop for honey and candles and a place for classes, tastings and the local beekeeping community to gather.',
    ],
    specs: [
      { label: 'Type', value: 'Retail & education' },
      { label: 'Client', value: 'Local business' },
      { label: 'Location', value: 'Irondale, AL' },
    ],
    drawing: 'gable',
    drawingLabel: 'Irondale, AL',
  },
];
