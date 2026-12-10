export interface Project {
  title: string;
  tech: string;
  thumbnail: string;
  github: string;
  description?: string;
  featured?: boolean;
}

export interface Certificate {
  title: string;
  tech: string;
  thumbnail: string;
  fileUrl?: string;
}

export interface TechItem {
  name: string;
  icon: string;
  color: string;
}

export const personalInfo = {
  name: "Mukilan S",
  title: "AI/ML Specialist & Full-Stack Developer",
  location: "Chennai, Tamil Nadu, India",
  email: "mukilans25361@gmail.com",
  campusEmail: "mukilan.s.2024.aiml@rajalakshmi.edu.in",
  github: "https://github.com/Mukilan-s18",
  githubUsername: "Mukilan-s18",
  linkedin: "https://linkedin.com/in/mukilan-s2486",
  website: "https://mukilans.vercel.app",
  summary:
    "AI/ML engineering student building production-ready machine learning models, agentic AI workflows, and full-stack & cloud SaaS applications. Experienced across Python, Go, PyTorch, LangGraph, FastAPI, Next.js, and distributed cloud infrastructure—turning complex data into intelligent, scalable software.",
  education: {
    degree: "B.Tech in Artificial Intelligence and Machine Learning",
    institution: "Rajalakshmi Engineering College, Chennai",
    graduation: "Expected Graduation: 2028",
  },
  experience: [
    {
      role: "Internship in Generative AI",
      company: "Altruisty Innovation Pvt Ltd",
      date: "February 2026",
      details: [
        "Completed a 15-day internship in Generative AI, gaining hands-on experience with LLMs and end-to-end AI workflows.",
      ],
    },
  ],
};

export const techStack: TechItem[] = [
  { name: "Python", icon: "https://cdn.simpleicons.org/python/3776AB", color: "#3776AB" },
  { name: "Go", icon: "https://cdn.simpleicons.org/go/00ADD8", color: "#00ADD8" },
  { name: "PyTorch", icon: "https://cdn.simpleicons.org/pytorch/EE4C2C", color: "#EE4C2C" },
  { name: "TensorFlow", icon: "https://cdn.simpleicons.org/tensorflow/FF6F00", color: "#FF6F00" },
  { name: "Keras", icon: "https://cdn.simpleicons.org/keras/D00000", color: "#D00000" },
  { name: "Scikit-Learn", icon: "https://cdn.simpleicons.org/scikitlearn/F7931E", color: "#F7931E" },
  { name: "LangGraph", icon: "https://cdn.simpleicons.org/langgraph/FFFFFF", color: "#FFFFFF" },
  { name: "Gemini", icon: "https://cdn.simpleicons.org/googlegemini/8E75B2", color: "#8E75B2" },
  { name: "FastAPI", icon: "https://cdn.simpleicons.org/fastapi/009688", color: "#009688" },
  { name: "Next.js", icon: "https://cdn.simpleicons.org/nextdotjs/FFFFFF", color: "#FFFFFF" },
  { name: "React.js", icon: "https://cdn.simpleicons.org/react/61DAFB", color: "#61DAFB" },
  { name: "TypeScript", icon: "https://cdn.simpleicons.org/typescript/3178C6", color: "#3178C6" },
  { name: "JavaScript", icon: "https://cdn.simpleicons.org/javascript/F7DF1E", color: "#F7DF1E" },
  { name: "Tailwind CSS", icon: "https://cdn.simpleicons.org/tailwindcss/06B6D4", color: "#06B6D4" },
  { name: "Vite", icon: "https://cdn.simpleicons.org/vite/646CFF", color: "#646CFF" },
  { name: "Three.js", icon: "https://cdn.simpleicons.org/threedotjs/FFFFFF", color: "#FFFFFF" },
  { name: "HTMX", icon: "https://cdn.simpleicons.org/htmx/3D72D7", color: "#3D72D7" },
  { name: "Node.js", icon: "https://cdn.simpleicons.org/nodedotjs/339933", color: "#339933" },
  { name: "Docker", icon: "https://cdn.simpleicons.org/docker/2496ED", color: "#2496ED" },
  { name: "Redis", icon: "https://cdn.simpleicons.org/redis/DC382D", color: "#DC382D" },
  { name: "PostgreSQL", icon: "https://cdn.simpleicons.org/postgresql/4169E1", color: "#4169E1" },
  { name: "Supabase", icon: "https://cdn.simpleicons.org/supabase/3ECF8E", color: "#3ECF8E" },
  { name: "Firebase", icon: "https://cdn.simpleicons.org/firebase/FFCA28", color: "#FFCA28" },
  { name: "Terraform", icon: "https://cdn.simpleicons.org/terraform/7B42BC", color: "#7B42BC" },
  { name: "Streamlit", icon: "https://cdn.simpleicons.org/streamlit/FF4B4B", color: "#FF4B4B" },
  { name: "MLflow", icon: "https://cdn.simpleicons.org/mlflow/0194E2", color: "#0194E2" },
  { name: "NumPy", icon: "https://cdn.simpleicons.org/numpy/013243", color: "#013243" },
  { name: "Pandas", icon: "https://cdn.simpleicons.org/pandas/150458", color: "#150458" },
  { name: "GitHub", icon: "https://cdn.simpleicons.org/github/FFFFFF", color: "#FFFFFF" },
];

