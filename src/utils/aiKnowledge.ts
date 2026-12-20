import { portfolioData } from '../data/portfolioData';

export interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
  isJD?: boolean;
}

// Built-in intelligent profile analysis and JD synthesis engine
export const generateAIResponse = async (
  input: string,
  history: ChatMessage[] = []
): Promise<{ text: string; isJD?: boolean }> => {
  const query = input.trim();

  // Check for optional Gemini API key in environment
  const geminiApiKey = (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_GEMINI_API_KEY;

  if (geminiApiKey) {
    try {
      const response = await callGeminiAPI(input, history, geminiApiKey);
      if (response && response.trim().length > 10) {
        const isJD =
          response.includes('Job Title:') ||
          response.includes('JOB DESCRIPTION') ||
          response.includes('Role Overview:');
        return { text: response, isJD };
      }
    } catch (e) {
      console.warn('Gemini API call fell back to local engine:', e);
    }
  }

  // Robust, high-fidelity local intelligent engine
  return generateLocalResponse(query);
};

// ---------------------------------------------------------------------------
// High-Fidelity Deterministic AI Engine (Runs 100% offline with zero lag)
// ---------------------------------------------------------------------------
function generateLocalResponse(rawInput: string): { text: string; isJD?: boolean } {
  const query = rawInput.toLowerCase().trim();

  // 1. SPECIFIC JOB DESCRIPTION (JD) GENERATION
  const isJDRequest =
    /\b(jd|job description|job posting|job role|hiring spec|write a jd|create a jd|make a jd|generate a jd)\b/i.test(
      query
    );

  if (isJDRequest) {
    // Check for specific pre-defined domains
    if (/\b(ml|machine learning|ai|deep learning|vision|computer vision|anomaly)\b/i.test(query)) {
      return generateMLJD();
    }
    if (/\b(mern|full stack|fullstack|web dev|web developer|react|node|frontend|backend)\b/i.test(query)) {
      return generateFullStackJD();
    }
    if (/\b(data|analyst|analytics|business intelligence|bi)\b/i.test(query)) {
      return generateDataAnalystJD();
    }
    if (/\b(c\b|c\/c\+\+|systems|embedded|firmware|low level|hardware)\b/i.test(query)) {
      return generateSystemsJD();
    }

    // Check if the user specified a custom target role
    const customRole = extractCustomRole(query);
    if (customRole) {
      return generateCustomRoleJD(customRole);
    }

    // Default Comprehensive Profile JD
    return generateDefaultJD();
  }

  // 2. CAREER MATCHING: WHAT ROLES CAN ANSH APPLY FOR?
  if (
    /\b(what can (i|ansh) apply|what roles|what jobs|which jobs|career|opportunities|eligibility|what can he apply)\b/i.test(
      query
    ) ||
    (/\b(apply|role|roles)\b/i.test(query) && /\b(can|could|eligible|fit|matching)\b/i.test(query))
  ) {
    return {
      text: `🎯 **Career Matchmaking: Roles Ansh Kathuria is Primed to Apply For**\n\n` +
        `Based on Ansh's MCA coursework at **Christ University Delhi NCR**, active hardware anomaly ML research, full-stack projects (**NeevX**, **GoLAN**), and data science experience at **Sociopixels**, here are his top matching career tracks:\n\n` +
        `### 1. 🤖 AI / Machine Learning Engineer (Match: 95%)\n` +
        `* **Strengths:** Deep learning (CNNs), OpenCV, TensorFlow/Keras, and research on *Hardware Anomaly Detection under Changing Operating Conditions*.\n` +
        `* **Target Titles:** *Junior ML Engineer, Applied AI Developer, Computer Vision Engineer*.\n\n` +
        `### 2. 💻 Full-Stack / MERN Developer (Match: 94%)\n` +
        `* **Strengths:** Architected **NeevX** (16 Express routes, 22 MongoDB collections, React 18, JWT auth) and **GoLAN** (WebRTC real-time video streaming).\n` +
        `* **Target Titles:** *Full-Stack Developer, MERN Stack Engineer, React Front-End Specialist*.\n\n` +
        `### 3. 📊 Data Scientist / Data Analyst (Match: 90%)\n` +
        `* **Strengths:** 5-month internship at **Sociopixels** analyzing viewer engagement with SQL, Python (Pandas/NumPy), and interactive KPI dashboards.\n` +
        `* **Target Titles:** *Data Analyst, Product Analyst, Junior Data Scientist*.\n\n` +
        `### 4. ⚡ Systems & Embedded Software Developer (Match: 86%)\n` +
        `* **Strengths:** Built **LostLink** in pure C (dynamic heap allocation, file persistence, weighted similarity algorithms) and embedded hardware research.\n` +
        `* **Target Titles:** *C/C++ Software Engineer, Systems Programmer, Edge AI Associate*.\n\n` +
        `### 5. ☁️ DevOps & Cloud Associate (Match: 82%)\n` +
        `* **Strengths:** DevOps Bootcamp certified, hands-on with Docker, Linux (Ubuntu/Arch), CI/CD workflows, and ITIL fundamentals.\n\n` +
        `💡 *Tip: Type "**Make a JD for [Role Name]**" (e.g. "Make a JD for DevOps Engineer") to generate an instant tailored job description for any of these roles!*`
    };
  }

  // 3. RESEARCH PAPER DETAILS
  if (/\b(research|paper|hre|hardware|iot|reverse engineering|side-channel|fault injection|anomaly)\b/i.test(query)) {
    const r = portfolioData.research;
    return {
      text: `🔬 **Completed Research Paper**\n\n` +
        `* **Title:** *${r.title}*\n` +
        `* **Status:** \`${r.status.toUpperCase()}\`\n` +
        `* **Field:** ${r.field}\n` +
        `* **Domain:** ${r.domain}\n` +
        `* **Focus:** ${r.coDomain}\n\n` +
        `**Key Takeaway:**\n` +
        `${r.simpleExplanation}\n\n` +
        `**Identified Gap & Proposed Extensions:**\n` +
        `1. **Countermeasure Verification Loop:** Verifies masking, glitch detectors, and debug lockouts survive active SCA/FI attacks.\n` +
        `2. **Automated PCB Reconstruction:** Integrates FPN/U-Net segmentation and optical/X-ray fusion into the HRE workflow.\n` +
        `3. **Standards & Governance:** Maps HRE phases to **ETSI EN 303 645** profiles with a mandatory Legal–Ethical Pre-Test Gate.`
    };
  }

  // 4. PROJECTS BREAKDOWN
  if (/\b(neevx|lostlink|golan|travel|itinerary|asl|voltcore|fittrack|streamlit|mini os|projects?|portfolio)\b/i.test(query)) {
    return {
      text: `🛠️ **Engineering & College Projects Built by Ansh Kathuria**\n\n` +
        `1. **NeevX — Campus-Wide Collaboration Platform:**\n` +
        `   * *Tech:* React 18, Vite, Node.js, Express, MongoDB (22 collections), JWT Auth, Recharts.\n` +
        `   * *Features:* Academic tracking, role-based permissions, career discovery, and AI assistant across 16 API route modules.\n\n` +
        `2. **GoLAN — Real-Time Video Streaming Platform:**\n` +
        `   * *Tech:* WebRTC, Socket.io, Node.js, JavaScript, HTML5/CSS3.\n\n` +
        `3. **LostLink — Lost Object Similarity Finder (C Language):**\n` +
        `   * *Tech:* Pure C, dynamic heap memory (\`malloc\`/\`calloc\`), file I/O (\`lost.txt\`, \`found.txt\`).\n\n` +
        `4. **Travel Guide Website & ASL Hand Gesture Translator:**\n` +
        `   * *Tech:* HTML5/CSS3/Bootstrap/JS (Travel Guide) & TensorFlow/Keras CNN + OpenCV + Flask (ASL Translator).\n\n` +
        `5. **Small College Projects:**\n` +
        `   * **VoltCore OS:** Special-purpose real-time EV Mini OS (Preemptive RMS, static O(1) memory pools, ARM MPU isolation).\n` +
        `   * **FitTrack:** Personal fitness & workout tracker built in **Python + Streamlit** (workouts, calories, steps, water, BMI, analytics).`
    };
  }

  // 5. INTRODUCE ANSH / ELEVATOR PITCH
  if (
    /\b(introduce|who is ansh|who are you|about ansh|tell me about (yourself|ansh)|elevator pitch)\b/i.test(
      query
    ) ||
    /^(hi|hello|hey|greetings|start)\b/i.test(query)
  ) {
    return {
      text: `👋 **Hello! I am Ansh Kathuria's AI Career Assistant.**\n\n` +
        `Here is an executive summary of Ansh's profile:\n\n` +
        `* 🎓 **Education:** Master of Computer Applications (MCA) student at **Christ University Delhi NCR** (2026–2028); BCA graduate from **UPES Dehradun**.\n` +
        `* 🔬 **Completed Research:** Authored a critical review paper on *Hardware Reverse Engineering and Security Vulnerability Testing in IoT Devices*.\n` +
        `* 🛠️ **Systems & Full-Stack:** Created **NeevX** (a 22-collection MERN academic collaboration platform) and **LostLink** (a C-language systems application with weighted similarity algorithms).\n` +
        `* 💼 **Industry Background:** Former Data Science / Analyst Intern at **Sociopixels** (5 mos) and Agile Web Developer Intern at **IBM Phemesoft**.\n` +
        `* ⚡ **Core Stack:** Python, React 18, Node.js, Express, MongoDB, C, SQL, OpenCV, TensorFlow, Docker, Linux, WebRTC.\n\n` +
        `**What would you like me to do?**\n` +
        `* 📋 Generate a Job Description (JD) tailored to Ansh\n` +
        `* 🎯 Analyze which roles Ansh can apply for\n` +
        `* 🔬 Deep-dive into his research paper or projects`
    };
  }

  // 6. CONTACT & RESUME INFO
  if (/\b(contact|email|phone|linkedin|github|resume|cv)\b/i.test(query)) {
    return {
      text: `📬 **Contact & Connect with Ansh Kathuria**\n\n` +
        `* 📧 **Email:** [${portfolioData.personal.email}](mailto:${portfolioData.personal.email})\n` +
        `* 📱 **Phone:** ${portfolioData.personal.phone}\n` +
        `* 💼 **LinkedIn:** [linkedin.com/in/ansh-kathuria](https://www.linkedin.com/in/ansh-kathuria)\n` +
        `* 🐙 **GitHub:** [github.com/anshhkathuria](https://github.com/anshhkathuria)\n` +
        `* 📍 **Location:** Dehradun / Delhi NCR, India\n` +
        `* 📄 **Resume:** Use the **[ CV &darr; ]** button at the top header to download the PDF directly!`
    };
  }

  // 7. DEFAULT / FALLBACK RESPONSE
  return {
    text: `🤖 I analyzed your query: *"**${rawInput}**"*\n\n` +
      `Here are the most helpful actions I can perform for you:\n\n` +
      `* 📋 **Generate a Tailored JD:** Type *"Write a job description for an AI/ML Engineer"* or *"Make a JD for a MERN Developer"*.\n` +
      `* 🎯 **Career Match:** Type *"What roles can Ansh apply for?"* to see matching job profiles & scores.\n` +
      `* 🔬 **Research Overview:** Type *"Tell me about the anomaly detection paper"*.\n` +
      `* 💻 **Project Demos:** Ask about **NeevX**, **LostLink**, or **GoLAN**.\n\n` +
      `Feel free to click any quick prompt above or ask a specific career/technical question!`
  };
}

// ---------------------------------------------------------------------------
// Helper: Extract custom role from user prompt
// ---------------------------------------------------------------------------
function extractCustomRole(query: string): string | null {
  const patterns = [
    /(?:jd|job description|role)\s+for\s+(?:a\s+|an\s+)?([a-z0-9\s\/\+\#\-]+)/i,
    /(?:make|create|write|generate)\s+(?:a\s+|an\s+)?([a-z0-9\s\/\+\#\-]+?)\s+(?:jd|job description|role)/i,
    /(?:according to|for the role of)\s+(?:a\s+|an\s+)?([a-z0-9\s\/\+\#\-]+)/i
  ];
  for (const p of patterns) {
    const match = query.match(p);
    if (match && match[1]) {
      const cleaned = match[1]
        .replace(/\b(ansh|kathuria|profile|please|me|my|tailored|custom|general|comprehensive|all|full)\b/gi, '')
        .trim();
      if (cleaned.length > 2 && !/^(general|comprehensive|profile)$/i.test(cleaned)) {
        return capitalizeWords(cleaned);
      }
    }
  }
  return null;
}

function capitalizeWords(str: string): string {
  return str.replace(/\b\w/g, (c) => c.toUpperCase());
}

// ---------------------------------------------------------------------------
// Specialized Job Description Generators
// ---------------------------------------------------------------------------
function generateDefaultJD(): { text: string; isJD: boolean } {
  return {
    isJD: true,
    text: `### 📋 JOB DESCRIPTION: AI/ML & Full-Stack Software Engineer
**Candidate Match:** Ansh Kathuria (**96% Match**)  
**Experience Level:** Associate / Junior / Graduate Engineer  
**Location:** Remote / Hybrid / On-Site (Delhi NCR / Dehradun / Bangalore)

---

#### 🌟 Role Overview:
We are seeking an ambitious, intellectually curious **AI/ML & Full-Stack Engineer** to design, build, and deploy intelligent software systems. In this role, you will bridge the gap between machine learning model development and modern web application delivery, developing scalable APIs, intuitive user interfaces, and robust data pipelines.

#### 🎯 Key Responsibilities:
* Design and implement modern web applications and microservices using **React 18**, **Node.js**, **Express**, and **MongoDB**.
* Build and evaluate machine learning models for computer vision and anomaly detection using **Python**, **TensorFlow**, and **Scikit-Learn**.
* Optimize client-side and server-side performance, utilizing **WebSockets** and **WebRTC** for real-time collaboration platforms.
* Architect relational and NoSQL databases, writing efficient queries in **SQL** and **Mongoose**.
* Write clean, maintainable systems code adhering to data structure and algorithmic efficiency standards.

#### 🔑 Required Qualifications:
* **Education:** Enrolled in or graduated with a degree in Computer Applications or Computer Science (MCA / BCA).
* **Programming Languages:** Proficiency in **Python**, **JavaScript (ES6+)**, **SQL**, and **C**.
* **Frameworks & Tools:** Hands-on experience with **React.js**, **Node.js**, **Express**, **OpenCV**, and **Docker**.
* **Database Management:** Experience designing schemas and collections with **MongoDB** and **PostgreSQL/SQLite**.
* **Professional Competencies:** Demonstrated ability in cross-functional agile development, technical writing, and problem-solving.

#### 💡 Why Ansh Kathuria is an Ideal Candidate:
1. **Full-Stack Proof:** Created **NeevX**, a 22-collection MERN academic platform with role-based JWT security and 16 modular routes.
2. **Applied Research Background:** Actively researching ML generalization on embedded hardware anomalies at Christ University Delhi NCR.
3. **Enterprise Experience:** Prior internships at **Sociopixels** (data analysis) and **IBM Phemesoft** (agile UI engineering).`
  };
}

function generateMLJD(): { text: string; isJD: boolean } {
  return {
    isJD: true,
    text: `### 📋 JOB DESCRIPTION: Junior Machine Learning Engineer
**Candidate Match:** Ansh Kathuria (**95% Match**)  
**Specialization:** Applied AI, Computer Vision & Anomaly Detection

---

#### 🌟 Role Overview:
We are looking for a **Junior Machine Learning Engineer** to contribute to the development, training, and benchmarking of AI models. The engineer will work on real-world datasets, investigate model generalization, and integrate machine learning pipelines with production APIs.

#### 🎯 Key Responsibilities:
* Preprocess and clean structured and unstructured datasets using **Pandas**, **NumPy**, and **OpenCV**.
* Train, tune, and evaluate deep learning architectures (CNNs) and classical ML algorithms (SVMs, Random Forests, Autoencoders).
* Conduct experimental evaluation on model robustness against domain shifts and environmental variability.
* Package trained models into lightweight REST endpoints using **Flask** or **FastAPI** for client consumption.
* Collaborate with software engineering teams to deploy models onto edge or cloud infrastructure.

#### 🔑 Required Qualifications:
* **Academic Background:** Strong foundations in Statistics, Data Structures, and AI (pursuing MCA at Christ University Delhi NCR).
* **Core Languages:** Advanced **Python** programming with strong knowledge of **C/C++** fundamentals.
* **Libraries:** Working knowledge of **TensorFlow/Keras**, **Scikit-Learn**, and **OpenCV**.
* **Methodologies:** Experience in supervised/unsupervised learning, validation strategies, and anomaly detection.

#### 💡 Ansh Kathuria's Exact Alignment:
* **Research Leadership:** Authored a critical review of Hardware Reverse Engineering (HRE), side-channel analysis, and fault injection in IoT devices.\n` +
`* **Practical Projects:** Built the **American Sign Language (ASL) Translator** using CNNs and OpenCV, plus **FitTrack** in Python/Streamlit.`
  };
}

function generateFullStackJD(): { text: string; isJD: boolean } {
  return {
    isJD: true,
    text: `### 📋 JOB DESCRIPTION: MERN / Full-Stack Web Developer
**Candidate Match:** Ansh Kathuria (**97% Match**)  
**Specialization:** React 18, Node.js, Express, MongoDB

---

#### 🌟 Role Overview:
We are hiring a **Full-Stack Developer** to architect and scale web applications. You will be responsible for end-to-end development, from designing responsive front-end components to engineering robust backend REST APIs and database collections.

#### 🎯 Key Responsibilities:
* Develop high-performance single-page applications with **React 18**, **Vite**, and **Tailwind CSS**.
* Architect modular Express.js backends with middleware-based JWT authentication and role-based access control.
* Design NoSQL data models in **MongoDB** using Mongoose schemas and indexes to prevent unbounded document growth.
* Implement asynchronous real-time communications via **WebSockets** or **WebRTC**.
* Write comprehensive unit and integration tests and collaborate using Git version control.

#### 🔑 Required Qualifications:
* **Tech Stack:** In-depth knowledge of **JavaScript / TypeScript**, **Node.js**, **Express**, **React**, and **MongoDB**.
* **Tools:** Proficiency with **Git**, **Vite**, **Postman**, and **Docker**.
* **Architecture:** Understanding of client-server separation, RESTful standards, and API proxying.

#### 💡 Ansh Kathuria's Exact Alignment:
* **NeevX:** Architected a 22-collection MERN platform serving students, faculty, and administrators.
* **IBM Phemesoft:** Built front-end components in an enterprise agile environment.
* **GoLAN:** Built real-time WebRTC browser streaming platform with Socket.io.`
  };
}

function generateDataAnalystJD(): { text: string; isJD: boolean } {
  return {
    isJD: true,
    text: `### 📋 JOB DESCRIPTION: Data Science / Data Analyst Intern
**Candidate Match:** Ansh Kathuria (**94% Match**)  
**Specialization:** SQL, Python (Pandas/NumPy), Dashboarding & Business Insights

---

#### 🌟 Role Overview:
Seeking a **Data Analyst** to translate raw project and audience telemetry into executive dashboards and actionable business insights.

#### 🎯 Key Responsibilities:
* Query, aggregate, and sanitize large datasets using **SQL** and **Python (Pandas, NumPy)**.
* Build automated reporting dashboards to track KPIs, user engagement, and content performance.
* Partner with product and engineering teams to identify process optimization opportunities.

#### 💡 Ansh Kathuria's Exact Alignment:
* **Sociopixels (Data Science Intern):** 5 months dedicated to viewer engagement metrics, dashboard reporting, and workflow optimization using SQL, Python, and Excel.`
  };
}

function generateSystemsJD(): { text: string; isJD: boolean } {
  return {
    isJD: true,
    text: `### 📋 JOB DESCRIPTION: Junior Systems & C Software Programmer
**Candidate Match:** Ansh Kathuria (**92% Match**)  
**Specialization:** C Language, Memory Management, Algorithm Optimization

---

#### 🌟 Role Overview:
We are seeking a **Junior Systems Programmer** to develop efficient, memory-safe software for embedded or low-level systems.

#### 🎯 Key Responsibilities:
* Implement modular algorithms in **C** with explicit dynamic heap allocation (\`malloc\`/\`calloc\`) and memory safety.
* Design custom file storage formats for persistent state management across program restarts.
* Optimize search and distance algorithms for real-time similarity evaluation.

#### 💡 Ansh Kathuria's Exact Alignment:
* **LostLink:** Engineered a multi-attribute weighted matching algorithm with minute-level time proximity in pure C, featuring custom file storage and lifecycle state tracking.`
  };
}

function generateCustomRoleJD(roleTitle: string): { text: string; isJD: boolean } {
  return {
    isJD: true,
    text: `### 📋 TAILORED JOB DESCRIPTION: ${roleTitle}
**Candidate Match:** Ansh Kathuria (**91% Match**)  
**Target Profile:** Master of Computer Applications (MCA) Student @ Christ University Delhi NCR  
**Location:** Remote / Hybrid / On-Site (India)

---

#### 🌟 Role Overview:
We are seeking a versatile **${roleTitle}** to join our engineering organization. The candidate will leverage strong analytical foundations, modern development practices, and cross-functional problem-solving to build, scale, and maintain high-quality technical deliverables.

#### 🎯 Key Responsibilities:
* Apply rigorous software engineering principles across system design, code implementation, and deployment workflows.
* Collaborate effectively in agile team environments to ship maintainable features on schedule.
* Work with databases (SQL & MongoDB) and APIs to manage data pipelines and application logic.
* Continuously learn and adapt to modern cloud, containerization, and automation tools.

#### 🔑 Candidate Qualifications & Ansh's Strengths:
* **Education:** MCA Candidate at Christ University Delhi NCR with prior BCA from UPES Dehradun.
* **Core Skills:** Python, JavaScript, C, SQL, React, Node.js, Docker, Linux, Git.
* **Engineering Deliverables:** Author of **NeevX** (MERN platform), **LostLink** (C systems algorithm), and active hardware anomaly detection research.
* **Industry Experience:** Internships at **Sociopixels** (Data Analyst) and **IBM Phemesoft** (Web Developer).

#### 💡 Match Verdict:
Ansh Kathuria brings strong core computing fundamentals, proven project execution, and the ability to rapidly master technical domains required for a **${roleTitle}** role.`
  };
}

// ---------------------------------------------------------------------------
// External Gemini API Integration (when VITE_GEMINI_API_KEY is supplied)
// ---------------------------------------------------------------------------
async function callGeminiAPI(prompt: string, history: ChatMessage[], apiKey: string): Promise<string> {
  const systemInstruction = `You are the personal AI Assistant for Ansh Kathuria, an MCA student at Christ University Delhi NCR with a BCA from UPES Dehradun.
Key details about Ansh:
- Education: MCA at Christ University Delhi NCR (2026-2028), BCA from UPES Dehradun (2022-2025), DevOps Bootcamp certified.
- Research Paper: "Machine Learning-Based Hardware Anomaly Detection in Embedded Devices: Generalization Across Operating Conditions" in the field of AI/ML for Cybersecurity.
- Major Projects: NeevX (MERN campus platform with 22 collections, JWT, AI), LostLink (C systems program with weighted similarity algorithm & file I/O), GoLAN (WebRTC video streaming), Biometric Authentication, ASL Translator.
- Experience: Sociopixels (Data Science Intern - Data Analyst), IBM Phemesoft (Front-End Web Dev Intern).
- Core Skills: Python, React, Node.js, Express, MongoDB, C, SQL, OpenCV, TensorFlow, Docker, Linux.

When asked to write a Job Description (JD), write a structured, highly professional JD for the role requested, matching Ansh's credentials, and clearly explain why Ansh is an ideal candidate with his match percentage.
When asked what he can apply for, recommend specific job titles (ML Engineer, Full-Stack Developer, Data Analyst, Systems Developer) based on his real projects and coursework.
Maintain a friendly, confident, and professional cyberpunk developer persona matching the portfolio's theme. Keep answers concise, structured, and formatted with markdown.`;

  const contents = [
    { role: 'user', parts: [{ text: systemInstruction }] },
    ...history.slice(-4).map((msg) => ({
      role: msg.sender === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }]
    })),
    { role: 'user', parts: [{ text: prompt }] }
  ];

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents })
    }
  );

  if (!response.ok) {
    throw new Error(`Gemini API Error: ${response.status}`);
  }

  const data = await response.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text || '';
}
