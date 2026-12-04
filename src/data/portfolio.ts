export interface NavItem {
  id: string;
  label: string;
  href: string;
  index: string;
}

export interface ExperienceItem {
  id: string;
  index: string;
  company: string;
  shortLabel: string;
  role: string;
  location: string;
  period: string;
  summary: string;
  responsibilities: readonly string[];
  visualDisclaimer: string;
  imageSrc: string;
  imageAlt: string;
  theme: "light" | "dark";
  tags: readonly string[];
  focusPhases: readonly {
    tabId: string;
    tabLabel: string;
    kicker: string;
    headline: string;
    steps: readonly { label: string; value: string }[];
  }[];
}

export interface AchievementHighlight {
  id: string;
  index: string;
  title: string;
  period: string;
  platform: string;
  description: string;
  tags: readonly string[];
}

export interface SkillGroupItem {
  id: string;
  index: string;
  title: string;
  badge: string;
  statement: string;
  skills: readonly { name: string; note?: string }[];
  blueprint: {
    inputs: readonly string[];
    methodology: readonly string[];
    output: string;
  };
}

export interface EngineeringProjectItem {
  id: string;
  index: string;
  title: string;
  period: string;
  status: string;
  overview: string;
  architectureFocus: string;
  problemStatement: string;
  highlights: readonly string[];
  toolsUsed: readonly string[];
  systemModules: readonly string[];
  deliverables: readonly string[];
}

export interface EducationItem {
  id: string;
  index: string;
  institution: string;
  degree: string;
  location: string;
  period: string;
  highlight: string;
  status: string;
}

export interface CertificateItem {
  id: string;
  index: string;
  title: string;
  issuer: string;
  date: string;
  focus: string;
  status: string;
}

export const SITE_METADATA = {
  name: "Gagan",
  firstName: "GAGAN",
  lastName: "ENGINEER",
  role: "Full-Stack Developer · B.Tech CSE",
  roleUpper: "B.TECH CSE · FULL-STACK & DEVOPS",
  identityLine:
    "Gagan | Computer Science & Engineering (LPU) | Full-Stack Web, C++/DSA & Cloud DevOps",
  location: "Punjab & Mathura, India",
  locationUpper: "PUNJAB · MATHURA, INDIA",
  heroIntro: "HELLO, I'M GAGAN.",
  heroSupporting:
    "Engineering resilient full-stack applications, geospatial REST APIs, and automated cloud infrastructure with C++, Next.js, Node.js, Docker, and AWS.",
  email: "gaganchaudhary.s2005@gmail.com",
  phone: "+91 8979228704",
  phoneHref: "tel:+918979228704",
  linkedin: "https://www.linkedin.com/in/gagan",
  linkedinDisplay: "linkedin.com/in/gagan",
  github: "https://github.com/Gagan",
  githubDisplay: "github.com/Gagan",
  resumePath: "/Gagan-Resume.pdf",
  copyrightYear: 2026,
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { id: "home", label: "Home", href: "#home", index: "00" },
  { id: "about", label: "About", href: "#about", index: "01" },
  { id: "experience", label: "Internship", href: "#experience", index: "02" },
  { id: "expertise", label: "Skills", href: "#expertise", index: "03" },
  { id: "projects", label: "Projects", href: "#projects", index: "04" },
  { id: "education", label: "Education", href: "#education", index: "05" },
  { id: "contact", label: "Contact", href: "#contact", index: "06" },
];

export const ABOUT_CONTENT = {
  eyebrow: "01 — ENGINEERING PROFILE",
  headlineTop: "SYSTEMS BUILT",
  headlineAccent: "SCALE.",
  paragraphs: [
    "Gagan is a Bachelor of Technology (Computer Science and Engineering) undergraduate at Lovely Professional University (Punjab, India) combining full-stack product engineering, C++ algorithmic problem-solving, and automated cloud deployment.",
    "During his Software Engineering Internship at Vyloo Technologies Pvt. Ltd, he worked on real-time development modules, contributed to backend logic and debugging, improved module performance, and strengthened practical proficiency across C++, JavaScript, APIs, Git, and MySQL.",
    "Across builds like the Medical Emergency Portal and full-stack Portfolio architectures, he pairs Next.js 15, React.js, Node.js, TypeScript, and MongoDB with containerized delivery through Docker, Docker Compose, AWS EC2, Terraform, Ansible, Nginx, Nagios, and GitHub Actions CI/CD.",
  ],
  imageSrc: "/images/about-systems-still-life.jpg",
  imageAlt:
    "Editorial architectural still-life sculpture featuring matte obsidian server fins, brushed titanium cubes, and an electric cobalt-blue optical glass prism on travertine",
  imageCaption: "Full-Stack Craft × Cloud Infrastructure",
  coreHighlights: [
    "B.Tech CSE · LPU (CGPA 6.89)",
    "Vyloo Technologies Intern",
    "5★ C++ on HackerRank",
    "200+ DSA Problems Solved",
    "Next.js 15 & Node.js",
    "Docker · AWS EC2 · Terraform",
  ],
  softSkills: [
    "Problem-Solving",
    "Team Collaboration",
    "Project Management",
    "Adaptability",
  ],
} as const;

