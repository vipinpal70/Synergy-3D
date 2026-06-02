export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  cat: string;
  name: string;
  tagline: string;
  lead: string;
  specs: ProductSpec[];
  features: string[];
  related: string[];
  svgId: string;
}

export interface TeamMember {
  name: string;
  role: string;
  emoji: string;
  title: string;
  bio: string[];
  skills: string[];
  colleagues: string[];
}

export interface Episode {
  id: number;
  ep: string;
  cat: string;
  catLabel: string;
  title: string;
  guest: string;
  desc: string;
  duration: string;
  videoId: string;
  locked: boolean;
}

export interface VideoTestimonial {
  videoId: string;
  ep?: string;
  title: string;
  stars: string;
  dur: string;
  quote: string;
  authorEmoji: string;
  authorName: string;
  authorOrg: string;
  result: string;
}

export interface WrittenStory {
  cat: 'private' | 'group' | 'dso';
  ico: string;
  result: string;
  quote: string;
  authorEmoji: string;
  authorName: string;
  authorOrg: string;
}

export const PRODUCTS: Record<string, Product> = {
  zirconia: {
    cat: 'Crown & Bridge',
    name: 'Zirconia Crowns',
    tagline: 'Precision-milled <em>monolithic</em> zirconia.',
    lead: 'Our full-contour zirconia crowns are milled from premium 5Y-PSZ and 3Y-TZP blanks using 5-axis CAD/CAM milling. Each restoration is sintered, polished, and stain-characterized in our New York lab — guaranteed in 5 business days.',
    specs: [
      { label: 'Turnaround', value: '5 Business Days' },
      { label: 'Fit Accuracy', value: 'Sub-30µm' },
      { label: 'Material', value: '5Y-PSZ / 3Y-TZP' },
      { label: 'Shade System', value: 'VITA Classical' }
    ],
    features: [
      'High translucency options for anterior aesthetics',
      'High-strength grades for posterior load-bearing cases',
      'Layered zirconia available for premium cases',
      'FDA-cleared, biocompatible, BPA-free',
      'Compatible with all major implant systems',
      'Rush 3-day option available'
    ],
    related: ['allonx', 'emax', 'pfm'],
    svgId: 'svg-z'
  },
  allonx: {
    cat: 'Implant Solutions',
    name: 'All-on-X Hybrids',
    tagline: 'Full-arch implant restorations, <em>milled in-house.</em>',
    lead: 'Our All-on-X hybrid frameworks are designed using full digital workflow — from CBCT scan to final milled prosthesis. Available in zirconia, PMMA, and titanium-bar combinations for All-on-4 and All-on-6 cases.',
    specs: [
      { label: 'Turnaround', value: '7–10 Business Days' },
      { label: 'Framework', value: 'Ti-bar + Zirconia' },
      { label: 'Arch Options', value: 'All-on-4, All-on-6' },
      { label: 'Connection', value: 'All Major Systems' }
    ],
    features: [
      'Screw-retained hybrid design for retrievability',
      'Digital bite verification protocol included',
      'Titanium bar milled for maximum strength',
      'Zirconia or PMMA tooth portion options',
      'Pink porcelain gingival simulation',
      'Multi-unit abutment compatible'
    ],
    related: ['surgical', 'zirconia', 'emax'],
    svgId: 'svg-a'
  },
  emax: {
    cat: 'Ceramics',
    name: 'e.max Restorations',
    tagline: 'Lithium disilicate — <em>the gold standard.</em>',
    lead: "IPS e.max is the world's leading ceramic system, combining exceptional strength (400 MPa) with outstanding optical properties. Ideal for veneers, inlays, onlays, and anterior and posterior crowns requiring natural-looking translucency.",
    specs: [
      { label: 'Turnaround', value: '5 Business Days' },
      { label: 'Material', value: 'IPS e.max CAD' },
      { label: 'Flexural Strength', value: '≥ 400 MPa' },
      { label: 'Shade System', value: 'VITA / Bleach' }
    ],
    features: [
      'High translucency for lifelike natural aesthetics',
      'Available as pressable or CAD/CAM milled',
      'Ideal for veneers, crowns, inlays, and onlays',
      'Stain- and glaze-characterized by expert technicians',
      'Minimum thickness: 0.4mm for veneers',
      'Anterior and posterior applications'
    ],
    related: ['zirconia', 'pfm', 'allonx'],
    svgId: 'svg-e'
  },
  pfm: {
    cat: 'Ceramics',
    name: 'PFM Crowns',
    tagline: 'Proven strength. <em>Reliable aesthetics.</em>',
    lead: 'Porcelain-fused-to-metal crowns remain a gold standard for posterior restorations requiring maximum strength. Our PFMs are fired over high-noble or semi-precious metal frameworks using premium feldspathic porcelain.',
    specs: [
      { label: 'Turnaround', value: '5 Business Days' },
      { label: 'Framework', value: 'High-Noble / Semi-Precious' },
      { label: 'Porcelain', value: 'Feldspathic' },
      { label: 'Shade System', value: 'VITA Classical' }
    ],
    features: [
      'High-noble metal framework for exceptional biocompatibility',
      'Ideal for high-load posterior bridges',
      'Multiple pontic designs available',
      'Metal occlusal option for bruxers',
      'Precision-fit margins with minimal prep requirements',
      'Full-cast metal option also available'
    ],
    related: ['zirconia', 'emax', 'nightguard'],
    svgId: 'svg-p'
  },
  surgical: {
    cat: 'Implant Solutions',
    name: 'Surgical Guides',
    tagline: 'Digitally planned. <em>Precisely placed.</em>',
    lead: 'Our CBCT-based surgical guides are planned using the latest implant planning software and 3D-printed in dental-grade resin. Fully guided, pilot-only, or open-guided options available for single, multiple, and full-arch cases.',
    specs: [
      { label: 'Turnaround', value: '3–5 Business Days' },
      { label: 'Planning', value: 'CBCT + IOS Required' },
      { label: 'Guide Type', value: 'Fully / Pilot / Open' },
      { label: 'Compatibility', value: 'All Major Systems' }
    ],
    features: [
      'CBCT-based virtual implant planning included',
      'Tissue-supported, tooth-supported, or bone-supported',
      'Printed in biocompatible surgical-grade resin',
      'Compatible with all major implant systems and kits',
      'Single, partial, and full-arch options',
      'Verification jig available on request'
    ],
    related: ['allonx', 'models', 'zirconia'],
    svgId: 'svg-s'
  },
  nightguard: {
    cat: 'Appliances',
    name: 'Night Guards',
    tagline: 'Custom-milled protection. <em>Perfect fit.</em>',
    lead: "Our CAD/CAM-milled night guards and occlusal splints are fabricated from premium hard acrylic or dual-laminate materials, precisely adapted to the patient's dentition from a digital scan for a far more accurate fit than pressure-formed guards.",
    specs: [
      { label: 'Turnaround', value: '3–5 Business Days' },
      { label: 'Material', value: 'Hard Acrylic / Dual-Lam' },
      { label: 'Arch', value: 'Upper or Lower' },
      { label: 'Thickness', value: '2mm / 3mm / 4mm' }
    ],
    features: [
      'CAD/CAM milled for precise occlusal adaptation',
      'Hard, soft, and dual-laminate options',
      'Upper or lower arch — full or partial coverage',
      'Smooth, polished finish for patient comfort',
      'Can be fabricated from digital IOS scan',
      'Bruxism, TMJD, and bleaching tray options'
    ],
    related: ['pfm', 'models', 'surgical'],
    svgId: 'svg-n'
  },
  models: {
    cat: 'Models & Dies',
    name: 'Printed Models & Dies',
    tagline: 'High-accuracy models. <em>Digital precision.</em>',
    lead: "Our 3D-printed study models and working dies are produced on professional-grade dental printers using biocompatible, high-accuracy resins — accurate to within 50µm. Ideal for planning, patient communication, and full-arch restoration fabrication.",
    specs: [
      { label: 'Turnaround', value: '2–3 Business Days' },
      { label: 'Accuracy', value: '± 50µm' },
      { label: 'Material', value: 'Dental-Grade Resin' },
      { label: 'Format', value: 'STL / OBJ accepted' }
    ],
    features: [
      'Study models, working dies, and diagnostic wax-ups',
      'Gingival mask models for restorative cases',
      'Full-arch and quadrant options',
      'Biocompatible, ADA-compliant resins',
      'Articulated model sets available',
      'Can be paired with clear aligner or surgical guide orders'
    ],
    related: ['surgical', 'allonx', 'nightguard'],
    svgId: 'svg-m'
  }
};