export const projects: Project[] = [
  {
    title: "Industrial Operations Brain",
    tech: "LangGraph • Gemini • RAG • Next.js",
    thumbnail: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop",
    github: "https://github.com/Mukilan-s18/Industrial-Operations-Brain",
    description: "Agentic AI system for industrial knowledge intelligence fusing RAG, Knowledge Graph, and live IoT sensor telemetry with LangGraph, Gemini, FastAPI, and Next.js.",
    featured: true,
  },
  {
    title: "StampedeZero - Crowd Safety AI",
    tech: "YOLOv8 • PyTorch • FastAPI • React",
    thumbnail: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=2070&auto=format&fit=crop",
    github: "https://github.com/Mukilan-s18/StampedeZero",
    description: "Real-time edge AI platform for crowd safety, density estimation, and early stampede detection using YOLOv8, PyTorch, FastAPI, and React.",
    featured: true,
  },
  {
    title: "TierGuard Entitlements Engine",
    tech: "Go • Redis • PostgreSQL • HTMX",
    thumbnail: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
    github: "https://github.com/Mukilan-s18/TierGuard-Entitlements-Engine",
    description: "Ultra-low-latency SaaS entitlements and real-time usage metering engine (<3.8ms P99) built with Go, Redis, PostgreSQL, and HTMX.",
    featured: true,
  },
  {
    title: "Bike-Share Ops Planner",
    tech: "LightGBM • Chronos • MAPIE • SHAP",
    thumbnail: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?q=80&w=2070&auto=format&fit=crop",
    github: "https://github.com/Mukilan-s18/bikeshare-ops-planner",
    description: "Zero-leakage hourly bike-share demand forecaster & fleet planner with Optuna LightGBM (0.8956 R²), Chronos-T5-Mini, MAPIE conformal intervals, TreeSHAP XAI, and Streamlit.",
    featured: true,
  },
  {
    title: "ConfigGuard (UC-04) Cloud SaaS",
    tech: "Go • Azure • OpenTofu • Docker",
    thumbnail: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=2070&auto=format&fit=crop",
    github: "https://github.com/Mukilan-s18/UC-04-Configuration-comparison-SaaS",
    description: "Multi-tenant cloud configuration comparison SaaS on Azure Container Apps with atomic concurrency locking, OpenTofu/Terraform IaC, and A01–A12 compliance.",
    featured: true,
  },
  {
    title: "CompileAI - App Spec Compiler",
    tech: "Python • FastAPI • Next.js • OpenAI",
    thumbnail: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070&auto=format&fit=crop",
    github: "https://github.com/Mukilan-s18/CompileAI",
    description: "7-stage AI compiler pipeline converting natural language product requirements into validated, executable application specifications (UI, API, DB, Auth).",
    featured: true,
  },
  {
    title: "GraphOne AI Data Pipeline",
    tech: "Python • FastAPI • LLM • Docker",
    thumbnail: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2068&auto=format&fit=crop",
    github: "https://github.com/Mukilan-s18/GraphOne-ai-data-intelligence-pipeline",
    description: "High-performance async crawler, multi-tier LLM structuring, and entity resolution pipeline for AI startups, products, and research papers.",
    featured: true,
  },
  {
    title: "Ecosphere Management Platform",
    tech: "Next.js • Supabase • TypeScript",
    thumbnail: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop",
    github: "https://github.com/Mukilan-s18/Ecosphere-Management-Platform",
    description: "Environmental, Social, and Governance (ESG) monitoring and sustainability platform with gamified green initiatives, analytics, and compliance tracking.",
    featured: true,
  },
  {
    title: "Defect Detection System",
    tech: "PatchCore • WideResNet50 • PyTorch",
    thumbnail: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop",
    github: "https://github.com/Mukilan-s18/Defect-Detection",
    description: "Unsupervised industrial visual anomaly & defect detection system powered by PatchCore, WideResNet50 feature extraction, and greedy coreset subsampling.",
    featured: true,
  },
  {
    title: "Pump Diagnosis Challenge",
    tech: "ResNet18 • STFT • PyTorch",
    thumbnail: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=2070&auto=format&fit=crop",
    github: "https://github.com/Mukilan-s18/PumpDiagnosisChallenge",
    description: "MANGO Platform predictive maintenance fault diagnosis translating triaxial pump vibration signals into STFT spectrograms classified via ResNet18 transfer learning.",
    featured: true,
  },
  {
    title: "FIFA 2026 World Cup Predictor",
    tech: "Scikit-Learn • XGBoost • React • Firebase",
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
    github: "https://github.com/Mukilan-s18/FIFA-2026-WINNER-PREDICTION-MODEL",
    description: "Machine learning pipeline & React web app using Elo ratings and 10,000+ Monte Carlo simulations—validated by accurately predicting both 2022 WC finalists.",
    featured: true,
  },
  {
    title: "AeroWeather Dashboard",
    tech: "React 19 • Vite • OpenWeather • CI/CD",
    thumbnail: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?q=80&w=2065&auto=format&fit=crop",
    github: "https://github.com/Mukilan-s18/weather-app",
    description: "Glassmorphic atmospheric weather dashboard built with React 19 and Vite featuring adaptive theming, Windy radar maps, air quality tracking, and GitHub Actions CI/CD.",
    featured: true,
  },
  {
    title: "MNIST ANN Digit Classifier",
    tech: "TensorFlow • Keras • MLflow • Gradio",
    thumbnail: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=2070&auto=format&fit=crop",
    github: "https://github.com/Mukilan-s18/mnist-ann-classifier",
    description: "End-to-end MNIST digit classification ANN (98.08% test accuracy, 0.98 F1-score) with MLflow tracking, CI/CD, and interactive Gradio browser demo.",
    featured: true,
  },
  {
    title: "Deep Learning Lab (Apple MPS)",
    tech: "PyTorch 2.x • CNN • LSTM • GAN",
    thumbnail: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2065&auto=format&fit=crop",
    github: "https://github.com/Mukilan-s18/Deep-Learning",
    description: "11 Deep Learning experiments and capstone mini project in PyTorch 2.x accelerated on Apple Silicon MPS GPU using clinical, vision, and NASA telemetry datasets.",
    featured: true,
  },
  {
    title: "Mukil Portfolio (3D Web)",
    tech: "React 19 • TypeScript • Three.js • Tailwind",
    thumbnail: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2064&auto=format&fit=crop",
    github: "https://github.com/Mukilan-s18/Mukil-portfolio",
    description: "Interactive developer portfolio built with React Three Fiber, Rapier physics 3D ID card, Framer Motion, and Tailwind CSS.",
    featured: true,
  },
  {
    title: "Build & Deploy Machine Learning",
    tech: "Python • Scikit-Learn • Flask • Docker",
    thumbnail: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=2070&auto=format&fit=crop",
    github: "https://github.com/Mukilan-s18/Build-and-Deploy-Machine-Learning",
    description: "Comprehensive ML lab collection covering data preprocessing, supervised/unsupervised learning, deep learning, and containerized REST API deployment.",
  },
  {
    title: "Data Visualization & Analysis (FDVA)",
    tech: "Python • Pandas • PowerBI • Tableau",
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop",
    github: "https://github.com/Mukilan-s18/FDVA",
    description: "Foundations of Data Visualization and Analysis: structured EDA, data cleaning, and visual analytics dashboards using Python, PowerBI, and Tableau.",
  },
  {
    title: "Computer Networks Lab",
    tech: "Python • Sockets • Wireshark • Packet Tracer",
    thumbnail: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2068&auto=format&fit=crop",
    github: "https://github.com/Mukilan-s18/Computer-Networks-Lab",
    description: "15 Computer Networks Laboratory (CS23532) experiments covering socket programming, routing protocol simulations, and packet analysis.",
  },
  {
    title: "Low-Code Zoho Creator Lab",
    tech: "Zoho Creator • Deluge • Workflow Automation",
    thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop",
    github: "https://github.com/Mukilan-s18/Low-Code-Zoho-Creator",
    description: "15 Zoho Creator Low-Code Application Development experiments and End Semester Mini Project Report using Deluge scripting.",
  },
  {
    title: "Principles of AI (POAI) Record",
    tech: "Python • Prolog • Search • Minimax",
    thumbnail: "https://images.unsplash.com/photo-1509228468518-180dd4864904?q=80&w=2070&auto=format&fit=crop",
    github: "https://github.com/Mukilan-s18/POAI-RECORD",
    description: "Fundamental Artificial Intelligence algorithms including heuristic search, predicate logic, and Minimax implemented in Python and Prolog.",
  },
  {
    title: "Fundamentals of ML Experiments",
    tech: "Python • Scikit-Learn • CNN • ML",
    thumbnail: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=2070&auto=format&fit=crop",
    github: "https://github.com/Mukilan-s18/Fundamentals-of-Machine-Leanings-Experiments",
    description: "Foundational Machine Learning laboratory experiments spanning classical ML algorithms, neural networks, and a CNN mini-project.",
  },
  {
    title: "DBMS Experiments",
    tech: "Oracle SQL • PL/SQL • Triggers",
    thumbnail: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=2070&auto=format&fit=crop",
    github: "https://github.com/Mukilan-s18/DBMS-Experiments",
    description: "Database Management System (DBMS) lab experiments featuring Oracle SQL queries, normalization, PL/SQL procedures, and triggers.",
  },
  {
    title: "Design & Analysis of Algorithms",
    tech: "Algorithms • Dynamic Programming • Graphs",
    thumbnail: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=2069&auto=format&fit=crop",
    github: "https://github.com/Mukilan-s18/DAA-RECORD",
    description: "Coursework, lab experiments, and complexity analyses for the Design and Analysis of Algorithms (DAA).",
  },
  {
    title: "Java OOP Record",
    tech: "Java • Object-Oriented Programming",
    thumbnail: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop",
    github: "https://github.com/Mukilan-s18/JAVA-RECORD",
    description: "Object-Oriented Programming (OOP) in Java laboratory records, inheritance hierarchies, exception handling, and coding assignments.",
  },
  {
    title: "Python Programming Record",
    tech: "Python • Pandas • NumPy",
    thumbnail: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=2070&auto=format&fit=crop",
    github: "https://github.com/Mukilan-s18/Python-Record",
    description: "Python Programming coursework and lab record featuring algorithmic challenges and numerical data analysis with Pandas & NumPy.",
  },
  {
    title: "C Programming Lab Record",
    tech: "C • Data Structures • Pointers",
    thumbnail: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=2070&auto=format&fit=crop",
    github: "https://github.com/Mukilan-s18/C-Programming-Lab-record",
    description: "Comprehensive C Programming Lab records spanning 16 weeks of experiments from foundational control flow to pointers and file I/O.",
  },
  {
    title: "Operating Systems Lab",
    tech: "OS • Scheduling • Synchronization",
    thumbnail: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop",
    github: "https://github.com/Mukilan-s18/Operating-Systems",
    description: "Operating Systems coursework and lab experiments documenting CPU scheduling, memory management, deadlocks, and process synchronization.",
  },
  {
    title: "Software Construction",
    tech: "Software Engineering • Architecture",
    thumbnail: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=2070&auto=format&fit=crop",
    github: "https://github.com/Mukilan-s18/Software-Construction",
    description: "Laboratory experiments, design patterns, and software engineering coursework for Software Construction.",
  },
];