export const INTERNSHIP_EXPERIENCE: ExperienceItem = {
  id: "vyloo-technologies",
  index: "01",
  company: "VYLOO TECHNOLOGIES PVT. LTD",
  shortLabel: "Real-Time Modules, Backend Logic & API Engineering",
  role: "Software Engineering Intern",
  location: "Internship · Verified Certificate",
  period: "Jun 2025 – Jul 2025",
  summary:
    "Worked on real-time development modules within the software engineering team, focusing on backend logic, debugging, module performance optimization, and clean coding standards.",
  responsibilities: [
    "Worked on real-time development modules as part of the software engineering team.",
    "Demonstrated strong understanding of software development fundamentals and clean coding practices.",
    "Contributed to backend logic, debugging, and improving the performance of assigned modules.",
    "Delivered assigned tasks within deadlines while maintaining high coding standards and accuracy. Strengthened skills in C++, APIs, version control (Git), and problem-solving.",
  ],
  visualDisclaimer:
    "Editorial still-life study representing clean-code backend engineering, API precision, and version-controlled delivery at Vyloo Technologies Pvt. Ltd.",
  imageSrc: "/images/vyloo-engineering-concept.jpg",
  imageAlt:
    "Minimalist studio still life of brushed steel gauge blocks, matte charcoal keycaps, braided obsidian cable, and cobalt calibration rod on warm cream limestone",
  theme: "light",
  tags: ["C++", "JavaScript", "Git", "APIs", "MySQL"],
  focusPhases: [
    {
      tabId: "backend",
      tabLabel: "Modules & Backend",
      kicker: "01A · CORE ENGINEERING",
      headline: "Real-Time Modules & Backend Optimization",
      steps: [
        { label: "Modules", value: "Real-time software module engineering" },
        { label: "Logic & Debug", value: "Backend logic & performance tuning" },
        { label: "Core Stack", value: "C++, JavaScript, APIs & MySQL" },
      ],
    },
    {
      tabId: "practices",
      tabLabel: "Standards & Git",
      kicker: "01B · DELIVERY DISCIPLINE",
      headline: "Clean Code, Version Control & Deadlines",
      steps: [
        { label: "Quality", value: "Clean coding practices & accuracy" },
        { label: "Workflow", value: "Structured version control with Git" },
        { label: "Execution", value: "On-schedule sprint task delivery" },
      ],
    },
  ],
};