export const PROD_GRID_DATA = [
  { id: 'zirconia', cat: 'crowns', catL: 'Crown & Bridge', desc: 'High-strength zirconia crowns milled to sub-30µm precision. Delivered in 5 days.', svgId: 'svg-z' },
  { id: 'allonx', cat: 'implants', catL: 'Implant Solutions', desc: 'Full-arch implant restorations — All-on-4, All-on-6, and custom hybrid frameworks.', svgId: 'svg-a' },
  { id: 'emax', cat: 'crowns', catL: 'Ceramics', desc: 'Lithium disilicate for unmatched translucency and strength in anterior and posterior cases.', svgId: 'svg-e' },
  { id: 'pfm', cat: 'crowns', catL: 'Ceramics', desc: 'Porcelain-fused-to-metal crowns offering durable strength with excellent aesthetics.', svgId: 'svg-p' },
  { id: 'surgical', cat: 'implants', catL: 'Implant Solutions', desc: 'CBCT-based digitally planned implant surgical guides for precise, predictable placement.', svgId: 'svg-s' },
  { id: 'nightguard', cat: 'appliances', catL: 'Appliances', desc: 'Custom-milled hard and soft night guards for bruxism and TMJ protection.', svgId: 'svg-n' },
  { id: 'models', cat: 'appliances', catL: 'Models & Dies', desc: 'High-accuracy 3D-printed study models and working dies for planning and fabrication.', svgId: 'svg-m' }
];

