import { ServiceItem, ProjectItem, TestimonialItem, StatItem } from "./types";

export const servicesData: ServiceItem[] = [
  {
    id: "modular-kitchen",
    title: "Modular Kitchen",
    description: "Ultra-sleek modern kitchen layouts with German hardware, premium finishes, and maximum utility.",
    detailedInfo: "Our luxury modular kitchens incorporate high-tech mechanisms (Hettich/Blum), soft-close tandem drawers, profile handles, tall units, and custom quartz or granite countertops tailored for Bihar households. We balance high functionality with visual grandeur.",
    iconName: "ChefHat",
    glowColor: "pink",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "luxury-living-room",
    title: "Luxury Living Room",
    description: "Opulent lounges blending Italian marble, gold profile lines, and premium bespoke furniture.",
    detailedInfo: "We turn Patna's standard living halls into grand high-end visual masterpieces. Custom-made louvers, modern alcoves, ambient warm cove lighting, luxury leather and velvet sofas, and dynamic partition panels create a lavish welcoming space.",
    iconName: "Sofa",
    glowColor: "cyan",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "bedroom-interior",
    title: "Luxury Bedroom Design",
    description: "Plush, serene sanctuaries boasting full-wall headboards, ambient accents, and stylish storage.",
    detailedInfo: "Your private retreat is crafted with majestic customized headboards, integrated profile lights, high-end ceiling panels, hidden storage solutions, and serene tone palettes that provide ultimate comfort and sophisticated luxury.",
    iconName: "BedDouble",
    glowColor: "gold",
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "false-ceiling-led",
    title: "False Ceiling & LED Lighting",
    description: "Futuristic multi-layer ceiling designs styled with linear magnetic track lights and warm RGB halos.",
    detailedInfo: "Our custom plaster of paris (POP) and gypsum ceilings are styled with metallic trims, layered recesses, COB spotlights, and modern smart automation to allow you to command Patna's most elegant atmosphere from your phone.",
    iconName: "Lightbulb",
    glowColor: "orange",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "office-interior",
    title: "Office Interior Design",
    description: "Ergonomic, powerful corporate environments that radiate confidence and boost productivity.",
    detailedInfo: "From administrative offices to collaborative boardrooms, we plan spaces with sound-absorbing acoustic wood, direct-indirect glass partitions, linear conference islands, and executive cabins that denote prestige and power.",
    iconName: "Briefcase",
    glowColor: "cyan",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "wardrobe-design",
    title: "Wardrobe Design",
    description: "High-gloss lacquered glass or rich matte wardrobes with floor-to-ceiling sliding systems.",
    detailedInfo: "Walk-in closets and bedroom wardrobes with profile glass doors, inner sensor LED strip lighting, customized accessory organizers, pull-out trouser racks, and safety safes that keep your possessions perfectly arranged.",
    iconName: "DoorOpen",
    glowColor: "pink",
    image: "https://images.unsplash.com/photo-1558882224-dda166733079?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "tv-unit-design",
    title: "TV Unit Design",
    description: "Cinematic focal walls utilizing premium back-lit marble sheets, fluted wall panels, and floating storage.",
    detailedInfo: "We construct entertainment panels using imported charcoal louvers, white statuario quartz backing, copper finishes, and clever wire concealment canals. Creating an extraordinary visual statement in the heart of your home.",
    iconName: "Tv",
    glowColor: "gold",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "custom-furniture",
    title: "Custom Furniture Design",
    description: "Exquisite, long-lasting furniture items tailored from seasoned teak wood and heavy metals.",
    detailedInfo: "Bespoke dining tables, designer accent chairs, console desks, and bar counters constructed with precision. Designed exclusively to match your property's dimensions and custom color coordination.",
    iconName: "Armchair",
    glowColor: "orange",
    image: "https://images.unsplash.com/photo-1581428982868-e410dd047a90?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "home-renovation",
    title: "Home Renovation",
    description: "Turnkey reconstruction of aged residential properties into modern architectural masterpieces.",
    detailedInfo: "Full-scale layout remodeling, old wall stripping, civil modifications, complete custom plumbing, wiring updates, and structural modernization without disturbing foundational elements. We manage everything end-to-end.",
    iconName: "Hammer",
    glowColor: "pink",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "commercial-design",
    title: "Commercial Interiors",
    description: "Bespoke retail showrooms, modern luxury clinics, spas, and boutique restaurants in Patna.",
    detailedInfo: "Maximize commercial footfall with strategic traffic layouts, visual merchandising systems, striking reception desks, and vibrant lighting zones that match your brand identity and attract high-paying patrons.",
    iconName: "Building2",
    glowColor: "cyan",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "three-d-rendering",
    title: "3D Interior Rendering",
    description: "Photorealistic 3D blueprints and walkthroughs visualizing raw structural ideas with exact proportions.",
    detailedInfo: "Never guess what your home will look like. We build ultra-high-definition virtual walkthroughs showing material texture reflections, accurate paint swatches, and lighting angles before a single nail is hammered down.",
    iconName: "Boxes",
    glowColor: "gold",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "space-optimization",
    title: "Space Optimization",
    description: "Clever layout blueprints that make compact spaces feel immensely expansive and fluid.",
    detailedInfo: "Ideal for Patna's luxury apartments. We use multi-purpose partitions, smart retractable corners, dual-function cabinets, and optimal spatial routing techniques to extract maximum usable space from every square-foot.",
    iconName: "Grid",
    glowColor: "orange",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "bathroom-design",
    title: "Luxury Bathroom Design",
    description: "Spascented washrooms using integrated gold accents, sleek thermostatic glass systems, and fine tile work.",
    detailedInfo: "Plumbing structures with concealed multi-flow rainfall showers, vanity counters with back-lit mirrors, anti-slick luxury stoneware, and wall-mounted water closets that establish premium wellness vibes in your personal zones.",
    iconName: "Bath",
    glowColor: "cyan",
    image: "https://images.unsplash.com/photo-1552321554-5fecd837c403?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "dining-room",
    title: "Dining Room Design",
    description: "Warm, spectacular dining arenas featuring custom-lit onyx surfaces and grand designer seating.",
    detailedInfo: "Comfortable, lavish eating spaces adorned with exquisite overhead crystal pendant fixtures, velvet high-back chairs, display wine cellar enclosures, and floating marble buffet sideboards for memorable family meals.",
    iconName: "Coffee",
    glowColor: "pink",
    image: "https://images.unsplash.com/photo-1617806118233-18e1db207fd6?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "lighting-design",
    title: "Lighting Design",
    description: "Atmospheric engineering using state-of-the-art smart controls, direct, indirect and accent layers.",
    detailedInfo: "We layer light inside houses to accent artwork, bring focus to premium textures, and transition from high-activity morning environments to warm, calming evening lounges. Perfect harmony of aesthetic and physics.",
    iconName: "SunMedium",
    glowColor: "orange",
    image: "https://images.unsplash.com/photo-1522441815192-d9f04eb0615c?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "pooja-room",
    title: "Pooja Room Design",
    description: "Pure spiritual zones fusing backlit onyx stone, elegant wood carvings, and positive mandir layouts.",
    detailedInfo: "Traditional mandir layouts optimized for Vaastu-compliance. Blending soft premium white marble carvings, serene warm backlights, brass metal lattices, built-in drawer vaults, and silent bells for sacred tranquility.",
    iconName: "Flower",
    glowColor: "gold",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80"
  }
];

