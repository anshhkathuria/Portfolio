export interface Project {
  id: string;
  title: string;
  category?: string;
  description: string;
  tech: string[];
  image?: string;
  links: { label: string; url: string }[];
  highlights?: string[];
  githubUrl?: string;
}

export interface SmallProject {
  id: string;
  title: string;
  category: string;
  description: string;
  tech: string[];
  githubUrl: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  status?: string;
  details: string;
  coursework?: string[];
}

export interface ResearchPaper {
  title: string;
  status: string;
  field: string;
  domain: string;
  coDomain: string;
  summary: string;
  simpleExplanation: string;
  researchGap: string;
  methodology: string[];
  pdfFile?: string;
  keywords?: string[];
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export const portfolioData = {
  personal: {
    name: "Ansh Kathuria",
    role: "MCA Student • Full-Stack Developer",
    tagline: "Bridging Machine Learning, Cybersecurity & Cloud Infrastructure to build resilient, high-impact systems.",
    status: "Completed IoT Hardware Security Review • Open to Work",
    location: "Dehradun / Delhi NCR, India",
    phone: "+91 7302386268",
    email: "anshkathuria110@gmail.com",
    avatarImage: "/assets/ansh-profile.jpg",
    resumeFile: "/resume.pdf",
    bio: [
      "Hello, I’m Ansh Kathuria!",
      "I am an MCA student at Christ University Delhi NCR, building upon a solid undergraduate foundation in Computer Applications (BCA) from UPES Dehradun.",
      "My core expertise spans Full-Stack Software Development, Cybersecurity, Cloud/DevOps infrastructure, and AI/ML research. I have engineered hands-on projects across these domains, specializing in building secure architectures, high-performance systems, and intelligent data pipelines.",
      "Beyond coursework, I have authored a critical review paper on Hardware Reverse Engineering and Security Vulnerability Testing in IoT Devices, evaluating non-invasive attack surfaces, side-channel leakage, fault injection, and countermeasure verification."
    ],
    quote: {
      text: "Curiosity fuels research; resilient engineering turns insight into reality.",
      author: "- Ansh Kathuria"
    },
    contactNotice: "I’m actively looking for internships, research collaborations, and full-stack/AI engineering opportunities. Feel free to reach out directly!"
  },
  socials: {
    github: "https://github.com/anshhkathuria",
    linkedin: "https://www.linkedin.com/in/ansh-kathuria",
    email: "mailto:anshkathuria110@gmail.com",
    phone: "tel:+917302386268"
  },
  topSkillsProgress: [
    { label: "Python", percentage: 85, color: "#98C379" },
    { label: "Web Dev (MERN)", percentage: 90, color: "#E06C75" },
    { label: "SQL / Mongo", percentage: 80, color: "#56B6C2" },
    { label: "Data Analysis", percentage: 82, color: "#E5C07B" },
    { label: "ML / CV", percentage: 75, color: "#61AFEF" },
    { label: "C & Systems", percentage: 78, color: "#61AFEF" }
  ],
  education: [
    {
      id: "mca",
      degree: "Master of Computer Applications (MCA)",
      institution: "Christ University Delhi NCR",
      location: "Delhi NCR, India",
      period: "2026 – 2028",
      status: "Pursuing",
      details: "Pursuing postgraduate studies at the School of Sciences, specializing in intelligent systems, distributed architectures, MERN stack development, and system security.",
      coursework: ["Advanced Algorithms", "Programming with C", "Machine Learning & Deep Learning", "Cloud & Distributed Systems", "Software Engineering Architecture"]
    },
    {
      id: "bca",
      degree: "Bachelor of Computer Applications in Cybersecurity",
      institution: "University of Petroleum and Energy Studies (UPES)",
      location: "Dehradun, India",
      period: "2022 – 2025",
      status: "Graduated",
      details: "Undergraduate degree focusing on computing fundamentals, data structures, and intelligent systems. EQF Level 6 / NSQF Level 7 certified.",
      coursework: ["Data Structures", "Statistics for Data Science", "Cybersecurity", "Artificial Intelligence", "Cloud Computing", "ITIL"]
    },
    {
      id: "school",
      degree: "Senior Secondary School (Class 11 & 12)",
      institution: "The Asian School",
      location: "Dehradun, India",
      period: "2020 – 2022",
      status: "Completed",
      details: "Completed higher secondary education with strong focus on computer science, mathematics, and science foundations."
    }
  ] as EducationItem[],
  experience: [
    {
      id: "sociopixels",
      role: "Data Science Intern (Data Analyst)",
      company: "Sociopixels",
      location: "Gurgaon, India",
      period: "03/2025 – 08/2025",
      type: "Internship",
      highlights: [
        "Collected, cleaned, and analysed project and viewer data using SQL, Excel, and Python (Pandas, NumPy).",
        "Conducted data-driven analyses to track audience engagement and content performance.",
        "Generated insightful interactive dashboards and executive reports to back strategic decision-making.",
        "Optimized process improvements and workflow management through actionable quantitative insights."
      ]
    },
    {
      id: "ibm-phemesoft",
      role: "Project Intern (Front-End Web Developer)",
      company: "IBM Phemesoft",
      location: "Dehradun, India",
      period: "05/2024 – 07/2024",
      type: "Internship",
      highlights: [
        "Collaborated with a cross-functional agile team to build a web platform enhancing meeting effectiveness in multinational teams.",
        "Designed accessible, performant UI components following design-system principles.",
        "Gained deep hands-on expertise in agile methodologies, cross-cultural collaboration, and rapid prototyping."
      ]
    },
    {
      id: "crowned-concept",
      role: "Web Developer / Web Designer Intern",
      company: "Crowned Concept",
      location: "Dehradun, India",
      period: "11/2023 – 01/2024",
      type: "Internship",
      highlights: [
        "Engineered responsive, accessible websites with intuitive UI designs and seamless cross-device compatibility.",
        "Developed interactive front-end components using modern HTML, CSS, and JavaScript with optimized load times."
      ]
    },
    {
      id: "cedar-himalaya",
      role: "Content & Communications Intern",
      company: "Cedar Himalaya",
      location: "Dehradun, India",
      period: "03/2023 – 06/2023",
      type: "Internship",
      highlights: [
        "Authored mission-driven, SEO-optimized technical and environmental content to amplify digital outreach and engagement.",
        "Strengthened skills in technical communication, social storytelling, and content strategy."
      ]
    }
  ] as ExperienceItem[],
  research: {
    title: "A Critical Review of Hardware Reverse Engineering and Security Vulnerability Testing in IoT Devices",
    status: "Completed",
    field: "Hardware Security & IoT",
    domain: "Hardware Reverse Engineering (HRE)",
    coDomain: "Side-Channel Attacks (SCA), Fault Injection (FI) & Countermeasure Verification",
    summary: "A comprehensive critical review of a systematic, non-invasive Hardware Reverse Engineering (HRE) framework for IoT-based electronic devices—evaluating documentation, initial screening, functional testing, battery management system (BMS) evaluation, tamper resistance, and PCB reverse engineering across attack-surface coverage, published empirical evidence, and SME manufacturer accessibility.",
    simpleExplanation: "Software security fails if the physical hardware beneath it is compromised. This paper evaluates how low-cost, non-invasive reverse engineering, voltage/EM fault injection, and side-channel power analysis uncover hidden IoT flaws—and proposes a concrete verification, automation, standards, and legal–ethical roadmap.",
    researchGap: "Existing HRE workflows test for the absence of countermeasures at the system and PCB level without verifying that protections (masking, glitch detectors, debug lockouts) hold under real fault-injection and side-channel attacks, nor do they integrate automated PCB reconstruction or ETSI EN 303 645 compliance.",
    methodology: [
      "Appraise every HRE phase across attack-surface coverage, empirical evidence strength, and SME accessibility.",
      "Propose a Countermeasure Verification Loop reusing existing side-channel, glitch, and debug-lockout tests.",
      "Integrate automated PCB netlist reconstruction (FPN/U-Net + optical/X-ray fusion) into the end-to-end HRE workflow.",
      "Map HRE phases to ETSI EN 303 645 hardware test profiles and enforce a pre-test Legal & Ethical Governance Gate."
    ],
    pdfFile: "/research-paper.pdf",
    keywords: [
      "Hardware Reverse Engineering (HRE)",
      "Hardware Security",
      "Side-Channel Attacks (SCA)",
      "Fault Injection (FI)",
      "ETSI EN 303 645"
    ]
  } as ResearchPaper,
  projects: [
    {
      id: "neevx",
      title: "NeevX — Campus-Wide Student Collaboration & Academic Platform",
      category: "Full-Stack Web Application",
      description: "A comprehensive MERN-style academic workspace unifying attendance, assignment tracking, study materials, project task management, internship discovery, and an integrated AI assistant under 22 MongoDB collections.",
      tech: ["React 18", "Vite", "Node.js", "Express", "MongoDB", "Mongoose", "JWT Auth", "bcrypt", "Recharts", "Axios", "Multer"],
      highlights: [
        "Designed role-aware architecture serving Students, Faculty, and Administrators with custom views.",
        "Architected 16 modular Express API routes with JWT verification and bcrypt-hashed security.",
        "Engineered structured collaboration flow: subject enrolment, shared notes, team task delegation, and progress rollups.",
        "Integrated interactive visual dashboards with Recharts and an embedded AI academic assistant."
      ],
      links: [
        { label: "GitHub Repo <~>", url: "https://github.com/anshhkathuria" }
      ]
    },
    {
      id: "lostlink",
      title: "LostLink — Lost Object Similarity Finder",
      category: "Systems & Algorithms (C Language)",
      description: "A C-based systems application implementing a weighted similarity matching algorithm with time-proximity scoring to connect lost belongings with reported found items.",
      tech: ["C Language", "Data Structures", "Dynamic Memory (malloc/calloc)", "File I/O", "Similarity Algorithm"],
      highlights: [
        "Implemented a multi-attribute weighted scoring algorithm (Item Type 15%, Color 15%, Location 15%, Marks 25%, Time 10%, Material 10%).",
        "Engineered minute-level time proximity scoring and categorized results into STRONG, POSSIBLE, and WEAK matches.",
        "Implemented persistent disk storage via custom text file handling (lost.txt & found.txt) with lifecycle resolution tracking (AVAILABLE -> RECEIVED, LOST -> RESOLVED).",
        "Interactive CLI menu with dynamic heap memory allocation, safe string ingestion, and memory deallocation."
      ],
      links: [
        { label: "Code <~>", url: "https://github.com/anshhkathuria" }
      ]
    },
    {
      id: "golan",
      title: "GoLAN — Real-Time Video Streaming Platform",
      category: "WebRTC & Networking",
      description: "A responsive, browser-based peer-to-peer video streaming and collaboration platform with low-latency media transmission.",
      tech: ["WebRTC", "Socket.io", "Node.js", "JavaScript", "HTML5", "CSS3"],
      highlights: [
        "Implemented real-time media exchange via WebRTC mesh connections.",
        "Architected asynchronous signaling server using Node.js and Socket.io.",
        "Designed responsive UX for multi-user audio/video conferences."
      ],
      links: [
        { label: "Code <~>", url: "https://github.com/anshhkathuria" }
      ]
    },
    {
      id: "travel-guide",
      title: "Travel Guide Website",
      category: "Front-End Web Application",
      description: "A responsive travel guide platform featuring destination discovery, curated travel itineraries, and interactive trip-planning resources.",
      tech: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
      highlights: [
        "Developed a travel guide website featuring destination information, travel itineraries and trip-planning resources.",
        "Designed a responsive interface using HTML, CSS, JavaScript and Bootstrap."
      ],
      links: [
        { label: "Code <~>", url: "https://github.com/anshhkathuria" }
      ]
    },
    {
      id: "asl-translator",
      title: "American Sign Language (ASL) Translator",
      category: "Deep Learning & Assistive Tech",
      description: "Real-time AI gesture interpreter translating ASL hand gestures into text and speech to empower accessible communication.",
      tech: ["Python", "TensorFlow/Keras (CNN)", "OpenCV", "Flask", "JavaScript"],
      highlights: [
        "Trained Convolutional Neural Networks on diverse ASL gesture datasets.",
        "Real-time webcam video stream frame-preprocessing with OpenCV.",
        "Seamless Flask REST API bridging the deep learning model to an interactive UI."
      ],
      links: [
        { label: "Code <~>", url: "https://github.com/anshhkathuria" }
      ]
    }
  ] as Project[],
  smallProjects: [
    {
      id: "voltcore-os",
      title: "VoltCore OS — Real-Time EV Mini Operating System",
      category: "Mini OS • RTOS & Systems",
      description: "Special-purpose real-time Mini OS for EV Battery Management & Regenerative Braking ECUs featuring Preemptive RMS scheduling, O(1) static memory pools, ARM MPU zone isolation, and an interactive web simulator.",
      tech: ["RTOS", "Preemptive RMS", "Static Memory", "ARM MPU", "HTML5 / JS"],
      githubUrl: "https://github.com/anshhkathuria"
    },
    {
      id: "fittrack-streamlit",
      title: "FitTrack — Personal Fitness & Workout Tracker",
      category: "Streamlit • Python Data App",
      description: "Interactive Streamlit fitness dashboard for logging workouts, tracking daily calories, steps, and water intake, calculating BMI, and visualizing progress analytics.",
      tech: ["Python", "Streamlit", "Pandas", "CSV Storage", "Data Viz"],
      githubUrl: "https://github.com/anshhkathuria"
    }
  ] as SmallProject[],
  skills: [
    {
      title: "Languages",
      skills: ["Python", "JavaScript (ES6+)", "C", "SQL", "Java", "HTML5 / CSS3", "Bash"]
    },
    {
      title: "Web & Full-Stack",
      skills: ["React 18", "Node.js", "Express", "Vite", "REST APIs", "WebRTC", "Socket.io", "Axios", "Recharts"]
    },
    {
      title: "Databases & Storage",
      skills: ["MongoDB", "Mongoose", "PostgreSQL / SQLite", "Firebase", "File I/O"]
    },
    {
      title: "AI / ML & Data",
      skills: ["TensorFlow", "Keras", "OpenCV", "Scikit-Learn", "Pandas", "NumPy", "Data Cleaning", "Tableau / Excel"]
    },
    {
      title: "DevOps, Security & Tools",
      skills: ["Docker", "Linux (Ubuntu/Arch)", "Git / GitHub", "JWT Auth", "bcrypt", "CI/CD", "ITIL"]
    },
    {
      title: "Core & Soft Skills",
      skills: ["Leadership", "Agile & Scrum", "System Architecture", "Problem-Solving", "Technical Writing"]
    }
  ] as SkillCategory[],
  funFacts: [
    "MCA Student at Christ University Delhi NCR with focus on systems & intelligent software",
    "BCA Graduate from UPES Dehradun with strong foundations in computer science & algorithms",
    "Full-Stack developer with experience architecting multi-tier cloud and web applications",
    "Completed an intensive DevOps Bootcamp covering containerization, Docker, K8s & CI/CD",
    "Authored a critical review paper on Hardware Reverse Engineering & IoT Security Testing"
  ]
};