export const TEAM: Record<string, TeamMember> = {
  enrico: {
    name: 'Enrico Romano',
    role: 'CEO & Owner',
    emoji: '👨‍⚕️',
    title: 'Chief Executive Officer & Owner',
    bio: [
      'Enrico Romano is the founder and CEO of Synergy 3D, bringing over two decades of deep expertise in dental technology and laboratory science. Enrico established Synergy 3D in November 2014 with a singular vision: to build a fully digital dental lab at a time when the rest of the industry was still relying on analog workflows.',
      'Under his leadership, Synergy 3D has grown from a single milling unit into a comprehensive digital dental laboratory serving thousands of practices across the United States. His relentless pursuit of precision — achieving a remake rate of less than 1% and fit accuracy to sub-30µm — has set a new standard in the industry.',
      'Enrico is also the host of SynergyTalks, where he brings his clinical insights and industry experience to dentists and lab professionals across the country.'
    ],
    skills: ['Digital Workflow Strategy', 'Full-Arch Implantology', 'CAD/CAM Technology', 'Practice Development', 'Team Leadership'],
    colleagues: ['davie', 'gina', 'milos', 'erik', 'ashley', 'kelli']
  },
  davie: {
    name: 'Davie Carino',
    role: 'C.O.O',
    emoji: '👨‍💼',
    title: 'Chief Operating Officer',
    bio: [
      "Davie Carino serves as Chief Operating Officer at Synergy 3D, overseeing all day-to-day operations, production workflows, and quality control systems. His operational expertise ensures that every restoration leaving the lab meets the exacting standards that Synergy 3D is known for.",
      "With a background in both dental technology and operations management, Davie has been instrumental in scaling Synergy 3D's production capacity while maintaining the sub-30µm precision and less than 1% remake rate that define the lab's reputation.",
      "Davie works closely with the full technician team to continuously refine internal workflows, implement new digital technologies, and drive operational efficiencies that benefit both the lab and its dental partners."
    ],
    skills: ['Operations Management', 'Production Workflow', 'Quality Control', 'Team Management', 'Digital Dentistry'],
    colleagues: ['enrico', 'gina', 'milos', 'erik', 'ashley', 'kelli']
  },
  gina: {
    name: 'Gina Romano',
    role: 'CMO & Owner',
    emoji: '👩‍💼',
    title: 'Chief Marketing Officer & Owner',
    bio: [
      'Gina Romano is the Co-Owner and Chief Marketing Officer of Synergy 3D, responsible for brand strategy, customer relationships, and the overall growth of the Synergy 3D community across the United States.',
      'Gina has played a pivotal role in building the trusted reputation that Synergy 3D enjoys with over 500 partner dental practices today. Her customer-first philosophy ensures that every interaction with the lab reflects the highest standard of service and care.',
      "Beyond marketing, Gina is deeply involved in the company's cultural mission — building a team that is not only technically exceptional but also deeply committed to the success of every dental practice they serve."
    ],
    skills: ['Brand Strategy', 'Customer Relations', 'Marketing Leadership', 'Business Development', 'Team Culture'],
    colleagues: ['enrico', 'davie', 'milos', 'erik', 'ashley', 'kelli']
  },
  milos: {
    name: 'Milos Markovic',
    role: 'VP of CAD/CAM & Implantology',
    emoji: '🦷',
    title: 'VP of CAD/CAM and Implantology',
    bio: [
      "Milos Markovic leads Synergy 3D's CAD/CAM and Implantology division, bringing deep technical expertise in digital design, milling, and full-arch implant prosthetics. He is responsible for the design and production of some of the lab's most complex restorative cases.",
      "With extensive experience in implant-supported prosthetics, Milos oversees the All-on-X hybrid framework program, surgical guide fabrication, and all digitally-designed crown and bridge cases. His precision-first approach is a cornerstone of the lab's industry-leading fit accuracy.",
      "Milos is also a key resource for dental offices seeking training on digital scanning and CAD/CAM workflow integration, reflecting Synergy 3D's commitment to clinician education."
    ],
    skills: ['CAD/CAM Design', 'Implant Prosthetics', 'All-on-X Hybrids', 'Surgical Guide Fabrication', 'Digital Workflow'],
    colleagues: ['enrico', 'davie', 'gina', 'erik', 'ashley', 'kelli']
  },
  erik: {
    name: 'Erik Morales',
    role: 'VP of Removable Prosthetics',
    emoji: '🔬',
    title: 'VP of Removable Prosthetics',
    bio: [
      "Erik Morales leads Synergy 3D's removable prosthetics division, bringing specialized expertise in full and partial dentures, flexible prosthetics, and precision-milled removable appliances. His team is responsible for producing restorations that restore both function and quality of life.",
      "Under Erik's leadership, Synergy 3D's removable prosthetics department has embraced fully digital workflows — from digital denture design to precision milling — dramatically improving fit, turnaround time, and patient satisfaction outcomes.",
      "Erik's deep knowledge of occlusion, articulation, and denture aesthetics makes him a critical resource for dental offices managing complex full-arch edentulous cases."
    ],
    skills: ['Removable Prosthetics', 'Digital Dentures', 'Partial Denture Design', 'Occlusion', 'Flexible Materials'],
    colleagues: ['enrico', 'davie', 'gina', 'milos', 'ashley', 'kelli']
  },
  ashley: {
    name: 'Ashley Lezon',
    role: 'VP of Customer Integration',
    emoji: '🤝',
    title: 'VP of Customer Integration',
    bio: [
      'Ashley Lezon serves as VP of Customer Integration at Synergy 3D, serving as the primary bridge between the lab and its growing network of dental practice partners. She ensures that every practice has a seamless onboarding experience and the ongoing support they need to succeed.',
      'Ashley and her team are responsible for scanner training, digital workflow integration, case submission support, and ongoing customer education. Her work directly supports Synergy 3D\'s mission of making digital dentistry accessible to every practitioner.',
      'Her commitment to customer success has been a major driver of Synergy 3D\'s industry-leading satisfaction scores and the loyalty of over 500 partner practices nationwide.'
    ],
    skills: ['Customer Success', 'Practice Integration', 'Scanner Training', 'Workflow Consulting', 'Relationship Management'],
    colleagues: ['enrico', 'davie', 'gina', 'milos', 'erik', 'kelli']
  },
  kelli: {
    name: 'Kelli Trainor',
    role: 'Crown & Bridge Team Leader',
    emoji: '👩‍🔬',
    title: 'Crown and Bridge Team Leader',
    bio: [
      "Kelli Trainor leads Synergy 3D's Crown and Bridge team, overseeing the production of the lab's highest-volume restoration category with the meticulous precision the lab is known for. Her team produces thousands of zirconia, e.max, and PFM restorations every month.",
      "Kelli's deep technical background in ceramic restorations — from shade matching to occlusal design — ensures that every crown leaving the lab reflects the natural aesthetics and superior fit that dentists and patients expect.",
      "As team leader, Kelli mentors junior technicians and maintains the quality control standards that contribute to Synergy 3D's less than 1% remake rate on crown and bridge cases."
    ],
    skills: ['Zirconia Restorations', 'e.max Ceramics', 'Shade Matching', 'Quality Control', 'Team Leadership'],
    colleagues: ['enrico', 'davie', 'gina', 'milos', 'erik', 'ashley']
  }
};

