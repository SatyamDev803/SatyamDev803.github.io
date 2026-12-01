// Every claim on the site lives here. Each one must match the verified facts behind
// the resume (Obsidian vault: Satyam/Profile/Identity and Facts.md). UI copy must not
// use em or en dashes.

export type Highlight = { value: string; label: string };

export type ClientWork = { client: string; bullets: string[] };

export type Role = {
  company: string;
  title: string;
  period: string;
  location: string;
  summary: string;
  clients: ClientWork[];
};

export type Project = {
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  githubUrl: string;
};

export type Hackathon = { event: string; project: string; result: string; url?: string };

export type SkillGroup = { name: string; skills: string[] };

export type Link = { name: string; handle: string; url: string };

export const profile = {
  firstName: "Satyam",
  lastName: "Sharma",
  title: "Founding AI Engineer at técrave",
  tagline: "I build real-time voice AI, from the model to the cloud it runs on.",
  location: "Mumbai, India",
  availability: "Open to AI engineering and backend roles",
  email: "sharmasatyam1603@gmail.com",
  siteUrl: "https://satyamdev803.github.io",
  intro:
    "At técrave I lead the engineering team behind an AI voice interviewer that has run 4,500+ interviews for 20+ enterprise clients, and the AWS infrastructure it runs on. On my own, I research how a voice AI can pick up a dropped call where it left off.",
  // Web copy of the job resume, built from the same source without the phone number.
  resumeUrl: "/SatyamSharma.pdf",
  now: "Leading the engineering team at técrave, and writing up duplexresume as a preprint.",
};

export const highlights: Highlight[] = [
  { value: "99.8%", label: "of started interviews complete" },
  { value: "74% → 99%", label: "of interviews with a stored recording" },
  { value: "4,500+", label: "interviews for 20+ enterprise clients" },
];

export const experience: Role[] = [
  {
    company: "técrave",
    title: "Founding AI Engineer",
    period: "Jan 2026 to Present",
    location: "Mumbai, India (Remote)",
    summary: "Building production systems for two clients.",
    clients: [
      {
        client: "aperture (AI interview platform)",
        bullets: [
          "Lead the engineering team building an AI voice interviewer that companies use to screen candidates; the platform has run 4,500+ interviews for 20+ enterprise clients, with each server sized for 100 live interviews at once.",
          "Kept 99.8% of started interviews running to the end by building automatic recovery for when the connection to the AI model (Gemini Live on Google Vertex AI) drops or stalls.",
          "Built the production AWS setup as code with Terraform: a load-balanced, auto-scaling app cluster with database alarms, daily backups and encryption keys, audit logging, threat detection in 3 regions, and deploys from GitHub with no stored passwords.",
          "Made the AI interviewer follow the interview plan reliably by letting the model trigger 4 actions itself through LLM function calling, and blocked off-topic or manipulative requests with 28 safety rules.",
          "Built automatic scoring of every interview (evidence first, then a STAR rubric) and made every AI task fail over across providers (Gemini, Anthropic, DeepSeek), so an outage never costs a candidate their score; tracked each interview's AI cost.",
          "Raised the share of interviews with a saved recording from 74% to 99% with an audio pipeline that saves each recording in the browser, uploads it safely to AWS S3 and converts it with AWS Lambda and FFmpeg, and fixed a bug that was silently losing recordings.",
          "Moved the platform from MySQL to PostgreSQL and let candidates rejoin an interview within 90 seconds after a dropped connection.",
          "Set up alerts that page the on-call engineer only for real outages (45 alert rules, PagerDuty), and made releases faster and safer: 10-12 down to 5.6 minutes, code scanning on every change, deploys gated on tests with automatic rollback, and secrets in HashiCorp Vault.",
        ],
      },
      {
        client: "Krishna Studio",
        bullets: [
          "Built the payments module for a live salon and bridal studio platform: Razorpay checkout, deposits and refunds, store credit and invoices, and a counter till that takes cash or UPI with a QR code and closes into a daily cash book; a repeated payment request never creates a second charge.",
          "Built the booking engine: live availability across every stylist, three suggested times, and the database itself blocks double bookings; extended it to multi-day weddings with deposits and a bride-facing portal.",
          "Built role-based access with an audit log, passwordless and Google/Microsoft sign-in, WhatsApp and email updates for clients, staff and owners, an owner dashboard for revenue and utilization, and AI consultation summaries protected against prompt injection.",
        ],
      },
    ],
  },
];

export const research: Project = {
  title: "duplexresume",
  tagline: "Resuming dropped voice AI conversations",
  description:
    "Saves a voice AI's working memory (its KV cache) when a call drops and restores it on reconnect, on an open-source 7-billion-parameter speech AI (NVIDIA PersonaPlex). Reconnects in 31 ms instead of 677 ms (about 20 times faster), and 0 of 154 restored sessions greeted the user again (vs 97 of 100 restarts), across 333 test interviews in 7 experiments on NVIDIA A100 GPUs (21 GPU-hours), also in a new process and on a second GPU machine.",
  tech: ["PyTorch", "CUDA graphs", "KV cache", "NVIDIA A100"],
  githubUrl: "https://github.com/SatyamDev803/duplexresume",
};

