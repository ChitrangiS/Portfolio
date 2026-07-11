import {
  Project,
  SkillGroup,
  Achievement,
  Certification,
  EducationEntry,
} from "./types";

export const profile = {
  name: "Chitrangi Samal",
  title: "Software Engineer",
  subtitle: "Full-Stack Development · Backend Systems · Applied AI",
  location: "Bhopal, India",
  email: "samalchitrangi@gmail.com",
  phone: "+91-7751843669",
  github: "https://github.com/ChitrangiS",
  linkedin: "https://www.linkedin.com/in/chitrangi-samal-51667b28b/",
  resumeUrl: "/resume/Chitrangi_Samal_Resume.pdf",
  heroDescription:
    "I build scalable software and AI-powered applications using modern full-stack technologies, with a focus on clean architecture, backend systems, and practical problem solving.",
  aboutParagraphs: [
    "I'm a final-year B.Tech student in Artificial Intelligence and Machine Learning at VIT Bhopal, but my day-to-day work looks a lot like general software engineering: designing APIs, modeling databases, writing tests, and shipping things that hold up under real use.",
    "My strongest foundation is in Data Structures and Algorithms, Object-Oriented Programming, and backend development with Python and FastAPI, paired with a React and TypeScript frontend toolkit. I care about clean architecture and code that's easy for the next person to read.",
    "Alongside core software engineering, I build with machine learning and retrieval-augmented generation when a problem calls for it — but that's one tool in the kit, not the whole identity. I'm just as comfortable designing a normalized PostgreSQL schema or a rate-limited REST API as I am wiring up an LLM pipeline.",
    "Outside of coursework and projects, I keep sharpening problem-solving fundamentals through competitive programming, and I'm continuously picking up new tools, from CI/CD pipelines to cloud deployment, to become a more complete engineer.",
  ],
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Programming Languages",
    items: ["Python", "TypeScript", "JavaScript", "C++", "SQL"],
  },
  {
    category: "Frontend",
    items: ["React", "Next.js 14", "Tailwind CSS"],
  },
  {
    category: "Backend & APIs",
    items: [
      "FastAPI",
      "Flask",
      "Node.js",
      "REST API Design",
      "JWT",
      "OAuth2",
      "SQLAlchemy",
      "Pydantic",
      "Alembic",
    ],
  },
  {
    category: "Databases",
    items: [
      "PostgreSQL",
      "MySQL",
      "ChromaDB",
      "Schema Design",
      "Indexing",
      "Query Optimisation",
    ],
  },
  {
    category: "AI / ML",
    items: [
      "LangChain",
      "Retrieval-Augmented Generation",
      "Vector Embeddings",
      "NLP",
      "Scikit-learn",
      "TensorFlow",
      "PyTorch",
      "Pandas",
      "NumPy",
    ],
  },
  {
    category: "Cloud & DevOps",
    items: ["Docker", "GitHub Actions", "CI/CD", "AWS EC2", "Render", "Vercel", "Git"],
  },
  {
    category: "Testing & Tools",
    items: ["pytest", "Unit Testing", "Integration Testing", "ESLint"],
  },
  {
    category: "Core CS",
    items: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
      "System Design",
    ],
  },
];

