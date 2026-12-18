/**
 * ABDURREHMAN - PORTFOLIO DATA CONFIGURATION
 * 
 * You can easily customize all your personal information, links, projects, 
 * skills, and education right here in this file!
 */

export const personalInfo = {
  name: "Abdur Rehman",
  roleTitle: "Web Developer",
  monogram: "AR.",
  tagline: "Web Developer | Building Modern Digital Experiences Through Code & Creativity",
  title: "Abdur Rehman — Web Developer",
  specialization: "Frontend & Full-Stack Web Development, Modern UI, Responsive Design",
  currentDegree: "BS Cyber Security",
  institution: "Air University, Bahu Campus, Shorkot Cantt",
  location: "Pakistan",
  avatarUrl: "/profile.jpg",
  status: "Available for Projects & Opportunities",
  statusType: "active", // active, internship, open
  
  // Hero Section
  hero: {
    greeting: "HELLO, I'M ABDUR REHMAN — WEB DEVELOPER",
    headline: "Building Digital Experiences Through Code & Creativity.",
    subtext: "I'm a Computer Science and Cybersecurity student with a passion for web development, modern technology, and creating useful digital solutions.",
    identityTags: [
      { id: "web-dev", label: "Web Developer", icon: "Code2" },
      { id: "cyber-sec", label: "Cybersecurity Student", icon: "ShieldCheck" },
      { id: "cs-student", label: "Computer Science Student", icon: "Terminal" },
    ],
    ctaPrimary: { label: "Explore My Work", href: "#projects" },
    ctaSecondary: { label: "Let's Connect", href: "#contact" },
  },

  // Social & Direct Communication Links
  socialLinks: {
    linkedin: {
      url: "https://www.linkedin.com/in/abdur-rehman-0a5655318",
      label: "LinkedIn",
      handle: "in/abdur-rehman-0a5655318",
      isConfigured: true,
    },
    github: {
      url: "https://github.com/abdurrehman-placeholder",
      label: "GitHub",
      handle: "Browse GitHub Repositories",
      isConfigured: false,
    },
    email: {
      address: "abdurrehman.tech@example.com",
      label: "Email",
      display: "abdurrehman.tech@example.com",
      isConfigured: false,
    },
    whatsapp: {
      number: "+92 328 1067288",
      url: "https://wa.me/923281067288",
      label: "WhatsApp",
      display: "+92 328 1067288",
      isConfigured: true,
    },
  },

  // About Section
  about: {
    badge: "About Abdurrehman",
    heading: "More Than Just a Student.",
    bio: [
      "I'm Abdurrehman, a Computer Science student pursuing Cybersecurity and developing my skills in web technologies. I enjoy turning ideas into functional, responsive, and visually appealing websites. Alongside development, I'm building my understanding of networking, information security, and modern computing.",
      "My journey is driven by hands-on experimentation. Whether it's architecting clean frontend components with responsive CSS, modeling network packets in simulation environments, or refining digital layouts, I value precision, disciplined learning, and practical problem-solving."
    ],
    interests: [
      { name: "Web Development", icon: "Globe", desc: "Building intuitive, responsive interfaces" },
      { name: "Cybersecurity", icon: "Shield", desc: "Defensive concepts, CIA triad & network hygiene" },
      { name: "Networking", icon: "Network", desc: "TCP/IP, routing, DNS & packet flows" },
      { name: "Problem Solving", icon: "Cpu", desc: "Algorithmic thinking & structured logic" },
      { name: "Artificial Intelligence", icon: "Sparkles", desc: "Modern AI tools & computing innovation" },
      { name: "Technology & Innovation", icon: "Flame", desc: "Exploring next-gen tools & digital workflows" },
    ],
  },

  // Education Timeline
  educationTimeline: [
    {
      id: "bs-cyber",
      degree: "BS Cyber Security",
      institution: "Air University, Bahu Campus, Shorkot Cantt",
      period: "Fall 2026 – Present",
      status: "In Progress",
      isCurrent: true,
      description: "Focused on information assurance, network security, operating system internals, cryptographic foundations, and security principles.",
      highlight: "Active University Degree"
    },
    {
      id: "bs-cs",
      degree: "BS Computer Science",
      institution: "Previous University Education",
      period: "4 Semesters Completed",
      status: "Completed (4 Semesters)",
      isCurrent: false,
      description: "Completed rigorous core foundational coursework in Object-Oriented Programming (Java), Data Structures, Discrete Mathematics, and Database Systems.",
      highlight: "Core Computing Foundations"
    },
    {
      id: "ics",
      degree: "Intermediate in Computer Science (ICS)",
      institution: "College Education",
      period: "2024",
      status: "Completed",
      isCurrent: false,
      description: "Mathematics, Statistics, and Computer Science fundamentals providing the mathematical foundation for programming.",
      highlight: "Higher Secondary Certificate"
    },
    {
      id: "matric",
      degree: "Matriculation (Science)",
      institution: "School Education",
      period: "2022",
      status: "Completed",
      isCurrent: false,
      description: "Science curriculum covering physics, chemistry, mathematics, and introductory digital concepts.",
      highlight: "Secondary School Certificate"
    }
  ],

  // Technical Skills (Categorized, Honest Proficiency Labels, No fake percentages)
  skills: [
    {
      category: "Web Development",
      id: "web-dev",
      description: "Building responsive, modern, and cross-browser digital interfaces.",
      items: [
        { name: "HTML5", level: "Practicing", category: "Web Development" },
        { name: "CSS3", level: "Practicing", category: "Web Development" },
        { name: "JavaScript", level: "Practicing", category: "Web Development" },
        { name: "Responsive Web Design", level: "Practicing", category: "Web Development" },
        { name: "PHP", level: "Familiar", category: "Web Development" },
        { name: "Node.js", level: "Learning", category: "Web Development" },
      ]
    },
    {
      category: "Programming & Computer Science",
      id: "cs-prog",
      description: "Fundamental programming logic, object-oriented concepts, and databases.",
      items: [
        { name: "Java", level: "Practicing", category: "Programming" },
        { name: "Programming Fundamentals", level: "Practicing", category: "Programming" },
        { name: "Problem Solving", level: "Practicing", category: "Programming" },
        { name: "Database Fundamentals", level: "Familiar", category: "Programming" },
      ]
    },
    {
      category: "Cybersecurity & Networking",
      id: "cyber-net",
      description: "Foundational protocols, security mechanisms, and network architecture.",
      items: [
        { name: "Networking Fundamentals", level: "Practicing", category: "Cybersecurity" },
        { name: "DNS", level: "Familiar", category: "Cybersecurity" },
        { name: "TCP/IP", level: "Practicing", category: "Cybersecurity" },
        { name: "HTTP / HTTPS", level: "Practicing", category: "Cybersecurity" },
        { name: "Information Security", level: "Learning", category: "Cybersecurity" },
        { name: "CIA Triad", level: "Practicing", category: "Cybersecurity" },
        { name: "Hashing & Encryption", level: "Learning", category: "Cybersecurity" },
        { name: "Cisco Packet Tracer", level: "Practicing", category: "Cybersecurity" },
        { name: "GNS3", level: "Learning", category: "Cybersecurity" },
      ]
    },
    {
      category: "Developer Tools & Software",
      id: "tools",
      description: "Daily environment, version control, and productivity suites.",
      items: [
        { name: "Visual Studio Code", level: "Practicing", category: "Tools" },
        { name: "Git & GitHub", level: "Practicing", category: "Tools" },
        { name: "Microsoft Office", level: "Practicing", category: "Tools" },
        { name: "Cisco Packet Tracer", level: "Practicing", category: "Tools" },
        { name: "GNS3", level: "Learning", category: "Tools" },
      ]
    }
  ],

  // Featured Projects
  projects: [
    {
      id: "project-01",
      number: "01",
      title: "United Group of Colleges",
      category: "Institutional Campus Portal",
      image: "/projects/united-college-thumbnail.png",
      description: "Official campus website presenting academic programs, admissions criteria, and institutional departments.",
      detailedOverview: "Multi-page institutional web portal featuring dedicated sections for academic programs, admissions inquiries, board affiliations, and campus information with fully responsive layouts.",
      technologies: ["HTML5", "CSS3", "JavaScript"],
      tags: ["Campus Portal", "Education", "Responsive Web"],
      themeColor: "from-blue-600/30 to-cyan-500/20",
      accent: "#38bdf8",
      features: [
        "Structured multi-page academic programs and admissions portal",
        "Responsive desktop and mobile navigation layout",
        "Department profiles and institutional certifications",
        "Interactive admissions inquiry contact interface"
      ],
      github: null,
      demo: null,
      isConcept: false,
      status: "Project Showcase",
    },
    {
      id: "project-02",
      number: "02",
      title: "AL Madina Traders",
      category: "Full-Stack E-Commerce Store",
      image: "/projects/al-madina-thumbnail.png",
      description: "Modern retail platform with product catalogs, shopping cart, customer order tracking, and administration.",
      detailedOverview: "Complete e-commerce web application featuring dynamic category filtering, persistent shopping cart, checkout invoicing, customer order status tracking, and inventory database management.",
      technologies: ["PHP", "MySQL", "JavaScript", "HTML5", "CSS3"],
      tags: ["E-Commerce", "PHP & MySQL", "Database"],
      themeColor: "from-emerald-600/30 to-teal-500/20",
      accent: "#10b981",
      features: [
        "Product catalog with real-time brand & category filters",
        "Customer shopping cart and order tracking system",
        "Invoice generation and checkout workflow",
        "Relational MySQL database backend for products & orders"
      ],
      github: null,
      demo: null,
      isConcept: false,
      status: "Project Showcase",
    },
    {
      id: "project-03",
      number: "03",
      title: "Maven AI Lead Generation",
      category: "AI SaaS & Lead Intelligence Engine",
      image: "/projects/maven-ai-thumbnail.png",
      description: "AI-powered sales platform featuring an executive command centre, automated business search, and pipeline management.",
      detailedOverview: "Modern AI SaaS dashboard built with Next.js 14 and Prisma. Includes an executive Command Centre, multi-stage sales pipeline, targeted business discovery across markets, automated website audits, and personalized outreach.",
      technologies: ["Next.js 14", "TypeScript", "Prisma ORM", "Tailwind CSS", "SQLite"],
      tags: ["AI SaaS", "Dashboard", "Next.js 14", "TypeScript"],
      themeColor: "from-purple-600/30 to-indigo-500/20",
      accent: "#8b5cf6",
      features: [
        "Executive Command Centre with real-time analytics dashboard",
        "Automated business discovery across PK & US markets",
        "Multi-stage pipeline tracking from prospect to closing",
        "Automated website performance audit and email outreach tools"
      ],
      github: null,
      demo: null,
      isConcept: false,
      status: "Project Showcase",
    },
    {
      id: "project-04",
      number: "04",
      title: "PSO Fuel Station Management System",
      category: "Enterprise ERP & Station Operations",
      image: "/projects/pso-erp-thumbnail.png",
      description: "Enterprise operations ERP for daily nozzle meter readings, fuel tank inventory audits, cashbooks, and ledgers.",
      detailedOverview: "Comprehensive operations management system built for fuel stations. Features nozzle meter readings, tank dip audits, shortage/gain tracking, shift cash reconciliation, and automated monthly financial accounts.",
      technologies: ["PHP", "MySQL", "JavaScript", "HTML5", "CSS3"],
      tags: ["ERP System", "Dashboard", "PHP & MySQL"],
      themeColor: "from-amber-600/30 to-orange-500/20",
      accent: "#f59e0b",
      features: [
        "Daily pump nozzle meter calculations and sales audits",
        "Underground storage tank dip logs and shortage tracking",
        "Shift cashbook reconciliation and operational expenses",
        "Customer and supplier ledgers with debit/credit balance reports"
      ],
      github: null,
      demo: null,
      isConcept: false,
      status: "Project Showcase",
    },
    {
      id: "project-05",
      number: "05",
      title: "LUXE E-Commerce Store",
      category: "Luxury E-Commerce & Retail Storefront",
      image: "/projects/luxe-thumbnail.png",
      description: "Premium luxury lifestyle storefront showcasing curated collections, promotional sliders, cart, and checkout.",
      detailedOverview: "Elegant luxury shopping storefront featuring perfumes, watches, jewelry, and apparel. Includes promotional hero sliders, curated product categories, interactive cart, and clean checkout processing.",
      technologies: ["PHP", "MySQL", "JavaScript", "HTML5", "CSS3"],
      tags: ["Luxury Retail", "E-Commerce", "PHP & MySQL"],
      themeColor: "from-rose-600/30 to-pink-500/20",
      accent: "#f43f5e",
      features: [
        "Curated luxury product catalog (Perfumes, Watches, Jewelry)",
        "Dynamic promotional hero slider and featured collections",
        "Shopping cart and order checkout processing",
        "Relational MySQL database backend for product management"
      ],
      github: null,
      demo: null,
      isConcept: false,
      status: "Project Showcase",
    },
    {
      id: "project-06",
      number: "06",
      title: "U Reel Studio",
      category: "Cinematic Media & Video Production",
      image: "/projects/u-reel-thumbnail.png",
      description: "Creative digital showcase for cinematic video editing services, portfolio showreels, and service packages.",
      detailedOverview: "Cinematic media studio website featuring dark video aesthetic typography, categorized showreel highlights, commercial editing packages, and quotation consultation inquiry forms.",
      technologies: ["HTML5", "CSS3", "JavaScript", "Font Awesome"],
      tags: ["Cinematic UI", "Video Production", "Media Studio"],
      themeColor: "from-cyan-600/30 to-blue-500/20",
      accent: "#06b6d4",
      features: [
        "Cinematic dark theme portfolio showcase with video galleries",
        "Categorized editing service tiers and commercial packages",
        "Transparent pricing and quotation consultation inquiries",
        "Responsive multi-device mobile and desktop interface"
      ],
      github: null,
      demo: null,
      isConcept: false,
      status: "Project Showcase",
    }
  ],

  // Cybersecurity Journey
  cybersecurity: {
    heading: "Exploring the World of Cybersecurity.",
    subheading: "Developing strong defensive fundamentals alongside Computer Science and web development.",
    intro: "Cybersecurity is more than a field—it's a critical mindset. As a student pursuing BS Cyber Security at Air University, I am committed to understanding the underlying protocols, attack surfaces, and defensive principles that keep modern digital infrastructure secure.",
    
    // Core Topic Cards
    topics: [
      {
        title: "Computer Networking",
        icon: "Network",
        description: "Understanding network topologies, IP addressing schemes, subnetting, and data encapsulation across layers.",
        status: "Active Study"
      },
      {
        title: "Network Simulation",
        icon: "Cpu",
        description: "Simulating routers, switches, DHCP pools, and ACL configurations using industry standard simulation software.",
        status: "Hands-on Practice"
      },
      {
        title: "Information Security",
        icon: "ShieldAlert",
        description: "Studying security policies, organizational risk posture, defense-in-depth, and operational security procedures.",
        status: "Core Subject"
      },
      {
        title: "Web Security Fundamentals",
        icon: "Lock",
        description: "Exploring secure coding practices, HTTPS handshake, input validation, and common web threat vectors.",
        status: "Active Study"
      },
      {
        title: "Linux Fundamentals",
        icon: "Terminal",
        description: "Practicing command-line navigation, file permissions, process monitoring, and shell operations.",
        status: "Learning"
      },
      {
        title: "Security Principles",
        icon: "KeyRound",
        description: "Deepening knowledge of the CIA Triad (Confidentiality, Integrity, Availability), hashing, and basic cryptography.",
        status: "Core Subject"
      }
    ],

    // Tools & Environments
    tools: [
      { name: "Cisco Packet Tracer", role: "Network Topology & Packet Analysis", level: "Practicing", icon: "Layers" },
      { name: "GNS3", role: "Advanced Network Emulation", level: "Learning", icon: "Server" },
      { name: "Visual Studio Code", role: "Code Analysis & Scripting", level: "Practicing", icon: "Code2" },
      { name: "Linux Environment", role: "OS Administration & Terminal", level: "Learning", icon: "Terminal" },
    ],

    // Roadmap
    roadmap: [
      {
        step: 1,
        title: "Networking Fundamentals",
        status: "Completed",
        desc: "OSI 7-layer model, TCP/IP stack, IP addressing, subnetting, ARP, and ICMP.",
        icon: "CheckCircle2",
        highlight: "Foundational"
      },
      {
        step: 2,
        title: "Linux & Operating Systems",
        status: "In Progress",
        desc: "CLI navigation, bash utilities, user management, and system administration fundamentals.",
        icon: "Loader2",
        highlight: "Active Practice"
      },
      {
        step: 3,
        title: "Programming Fundamentals",
        status: "Completed",
        desc: "Object-oriented programming, data structures, and algorithmic logic.",
        icon: "CheckCircle2",
        highlight: "Core Competency"
      },
      {
        step: 4,
        title: "Web Technologies",
        status: "Practicing",
        desc: "Frontend architecture, DOM security, HTTP/HTTPS headers, and web client workflows.",
        icon: "CheckCircle2",
        highlight: "Active Development"
      },
      {
        step: 5,
        title: "Cybersecurity Fundamentals",
        status: "In Progress",
        desc: "CIA triad, symmetric/asymmetric encryption, hashing algorithms, and threat modeling.",
        icon: "Loader2",
        highlight: "Academic Curriculum"
      },
      {
        step: 6,
        title: "Practical Security Labs",
        status: "Upcoming",
        desc: "Hands-on virtual lab environments, defensive hardening, and packet inspection.",
        icon: "Clock",
        highlight: "Next Milestone"
      }
    ]
  },

  // Experience & Creative Work
  experienceAndCreative: {
    heading: "Experience & Creative Work",
    badge: "Academic, Personal & Creative Projects",
    subtext: "A genuine overview of my hands-on project work, digital experiments, and creative endeavors without fabricated employment claims.",
    items: [
      {
        title: "Website Development Projects",
        category: "Web & Software",
        role: "Frontend Developer & Designer",
        timeline: "Ongoing",
        description: "Designing and building responsive, multi-page websites and web application prototypes with clean HTML5, CSS3, and JavaScript.",
        highlights: ["Modular UI design", "Mobile responsiveness", "Interactive event handling"],
        icon: "Code"
      },
      {
        title: "Video Editing & Visual Content",
        category: "Creative Media",
        role: "Video Editor & Content Creator",
        timeline: "Practice & Freelance Readiness",
        description: "Editing short-form video content, social reels, promotional cuts, and visual storytelling sequences with pacing and transitions.",
        highlights: ["Timeline pacing & cutting", "Audio balancing", "Creative transitions"],
        icon: "Video"
      },
      {
        title: "Photography & Videography Projects",
        category: "Creative Media",
        role: "Visual Creator",
        timeline: "Personal Exploration",
        description: "Capturing visual perspectives, exploring framing, lighting setups, and media composition for digital showcases.",
        highlights: ["Visual framing", "Lighting awareness", "Asset preparation"],
        icon: "Camera"
      },
      {
        title: "Document Formatting & MS Office",
        category: "Productivity & Administration",
        role: "Document Specialist",
        timeline: "Academic & Personal",
        description: "Creating professionally styled documentation, structured academic reports, spreadsheet formulas, and executive CV layouts.",
        highlights: ["Professional CV styling", "Complex Word formatting", "Structured Excel reports"],
        icon: "FileText"
      },
      {
        title: "Personal Technology Experiments",
        category: "Exploration & R&D",
        role: "Self-Directed Learner",
        timeline: "Continuous",
        description: "Testing developer toolchains, exploring lightweight web frameworks, running virtual network simulations, and keeping up with tech trends.",
        highlights: ["Network topologies", "Developer workflow optimization", "AI tools integration"],
        icon: "FlaskConical"
      }
    ]
  },

  // Services
  services: {
    heading: "Services & Capabilities",
    badge: "What I Can Offer",
    subtext: "Honest, high-quality digital services that I am genuinely prepared to deliver with care, responsiveness, and attention to detail.",
    disclaimer: "Note: Services and project availability can be customized to your requirements. Advanced cybersecurity consulting and penetration testing are not offered without certified practical qualifications.",
    list: [
      {
        title: "Website Development",
        icon: "Layout",
        description: "Custom responsive websites, clean landing pages, personal portfolios, and business showcases crafted with semantic code.",
        deliverables: [
          "Responsive layouts for mobile, tablet & desktop",
          "Clean, maintainable HTML, CSS & JavaScript",
          "Cross-browser tested performance",
          "Easy content updates and structure"
        ]
      },
      {
        title: "Website Design & Improvement",
        icon: "Palette",
        description: "Revamping outdated websites with modern aesthetics, improved visual hierarchy, intuitive navigation, and mobile-friendly usability.",
        deliverables: [
          "Modern dark & light theme styling",
          "Typography and layout clean-ups",
          "Mobile usability optimizations",
          "Interactive micro-interactions"
        ]
      },
      {
        title: "Document & CV Formatting",
        icon: "FileSpreadsheet",
        description: "Professional, polished formatting for resumes, curriculum vitae, academic assignments, and corporate documents.",
        deliverables: [
          "ATS-friendly, modern CV layouts",
          "Standardized academic thesis & report styling",
          "Clean typography and spacing standards",
          "Print and PDF export readiness"
        ]
      },
      {
        title: "Creative Video Editing",
        icon: "Film",
        description: "High-impact short-form video editing for social platforms, promotional reels, and engaging visual narratives.",
        deliverables: [
          "Engaging pacing and cuts for TikTok/Reels/Shorts",
          "Background music integration & audio leveling",
          "Text overlays and visual highlights",
          "High-definition export settings"
        ]
      }
    ]
  },

  // Certifications Area
  certifications: {
    heading: "Certifications & Credentials",
    badge: "Verified Learning",
    subtext: "I display only verified certifications that I personally earn. As I progress through my academic degrees and specialized training, verified credentials will be published here.",
    items: [
      // When you earn certifications, uncomment and fill in your details:
      /*
      {
        title: "Networking Basics",
        issuer: "Cisco Networking Academy",
        date: "2026",
        credentialId: "CERT-XXXXX",
        url: "https://www.credly.com/..."
      }
      */
    ],
    placeholderNotice: "Certifications will be added here as credentials are earned during my BS Cyber Security studies."
  }
};