export const EPISODES: Episode[] = [
  { id: 1, ep: 'Ep. 40', cat: 'clinical', catLabel: 'Clinical', title: 'The Future of Full-Arch Implant Dentistry', guest: 'Dr. James Patel, Implantologist', desc: 'A deep dive into all-on-X workflows, patient selection criteria, and what the next 10 years hold for full-arch rehabilitation.', duration: '48 min', videoId: 'dQw4w9WgXcQ', locked: false },
  { id: 2, ep: 'Ep. 39', cat: 'technology', catLabel: 'Technology', title: 'Intraoral Scanning: Which System Is Actually Best?', guest: 'Sarah Kim, Digital Dentistry Consultant', desc: 'An unbiased head-to-head review of the top six intraoral scanners — accuracy, workflow integration, and real-world performance.', duration: '52 min', videoId: 'dQw4w9WgXcQ', locked: false },
  { id: 3, ep: 'Ep. 38', cat: 'materials', catLabel: 'Materials', title: 'Zirconia vs. e.max: Choosing the Right Material', guest: 'Dr. Lisa Chen, Prosthodontist', desc: 'Breaking down the science behind material selection — when to use monolithic zirconia, when e.max wins, and the cases where you need both.', duration: '38 min', videoId: 'dQw4w9WgXcQ', locked: true },
  { id: 4, ep: 'Ep. 37', cat: 'business', catLabel: 'Business', title: 'How to Scale Your Practice Without Burning Out', guest: 'Dr. Marcus Reid, DSO Founder', desc: 'From single-chair practice to 14 locations — the systems, team structures, and digital tools that made it possible.', duration: '61 min', videoId: 'dQw4w9WgXcQ', locked: true },
  { id: 5, ep: 'Ep. 36', cat: 'clinical', catLabel: 'Clinical', title: 'Managing Complex Occlusion Cases Digitally', guest: 'Dr. Anna Torres, Restorative Specialist', desc: 'Digital articulation, virtual facebow, and T-Scan technology — a clinical framework for tackling the most demanding occlusion cases.', duration: '44 min', videoId: 'dQw4w9WgXcQ', locked: false },
  { id: 6, ep: 'Ep. 35', cat: 'technology', catLabel: 'Technology', title: 'CBCT in Everyday Practice: When and How', guest: 'Dr. Ravi Nair, Oral Radiologist', desc: 'Practical guidance on CBCT protocols, radiation considerations, and integrating cone beam imaging into your digital implant workflow.', duration: '41 min', videoId: 'dQw4w9WgXcQ', locked: true },
  { id: 7, ep: 'Ep. 34', cat: 'materials', catLabel: 'Materials', title: 'The Rise of PMMA and Interim Restorations', guest: 'Dr. Emily Walsh, Lab Technician & Dentist', desc: 'Why milled PMMA temporaries are replacing traditional provisionals — and how to use them as a diagnostic tool before final delivery.', duration: '35 min', videoId: 'dQw4w9WgXcQ', locked: true },
  { id: 8, ep: 'Ep. 33', cat: 'business', catLabel: 'Business', title: 'Insurance, Fees & Lab Costs: The Honest Conversation', guest: 'Dr. Chris Park, Practice Owner', desc: 'How to price your restorative services profitably while keeping lab costs under control — including a framework for fee setting.', duration: '55 min', videoId: 'dQw4w9WgXcQ', locked: false },
  { id: 9, ep: 'Ep. 32', cat: 'clinical', catLabel: 'Clinical', title: 'Anterior Aesthetics: The 10 Rules Every Clinician Needs', guest: 'Dr. Sophie Laurent, Cosmetic Dentist', desc: 'From shade selection to smile design — 10 non-negotiable rules for anterior cases that consistently impress patients.', duration: '46 min', videoId: 'dQw4w9WgXcQ', locked: true }
];

