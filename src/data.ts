/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ServiceItem, TradeSolution, ImpactInitiative, IndustryItem, BlogPost, TeamMember, Testimonial } from './types';

export const COMP_INFO = {
  name: "TerraLink Holdings",
  brandName: "TerraLink Trade & Impact",
  tagline: "Empowering Global Trade, Enabling Local Stewardship",
  shortDesc: "A multi-national logistics and export-import leader delivering high-volume commodity solutioning paired with carbon-neutral trade lanes and verified community enrichment programs.",
  foundedYear: 2014,
  hq: "Singapore (APAC Region)",
  certifications: [
    { name: "ISO 14064 Carbon Trust", desc: "For verified greenhouse gas assertions" },
    { name: "FairTrade International Partner", desc: "For ethical agricultural supply lines" },
    { name: "C-TPAT Secure Tier 3", desc: "For premier global customs clearance speed" },
    { name: "WCA Gold Medallion", desc: "Member of the World Cargo Alliance networks" }
  ]
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "ocean-freight",
    title: "Global Ocean & Vessel Chartering",
    shortDescription: "Flexible FCL and LCL containerized solutions over 140 international trade lanes.",
    fullDescription: "Our maritime solutions range from standard container shipping (FCL/LCL) to full and partial vessel charters for breakbulk cargo. By contracting directly with major ocean carriers, we maintain stable capacity and strategic slot allocations even during peak global seasons.",
    iconName: "Ship",
    details: [
      "Container solutions: Full Container Load (FCL) & Less than Container Load (LCL)",
      "Vessel chartering for oversized project cargo, dry bulk, and infrastructure components",
      "Reefer logistics featuring active IoT sensory thermal telemetry for refrigerated assets",
      "Sustainably routes via slow-steaming partnerships to reduce vessel emissions by up to 22%"
    ]
  },
  {
    id: "air-freight",
    title: "Priority Air Cargo & Express Routes",
    shortDescription: "Time-critical consolidation and direct charter programs for time-sensitive commodities.",
    fullDescription: "When lead times are crucial, our air transport group ensures express customs clearance, tarmac-to-door coordination, and real-time transit visibility. We leverage a combined network of passenger liners and dedicated freighter fleets to optimize route velocity.",
    iconName: "PlaneTakeoff",
    details: [
      "Express overnight freight and scheduled custom weekly charter programs",
      "Secured pharmaceutical and high-value tech cargo cargo holds",
      "Direct airport-to-door customs bonded delivery networks",
      "Integrated carbon-neutral fuel contribution schemes available for all routes"
    ]
  },
  {
    id: "customs-compliance",
    title: "Brokerage & Cross-Border Compliance",
    shortDescription: "Tariff optimization, automated customs clearance, and global regulatory compliance.",
    fullDescription: "Cross-border trading requires navigating complex legal, regulatory, and tariff code environments. Our certified customs brokers provide in-country filing representation, duty minimization advisory, and pre-clearance auditing to prevent administrative shipment holds.",
    iconName: "ShieldCheck",
    details: [
      "HS/HTS code classification verification and automated electronic entry filing",
      "Free Trade Agreement (FTA) utilization audits to significantly minimize duty payouts",
      "Bonded warehousing and local in-transit free trade zone (FTZ) administration",
      "Comprehensive compliance risk modeling and anti-bribery (FCPA) vendor checks"
    ]
  },
  {
    id: "cold-chain-logistics",
    title: "Smart Cold-Chain Operations",
    shortDescription: "End-to-end thermal integrity control for agricultural exports and pharmaceuticals.",
    fullDescription: "We operate a state-of-the-art cold-chain pipeline that safeguards sensitive agricultural goods, organic ingredients, and biopharmaceuticals from harvest/manufacture to end destination. Every container uses advanced multi-spectrum cooling structures and cellular GPS trackers.",
    iconName: "ThermometerSnowflake",
    details: [
      "Continuous ultra-low and temperature-stable storage configurations",
      "Real-time alerts for temperature excursions, door-open detection, and vibration shock",
      "Eco-friendly natural refrigerant technology eliminating toxic chemical coolants",
      "Harvest-to-market rapid-transfer docks in Southeast Asia, East Africa, and South America"
    ]
  },
  {
    id: "sustainable-advisory",
    title: "Green Supply Chain Advisory",
    shortDescription: "Strategic auditing to eliminate carbon footprints, waste-routes, and labor risks.",
    fullDescription: "We counsel enterprise clients on modernizing their supply chain layout. Our expert consultants design decarbonization strategies, establish raw material traceability, review tier-1 to tier-3 labor standards, and recommend energy-efficient transportation methodologies.",
    iconName: "Leaf",
    details: [
      "End-to-end carbon footprint reporting aligned with GHG Protocol Standard Scope 3",
      "Supply chain auditing for labor exploitation risks and multi-tier source accountability",
      "Circular packaging implementations and waste reduction design protocols",
      "Renewable energy advisory for regional distribution centers"
    ]
  }
];

