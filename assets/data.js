// =========================================================================
// SPHERE LAB — CENTRALIZED SITE DATA
// Edit publications, people, projects, news, or gallery here once,
// and every page on https://sphere-lab-hq.github.io/ updates automatically.
// =========================================================================

window.SPHERE_DATA = {
  labName: "SPHERE Lab",
  labFull: "Soil Physics, Hydrology, and Environmental Research Lab",
  tagline: "Linking soil processes to environmental function—for water, ecosystems, and people.",
  piName: "Dr. Felix Ogunmokun",
  institution: "Tennessee State University",
  department: "Department of Environmental Sciences",
  email: "fogunmok@tnstate.edu",
  phone: "(615) 963-5119",
  office: "Room 204H, Farrell-Westbrook Agricultural Complex (The Barn)",
  address: "3500 John A Merritt Blvd, Nashville, TN 37209",
  scholarUrl: "https://scholar.google.com/citations?user=_-RU2I8AAAAJ&hl=en",
  githubUrl: "https://github.com/sphere-lab-hq",
  coursesUrl: "https://sphere-lab-hq.github.io/courses/",

  heroSlides: [
    {
      src: "images/gallery-1.jpg",
      title: "SPHERE Lab Field Campaign",
      caption: "Field soil sampling and hydrological characterization across Tennessee managed and forest landscapes."
    },
    {
      src: "images/gallery-5.jpg",
      title: "Vadose Zone Instrumentation",
      caption: "Suction lysimeters and soil moisture sensors monitoring water and nutrient transport in corn plots."
    },
    {
      src: "images/gallery-6.jpg",
      title: "Soil Physics Laboratory",
      caption: "Controlled soil column experiments evaluating solute transport, surfactant remediation, and wettability."
    },
    {
      src: "images/gallery-2.jpg",
      title: "Training the Next Generation",
      caption: "Hands-on soil profile coring, geophysical sensing, and field hydrology training for TSU students."
    }
  ],

  researchAreas: [
    {
      id: "wettability",
      tag: "Surface Hydrology",
      title: "Soil Water Repellency & Conservation Management",
      summary: "Investigating the 'wettability paradox'—how long-term no-till, cover cropping, and poultry litter increase soil organic matter (SOM) while altering surface hydrophobicity, contact angle, water drop penetration time (WDPT), and infiltration.",
      methods: ["Sessile Drop Contact Angle", "Water Drop Penetration Time (WDPT)", "ATR-FTIR Spectroscopy", "SOM Fractionation (POM / MAOM)"],
      image: "images/gallery-3.jpg"
    },
    {
      id: "transport",
      tag: "Vadose Zone Transport",
      title: "Contaminant, Nitrate & Solute Transport",
      summary: "Quantifying water movement, nitrate leaching, and preferential flow in agricultural and managed landscapes by combining suction lysimeters, undisturbed soil columns, and vadose zone numerical modeling.",
      methods: ["Suction Lysimeters", "Repacked & Undisturbed Soil Columns", "Surfactant Remediation", "HYDRUS / Solute Transport Modeling"],
      image: "images/gallery-5.jpg"
    },
    {
      id: "geophysics",
      tag: "Sensing & Geophysics",
      title: "Near-Surface Hydrogeophysics & Soil Sensing",
      summary: "Integrating geophysical imaging, novel in-situ soil moisture sensors, and data-driven modeling to map subsurface water dynamics and optimize agricultural water and nutrient use efficiency.",
      methods: ["Electrical Resistivity Tomography (ERT)", "Electromagnetic Induction (EMI)", "RF Soil Moisture Sensors", "Precision Water & Nutrient Management"],
      image: "images/gallery-6.jpg"
    }
  ],

  grants: [
    {
      title: "Conservation Management, Soil Organic Matter Composition & Soil Wettability in Tennessee Cropping Systems",
      sponsor: "USDA-NIFA — Centers of Excellence at 1890 Institutions",
      awardNo: "2022-38427-37307",
      status: "Active"
    },
    {
      title: "Soil Surface Hydraulic Behavior & Drought Resilience Seed Initiative",
      sponsor: "Tennessee State University Seed Grant",
      awardNo: "TSU Internal",
      status: "Active"
    }
  ],

  people: [
    {
      group: "Principal Investigator",
      name: "Felix Ogunmokun, Ph.D.",
      role: "Assistant Professor of Soil Physics",
      email: "fogunmok@tnstate.edu",
      photo: "images/felix-ogunmokun.jpg",
      initials: "FO",
      bio: "Dr. Ogunmokun leads the SPHERE Lab at Tennessee State University, working at the intersection of soil physics, vadose zone hydrology, and sustainable agriculture.",
      links: [
        { label: "Google Scholar", url: "https://scholar.google.com/citations?user=_-RU2I8AAAAJ&hl=en" },
        { label: "GitHub", url: "https://github.com/sphere-lab-hq" }
      ]
    },
    {
      group: "Researchers & Graduate Students",
      name: "A. Akuley-Amenyenu",
      role: "Lab Member / Researcher",
      email: "aakuley@tnstate.edu",
      photo: "images/member-akuley.jpg",
      initials: "AA",
      bio: "Soil wettability, organic matter characterization, and field conservation management experiments."
    },
    {
      group: "Researchers & Graduate Students",
      name: "D. Kayode",
      role: "Graduate Researcher",
      email: "dkayode@my.tnstate.edu",
      photo: "images/member-kayode.jpg",
      initials: "DK",
      bio: "Graduate research focusing on soil surface hydraulic behavior, contact angle, and conservation tillage systems."
    },
    {
      group: "Undergraduate Researchers",
      name: "Chaz Hardy",
      role: "Undergraduate Student Intern",
      email: "chardy12@my.tnstate.edu",
      photo: "images/member-hardy.jpg",
      initials: "CH",
      bio: "Field sampling, laboratory wettability analysis, and variable-rate nitrogen management research."
    },
    {
      group: "Undergraduate Researchers",
      name: "Anthony Lucas",
      role: "Undergraduate Student Intern",
      email: "",
      photo: "images/member-lucas.jpg",
      initials: "AL",
      bio: "Undergraduate field and laboratory assistant supporting SPHERE Lab soil and hydrology projects."
    }
  ],

  courses: [
    {
      code: "AGSC 2200",
      slug: "agsc2200",
      title: "Fundamentals of Soil Science",
      level: "Undergraduate",
      term: "Spring",
      description: "Introduces students to soils as natural systems that support plant growth, water movement, nutrient cycling, and environmental quality. Through lectures, laboratory exercises, and field experiences, students gain hands-on experience observing, describing, and evaluating soils in agricultural and environmental settings.",
      topics: ["Soil Formation & Classification", "Soil Texture & Structure", "Soil Water & Aeration", "Nutrient Cycling & Soil Health", "Field Soil Profile Description"],
      appUrl: "https://sphere-lab-hq.github.io/courses/?course=agsc2200-sp27",
      image: "images/teaching-2200.jpg"
    },
    {
      code: "AGSC 4230",
      slug: "agsc4230",
      title: "Soil and Water Conservation",
      level: "Undergraduate",
      term: "Annual",
      description: "Explores how soils, water, and land management interact in landscapes. Students learn how conservation practices influence runoff, erosion, infiltration, water quality, and soil health in agricultural and urban settings, with attention to Tennessee conditions such as heavy rainfall, slope-driven erosion, managed cropland, and pasture systems.",
      topics: ["Rainfall-Runoff & Erosion Mechanics", "Conservation Tillage & Cover Crops", "Watershed & Pasture Management", "Urban & Agricultural Stormwater", "Conservation Planning"],
      appUrl: "",
      image: "images/teaching-4230.jpg"
    },
    {
      code: "AGSC 5700",
      slug: "agsc5700",
      title: "Environmental Soil Physics",
      level: "Graduate",
      term: "Fall",
      description: "Examines the physical processes governing the movement and storage of water, air, heat, and solutes in soils. Students study soil-water retention, infiltration, hydraulic conductivity, unsaturated flow, soil temperature, and gas transport—combining theory, data interpretation, and applied problem solving.",
      topics: ["Soil-Water Potential & Retention Curves", "Darcy's Law & Richards Equation", "Infiltration & Unsaturated Flow", "Solute & Contaminant Transport", "Soil Heat & Gas Fluxes"],
      appUrl: "https://sphere-lab-hq.github.io/courses/?course=agsc5700-fa27",
      image: "images/gallery-6.jpg"
    }
  ],

  publications: [
    {
      type: "journal",
      year: 2026,
      title: "Agronomic, Nitrogen Use, and Economic Efficiency of Winter Wheat (Triticum aestivum L.) Under Variable-Rate Versus Uniform Nitrogen Fertilization",
      authors: "J.N. Oppong, C.E. Akumu, F. Ogunmokun, S. Anyanwu, C. Hardy",
      venue: "Agriculture 16(3), 295"
    },
    {
      type: "journal",
      year: 2026,
      title: "Pathways to resilient agricultural water management through contrasting governance systems in California and South Korea",
      authors: "J. Do, W.H. Nam, E.M. Hong, M.G. Jeon, D.H. Yoon, F.A. Ogunmokun, I. Kisekka",
      venue: "Scientific Reports"
    },
    {
      type: "journal",
      year: 2024,
      title: "Effect of surfactant surface and interfacial tension reduction on infiltration into hydrophobic porous media",
      authors: "F.A. Ogunmokun, R. Wallach",
      venue: "Geoderma 441, 116735"
    },
    {
      type: "journal",
      year: 2024,
      title: "Assessing the impact of recycled water reuse on infiltration and soil structure",
      authors: "U. Aldughaishi, S.R. Grattan, F. Nicolas, S.R. Peddinti, C. Bonfil, F. Ogunmokun, et al.",
      venue: "Geoderma 452, 117103"
    },
    {
      type: "journal",
      year: 2024,
      title: "Evaluating a novel radio frequency-based soil moisture sensor under saline and imperfect installation",
      authors: "A. Guerra, F. Nicolas, S.R. Peddinti, F. Ogunmokun, I. Kisekka",
      venue: "Journal of Natural Resources and Agricultural Ecosystems 2(3), 119–128"
    },
    {
      type: "journal",
      year: 2023,
      title: "Assessing salinity impacts on crop yield and economic returns in the Central Valley",
      authors: "F. Nicolas, T. Kamai, A. Ben-Gal, J. Ochoa-Brito, A. Daccache, F. Ogunmokun, et al.",
      venue: "Agricultural Water Management 287, 108463"
    },
    {
      type: "journal",
      year: 2022,
      title: "Does biochar affect soil wettability and flow pattern?",
      authors: "Z. Liu, F.A. Ogunmokun, R. Wallach",
      venue: "Geoderma 417, 115826"
    },
    {
      type: "journal",
      year: 2021,
      title: "Remediating the adverse effects of treated wastewater irrigation by repeated on-surface surfactant application",
      authors: "F.A. Ogunmokun, R. Wallach",
      venue: "Water Resources Research 57(6), e2020WR029429"
    },
    {
      type: "journal",
      year: 2020,
      title: "The influence of surfactant-application method on the effectiveness of water-repellent soil remediation",
      authors: "F.A. Ogunmokun, Z. Liu, R. Wallach",
      venue: "Geoderma 362, 114081"
    },
    {
      type: "journal",
      year: 2015,
      title: "Evaluation of Butachlor Persistence and its Effect on Microbial Population in Southern Guinea Savannah, Ogbomoso, Nigeria",
      authors: "G.O. Adesina, K.A. Adelasoye, F.A. Ogunmokun",
      venue: "Advances in Environmental Biology 9(14), 62–66"
    },
    {
      type: "journal",
      year: 2015,
      title: "Survey of earthen fish ponds for aquatic weed problems in selected states of Southwestern Nigeria",
      authors: "G.O. Adesina, K.A. Adelasoye, F.A. Ogunmokun",
      venue: "American-Eurasian Journal of Sustainable Agriculture, 7–14"
    },
    {
      type: "conference",
      year: 2025,
      title: "Environmental Vadose Zone Hydrology: Physical and Biogeochemical Processes Across Scales",
      authors: "Y. Meheust, C. Garing, F. Ogunmokun",
      venue: "AGU Fall Meeting (AGU25), H13S"
    },
    {
      type: "conference",
      year: 2024,
      title: "Assessing the effect of irrigation and fertilization practices on nonpoint source nitrate leaching into groundwater",
      authors: "F. Ogunmokun, S. Jordan, P. Brown, T. Harter, I. Kisekka",
      venue: "AGU Fall Meeting Abstracts 2024, H34A-08"
    },
    {
      type: "conference",
      year: 2024,
      title: "Assessing the Effectiveness of Conservation Practices for Mitigating Nitrate Leaching to Groundwater in the Central Valley of California",
      authors: "F.A. Ogunmokun, S. Jordan, C. Bonfil, C. Armstrong, D. McMenomey, et al.",
      venue: "ASA, CSSA, SSSA International Annual Meeting"
    },
    {
      type: "conference",
      year: 2023,
      title: "Assessing the Effectiveness of Winter Flooding in Leaching Boron out of the Root Zone of Almond Orchards",
      authors: "F. Ogunmokun, G.K. Osterman, F. Nicolas, X. Li, M. Zapata, I. Kisekka",
      venue: "AGU Fall Meeting Abstracts 2023, H11U-1509"
    }
  ],

  news: [
    {
      date: "2026",
      tag: "Publication",
      title: "New paper published in Scientific Reports on resilient agricultural water management",
      summary: "Dr. Ogunmokun and collaborators examine pathways to resilient agricultural water management through contrasting governance systems in California and South Korea."
    },
    {
      date: "2026",
      tag: "Publication",
      title: "Variable-rate nitrogen fertilization study published in Agriculture",
      summary: "Co-authored with SPHERE Lab undergraduate researcher Chaz Hardy, evaluating agronomic, nitrogen use, and economic efficiency in winter wheat."
    },
    {
      date: "2026",
      tag: "Lab Update",
      title: "SPHERE Lab launches unified web platform and Courses Hub",
      summary: "Our research website and interactive classroom attendance & live polling platform are now unified under sphere-lab-hq.github.io."
    },
    {
      date: "2025",
      tag: "Conference",
      title: "AGU25 Session on Environmental Vadose Zone Hydrology",
      summary: "Convening and presenting physical and biogeochemical vadose zone research across scales at the AGU Fall Meeting."
    }
  ],

  openings: [
    {
      role: "Graduate Research Assistants (M.S. / Ph.D.)",
      area: "Soil Physics, Vadose Zone Hydrology & Hydrogeophysics",
      description: "Motivated students interested in field experimentation, laboratory soil hydraulics, geophysical sensing, or numerical modeling are encouraged to email Dr. Ogunmokun with a CV and brief statement of research interests."
    },
    {
      role: "Undergraduate Research Interns (TSU)",
      area: "Field Sampling & Laboratory Soil Analysis",
      description: "Tennessee State University undergraduates seeking hands-on experience in soil science, environmental sampling, and data analysis are welcome to inquire each semester."
    }
  ],

  gallery: [
    { src: "images/gallery-1.jpg", category: "Team", year: "2026", caption: "SPHERE Lab team during the 2026 forest soils field campaign" },
    { src: "images/gallery-2.jpg", category: "Fieldwork", year: "2026", caption: "Deep soil coring and profile sampling in the field" },
    { src: "images/gallery-3.jpg", category: "Fieldwork", year: "2026", caption: "Collecting undisturbed surface soil cores from agricultural plots" },
    { src: "images/gallery-4.jpg", category: "Fieldwork", year: "2026", caption: "Sample processing and cold storage during field campaigns" },
    { src: "images/gallery-5.jpg", category: "Equipment", year: "2026", caption: "Suction lysimeters installed in corn experimental plots" },
    { src: "images/gallery-6.jpg", category: "Lab", year: "2026", caption: "Repacked soil columns for laboratory solute transport experiments" }
  ]
};