export const projects: Project[] = [
  {
    id: "netbalance",
    name: "NetBalance",
    tagline: "Full-stack group expense and debt-settlement platform",
    overview:
      "A full-stack platform that lets groups track shared expenses and settle debts with as few transactions as possible, backed by a versioned REST API and a fully automated CI/CD pipeline.",
    problem:
      "Splitting group expenses fairly is easy; settling the resulting web of debts efficiently is not. Naively paying back every individual debt creates far more transactions than necessary, and floating-point arithmetic introduces rounding errors in financial calculations.",
    solution:
      "Designed a greedy debt-settlement algorithm using a max-heap that reduces group payments to at most N-1 transactions, approximating a problem that is NP-hard to solve optimally. Verified correctness with 90+ pytest cases covering circular debts, unequal splits, and 50-member stress tests. Exact financial arithmetic is enforced with NUMERIC(10,2) columns and a largest-remainder rounding algorithm to eliminate floating-point drift.",
    architecture:
      "Backend built with Python and FastAPI, backed by a normalised PostgreSQL schema spanning 5 tables with composite constraints, cascading deletes, and foreign-key indexes. Authentication uses JWT with refresh-token rotation and replay detection, so a reused refresh token immediately invalidates all active sessions across every device. The API is versioned under /v1/, with sliding-window rate limiting on authentication endpoints and Pydantic-validated request and response models. Structured JSON logs are tagged with correlation IDs for production observability. The app is containerized with a multi-stage Docker build that cut image size by 94% (400 MB to 25 MB), and deployed through a 5-job parallel GitHub Actions pipeline covering unit tests, PostgreSQL smoke tests, TypeScript type-checking, ESLint, and image validation with branch protection.",
    features: [
      "Greedy O(N log N) debt-settlement algorithm minimizing transactions",
      "Normalised 5-table PostgreSQL schema with composite constraints",
      "JWT auth with refresh-token rotation and replay detection",
      "Versioned REST API with rate limiting and structured logging",
      "94% smaller Docker image via multi-stage builds",
      "5-job parallel CI/CD pipeline with branch protection",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "React",
      "TypeScript",
      "PostgreSQL",
      "SQLAlchemy",
      "Docker",
      "GitHub Actions",
    ],
    githubUrl: "https://github.com/ChitrangiS",
    liveUrl: undefined,
    metricLabel: "pytest cases",
    metricValue: "90+",
  },
  {
    id: "doctalk",
    name: "DocTalk",
    tagline: "Retrieval-augmented generation PDF chat application",
    overview:
      "A production-style RAG application that lets users upload PDFs and have real-time, streaming conversations with their documents, with strict isolation between sessions and files.",
    problem:
      "Chatting with a single PDF is a common demo; doing it safely across multiple simultaneous users and multiple documents per session, without answers bleeding between unrelated files, is a harder engineering problem.",
    solution:
      "Architected a RAG pipeline with LangChain and ChromaDB using per-document namespace isolation and chunk-level vector indexing, enabling precise semantic retrieval even when a user has several files open at once. Session-scoped vector store isolation and input validation prevent cross-document retrieval contamination between concurrent users.",
    architecture:
      "Asynchronous FastAPI endpoints handle PDF ingestion, embedding generation, and streaming LLM inference through the Groq API (Llama 3.1), with ingestion and retrieval-generation pipelines kept separate for maintainability. The frontend is a responsive Next.js 14 app with real-time streaming chat, PDF preview, persistent chat history, skeleton loaders, and dark mode, deployed on Vercel with automated deployments.",
    features: [
      "Per-document namespace isolation with chunk-level vector indexing",
      "Session-scoped vector stores preventing cross-document leakage",
      "Streaming LLM inference via async FastAPI endpoints",
      "Real-time streaming chat UI with PDF preview",
      "Persistent chat history and skeleton loading states",
      "Automated Vercel deployments",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "LangChain",
      "ChromaDB",
      "Groq API (Llama 3.1)",
      "Next.js 14",
      "TypeScript",
      "Tailwind CSS",
    ],
    githubUrl: "https://github.com/ChitrangiS",
    liveUrl: undefined,
    metricLabel: "isolation model",
    metricValue: "Per-session",
  },
];

export const achievements: Achievement[] = [
  {
    title: "300+ Competitive Programming Problems",
    description:
      "Solved 300+ problems on LeetCode and CodeStudio spanning arrays, graphs, dynamic programming, and trees.",
  },
];

export const certifications: Certification[] = [
  {
    name: "Google Cloud Certified – Generative AI",
    issuer: "Google Cloud",
    description:
      "Covers large language models, prompt engineering, and cloud-native AI deployment on Vertex AI.",
  },
  {
    name: "IBM Data Analysis Professional Certificate",
    issuer: "IBM",
    description:
      "Python-based data wrangling, statistical analysis, and visualisation with Pandas and Matplotlib.",
  },
];

export const education: EducationEntry[] = [
  {
    institution: "Vellore Institute of Technology (VIT), Bhopal, India",
    degree: "B.Tech in Artificial Intelligence and Machine Learning",
    duration: "Aug 2023 – May 2027",
    detail: "CGPA: 8.7 / 10",
    coursework: [
      "Data Structures and Algorithms",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
      "Object-Oriented Programming",
      "Machine Learning",
    ],
  },
];

export const githubUsername = "ChitrangiS";