export const SOLUTIONS_DATA: TradeSolution[] = [
  {
    id: "agri-import-export",
    title: "Global Agricultural Supply Solutions",
    subtitle: "Linking Sustainable Farmers to International Commodity Markets",
    description: "Our comprehensive agricultural import-export solution ensures that high-quality, ethically-farmed organic commodities (such as coffee, dark cocoa, premium oilseeds, and natural grains) are delivered with maximum freshness while paying premium fair wages directly to smallholder cooperatives.",
    type: "import",
    icon: "Wheat",
    steps: [
      "Sourcing and certification check at farm cooperatives (verified soil and labor checks)",
      "Consolidation into our smart, humidity-monitored local conditioning units",
      "Eco-insulated container storage to prevent humidity-induced spoilage during transit",
      "Premium clearance with priority phytosanitary inspecting and express delivery"
    ],
    complianceRequirements: [
      "USDA Organic and EU Leaf certificate validation",
      "FDA pre-import notifications and local Ministry of Agriculture registrations",
      "Full Traceability records utilizing decentralized batch-ledger tracking"
    ]
  },
  {
    id: "industrial-materials",
    title: "Structured Industrial Materials Trade",
    subtitle: "Securing Raw Inputs for Renewable Infrastructure Projects",
    description: "Exporting raw materials and specialized parts for green energy grids, solar frameworks, and high-efficiency wind turbine structures. We guarantee heavy transport safety, regulatory compliance on critical metals, and structured credit lines.",
    type: "export",
    icon: "Hammer",
    steps: [
      "Bulk material procurement audit and material safety validation (MSDS)",
      "Custom oversized-load configuration for sea cargo or industrial rail linkages",
      "Multimodal handover under strict custom Incoterms 2020 definitions (FOB, CIF, DDP)",
      "Secure unloading at project site with synchronized crane-scheduling setup"
    ],
    complianceRequirements: [
      "Conflict Minerals disclosure audit checklists (Dodd-Frank Compliance)",
      "Dangerous Goods Class 9 packaging certifications and safety compliance sheets",
      "Dual-use industrial item export control licensing approvals"
    ]
  },
  {
    id: "eco-fair-compliance",
    title: "Green Lane Compliance Certification",
    subtitle: "Accelerated Custom Clearances for Ethical Corporates",
    description: "We lead the industry in introducing 'Green Lane' custom profiles. By certifying that your supply lines are socially responsible and carbon-offset, we leverage streamlined border paths with major trade partners.",
    type: "compliance",
    icon: "ShieldAlert",
    steps: [
      "Enterprise audit of labor registries, origin certificates, and emission offsets",
      "Underwriting and submission to local Customs-Trade administrations",
      "Digital tracking code issuance to pre-identify compliant and green cargo",
      "Bypassing standard random physical audits via certified low-risk business profiles"
    ],
    complianceRequirements: [
      "Ethical Trading Initiative (ETI) Base Code alignment documentation",
      "Verified carbon offset certificates via Gold Standard registry partnerships",
      "Electronic data system integration for instant document transmission"
    ]
  }
];

