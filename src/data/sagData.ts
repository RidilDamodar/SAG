export interface Capability {
  number: string;
  title: string;
  description: string;
  tag: string;
  image: string;
  icon:
    | "grid"
    | "spider"
    | "apartment"
    | "window"
    | "door"
    | "shield"
    | "automatic"
    | "frameless"
    | "architecture"
    | "railing";
}

export interface Founder {
  name: string;
  role: string;
  qualification: string;
  image: string;
  icon: "architecture" | "precision";
}

export interface FieldDispatch {
  id: string;
  duration: string;
  views: string;
  likes: string;
  comments: string;
  title: string;
  hashtags: string;
  image: string;
  description: string;
  reelUrl?: string;
}

export type ProjectCategory = "commercial" | "residential" | "landmark" | "custom";

export interface ProjectItem {
  id: string;
  title: string;
  projectName: string;
  typology: string;
  badgeLabel: string;
  categories: ProjectCategory[];
  elevationBadge: string;
  elevation: string;
  area: string;
  client: string;
  location: string;
  scope: string;
  alloy: string;
  ductDoors: string;
  acp: string;
  glassSpec: string;
  specCode: string;
  narrative: string;
  wind: string;
  thermal: string;
  stc: string;
  deflection: string;
  facadeType: string;
  metallurgy: string;
  feAnalysis: string;
  image: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  colSpan: string;
  heightClass: string;
  imagePosition?: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  project: string;
}

export const SITE_META = {
  brand: "SAG",
  tagline: "Specialized Aluminium Glazing & Steel Engineering",
  email: "info@sagengg.com",
  phoneDisplay: "+91 9539003030",
  phoneHref: "tel:+919539003030",
  secondaryPhoneDisplay: "+91 9446913030",
  secondaryPhoneHref: "tel:+919446913030",
  websiteDisplay: "www.sagengg.com",
  websiteUrl: "https://www.sagengg.com",
  whatsappDisplay: "+91 9562006862",
  whatsappBase: "https://wa.me/919562006862",
  instagramUrl: "https://www.instagram.com/sag_and_steel_engineering/",
  instagramHandle: "@sag_and_steel_engineering",
  hqAddress: "14/605 ALOOPARAMBIL BUILDING, KIDANGOOR",
  hqDistrict: "KOTTAYAM DIST, KERALA, INDIA. PIN -686572",
  locationLabel: "KIDANGHOOR, KOTTAYAM.",
};

export const CAPABILITIES: Capability[] = [
  {
    number: "01",
    title: "Structural Glazing",
    description:
      "Advanced glass façade solutions engineered for strength, stability and seamless architectural aesthetics.",
    tag: "Structural Facades",
    image: "/images/expertise-structural-glazing.jpg",
    icon: "grid",
  },
  {
    number: "02",
    title: "Spider Glazing",
    description:
      "Sophisticated point-fixed glass systems offering maximum transparency and contemporary architectural appeal.",
    tag: "Point-Fixed Systems",
    image: "/images/expertise-spider-glazing.jpg",
    icon: "spider",
  },
  {
    number: "03",
    title: "Curtain Wall Glazing",
    description:
      "High-performance façade systems designed for modern commercial and residential developments.",
    tag: "High-Rise Envelopes",
    image: "/images/expertise-curtain-wall-glazing.jpg",
    icon: "apartment",
  },
  {
    number: "04",
    title: "Premium Aluminium System Windows & Doors",
    description:
      "Precision-engineered systems combining elegant design, durability and superior performance.",
    tag: "System Fenestration",
    image: "/images/expertise-premium-aluminium-windows-doors.jpg",
    icon: "window",
  },
  {
    number: "05",
    title: "Aluminium Glazed Doors & Windows",
    description:
      "Custom-engineered solutions tailored to meet diverse architectural requirements.",
    tag: "Custom Fenestration",
    image: "/images/expertise-aluminium-glazed-doors-windows.jpg",
    icon: "door",
  },
  {
    number: "06",
    title: "UPVC Doors & Windows",
    description:
      "Energy-efficient, durable and low-maintenance solutions for modern buildings.",
    tag: "Thermal Efficiency",
    image: "/images/expertise-upvc-doors-windows.jpg",
    icon: "shield",
  },
  {
    number: "07",
    title: "Automatic & Specialised Door Systems",
    description:
      "Advanced automatic, sliding, folding, telescopic and synchronised door solutions.",
    tag: "Automated Access",
    image: "/images/expertise-automatic-door-systems.jpg",
    icon: "automatic",
  },
  {
    number: "08",
    title: "Frameless Glazing & Shower Enclosures",
    description:
      "Minimalist glass solutions creating elegant and seamless spaces.",
    tag: "Minimalist Glass",
    image: "/images/expertise-frameless-glazing-shower.jpg",
    icon: "frameless",
  },
  {
    number: "09",
    title: "ACP Cladding & Architectural Façades",
    description:
      "Contemporary exterior cladding solutions with refined finishes.",
    tag: "Exterior Cladding",
    image: "/images/expertise-acp-cladding-facades.jpg",
    icon: "architecture",
  },
  {
    number: "10",
    title: "Glass, SS & MS Railings",
    description:
      "Custom-designed railing systems combining safety, strength and aesthetics.",
    tag: "Safety & Balustrades",
    image: "/images/expertise-glass-ss-ms-railings.jpg",
    icon: "railing",
  },
];

