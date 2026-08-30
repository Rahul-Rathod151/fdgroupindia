export const siteContent = {
  hero: {
    eyebrow: "STRATEGIC REAL ESTATE ADVISORY & CONSULTANCY",
    title: "Strategic Real Estate Advisory for Market-Ready Projects.",
    description: "From project planning and financing to digital marketing and customer acquisition, FD Group transforms real-estate opportunities into high-velocity, profitable developments.",
    primaryCTA: "Explore Our Services",
    secondaryCTA: "Talk to an Expert",
    stats: [
      { label: "Industry Experience", value: "10+", suffix: "Years" },
      { label: "Project Advisory", value: "360°", suffix: "End-to-End" },
      { label: "Financing Facilitated", value: "₹750+", suffix: "Cr" },
      { label: "Qualified Inquiries", value: "150K+", suffix: "Delivered" },
    ],
    backgroundImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85",
    blueprintImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=85",
  },

  about: {
    eyebrow: "ABOUT FD GROUP",
    heading: "Building Better Real Estate Decisions.",
    tagline: "Plan → Finance → Build → Market → Grow",
    paragraphs: [
      "FD Group is a premier real estate advisory firm delivering specialized strategic intelligence to real estate developers, institutional investors, and discerning homebuyers.",
      "By unifying financial structuring, architectural product design, carpet-area optimization, and high-performance digital marketing under one cohesive roof, we eliminate guesswork and accelerate market absorption."
    ],
    stats: [
      { value: "10+", label: "Years Experience", description: "Proven track record across competitive micro-markets" },
      { value: "360°", label: "Project Advisory", description: "Seamless lifecycle guidance from land acquisition to handover" },
      { value: "50+", label: "Projects Delivered", description: "Residential, commercial & plotted developments optimized" },
      { value: "98%", label: "Client Retention", description: "Long-term partnerships with leading regional builders" },
    ],
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80"
  },

  services: [
    {
      id: "home-loans",
      number: "01",
      title: "HOME LOAN SERVICES",
      subtitle: "Financing & Mortgage Advisory",
      description: "Helping customers compare financing options, understand bank offers, secure lowest interest rates, and navigate the complete home-loan sanction to disbursement process.",
      features: [
        "Multi-bank comparison & rate negotiation",
        "Fast-track sanction & eligibility clearance",
        "Transparent processing & legal vetting",
        "Disbursement milestones & refinancing advisory"
      ],
      cta: "Explore Financing",
      href: "#home-loans",
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1000&q=80",
      accent: "from-amber-500/20 to-stone-800/80"
    },
    {
      id: "project-consultation",
      number: "02",
      title: "PROJECT CONSULTATION",
      subtitle: "Development Strategy & Architecture",
      description: "Planning and optimizing real-estate projects from layout and configuration to elevation, carpet-area efficiency, apartment specifications, and market readiness.",
      features: [
        "Land feasibility & micro-market benchmarking",
        "Layout & floor plate efficiency optimization",
        "Building elevation & architectural modernism",
        "Carpet area strategy & launch pricing matrix"
      ],
      cta: "Explore Consultation",
      href: "#project-consultation",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80",
      accent: "from-gold-500/20 to-charcoal-900/80"
    },
    {
      id: "digital-marketing",
      number: "03",
      title: "DIGITAL MARKETING",
      subtitle: "Real Estate Customer Acquisition",
      description: "Strategic digital campaigns designed to increase property visibility, generate qualified high-intent leads, and establish an invincible developer brand reputation.",
      features: [
        "Hyper-targeted Meta & Google performance ads",
        "Immersive 3D virtual tours & CGI walkthroughs",
        "Automated CRM lead nurturing & re-engagement",
        "High-velocity site visit generation & conversion"
      ],
      cta: "Explore Marketing",
      href: "#digital-marketing",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80",
      accent: "from-bronze/20 to-charcoal-950/80"
    }
  ],

  homeLoans: {
    eyebrow: "FINANCIAL INTELLIGENCE",
    heading: "The Right Financing Starts With the Right Guidance.",
    description: "FD Group bridges developers and homebuyers with premier banking institutions, securing optimal interest rates, transparent documentation, and expedited sanctions.",
    journeySteps: [
      {
        step: "01",
        title: "Eligibility",
        desc: "Comprehensive credit profiling, income evaluation & maximum loan eligibility assessment."
      },
      {
        step: "02",
        title: "Bank Comparison",
        desc: "Side-by-side evaluation of 15+ premier private and PSU banking institutions."
      },
      {
        step: "03",
        title: "Loan Sanction",
        desc: "Fast-tracked in-principle sanction letters with pre-negotiated processing rates."
      },
      {
        step: "04",
        title: "Processing",
        desc: "Meticulous legal vetting, technical verification, and frictionless paperwork."
      },
      {
        step: "05",
        title: "Disbursement",
        desc: "Milestone-linked disbursement synchronization directly aligned with construction stages."
      },
      {
        step: "06",
        title: "Refinancing",
        desc: "Post-disbursement balance transfers, top-up facilities, and rate optimization advisory."
      }
    ],
    partnerBanks: [
      "HDFC Bank", "State Bank of India", "ICICI Bank", "Axis Bank", "Kotak Mahindra Bank", "Bank of Baroda", "Tata Capital", "PNB Housing"
    ],
    calculatorDefaults: {
      loanAmount: 7500000,
      interestRate: 8.4,
      tenureYears: 20
    }
  },

  projectConsultation: {
    eyebrow: "ARCHITECTURAL & PRODUCT STRATEGY",
    heading: "From Land & Layout to a Market-Ready Project.",
    description: "We help developers bridge the critical gap between raw land potential and rapid customer absorption through systematic 8-stage product engineering.",
    steps: [
      {
        step: "STEP 01",
        title: "Project Planning",
        subtitle: "Location, Land Potential & Market Opportunity",
        description: "Deep dive into micro-market absorption trends, competitor inventory gaps, infrastructure growth corridors, and demographic demand profiles to define the ultimate project thesis.",
        deliverables: [
          "Micro-market demand & supply mapping",
          "Competitive pricing & velocity benchmark",
          "Target customer persona profiling",
          "Financial feasibility & project IRR modeling"
        ],
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
        stat: "100% Data-Backed Thesis"
      },
      {
        step: "STEP 02",
        title: "Layout & Design",
        subtitle: "Spatial Efficiency & Land Maximization",
        description: "Transforming acreage into intuitive master layouts that maximize open green space, circulation efficiency, and compliance with statutory FSI/FAR regulations.",
        deliverables: [
          "Master site zoning & tower positioning",
          "Floor plate circulation & core optimization",
          "Vehicular vs. pedestrian segregation",
          "Vastu & environmental orientation audit"
        ],
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
        stat: "Up to 18% Higher Efficiency"
      },
      {
        step: "STEP 03",
        title: "Product & Configuration",
        subtitle: "Unit Mix & Configuration Strategy",
        description: "Engineering the exact ratio of 2 BHK, 3 BHK, 4 BHK, and penthouses based on purchasing power distribution in the specific catchment area.",
        deliverables: [
          "Optimal ticket-size distribution",
          "Unit typology demand calibration",
          "Cross-ventilation & privacy zoning",
          "Balcony and utility space optimization"
        ],
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
        stat: "Zero Dead Inventory Mix"
      },
      {
        step: "STEP 04",
        title: "Building Elevation",
        subtitle: "Architectural Statement & Street Presence",
        description: "Curating a bold, contemporary facade language that commands instant visual authority, premium brand perception, and superior resale value.",
        deliverables: [
          "Modern facade materials & color palettes",
          "Iconic crown and entrance lobby design",
          "Lighting & night skyline illumination",
          "Weather-resilient architectural cladding"
        ],
        image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
        stat: "30% Higher Perceived Value"
      },
      {
        step: "STEP 05",
        title: "Carpet Area Strategy",
        subtitle: "Usable Spaces & Ergonomic Proportions",
        description: "Calibrating every square inch of usable living area to ensure zero wasted dead space, optimal furniture clearance, and maximum perceived volume.",
        deliverables: [
          "RERA carpet compliance check",
          "Living room width-to-depth balancing",
          "Master suite ergonomic layouts",
          "Storage integration & concealed utilities"
        ],
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
        stat: "Zero Wastage Floor Plans"
      },
      {
        step: "STEP 06",
        title: "Apartment Specifications",
        subtitle: "Finishes, Fixtures & Smart Home Integration",
        description: "Selecting premium tiles, sanitaryware, joinery, and home automation elements that deliver an ultra-luxury tactile experience while keeping developer procurement costs optimized.",
        deliverables: [
          "International brand specification matrix",
          "Acoustic glazing & thermal insulation",
          "Smart lock & automation package options",
          "Sustainable & low-maintenance materials"
        ],
        image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80",
        stat: "Curated Luxury Finishes"
      },
      {
        step: "STEP 07",
        title: "Market-Ready Project",
        subtitle: "Packaging, Collateral & Launch Strategy",
        description: "Synthesizing architectural plans, specs, pricing strategy, and legal approvals into an irresistible market-ready offering that captivates buyers.",
        deliverables: [
          "Comprehensive launch pricing matrix",
          "Sample apartment staging strategy",
          "Sales lounge experiential design",
          "Channel partner incentive structuring"
        ],
        image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
        stat: "Launch-Day Velocity"
      },
      {
        step: "STEP 08",
        title: "Marketing Campaign",
        subtitle: "Multi-Channel ATL, BTL & Digital Blitz",
        description: "Deploying high-impact omnichannel marketing campaigns that ignite high buyer intent and drive qualified footfalls to the project site.",
        deliverables: [
          "High-conversion Meta & Google ad funnels",
          "OOH hoarding & airport activation strategy",
          "3D CGI animation walkthroughs & VR tours",
          "Real-time CRM lead attribution tracking"
        ],
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
        stat: "3.5x Customer Acquisition"
      }
    ]
  },

  digitalMarketing: {
    eyebrow: "CUSTOMER ACQUISITION & GROWTH",
    heading: "Make Your Property Impossible to Ignore.",
    description: "Real estate marketing requires surgical targeting, emotional storytelling, and uncompromising lead qualification. We craft high-performance digital engines that turn clicks into confirmed site visits.",
    funnel: [
      { name: "Audience", desc: "Identify HNI & qualified demographics" },
      { name: "Reach", desc: "Target active home seekers in micro-markets" },
      { name: "Awareness", desc: "Build developer trust & architectural prestige" },
      { name: "Engagement", desc: "3D virtual tours & interactive floorplans" },
      { name: "Leads", desc: "High-intent verification & instant qualification" },
      { name: "Conversion", desc: "On-site visits & booking closure enablement" }
    ],
    capabilities: [
      {
        title: "Targeted Audience",
        subtitle: "Precision Demographics",
        desc: "Custom audience modeling based on income levels, executive job titles, investment portfolios, and pin-code wealth distribution.",
        icon: "Users"
      },
      {
        title: "Active Buyer Reach",
        subtitle: "High-Intent Search",
        desc: "Capturing in-market buyers searching for 2BHK/3BHK/4BHK properties across Pune and Maharashtra with Google Search and YouTube Ads.",
        icon: "Crosshair"
      },
      {
        title: "Brand Awareness",
        subtitle: "Developer Prestige",
        desc: "Establishing an unshakeable reputation for timely delivery, construction excellence, and architectural grandeur.",
        icon: "Sparkles"
      },
      {
        title: "Meta Advertising",
        subtitle: "Facebook & Instagram Blitz",
        desc: "Cinematic reel formats, carousel showcases of sample flats, and dynamic lead forms optimized for lowest cost-per-qualified-lead.",
        icon: "Share2"
      },
      {
        title: "3D Virtual Tours",
        subtitle: "Digital Experiential",
        desc: "Allowing NRI and outstation buyers to explore immersive 360-degree walkthroughs, floor plan cutaways, and view simulations.",
        icon: "Eye"
      },
      {
        title: "Lead Nurturing",
        subtitle: "Automated CRM Funnels",
        desc: "Instant WhatsApp brochures, SMS sequence reminders, and personalized email drip campaigns that keep buyers engaged until site visits.",
        icon: "Zap"
      },
      {
        title: "Cost-Effective Scale",
        subtitle: "High-ROI Ad Optimization",
        desc: "Continuous algorithmic A/B testing on ad creative, audience cohorts, and bid strategies to maximize return on advertising spend (ROAS).",
        icon: "TrendingUp"
      }
    ]
  },

  portfolio: [
    {
      title: "The Grand Pinnacle Residences",
      location: "Kalyani Nagar, Pune",
      type: "Luxury 3 & 4 BHK Tower",
      metrics: "92% Sold in 75 Days",
      advisoryScope: "Carpet Area Optimization + Digital Marketing Blitz",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=80"
    },
    {
      title: "Aura Sky Terraces",
      location: "Baner - Balewadi, Pune",
      type: "Premium High-Rise Enclave",
      metrics: "₹140 Cr Inventory Absorbed",
      advisoryScope: "Elevation Strategy + Home Loan Banking Syndicate",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80"
    },
    {
      title: "Solitaire Boulevard",
      location: "Wakad, Pune",
      type: "Modern Urban Mixed Development",
      metrics: "3.9x ROI on Digital Spend",
      advisoryScope: "Product Configuration + 360° Lead Generation",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80"
    },
    {
      title: "Elysian Woods Estate",
      location: "Kharadi, Pune",
      type: "Bespoke Plotted & Villa Community",
      metrics: "100% Phase 1 Sold Out",
      advisoryScope: "Master Layout Planning + HNI Marketing",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80"
    }
  ],

  whyChooseUs: [
    {
      number: "01",
      title: "Decade of Proven Authority",
      desc: "Over 10+ years of micro-market intelligence navigating regulatory shifts, RERA compliance, and buyer trends."
    },
    {
      number: "02",
      title: "End-to-End Synergy",
      desc: "Unlike fragmented agencies, we connect financing feasibility directly with architectural design and digital sales velocity."
    },
    {
      number: "03",
      title: "Unmatched Banking Syndicate",
      desc: "Direct institutional relationships with top public and private banks ensuring priority sanctions and preferential rates."
    },
    {
      number: "04",
      title: "Carpet Area Mastery",
      desc: "Our proprietary layout reviews increase usable room dimensions without inflating developer super-built-up loading."
    },
    {
      number: "05",
      title: "Performance-Driven Marketing",
      desc: "We focus on verified site visits and booked agreements rather than superficial vanity impressions or cheap clicks."
    },
    {
      number: "06",
      title: "Developer-First Alignment",
      desc: "We treat your project capital and timeline with the exact rigor of an equity partner, protecting your bottom-line IRR."
    }
  ],

  process: [
    { step: "01", title: "Discover", desc: "In-depth briefing, site inspection & market potential evaluation." },
    { step: "02", title: "Plan", desc: "Micro-market demand study, product configuration & financial modelling." },
    { step: "03", title: "Finance", desc: "Bank syndication, pre-approved home loan lines & project finance structure." },
    { step: "04", title: "Design", desc: "Elevation enhancement, carpet area efficiency & material specifications." },
    { step: "05", title: "Position", desc: "Pricing ladder, customer value proposition & launch collateral creation." },
    { step: "06", title: "Market", desc: "High-impact Meta/Google ad blitz, CGI virtual tours & channel partner drive." },
    { step: "07", title: "Grow", desc: "Continuous lead nurturing, conversion tracking & rapid inventory absorption." }
  ],

  testimonials: [
    {
      quote: "FD Group transformed our Baner project from an ordinary layout into an architectural benchmark. Their carpet area restructuring and digital launch helped us sell out Phase 1 in record time.",
      author: "Rajesh Kulkarni",
      role: "Managing Director",
      company: "Kulkarni Buildcon, Pune",
      metric: "Phase 1 Sold in 60 Days"
    },
    {
      quote: "Securing project-level APF tie-ups and customer home loans was seamless with FD Group's banking advisory. Our buyers received sanctions in days with zero friction.",
      author: "Siddharth Deshmukh",
      role: "Director of Sales",
      company: "Aura Developers",
      metric: "₹85 Cr Loans Disbursed"
    },
    {
      quote: "As a first-time luxury homebuyer, FD Group guided me through 4 different bank offers, saving me over 45 basis points on interest. Truly high-touch advisory.",
      author: "Ananya Sharma",
      role: "Senior VP, Tech Firm",
      company: "Homebuyer, Kalyani Nagar",
      metric: "Saved ₹18 Lakhs in Interest"
    }
  ],

  faq: [
    {
      q: "How does FD Group differ from a generic property broker?",
      a: "We are an institutional strategic advisory firm. We do not just sell properties; we guide developers on land planning, architectural elevations, unit configurations, bank project approvals, and high-tech digital acquisition funnels."
    },
    {
      q: "Can FD Group assist individual homebuyers with home loans?",
      a: "Yes. Our Home Loan Services division provides end-to-end guidance for homebuyers—from credit profiling and multi-bank comparison to sanction, processing, disbursement, and future refinancing."
    },
    {
      q: "At what stage should a developer engage FD Group for Project Consultation?",
      a: "The ideal time is before finalizing architectural drawings or submitting for statutory sanctions. This allows us to optimize layout efficiency, elevation aesthetics, and carpet-area ratios to maximize market absorption."
    },
    {
      q: "What digital marketing platforms does FD Group manage?",
      a: "We manage omnichannel performance marketing across Meta (Facebook/Instagram), Google Search & Display, YouTube, 3D Virtual Tour platforms, automated WhatsApp/Email CRM systems, and programmatic advertising."
    }
  ]
};