export const INDUSTRIES_SERVED: IndustryItem[] = [
  { id: "ind-agri", title: "Sustainable Agriculture", description: "Ethically farmed crops, organic superfoods, custom extracts, and responsibly harvested fibers.", iconName: "Sprout" },
  { id: "ind-energy", title: "Renewable Energy Support", description: "Providing components for solar panel modules, lithium arrays, wind grids, and recycling systems.", iconName: "Sun" },
  { id: "ind-pharma", title: "Bio-Pharmaceuticals", description: "Highly critical temperature-controlled logistics for medicines, vaccines, and diagnostic biological agents.", iconName: "Biohazard" },
  { id: "ind-tech", title: "Technology Manufacturing", description: "Moving delicate semiconductors, printed circuitry, and precision consumer electronics across specialized corridors.", iconName: "Cpu" },
  { id: "ind-retail", title: "Eco-Conscious Retailers", description: "Consolidated, fast apparel, home furnishings, and cosmetic consumer products meeting fair-trade goals.", iconName: "ShoppingBag" },
  { id: "ind-auto", title: "Smart Mobility Components", description: "Supply chains for electric vehicles, high-capacity motors, smart sensors, and structural polymers.", iconName: "BatteryCharging" }
];

export const IMPACT_INITIATIVES: ImpactInitiative[] = [
  {
    id: "reforestation-trade",
    title: "Equatorial Reforestation Guarantee",
    category: "Environment",
    shortDescription: "Planting native trees for every metric ton of dry cargo we ship over active global cargo routes.",
    fullDescription: "Our signature 'Green Lane' initiative guarantees that the carbon footprint of oceanic commodity transport is accounted for. For every metric ton of dry agricultural goods we move, we underwrite the planting and long-term ecosystem management of 5 native, soil-enriching trees in damaged equatorial areas like Borneo and the Amazon basin.",
    imageUrl: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80",
    stats: { label: "Trees Planted Since 2018", value: "1,240,000+" },
    timelineYear: 2018
  },
  {
    id: "clean-water-ports",
    title: "Clean Water Infrastructure at Partner Ports",
    category: "Community",
    shortDescription: "Deploying advanced multi-barrier water filters and solar wells near major logistics terminals.",
    fullDescription: "Port cities and coastal communities frequently experience severe drinking water pollution from dense marine operations. In partnership with CleanWater APAC, we install and maintain commercial-grade, solar-powered water purifiers that supply up to 10,000 liters of potable water daily, of which local port workers and neighboring resident estates have free unlimited access.",
    imageUrl: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80",
    stats: { label: "People with Fresh Water Access", value: "320,000+" },
    timelineYear: 2020
  },
  {
    id: "cooperative-fund",
    title: "Farmer Cooperative Financial Aid",
    category: "Fair Trade",
    shortDescription: "Zero-interest equipment microloans and direct fair trade premiums to sovereign farm groups.",
    fullDescription: "To safeguard agricultural resilience, we bypass intermediary brokers to buy directly from farm cooperatives. A premium of 12% above standard market price is funnelled back to the farm organization. In addition, we fund interest-free grants to buy modern crop processing equipment, clean-energy milling machines, and modern safety gear.",
    imageUrl: "https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&w=1200&q=80",
    stats: { label: "Microloans Issued", value: "$4.5M USD" },
    timelineYear: 2015
  },
  {
    id: "trade-academy",
    title: "Youth Export Ready Academy",
    category: "Education",
    shortDescription: "Empowering rural vocational graduates with skills in compliance, customs, and global freight.",
    fullDescription: "We believe in generating sustainable, high-paying logistics careers within originating nations. Our 'Export Ready Academy' is a fully-funded technical certificate course that teaches global shipping standards, air-cargo compliance, English correspondence, and trade technologies to students in remote agricultural high schools.",
    imageUrl: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80",
    stats: { label: "Certified Graduates Employed", value: "1,850+" },
    timelineYear: 2022
  }
];