export const ACHIEVEMENTS_SECTION = {
  id: "achievements-showcase",
  index: "02",
  company: "ALGORITHMS & COMPETITIVE CODING",
  role: "200+ DSA Problems & 5★ C++ Rating",
  location: "LeetCode · HackerRank",
  period: "Mar 2026 – Apr 2026",
  summary:
    "Validated algorithmic thinking and C++ fluency across competitive programming platforms, building strong fundamentals in data structures, complexity analysis, and problem-solving.",
  imageSrc: "/images/dsa-architecture-concept.jpg",
  imageAlt:
    "Moody dark-mode architectural sculpture of metallic polyhedral nodes linked by brushed silver rods and a glowing cobalt-blue optical fiber on obsidian stone",
  visualDisclaimer:
    "Sculptural representation of connected graph nodes, algorithmic complexity, and C++ systems engineering.",
  items: [
    {
      id: "leetcode-hackerrank-badges",
      index: "01",
      title: "Earned top badges on Leetcode and 5 Star in C++ on HackerRank",
      period: "Apr 2026",
      platform: "LeetCode & HackerRank",
      description:
        "Validated expertise in C++ through elite badges and 5-star ratings.",
      tags: ["5★ C++", "HackerRank", "LeetCode Badges"],
    },
    {
      id: "dsa-200-plus",
      index: "02",
      title: "Solved 200+ Data Structures & Algorithms Problems Across Multiple Platforms",
      period: "Mar 2026",
      platform: "LeetCode & HackerRank",
      description:
        "Mastered core DSA concepts by solving 200+ problems across LeetCode, Hacker Rank.",
      tags: ["200+ Problems", "Data Structures", "Algorithms"],
    },
  ] satisfies readonly AchievementHighlight[],
  focusPhases: [
    {
      tabId: "cpp-badges",
      tabLabel: "5★ C++ & Badges",
      kicker: "02A · PLATFORM RECOGNITION",
      headline: "LeetCode Top Badges & HackerRank 5-Star C++",
      steps: [
        { label: "Rating", value: "5 Star in C++ on HackerRank" },
        { label: "Badges", value: "Top problem-solving badges on LeetCode" },
        { label: "Timeline", value: "Achieved April 2026" },
      ],
    },
    {
      tabId: "dsa-volume",
      tabLabel: "200+ DSA Mastery",
      kicker: "02B · ALGORITHMIC RIGOR",
      headline: "Cross-Platform Data Structures & Algorithms",
      steps: [
        { label: "Volume", value: "200+ problems solved across platforms" },
        { label: "Platforms", value: "LeetCode & HackerRank practice" },
        { label: "Timeline", value: "Milestone reached March 2026" },
      ],
    },
  ],
} as const;

export const SKILL_GROUPS: readonly SkillGroupItem[] = [
  {
    id: "languages",
    index: "01",
    title: "LANGUAGES",
    badge: "SYSTEMS & WEB CORE",
    statement:
      "Core programming and query languages spanning algorithmic C++/C problem-solving, full-stack JavaScript, and relational SQL.",
    skills: [
      { name: "C++", note: "5★ HackerRank" },
      { name: "JavaScript", note: "ES6+ Full-Stack" },
      { name: "C" },
      { name: "SQL" },
    ],
    blueprint: {
      inputs: ["Algorithmic Challenges (200+ DSA)", "Backend API Contracts", "Relational Queries"],
      methodology: [
        "Memory-conscious C/C++ data structures & problem solving",
        "Asynchronous ES6+ JavaScript across client & server",
        "Structured SQL querying & schema logic",
      ],
      output: "Reliable foundations for both low-latency algorithms and full-stack applications.",
    },
  },
  {
    id: "frameworks",
    index: "02",
    title: "FRAMEWORKS & UI",
    badge: "FRONTEND & 3D INTERACTION",
    statement:
      "Modern React and Next.js ecosystem paired with state management, responsive styling systems, and WebGL 3D canvases.",
    skills: [
      { name: "React.js" },
      { name: "Next.js", note: "Next.js 15 App Router" },
      { name: "Redux" },
      { name: "Tailwind CSS" },
      { name: "Three.js" },
      { name: "Bootstrap" },
      { name: "HTML5" },
      { name: "CSS3" },
    ],
    blueprint: {
      inputs: ["Component Architecture", "State Flows", "Responsive Breakpoints"],
      methodology: [
        "SSR & App Router builds with Next.js 15 & TypeScript",
        "Reusable React components with Redux state management",
        "Interactive UI & Three.js WebGL motion composition",
      ],
      output: "Fast, accessible, responsive web interfaces engineered for clarity and smooth UX.",
    },
  },
  {
    id: "tools-platforms",
    index: "03",
    title: "TOOLS & PLATFORMS",
    badge: "BACKEND, DATA & REAL-TIME",
    statement:
      "Server runtimes, NoSQL/SQL persistence, real-time sockets, containerization, and source control workflows.",
    skills: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "MongoDB" },
      { name: "MySQL" },
      { name: "Socket.io" },
      { name: "Docker" },
      { name: "AWS" },
      { name: "Git" },
      { name: "GitHub" },
    ],
    blueprint: {
      inputs: ["RESTful Endpoints", "Relational & Document Schemas", "Real-Time Events"],
      methodology: [
        "Node.js & Express.js REST API engineering",
        "MongoDB/Mongoose & MySQL relational data modeling",
        "Git/GitHub collaborative version control & Socket.io transport",
      ],
      output: "Dependable APIs and persistent data backends built for real-time dispatch & web apps.",
    },
  },
  {
    id: "devops",
    index: "04",
    title: "DEVOPS & CLOUD INFRASTRUCTURE",
    badge: "CONTAINERS, IAC & MONITORING",
    statement:
      "Production containerization, reverse proxying, infrastructure-as-code automation, CI/CD pipelines, and uptime monitoring.",
    skills: [
      { name: "AWS EC2" },
      { name: "Docker" },
      { name: "Docker Compose" },
      { name: "Terraform" },
      { name: "Ansible" },
      { name: "GitHub Actions CI/CD" },
      { name: "Nginx" },
      { name: "Nagios" },
    ],
    blueprint: {
      inputs: ["Containerized Services", "Cloud Infrastructure Specs", "Automated Pipelines"],
      methodology: [
        "Multi-container orchestration with Docker & Docker Compose",
        "Automated provisioning & config via Terraform, Ansible & GitHub Actions",
        "AWS EC2 hosting behind Nginx reverse proxy with Nagios monitoring",
      ],
      output: "Repeatable, automated cloud deployments with observability built in.",
    },
  },
  {
    id: "soft-skills",
    index: "05",
    title: "SOFT SKILLS & EXECUTION",
    badge: "ENGINEERING COLLABORATION",
    statement:
      "Team-oriented execution habits developed across software internship sprints, complex multi-service projects, and university teams.",
    skills: [
      { name: "Problem-Solving" },
      { name: "Team Collaboration" },
      { name: "Project Management" },
      { name: "Adaptability" },
    ],
    blueprint: {
      inputs: ["Sprint Deadlines", "Cross-Stack Ownership", "Debugging Investigations"],
      methodology: [
        "Structured root-cause debugging and clear technical handoffs",
        "End-to-end delivery from UI mockups to AWS EC2 deployment",
        "Adapting quickly across C++, JavaScript, Cloud, and DevOps stacks",
      ],
      output: "Consistent execution across full-stack product teams and engineering sprints.",
    },
  },
];