export const VIDEO_TESTIMONIALS: VideoTestimonial[] = [
  {
    videoId: 'dQw4w9WgXcQ',
    title: 'Dr. Sarah Chen — Park Avenue Dental',
    stars: '★★★★★',
    dur: '1:24',
    quote: '"Switching to Synergy 3D was the single best decision I made for my practice in the last decade."',
    authorEmoji: '👩‍⚕️',
    authorName: 'Dr. Sarah Chen',
    authorOrg: 'Park Avenue Dental, NYC',
    result: '↓ 80% chair time'
  },
  {
    videoId: 'dQw4w9WgXcQ',
    title: 'Dr. Michael Torres — Bright Smiles DSO',
    stars: '★★★★★',
    dur: '2:08',
    quote: '"We consolidated 12 locations onto Synergy 3D. Fewer remakes, faster delivery, happier patients across the board."',
    authorEmoji: '👨‍⚕️',
    authorName: 'Dr. Michael Torres, DMD',
    authorOrg: 'Bright Smiles DSO · 12 Locations',
    result: '↓ 94% remakes'
  },
  {
    videoId: 'dQw4w9WgXcQ',
    title: 'Dr. Amir Patel — Precision Implant Center',
    stars: '★★★★★',
    dur: '1:52',
    quote: '"The All-on-X hybrids are the best I\'ve placed in 10 years of implant dentistry. Framework fit is extraordinary."',
    authorEmoji: '👨‍⚕️',
    authorName: 'Dr. Amir Patel',
    authorOrg: 'Precision Implant Center, TX',
    result: 'Best outcomes'
  }
];