export const projectsData: ProjectItem[] = [
  {
    id: "proj-1",
    title: "The Regal Marrow Kitchen",
    category: "Kitchen",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    tagline: "High-Gloss Modular Concept",
    location: "Bailey Road, Patna",
    completionYear: "2025"
  },
  {
    id: "proj-2",
    title: "Gold-Veined Italian Lounge",
    category: "Living Room",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
    tagline: "Luxury Double-Height Living Hall",
    location: "Ashiana Nagar, Patna",
    completionYear: "2026"
  },
  {
    id: "proj-3",
    title: "The Velvet Serenity Bedroom",
    category: "Bedroom",
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80",
    tagline: "Plush Bed Chambers with Walk-in Closets",
    location: "Saguna More, Patna",
    completionYear: "2025"
  },
  {
    id: "proj-4",
    title: "Vertex Wealth Corporate Hub",
    category: "Office",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    tagline: "Modern Minimal Head Office",
    location: "Patliputra Colony, Patna",
    completionYear: "2026"
  },
  {
    id: "proj-5",
    title: "Infinity Gypsum Flow Ceiling",
    category: "Ceiling",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
    tagline: "Warm LED Accented Architectural Grid",
    location: "Kankarbagh, Patna",
    completionYear: "2025"
  },
  {
    id: "proj-6",
    title: "Golden Aura TV Lounge console",
    category: "TV Unit",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
    tagline: "Backlit Alabaster Fluted Wall Unit",
    location: "Danapur, Patna",
    completionYear: "2026"
  }
];

export const statsData: StatItem[] = [
  {
    value: "572+",
    label: "Google Verified Reviews",
    iconName: "ThumbsUp",
    subText: "Verified 4.9★ Local Rating",
    colorClass: "from-rose-500 to-pink-500"
  },
  {
    value: "4.9★",
    label: "Customer Rating",
    iconName: "Star",
    subText: "Highest rated in Patna & Bihar",
    colorClass: "from-amber-400 to-orange-500"
  },
  {
    value: "1500+",
    label: "Premium Renovations",
    iconName: "CheckCircle",
    subText: "Residential & Commercial projects",
    colorClass: "from-cyan-400 to-blue-500"
  },
  {
    value: "10+",
    label: "Years of Design Heritage",
    iconName: "History",
    subText: "Transforming regional real estate",
    colorClass: "from-purple-500 to-teal-400"
  }
];

export const testimonialsData: TestimonialItem[] = [
  {
    id: "rev-1",
    name: "Dr. Alok Verma",
    role: "Senior Consultant",
    location: "Patliputra Colony, Patna",
    comment: "Niwas Interior transformed our 4BHK apartment into index of absolute luxury. Their custom false ceiling and modular kitchen selection are outstanding. The glowing linear profiles look extremely world-class. Highly recommended for premium designs in Bihar!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: "rev-2",
    name: "Priya Ranjan Singh",
    role: "Boutique Owner",
    location: "Bailey Road, Patna",
    comment: "The team created Bihar's most beautiful bridal dress lounge for me! From gold-profile glass panels to exquisite ambient lighting setup, they executed everything flawlessly. 4.9 stars is an understatement — they deserve 5.0!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: "rev-3",
    name: "Vikash Kumar Kashyap",
    role: "IT Entrepreneur",
    location: "Kankarbagh, Patna",
    comment: "Living in Ashiana apartments, we wanted space optimization. Aman and team designed custom retractable wardrobe sections and beautiful sleek TV Console holding everything neatly. The materials they use are premium water-proof plywood. Super happy!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: "rev-4",
    name: "Kumari Anjali",
    role: "Architectural Hobbyist",
    location: "Danapur, Patna",
    comment: "Incredible attention to Vaastu guidelines for my temple zone and bedroom. They created majestic 3D walkthrough renderings with real textures and shadow effects. Watching the physical site look exactly as virtual render is breathtaking.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80"
  }
];