export const ENGINEERING_PROJECTS: readonly EngineeringProjectItem[] = [
  {
    id: "medical-emergency-portal",
    index: "01",
    title: "Medical Emergency Portal",
    period: "May 2026 – Jun 2026",
    status: "FULL-STACK & DEVOPS PROJECT",
    overview:
      "Architected a Full-Stack Healthcare Dispatch Platform using Next.js 15 and MongoDB, implementing JWT authentication and bcrypt password hashing with automated AWS EC2 DevOps delivery.",
    architectureFocus:
      "Geospatial REST APIs integrating Google Places API to locate nearby hospitals within a 5 km radius and coordinate emergency ambulance dispatch, medical records, and reminders.",
    problemStatement:
      "Emergency response workflows require fast nearby-hospital discovery, secure patient record access, and reliable uptime backed by containerized deployment and monitoring.",
    highlights: [
      "Architected a Full-Stack Healthcare Dispatch Platform using Next.js 15 and MongoDB, implementing JWT authentication and bcrypt password hashing.",
      "Developed Geospatial REST APIs integrating Google Places API to locate nearby hospitals within a 5 km radius and enable emergency ambulance dispatch.",
      "Engineered backend services for ambulance dispatch, appointment scheduling, digital medical records, and automated medication reminders.",
      "Containerized and deployed applications using Docker, Docker Compose, AWS EC2, and Nginx, automating infrastructure with Terraform, Ansible, GitHub Actions CI/CD.",
    ],
    toolsUsed: [
      "Next.js 15",
      "Node.js",
      "TypeScript",
      "MongoDB",
      "Mongoose",
      "REST APIs",
      "JWT",
      "Google Places API",
      "Docker",
      "Docker Compose",
      "AWS EC2",
      "Terraform",
      "Ansible",
      "GitHub Actions",
      "Nagios",
      "Nginx",
    ],
    systemModules: [
      "JWT + bcrypt Auth & Patient Security Layer",
      "Google Places Geospatial API (5 km Hospital Radius)",
      "Ambulance Dispatch, Appointments & Digital Medical Records",
      "Automated Medication Reminders Service",
    ],
    deliverables: [
      "Full-Stack Next.js 15 + MongoDB Healthcare Dispatch Application",
      "Dockerized AWS EC2 + Nginx Deployment with Terraform, Ansible, GitHub Actions & Nagios",
    ],
  },
  {
    id: "portfolio-website",
    index: "02",
    title: "Portfolio Website",
    period: "Jul 2026 – Aug 2026",
    status: "FULL-STACK WEB PROJECT",
    overview:
      "Developed a fully responsive personal portfolio website using React.js with a Node.js and Express.js backend, dynamic sections, and MongoDB contact persistence.",
    architectureFocus:
      "Reusable React component architecture with efficient state management, smooth navigation, and RESTful API integration for contact form submissions.",
    problemStatement:
      "Showcase software engineering projects, technical skills, and direct contact workflows inside a fast, responsive, full-stack web experience.",
    highlights: [
      "Developed a fully responsive personal portfolio website using React.js with a Node.js and Express.js.",
      "Designed dynamic UI sections including projects, skills, and contact form with smooth navigation and interactive elements.",
      "Built RESTful APIs to handle contact form submissions and integrated MongoDB for data storage.",
      "Implemented reusable React components and efficient state management for better performance.",
    ],
    toolsUsed: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "HTML5",
      "CSS3",
      "JavaScript (ES6)",
    ],
    systemModules: [
      "Dynamic Projects & Skills Interactive UI Sections",
      "Node.js & Express.js RESTful Contact API",
      "MongoDB Persistence Layer for Submissions",
      "Reusable Component & State Architecture",
    ],
    deliverables: [
      "Responsive React.js Frontend Application",
      "Express.js + MongoDB Contact Submission REST Service",
    ],
  },
];