export const projects: Project[] = [
  {
    title: "meridian",
    tagline: "Market maker for BTCUSD perpetuals",
    description:
      "Market maker for BTCUSD perpetuals on Delta Exchange testnet, with inventory-aware post-only quoting and 12 live risk checks. Built for the Fingrad Algo Trading Hackathon.",
    tech: ["Python", "FastAPI", "Next.js"],
    githubUrl: "https://github.com/SatyamDev803/meridian",
  },
  {
    title: "risklayer",
    tagline: "Risk check for AI agents that move money",
    description:
      "The check an AI agent runs before it moves money on HSK Chain, paid agent to agent through HSP.",
    tech: ["TypeScript"],
    githubUrl: "https://github.com/SatyamDev803/risklayer",
  },
  {
    title: "RedeemNow",
    tagline: "Instant liquidity for tokenized real-world assets",
    description:
      "Instant USDC liquidity for tokenized real-world assets, priced by risk. 5th place at Monad Blitz Mumbai V4.",
    tech: ["TypeScript", "Solidity"],
    githubUrl: "https://github.com/SatyamDev803/RedeemNow",
  },
  {
    title: "TalentAI",
    tagline: "AI recruitment platform",
    description:
      "Five FastAPI microservices with a LangGraph RAG pipeline over ChromaDB semantic matching, Ray scoring and an XGBoost ranking ensemble.",
    tech: ["FastAPI", "LangGraph", "ChromaDB", "Ray", "Redis", "XGBoost"],
    githubUrl: "https://github.com/SatyamDev803/TalentAI",
  },
  {
    title: "CryptexAI",
    tagline: "Cryptocurrency forecasting",
    description:
      "LSTM, GRU and an attention Transformer tuned with Optuna, served through FastAPI and a React dashboard.",
    tech: ["TensorFlow", "FastAPI", "React", "Optuna"],
    githubUrl: "https://github.com/SatyamDev803/CryptexAI",
  },
];

export const hackathons: Hackathon[] = [
  {
    event: "ETHGlobal Mumbai 2026",
    project: "Earlyout (team of three)",
    result: "Arc prize: Best DeFi / Onchain Finance App",
    url: "https://github.com/EarlyOut/earlyout",
  },
  {
    event: "Monad Blitz Mumbai V4",
    project: "RedeemNow",
    result: "5th place",
    url: "https://github.com/SatyamDev803/RedeemNow",
  },
  { event: "Monad Blitz Mumbai V2", project: "monad-id", result: "4th place" },
];

export const education = {
  degree: "B.Sc. Computer Science",
  school: "Guru Nanak Khalsa College (Autonomous), University of Mumbai",
  period: "Jun 2021 to May 2024",
  grade: "CGPI 8.78/10 (WES GPA 3.57/4.00)",
  // A-grade courses only. Never list Distributed Systems (not on the transcript)
  // or the C-grade courses (Operating Systems, Data Structures, Linear Algebra).
  coursework: [
    "Artificial Intelligence",
    "Data Science",
    "Algorithms",
    "Database Systems",
    "Computer Networks",
    "Cloud Computing",
    "Network Security",
    "Statistical Methods",
  ],
};

export const skillGroups: SkillGroup[] = [
  { name: "Languages", skills: ["Python", "TypeScript", "JavaScript", "Java", "SQL"] },
  {
    name: "AI/ML and LLM",
    skills: ["Gemini Live", "OpenAI API", "LangGraph/LangChain", "RAG", "Tool calling", "PyTorch", "TensorFlow/Keras", "scikit-learn", "Ray"],
  },
  {
    name: "Backend and Data",
    skills: ["FastAPI", "Django/DRF", "Next.js", "React", "PostgreSQL", "Redis", "ChromaDB", "SQLAlchemy", "pytest"],
  },
  {
    name: "Cloud and Infra",
    skills: ["AWS (EC2, Lambda, S3, RDS, SSM)", "Terraform", "Docker", "Nginx", "HashiCorp Vault", "GitHub Actions", "Linux"],
  },
  {
    name: "Real-time and Observability",
    skills: ["WebSockets", "Web Audio API / AudioWorklet", "FFmpeg", "Prometheus", "Grafana", "Loki", "PagerDuty"],
  },
];

export const links: Link[] = [
  { name: "GitHub", handle: "@SatyamDev803", url: "https://github.com/SatyamDev803" },
  { name: "LinkedIn", handle: "Satyam Sharma", url: "https://www.linkedin.com/in/satyam-sharma16/" },
];