export const certificates: Certificate[] = [
  {
    title: "Applied Machine Learning and AI (CII)",
    tech: "Machine Learning",
    thumbnail: "/assets/Certifications/Certificate.png",
    fileUrl: "/assets/Certifications/Certificate.png",
  },
  {
    title: "AI/ML using Manufacturing Analytics (MANGO)",
    tech: "IIT Madras • Walmart CoE",
    thumbnail: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop",
    fileUrl: "/assets/Certifications/Mukilan.pdf",
  },
  {
    title: "Machine Learning Onramp",
    tech: "MathWorks",
    thumbnail: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=2070&auto=format&fit=crop",
    fileUrl: "/assets/Certifications/ML_certificate.pdf",
  },
  {
    title: "Deep Learning Onramp",
    tech: "MathWorks",
    thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop",
    fileUrl: "/assets/Certifications/certificate DL.pdf",
  },
  {
    title: "Data Analytics Job Simulation",
    tech: "Deloitte",
    thumbnail: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=2070&auto=format&fit=crop",
    fileUrl: "/assets/Certifications/Data Analytics Job Simulation By Deloitte.pdf",
  },
  {
    title: "Cybersecurity Job Simulation",
    tech: "Deloitte",
    thumbnail: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=2070&auto=format&fit=crop",
    fileUrl: "/assets/Certifications/Deloitte cyberjob simulation.pdf",
  },
  {
    title: "Understanding Incubation & Entrepreneurship",
    tech: "NPTEL / IIT Madras • 96%",
    thumbnail: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop",
    fileUrl: "/assets/Certifications/Nptel 1.pdf",
  },
  {
    title: "Business Fundamentals for Entrepreneurs",
    tech: "NPTEL / IIT Madras • 88%",
    thumbnail: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop",
    fileUrl: "/assets/Certifications/Nptel 2.pdf",
  },
  {
    title: "Navigating an Entry Level Job Search",
    tech: "LinkedIn Learning",
    thumbnail: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?q=80&w=2070&auto=format&fit=crop",
    fileUrl: "/assets/Certifications/CertificateOfCompletion_Navigating an EntryLevel Job Search.pdf",
  },
];

export interface Honour {
  title: string;
  issuer: string;
  award: string;
  description: string;
  thumbnail: string;
  fileUrl: string;
  date: string;
}

export const honours: Honour[] = [
  {
    title: "AI/ML using Manufacturing Analytics (MANGO Platform)",
    issuer: "Walmart Center for Tech Excellence, IIT Madras",
    award: "Winner Position (1st Place)",
    description: "Awarded Winner position in the Online Workshop on AI/ML using Manufacturing Analytics Navigating Growth and Opportunities (MANGO) Platform, organized by the Walmart Center for Tech Excellence, IIT Madras.",
    thumbnail: "/assets/Certifications/20260716_134214.jpg",
    fileUrl: "/assets/Certifications/20260716_134214.jpg",
    date: "June 2026",
  },
];