export const WRITTEN_STORIES: WrittenStory[] = [
  {
    cat: 'private',
    ico: '🦷',
    result: '↓ 75% adjustment time',
    quote: '"I\'ve been in dentistry 22 years. Synergy 3D is the most reliable lab partner I\'ve ever had — full stop."',
    authorEmoji: '👨‍⚕️',
    authorName: 'Dr. Roy Park',
    authorOrg: 'Family Dental Care, NJ'
  },
  {
    cat: 'group',
    ico: '🏢',
    result: '↑ 40% case volume',
    quote: '"Since switching, our crown and bridge volume is up 40%. Faster turnaround means more cases and happier patients."',
    authorEmoji: '👩‍⚕️',
    authorName: 'Dr. Elena Marsh',
    authorOrg: 'Pinnacle Dental Group, CT · 4 Locations'
  },
  {
    cat: 'private',
    ico: '💎',
    result: '0 remakes · 6 months',
    quote: '"Six months in and not a single remake. The e.max restorations are beautiful and the zirconia fit is perfect every time."',
    authorEmoji: '👨‍⚕️',
    authorName: 'Dr. James Wu',
    authorOrg: 'Aesthetic Dental Studio, CA'
  },
  {
    cat: 'dso',
    ico: '🌐',
    result: '↓ 30% lab spend',
    quote: '"Consolidating 8 locations onto one lab partner reduced our lab spend by 30% while improving quality across the board."',
    authorEmoji: '👩‍💼',
    authorName: 'Jessica Hart',
    authorOrg: 'Summit Dental Partners · 8 Locations'
  },
  {
    cat: 'group',
    ico: '⚡',
    result: '5-day turnaround, always',
    quote: '"The 5-day turnaround is real — not a marketing promise. In 2 years they\'ve never missed a single delivery date."',
    authorEmoji: '👩‍⚕️',
    authorName: 'Dr. Priya Singh',
    authorOrg: 'Smile Design Group, FL · 3 Locations'
  },
  {
    cat: 'private',
    ico: '🏆',
    result: 'Best lab we\'ve used',
    quote: '"We\'ve tried four different labs over the years. Nothing comes close to Synergy 3D in fit, aesthetics, and communication."',
    authorEmoji: '👨‍⚕️',
    authorName: 'Dr. Kevin Nash',
    authorOrg: 'Nash Family Dentistry, GA'
  }
];