export const TEAM_DATA: TeamMember[] = [
  {
    id: "sarah",
    name: "Sarah Jenkins",
    role: "Chief Executive Officer & Founder",
    bio: "With over 22 years of maritime transport leadership, Sarah established TerraLink to integrate strict corporate cargo efficiency with verifiable ecological accountability on sensitive oceanic trade avenues.",
    imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "marcus",
    name: "Marcus Vance",
    role: "VP of Global Supply-Chain Operations",
    bio: "Marcus oversees global charter routes, custom terminal integrations and air transport systems. Formerly Director of Global Air Logistics at a Swiss freight forwarder, he ensures flawless project execution.",
    imageUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "elena",
    name: "Elena Rostova",
    role: "Director of CSR & Ethical Sourcing",
    bio: "Elena directly implements our smallholder microfinance programs and audits land reforestations. Her focus ensures that environmental protection and labor guarantees remain legally binding assets of TerraLink transactions.",
    imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80"
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: "test-1",
    name: "Alistair Sterling",
    role: "VP of Raw Material Sourcing",
    company: "GreenSolar Solar Modules Ltd",
    content: "TerraLink rearranged our entire glass and quartz raw input pathway. Through their certified FTZs and dual-compliance audits, we eliminated unexpected customs delays while proving our supply chain respects local land ownership.",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    rating: 5
  },
  {
    id: "test-2",
    name: "Mariana Alvares",
    role: "Secretary General",
    company: "Sul De Minas Coffee Union (Brazil)",
    content: "Our cooperative struggled to obtain fair value in classic trading loops. TerraLink buys directly at certified premium rates, and they funded three zero-emissions crop sorting hubs that saved our farmers millions in drying losses.",
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    rating: 5
  },
  {
    id: "test-3",
    name: "Kenji Tanaka",
    role: "Director of Cold-Chain Logistics",
    company: "Nippon Biotech & Vaccines",
    content: "Vaccine cargo shipping leaves absolutely no margin for thermal shift. TerraLink's dynamic IoT monitoring and rapid port handover allowed us to distribute 20 million bio-reagents keeping integrity flawless.",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
    rating: 5
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "blog-1",
    title: "Navigating EU Deforestation Regulations (EUDR): A Trade Playbook",
    excerpt: "Starting in 2026, raw commodities entering the European market must prove zero association with forest degradation. Learn how to verify geographic farm coordinates.",
    content: "The upcoming European Union Deforestation Regulation (EUDR) fundamentally changes commodity import structures. Under these new parameters, shipments of cattle, cocoa, coffee, oil palm, rubber, soya, and wood must arrive bundled with precise polygon maps proving they were cultivated on lands that have not suffered deforestation since 2020. At TerraLink, we are pioneering dynamic field GPS verification mapping. By integrating geographical trace-tagging directly inside our farmer cooperative data pipelines, we verify compliance before cargo containers are loaded onto vessels. This approach reduces compliance border audits from several weeks down to automated real-time approvals.",
    category: "Global Compliance",
    date: "May 18, 2026",
    readTime: "6 min read",
    author: "Elena Rostova",
    imageUrl: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "blog-2",
    title: "Ocean Freight Decarbonization: Beyond Simple Carbon Offsets",
    excerpt: "An in-depth analysis of maritime biofuels, wind-assisted vessels, and slow-steaming programs that reduce direct scope 3 enterprise emissions.",
    content: "While simple carbon offsets (such as tree-planting or solar credits) remain a fundamental transition strategy, true enterprise scope 3 alignment necessitates lowering direct tailpipe or chimney emissions over maritime trade lanes. Maritime shipping represents roughly 3% of global greenhouse emissions. In this article, our operations head analyzes the adoption curves of biofuels from waste and organic sources, modern rotor-sail wind assist fixtures, and ship hydrodynamic improvements. TerraLink currently has contracts with major carriers specifying slow-steaming corridors which, despite adding 36 hours of oceanic lead time, reduce fuel consumption—and net emissions—by a substantial 22%. We pass these direct reductions directly to your sustainability audits.",
    category: "Logistics",
    date: "April 10, 2026",
    readTime: "8 min read",
    author: "Marcus Vance",
    imageUrl: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "blog-3",
    title: "Empowering Rural Cooperatives: Direct Fair Trade Realities",
    excerpt: "Bypassing intermediate logistics brokers can double the net profits retained by agricultural families. How structured trade enables real social mobility.",
    content: "In standard supply chains, agricultural families receive less than 5% of the end retail price of finished commodities like refined coffee or raw dark chocolate. The bulk of profits is absorbed by intermediate local brokers, cargo consolidation agents, and high-interest financing. TerraLink's direct-buy model bypasses over four layers of middle brokers. We underwrite contracts with state-certified smallholder cooperatives, transferring microloans to help buy sorting machinery, which helps them meet global specifications. This creates structured work and fair-trade wage security for agricultural families.",
    category: "CSR & Impact",
    date: "March 22, 2026",
    readTime: "5 min read",
    author: "Sarah Jenkins",
    imageUrl: "https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&w=800&q=80"
  }
];