export const EDUCATION_ITEMS: readonly EducationItem[] = [
  {
    id: "lpu-btech",
    index: "01",
    institution: "LOVELY PROFESSIONAL UNIVERSITY",
    degree: "Bachelor of Technology - Computer Science and Engineering",
    location: "Punjab, India",
    period: "Since Aug 2023",
    highlight: "CGPA: 6.89",
    status: "UNDERGRADUATE · PURSUING",
  },
  {
    id: "st-pauls-intermediate",
    index: "02",
    institution: "ST. PAUL’S SR. SECONDARY SCHOOL",
    degree: "Intermediate",
    location: "Mathura, India",
    period: "Apr 2021 – Mar 2022",
    highlight: "Percentage: 72.80 %",
    status: "COMPLETED",
  },
  {
    id: "st-pauls-matriculation",
    index: "03",
    institution: "ST. PAUL’S SR. SECONDARY SCHOOL",
    degree: "Matriculation",
    location: "Mathura, India",
    period: "Apr 2019 – Mar 2020",
    highlight: "Percentage: 79.00 %",
    status: "COMPLETED",
  },
];

export const CERTIFICATES_ITEMS: readonly CertificateItem[] = [
  {
    id: "oracle-data-platform",
    index: "01",
    title: "Oracle Data Platform 2025 Certified Foundations Associate",
    issuer: "Oracle",
    date: "Jul 2026",
    focus: "Foundational cloud data platform architecture, storage, and data management services.",
    status: "CERTIFIED · JUL 2026",
  },
  {
    id: "ciphers-school-dsa",
    index: "02",
    title: "Ciphers School C++ & Data Structure and Algorithm",
    issuer: "Ciphers School",
    date: "Jul 2025",
    focus: "C++ programming fundamentals, core data structures, and algorithmic problem solving.",
    status: "CERTIFIED · JUL 2025",
  },
  {
    id: "nptel-cloud",
    index: "03",
    title: "NPTEL cloud computing",
    issuer: "NPTEL",
    date: "Apr 2025",
    focus: "Virtualization, cloud service models, distributed computing, and resource orchestration.",
    status: "CERTIFIED · APR 2025",
  },
  {
    id: "freecodecamp-rwd",
    index: "04",
    title: "FreeCodeCamp-Responsive Web design",
    issuer: "freeCodeCamp",
    date: "Oct 2023",
    focus: "Semantic HTML5, modern CSS3 layout systems (Flexbox, Grid), and responsive UI design.",
    status: "CERTIFIED · OCT 2023",
  },
];

export const MARQUEE_ROW_ONE = [
  "FULL-STACK ENGINEERING",
  "NEXT.JS 15 & NODE.JS",
  "DOCKER & AWS EC2",
  "TERRAFORM & CI/CD",
  "C++ & DSA",
] as const;

export const MARQUEE_ROW_TWO = [
  "B.TECH CSE · LPU",
  "MONGODB & MYSQL",
  "GEOSPATIAL REST APIS",
  "5★ C++ HACKERRANK",
  "CLEAN ARCHITECTURE",
] as const;