export const FOUNDERS: Founder[] = [
  {
    name: "STEFIN MOHAN JACOB",
    role: "FOUNDER",
    qualification: "B.Tech – Mechanical Engineer",
    image: "/images/founder-stefin.jpg",
    icon: "architecture",
  },
  {
    name: "BINEESH JOHNSON",
    role: "COO",
    qualification: "B.Tech – Mechanical Engineer",
    image: "/images/founder-bineesh.png",
    icon: "precision",
  },
];

export const FIELD_DISPATCHES: FieldDispatch[] = [
  {
    id: "reel-DftRjvIP_aV",
    duration: "Original Reel",
    views: "2,405 views",
    likes: "",
    comments: "5",
    title: "The difference is in the details..",
    hashtags:
      "#glasspartitions #framelessglass #slimprofile #aluminiumsystemwindows #aluminiumslimpartition",
    image: "/images/reel-DftRjvIP_aV.jpg",
    description: "The difference is in the details..",
    reelUrl:
      "https://www.instagram.com/sag_and_steel_engineering/reel/DftRjvIP_aV/",
  },
  {
    id: "reel-DdtluelvlDD",
    duration: "Original Reel",
    views: "67.7K views",
    likes: "",
    comments: "25",
    title: "Their words. Our motivation..",
    hashtags:
      "#systemaluminiumwindows #aluminiumsystemwindows #aluminiumwindows #premiumaluminium #engineeredwindows",
    image: "/images/reel-DdtluelvlDD.jpg",
    description:
      "Their words. Our motivation.. For this residence, we brought together premium System Aluminium profiles, precision fabrication and refined detailing to create doors and windows that complement the architecture.",
    reelUrl:
      "https://www.instagram.com/sag_and_steel_engineering/reel/DdtluelvlDD/",
  },
  {
    id: "reel-Dc5OSQEPUHM",
    duration: "Original Reel",
    views: "548K views",
    likes: "",
    comments: "1",
    title: "Slim vertical lines.. Expansive views..",
    hashtags:
      "#algeriawindows #algeriaslidingwindow #slimprofile #aluminiumwindows #aluminiumdoors",
    image: "/images/reel-Dc5OSQEPUHM.jpg",
    description:
      "Slim vertical lines.. Expansive views..\n\nQuietly elegant.. Precisely crafted..\n\nSAG & STEEL ENGINEERING\nWhere Engineering Meets Art.",
    reelUrl:
      "https://www.instagram.com/sag_and_steel_engineering/reel/Dc5OSQEPUHM/",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "airport-plaza",
    title: "AIRPORT PLAZA",
    projectName: "Airport Plaza",
    typology: "Commercial Facade & Glazing",
    badgeLabel: "COMMERCIAL",
    categories: ["commercial"],
    elevationBadge: "G+8 FLOORS • 36M ELEVATION",
    elevation: "G+8 Floors • 36m",
    area: "4,800 m²",
    client: "Cochin Aviation Infra Ltd",
    location: "Cochin Intl Airport Area • 4,800 m²",
    scope: "Aluminium Glazed windows & Structural Glazing",
    alloy: "Hindalco 27mm Algerian Series & 34mm Architectural Billet",
    ductDoors: "Crystal Aluminium Louvered Sections",
    acp: "Viva Aluminium Composite Panel (PVDF Coated 4mm)",
    glassSpec: "Saint Gobain DGU High Performance Low-E",
    specCode: "SPEC: EN 12150",
    narrative:
      "Engineered for harsh coastal ambient conditions adjacent to the international airport corridor. Featuring Saint Gobain acoustic dampening laminated insulated units engineered to absorb aviation decibel frequencies with Hindalco precision systems.",
    wind: "2.4 kPa (ASTM E330 Test 100% Pass)",
    thermal: "1.28 W/m²K (CWCT Class A)",
    stc: "44 dB Acoustic Attenuation",
    deflection: "< L/240 @ 2.4 kPa Peak Wind",
    facadeType: "Unitized Stick Curtain Wall & Windows",
    metallurgy: "AISI 316 Stainless Steel Heavy-Duty Spigots",
    feAnalysis: "Ansys 2024 Non-Linear Dynamic Stress Verified",
    image: "/images/project-airport-plaza.png",
  },
  {
    id: "paradiso-apartment",
    title: "PARADISO APARTMENT",
    projectName: "Paradiso Apartment",
    typology: "Curtain Wall & Balcony Glazing",
    badgeLabel: "RESIDENTIAL",
    categories: ["residential"],
    elevationBadge: "G+16 FLOORS • 58M ELEVATION",
    elevation: "G+16 Floors • 58m",
    area: "6,200 m² Facade & Balustrades",
    client: "Skyline Waterfront Living",
    location: "Marine Waterfront Corridor • 6,200 m²",
    scope: "Curtain Wall & Balcony Glazing",
    alloy: "Hindalco 27mm Algerian Series Sliding Windows",
    ductDoors: "Crystal Aluminium Sections",
    acp: "Viva Aluminium Composite Panel (Class 1 Fire Rated)",
    glassSpec: "Saint Gobain 17.52mm Acoustic Toughened Glass",
    specCode: "SPEC: ISO 9001",
    narrative:
      "High-rise waterfront residential tower engineered with marine-grade anodized profiles, frameless acoustic laminated balustrades, and salt-mist resistant multi-point sliding enclosures.",
    wind: "2.5 kPa Coastal Gust Rating",
    thermal: "1.24 W/m²K Solar Shield",
    stc: "43 dB Acoustic Isolation",
    deflection: "< L/300 Cantilever Balustrades",
    facadeType: "Frameless Balustrade + Sliding Wall",
    metallurgy: "Anodized Marine-Grade 6063-T6 Extrusions",
    feAnalysis: "Point-Load Dynamic Impact FEA Evaluated",
    image: "/images/project-paradiso-apartment.png",
  },
  {
    id: "technopark-phase-3",
    title: "TECHNOPARK PHASE III",
    projectName: "Technopark Phase III Building",
    typology: "Commercial Unitized Curtain Wall",
    badgeLabel: "LANDMARK",
    categories: ["landmark", "commercial"],
    elevationBadge: "G+22 FLOORS • 88M ELEVATION",
    elevation: "G+22 Floors • 88m",
    area: "18,500 m² Facade Area",
    client: "Electronics Technology Parks",
    location: "Trivandrum • 18,500 m² Facade Area",
    scope: "Aluminium Glazed Windows, Unitized Walls & Duct Doors",
    alloy: "Hindalco Architectural Extrusions 34mm Series",
    ductDoors: "Crystal Aluminium Louvered Enclosures",
    acp: "Viva Aluminium Composite Panel",
    glassSpec: "Saint Gobain Solar Control Neutral DGU",
    specCode: "SPEC: EN 1090-2",
    narrative:
      "A commercial monument featuring twin tower unitized modules assembled off-site under stringent ISO 9001 factory conditions with Saint Gobain reflective envelopes and Crystal Aluminium duct sections.",
    wind: "2.8 kPa Design Wind Pressure",
    thermal: "1.15 W/m²K Ultra Low Energy",
    stc: "46 dB Acoustic Dampening",
    deflection: "< L/200 Under Peak Wind Gusts",
    facadeType: "Prefabricated Unitized Panels",
    metallurgy: "Cast-in Serrated Steel Anchors (S355 JR)",
    feAnalysis: "Seismic Zone III Inter-Story Drift Sim Completed",
    image: "/images/project-technopark-phase3.png",
  },
  {
    id: "asset-insignia-villa",
    title: "ASSET INSIGNIA VILLA",
    projectName: "Asset Insignia Villa",
    typology: "Custom Architectural Glazing",
    badgeLabel: "BESPOKE",
    categories: ["custom", "residential"],
    elevationBadge: "TRIPLEX RESIDENCE • 12M",
    elevation: "Triplex Residence • 12m",
    area: "1,400 m² Fenestration & Louvers",
    client: "Asset Homes",
    location: "Kakkanad, Kochi • Bespoke Villa Enclosure",
    scope: "Aluminium Glazed windows & Duct Doors",
    alloy: "Hindalco 27mm Algerian Series Sliding Windows & 34mm Series",
    ductDoors: "Crystal Aluminium Sections",
    acp: "Viva Aluminium Composite Panel",
    glassSpec: "Saint Gobain Low-Iron Solar Acoustic Glass",
    specCode: "SPEC: BESPOKE",
    narrative:
      "Custom designed for ultra-luxury residential living. Zero-threshold flush drainage tracks with Saint Gobain acoustic glazing and custom Viva ACP accents.",
    wind: "1.8 kPa High Velocity Rain Resistance",
    thermal: "0.95 W/m²K Passive Enclosure",
    stc: "43 dB High Isolation",
    deflection: "< L/350 High Rigidity Motorized Sashes",
    facadeType: "Minimal Frame Panoramic Sliders",
    metallurgy: "Anodized C35 Champagne Bronze Cast Hardware",
    feAnalysis: "Thermal Simulation ISO 10077-2 Validated",
    image: "/images/project-asset-insignia-villa.png",
  },
  {
    id: "artech-avanthika",
    title: "ARTECH AVANTHIKA",
    projectName: "Artech Avanthika",
    typology: "Precision Facade Glazing",
    badgeLabel: "DELIVERED",
    categories: ["residential"],
    elevationBadge: "G+18 FLOORS • 65M ELEVATION",
    elevation: "G+18 Floors • 65m",
    area: "8,900 m² High-Rise Elevation",
    client: "Artech Realtors",
    location: "Vazhuthacaud, Trivandrum • Premium High-Rise",
    scope: "Aluminium Glazed windows & Duct Doors",
    alloy: "Hindalco 27mm Algerian Series & 34mm Series Openable Windows",
    ductDoors: "Crystal Aluminium Sections",
    acp: "Viva Aluminium Composite Panel",
    glassSpec: "Saint Gobain Solar Neutral Glazing",
    specCode: "SPEC: CWCT TESTED",
    narrative:
      "Combining semi-unitized structural glazing with flush vertical silicone seals. Calibrated to withstand severe monsoonal air and driving rain pressure while preserving crystalline optical quality.",
    wind: "2.6 kPa Dynamic Wind Pressure",
    thermal: "1.35 W/m²K Thermal Transmittance",
    stc: "41 dB Roadside Acoustic Damping",
    deflection: "< L/250 Under High-Rise Vortex Shedding",
    facadeType: "Semi-Unitized Structural Glazing",
    metallurgy: "Hot-Dip Galvanized Structural Brackets",
    feAnalysis: "Wind Tunnel Tested CWCT Laboratory Standard",
    image: "/images/project-artech-avanthika.png",
  },
  {
    id: "artech-courtyard",
    title: "ARTECH COURTYARD",
    projectName: "Artech Courtyard",
    typology: "Structural Glazing & Aluminium",
    badgeLabel: "COMPLETED",
    categories: ["residential"],
    elevationBadge: "G+14 FLOORS • 52M ELEVATION",
    elevation: "G+14 Floors • 52m",
    area: "7,400 m² Facade Scope",
    client: "Artech Realtors",
    location: "Kowdiar, Trivandrum • 120 Residences",
    scope: "Aluminium Glazed windows & Duct Doors",
    alloy:
      "Hindalco 27mm Algerian Series Sliding Windows & 34mm Series Openable Windows",
    ductDoors: "Crystal Aluminium Sections",
    acp: "Viva Aluminium Composite Panel",
    glassSpec: "Saint Gobain Double Glazed Neutral",
    specCode: "SPEC: ISO 14001",
    narrative:
      "Innovative dual-skin configuration with integrated solar shading aerofoils that diminish interior HVAC load by 34%. Includes sound-damped terrace sliding fenestration with multi-point perimeter locks.",
    wind: "2.3 kPa Rated Resistance",
    thermal: "1.22 W/m²K Energy Efficient",
    stc: "42 dB Noise Reduction",
    deflection: "< L/220 Wind Deflection Compliance",
    facadeType: "Dual-Skin Aluminium Curtain Wall",
    metallurgy: "Stainless Steel Tension Rods & Cleats",
    feAnalysis: "Solar Heat Gain CFD Computational Modeling",
    image: "/images/project-artech-courtyard.png",
  },
  {
    id: "kalyan-heritage",
    title: "KALYAN HERITAGE APARTMENTS",
    projectName: "Kalyan Heritage Apartments",
    typology: "Aluminium Glazed windows & Duct Doors",
    badgeLabel: "LANDMARK",
    categories: ["landmark", "residential"],
    elevationBadge: "G+26 FLOORS • 104M ELEVATION",
    elevation: "G+26 Floors • 104m",
    area: "14,200 m² High-Rise Envelope",
    client: "Kalyan Developers",
    location: "Punkunnam, Thrissur",
    scope: "Aluminium Glazed windows & Duct Doors",
    alloy:
      "Hindalco 27mm Algerian Series Sliding Windows & 34mm Series Openable Windows",
    ductDoors: "Crystal Aluminium Sections",
    acp: "Viva Aluminium Composite Panel",
    glassSpec: "Saint Gobain",
    specCode: "SPEC: EN 1090-2 / ISO 9001",
    narrative:
      "Monolithic landmark high-rise development in Thrissur engineered with premium Hindalco 27mm Algerian series sliding systems, 34mm series openable fenestration, Crystal Aluminium duct doors, and Saint Gobain glass envelopes with Viva ACP cladding panels.",
    wind: "3.2 kPa Cyclonic Wind Velocity",
    thermal: "1.18 W/m²K Superior Solar Attenuation",
    stc: "46 dB Acoustic Dampening",
    deflection: "< L/250 Architectural Wind Deflection",
    facadeType: "Aluminium Glazed Windows & Architectural Envelope",
    metallurgy: "Heavy-Duty Stainless Steel Cleats & High-Tensile Anchor Fasteners",
    feAnalysis: "Wind Boundary Layer Tunnel & Dynamic FEA Approved",
    image: "/images/project-kalyan-heritage.png",
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "milestone-handover",
    title: "SAG Project Milestone Handover",
    subtitle: "Jos Alukkas Properties • Diamond Enclave Architectural Handover",
    image: "/images/gallery-milestone-handover.png",
    colSpan: "md:col-span-7",
    heightClass: "min-h-[380px]",
  },
  {
    id: "ceremony",
    title: "SAG Project Ceremony",
    subtitle: "Kalyan Developers • Landmark Project Recognition",
    image: "/images/gallery-ceremony.png",
    colSpan: "md:col-span-5",
    heightClass: "min-h-[380px]",
  },
  {
    id: "consultation",
    title: "SAG Engineering Consultation",
    subtitle: "On-Site Technical Review & Glazing Specification Session",
    image: "/images/gallery-consultation.png",
    colSpan: "md:col-span-5",
    heightClass: "min-h-[380px]",
  },
  {
    id: "facility-commissioning",
    title: "SAG Commercial Facility Commissioning",
    subtitle: "Final Quality Sign-Off & Acoustic Envelope Inspection",
    image: "/images/gallery-facility-commissioning.png",
    colSpan: "md:col-span-7",
    heightClass: "min-h-[380px]",
  },
  {
    id: "inauguration-ribbon",
    title: "SAG Facility Inauguration",
    subtitle: "Ribbon-Cutting Ceremony • Kidangoor Operations Launch",
    image: "/images/gallery-inauguration-ribbon.jpg",
    colSpan: "md:col-span-4",
    heightClass: "h-80",
    imagePosition: "object-[center_20%]",
  },
  {
    id: "inauguration-lamp",
    title: "SAG Inaugural Lamp Lighting",
    subtitle: "Traditional Opening Ceremony • Leadership & Guests",
    image: "/images/gallery-inauguration-lamp.jpg",
    colSpan: "md:col-span-4",
    heightClass: "h-80",
    imagePosition: "object-[center_20%]",
  },
  {
    id: "fabrication-facility",
    title: "SAG CNC Fabrication & Engineering Floor",
    subtitle: "Precision Aluminium Machining & Profile Assembly",
    image: "/images/gallery-fabrication-facility.jpg",
    colSpan: "md:col-span-4",
    heightClass: "h-80",
    imagePosition: "object-center",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      '"SAG delivered unitized curtain wall glazing for our high-rise project with millimeter accuracy. Their structural calculations, wind load mitigation, and timely crane erection set a high benchmark in Kerala."',
    author: "Er. Rajesh Varma",
    role: "Chief Project Director",
    project: "Kalyan Developers • Kalyan Heritage",
  },
  {
    quote:
      '"From bespoke acoustic sliding systems to complex structural steel canopies, the SAG team demonstrated flawless metallurgy and zero-defect execution from drafting to handover."',
    author: "Thomas K. Mathew",
    role: "Managing Partner",
    project: "Jos Alukkas Properties • Diamond Enclave",
  },
  {
    quote:
      '"Their commitment to high-transparency glass and personalized on-site consultations made our luxury villa glazing project an effortless experience. Professional, punctual, and engineered to perfection."',
    author: "Dr. Radhakrishnan & Family",
    role: "Homeowner",
    project: "Triplex Residence • Panampilly Nagar",
  },
];