export const OFFICE_LOCATIONS = [
  {
    id: "loc-sg",
    city: "Singapore",
    region: "APAC HQ",
    address: "79 Anson Road, #12-04, Singapore 079906",
    phone: "+65 6832 9400",
    email: "apac-trade@terralink.com",
    lat: 1.276,
    lng: 103.847,
    hubs: ["Container Port Connection", "Phytosanitary Labs", "Strategic Air hub Hub"]
  },
  {
    id: "loc-rtd",
    city: "Rotterdam",
    region: "European Hub",
    address: "Albert Plesmanweg 61, 3088 GB Rotterdam, Netherlands",
    phone: "+31 10 494 2200",
    email: "eu-logistics@terralink.com",
    lat: 51.884,
    lng: 4.417,
    hubs: ["Eco Custom clearance Facility", "Deepsea dry bulkhead Link", "European Rail Connector"]
  },
  {
    id: "loc-ny",
    city: "New York",
    region: "North American Relations",
    address: "1 World Trade Center, Suite 85, New York, NY 10007",
    phone: "+1 212 962 4300",
    email: "na-compliance@terralink.com",
    lat: 40.713,
    lng: -74.013,
    hubs: ["Automated FDA clearance hub", "East Coast FCL Consolidations", "LTL Smart Rail Logistics"]
  },
  {
    id: "loc-ms",
    city: "Mombasa",
    region: "East African Origins",
    address: "Mombasa Port Plaza, Phase 2, Mombasa, Kenya",
    phone: "+254 41 210 1200",
    email: "africa-origins@terralink.com",
    lat: -4.043,
    lng: 39.668,
    hubs: ["Farmer cooperative sorting Hub", "Coffee & Tea air cold chain", "Local Export Ready Academy"]
  }
];

export const GLOBAL_HUBS_PINS = [
  { name: "Singapore Gateway", x: 74, y: 58, type: "Headquarters" },
  { name: "Mombasa Terminal", x: 58, y: 59, type: "Ethical Sourcing Hub" },
  { name: "Rotterdam Logistics Port", x: 49, y: 34, type: "Distribution Node" },
  { name: "New York Trade Tower", x: 26, y: 39, type: "Compliance Office" },
  { name: "Santos Agri Hub", x: 34, y: 72, type: "Ethical Sourcing Hub" },
  { name: "Shanghai Consolidation Terminal", x: 79, y: 44, type: "Distribution Node" },
  { name: "Sydney Sea Corridor", x: 87, y: 79, type: "Logistics Link" },
  { name: "Valparaíso Agri Origin", x: 29, y: 76, type: "Ethical Sourcing Hub" }
];
