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

export type ProjectCategory = "ongoing" | "completed";

export interface ProjectItem {
  id: string;
  title: string;
  projectName: string;
  typology: string;
  badgeLabel: string;
  categories: ProjectCategory[];
  client: string;
  location: string;
  scope: string;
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
    id: "paradiso-apartment",
    title: "PARADISO APARTMENT",
    projectName: "Paradiso Apartment",
    typology: "Curtain Wall & Balcony Glazing",
    badgeLabel: "COMPLETED",
    categories: ["completed"],
    client: "SYAMA DYANMIC DEVELOPERS PVT. LTD",
    location: "Vyttila, Kochi",
    scope: "Curtain Wall & Balcony Glazing",
    image: "/images/project-paradiso-apartment.png",
  },
  {
    id: "asset-insignia-villa",
    title: "ASSET INSIGNIA VILLA",
    projectName: "Asset Insignia Villa",
    typology: "Custom Architectural Glazing",
    badgeLabel: "COMPLETED",
    categories: ["completed"],
    client: "Asset Homes",
    location: "Kakkanad, Kochi • Bespoke Villa Enclosure",
    scope: "Aluminium Glazed windows & Duct Doors",
    image: "/images/project-asset-insignia-villa.png",
  },
  {
    id: "artech-avanthika",
    title: "ARTECH AVANTHIKA",
    projectName: "Artech Avanthika",
    typology: "Precision Facade Glazing",
    badgeLabel: "COMPLETED",
    categories: ["completed"],
    client: "Artech Realtors",
    location: "Vazhuthacaud, Trivandrum • Premium High-Rise",
    scope: "Aluminium Glazed windows & Duct Doors",
    image: "/images/project-artech-avanthika.png",
  },
  {
    id: "artech-courtyard",
    title: "ARTECH COURTYARD",
    projectName: "Artech Courtyard",
    typology: "Structural Glazing & Aluminium",
    badgeLabel: "COMPLETED",
    categories: ["completed"],
    client: "Artech Realtors",
    location: "Kowdiar, Trivandrum • 120 Residences",
    scope: "Aluminium Glazed windows & Duct Doors",
    image: "/images/project-artech-courtyard.png",
  },
  {
    id: "kalyan-heritage",
    title: "KALYAN HERITAGE",
    projectName: "Kalyan Heritage Apartments",
    typology: "Aluminium Glazed windows & Duct Doors",
    badgeLabel: "COMPLETED",
    categories: ["completed"],
    client: "Kalyan Homes",
    location: "Punkunnam, Thrissur",
    scope: "Aluminium Glazed windows & Duct Doors",
    image: "/images/project-kalyan-heritage.png",
  },
  {
    id: "asset-celeste-flats-villas",
    title: "ASSET CELESTE FLATS & VILLAS",
    projectName: "ASSET CELESTE FLATS & VILLAS",
    typology: "Ongoing Project",
    badgeLabel: "ONGOING",
    categories: ["ongoing"],
    client: "ASSET HOMES Pvt. Ltd.",
    location: "MADHAVANPADY, KOTTAYAM",
    scope: "ALUMINIUM GLAZED DOORS & WINDOWS",
    image: "/images/assethomes.jpeg",
  },
  {
    id: "hotel-tranfit",
    title: "HOTEL TRANFIT",
    projectName: "HOTEL TRANFIT",
    typology: "Ongoing Project",
    badgeLabel: "ONGOING",
    categories: ["ongoing"],
    client: "THE MAMMUS GROUP",
    location: "PALAKKADU",
    scope:
      "CURTAIN WALL GLAZING, STRUCTURAL GLAZING, AUTOMATIC SLIDING DOOR, uPVC WINDOWS, GLASS & METAL HANDRAILS",
    image: "/images/mammus.jpeg",
  },
  {
    id: "chinmaya-campus",
    title: "CHINMAYA CAMPUS",
    projectName: "CHINMAYA CAMPUS",
    typology: "Ongoing Project",
    badgeLabel: "ONGOING",
    categories: ["ongoing"],
    client: "CHINMAYA VISWAVIDYAPEETH",
    location: "ONAKKOOR, PIRAVOM",
    scope:
      "GLASS HANDRAILS, uPVC DOORS & WINDOWS, TAVIC SLIME FRAMED PREMIUM OFFICE PARTITIONS & DOORS",
    image: "/images/Chinmaya.jpeg",
  },
  {
    id: "orchid-springs",
    title: "ORCHID SPRINGS",
    projectName: "ORCHID SPRINGS",
    typology: "Ongoing Project",
    badgeLabel: "ONGOING",
    categories: ["ongoing"],
    client: "R-FIVE CONSTRUCTIONS",
    location: "TRIVANDRUM",
    scope: "ALUMINIUM GLAZED DOORS & WINDOWS",
    image: "/images/Rfive.jpeg",
  },
  {
    id: "tida-healers-heaven",
    title: "TIDA-HEALERS HEAVEN",
    projectName: "TIDA-HEALERS HEAVEN",
    typology: "Ongoing Project",
    badgeLabel: "ONGOING",
    categories: ["ongoing"],
    client: "IMA",
    location: "THALASSERY",
    scope: "METAL HANDRAILS",
    image: "/images/Ima.jpeg",
  },
  {
    id: "malabar-orchid-park",
    title: "MALABAR ORCHID PARK",
    projectName: "MALABAR ORCHID PARK",
    typology: "Completed Project",
    badgeLabel: "COMPLETED",
    categories: ["completed"],
    client: "MALABAR DEVELOPERS Pvt. Ltd.",
    location: "PEYAD, TVM",
    scope: "ALUMINIUM GLAZED DOORS & WINDOWS",
    image: "/images/Malabar.jpeg",
  },
  {
    id: "oxygen-corporate-office-showroom",
    title: "OXYGEN CORPORATE OFFICE & SHOWROOM",
    projectName: "OXYGEN CORPORATE OFFICE & SHOWROOM",
    typology: "Completed Project",
    badgeLabel: "COMPLETED",
    categories: ["completed"],
    client: "OXYGEN CORPORATE OFFICE",
    location: "NAGAMPADOM, KOTTAYAM",
    scope:
      "FRAMELESS OFFICE PARTITIONS, ALUMINIUM & UPVC DOORS & WINDOWS",
    image: "/images/Oxygen.jpeg",
  },
  {
    id: "bless-retirement-living",
    title: "BLESS RETIREMENT LIVING",
    projectName: "BLESS RETIREMENT LIVING",
    typology: "Completed Project",
    badgeLabel: "COMPLETED",
    categories: ["completed"],
    client: "BLESS HOMES Pvt. Ltd.",
    location: "ALUVA, COCHIN",
    scope: "UPVC DOORS & WINDOWS",
    image: "/images/Bless.jpeg",
  },
  {
    id: "jos-alukkas-golden-ark",
    title: "JOS ALUKKAS GOLDEN ARK",
    projectName: "JOS ALUKKAS GOLDEN ARK",
    typology: "Completed Project",
    badgeLabel: "COMPLETED",
    categories: ["completed"],
    client: "JOS ALUKKAS PROPERTIES",
    location: "ANAYARA, TRIVANDRUM",
    scope: "ALUMINIUM GLAZED DOORS, WINDOWS & FRAMELESS GLAZING",
    image: "/images/Jos Alukkas.jpeg",
  },
  {
    id: "markaz-knowledge-city",
    title: "MARKAZ KNOWLEDGE CITY",
    projectName: "MARKAZ KNOWLEDGE CITY",
    typology: "Completed Project",
    badgeLabel: "COMPLETED",
    categories: ["completed"],
    client: "TALENMARK DEVELOPERS PVT. LTD.",
    location: "KAITHAPOYIL, CALICUT",
    scope: "ALUMINIUM GLAZED DOORS",
    image: "/images/Talenmark Developers.jpeg",
  },
  {
    id: "line-hotel",
    title: "LINE HOTEL",
    projectName: "LINE HOTEL",
    typology: "Completed Project",
    badgeLabel: "COMPLETED",
    categories: ["completed"],
    client: "KOSAMATTOM GROUP",
    location: "KUDAYAMPADY, KOTTAYAM",
    scope: "ALUMINIUM GLAZED WINDOWS",
    image: "/images/Kossamattan.jpeg",
  },
  {
    id: "kalyan-courtyard",
    title: "KALYAN COURTYARD",
    projectName: "KALYAN COURTYARD",
    typology: "Completed Project",
    badgeLabel: "COMPLETED",
    categories: ["completed"],
    client: "KALYAN HOMES",
    location: "CALICUT",
    scope: "ALUMINIUM GLAZED, WINDOWS",
    image: "/images/kalyanhomes.jpeg",
  }
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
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
  {
    id: "georgian-bar-dgu-doors",
    title: "Georgian Bar DGU Sliding & Hinged Doors",
    subtitle: "Double Glazed Unit (DGU) • Precision Georgian Bar Fenestration",
    image: "/images/gallery-georgian-bar-dgu.jpg",
    colSpan: "md:col-span-12",
    heightClass: "h-72 sm:h-96 lg:h-[600px]",
    imagePosition: "object-center",
  },
  {
    id: "poozhikalayil-agencies",
    title: "Poozhikalayil Agencies Facade",
    subtitle: "ACP Cladding, Architectural Louvers & Glazed Fenestration",
    image: "/images/gallery-poozhikalayil-agencies.jpg",
    colSpan: "md:col-span-6",
    heightClass: "min-h-[380px]",
    imagePosition: "object-center",
  },
  {
    id: "recon-energy-india",
    title: "Recon Energy India Pvt. Ltd.",
    subtitle: "ACP Cladding Canopy & Frameless Structural Glass Storefront",
    image: "/images/gallery-recon-energy.jpg",
    colSpan: "md:col-span-6",
    heightClass: "min-h-[380px]",
    imagePosition: "object-center",
  },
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
  }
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
