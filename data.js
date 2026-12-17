/* ==========================================================================
   PORTFOLIO CONTENT — edit this file only.
   ========================================================================== */
window.PROFILE = {
  name: "Bhongo Mdashe",
  firstName: "Bhongo", // shown as "Hi, I'm …"
  role: "AI Engineer",
  email: "bhongo2oo41@gmail.com",

  socials: {
    linkedin: "https://www.linkedin.com/in/bhongo-mdashe-515024259/",
    github: "https://github.com/bhongo2oo41-sketch",
    x: "",
  },

  /* Bio paragraphs. {{key}} inserts a coloured highlight from `highlights`. */
  bio: [
    "Listen, design, build, launch. {{loop}}. I'm an AI engineer who builds websites that help {{biz}} grow online.",
    "I'm endlessly curious about {{ai}}: {{agents}} that get real work done, and the engineering behind them.",
    "See what I've {{shipped}}, {{say}}, or find me on {{socials}}",
  ],
  highlights: {
    loop: { text: "Repeat", color: "gold", icon: "loop" },
    biz: { text: "small businesses", color: "teal", icon: "store", href: "#work" },
    ai: { text: "AI", color: "green", icon: "sparkle", href: "#work" },
    agents: { text: "agents", color: "violet", icon: "spark", href: "#/capefix-ai-assistant" },
    shipped: { text: "shipped", color: "orange", icon: "box", href: "#work" },
    say: { text: "say hello", color: "pink", icon: "smile", href: "mailto:" },
  },

  /* Projects. Each card is a little 3D scene drawn in CSS.
     device: laptop | monitor | phone | tv | kiosk
     screen: chat | docs | chart | terminal | sky | shop | app | shader | nodes | poster | eye
     accent: any CSS colour (used for the device)
     ratio:  card shape, e.g. "4/3", "1/1", "3/4"
     link / repo: optional URLs (shown on the project page when set)
     image:  optional path to your own screenshot/render (replaces the scene) */
  projects: [
    {
      slug: "capefix-ai-assistant",
      number: "01",
      title: "CapeFix AI Assistant",
      tags: ["AI Engineering", "Full-stack Development"],
      summary: "An AI assistant that answers customer enquiries, captures leads and books appointments for small businesses.",
      problem:
        "Small businesses often struggle to manage customer enquiries, respond to repetitive questions and keep track of potential customers, resulting in missed business opportunities.",
      solution:
        "An AI-powered business assistant that handles customer enquiries, understands their needs, automatically captures leads and manages appointment requests. A centralised dashboard lets business owners monitor enquiries, bookings and customer interactions.",
      skills: ["Python", "FastAPI", "React", "TypeScript", "PostgreSQL", "OpenAI API & LLM integration", "Retrieval-Augmented Generation (RAG)", "AI agents & function calling", "REST APIs"],
      device: "laptop",
      screen: "chat",
      accent: "#2bb3a3",
      ratio: "4/5",
      link: "",
      repo: "https://github.com/bhongo2oo41-sketch/CapeFix-AI-Assistant",
    },
    {
      slug: "ai-personal-finance-analyst",
      number: "02",
      title: "AI Personal Finance Analyst",
      tags: ["AI Engineering", "Data Science"],
      summary: "Tracks income, expenses and debt, and uses AI to turn spending patterns into personal insights.",
      problem:
        "Individuals often struggle to understand their spending habits, manage debt and make informed financial decisions because their financial information is scattered across different platforms.",
      solution:
        "An intelligent financial management application that tracks income, expenses and debt while using AI to analyse spending patterns, identify trends and generate personalised financial insights. Interactive dashboards help users understand their financial position and make better budgeting decisions.",
      skills: ["Python", "React", "TypeScript", "SQL & database management", "Machine learning", "Data analysis & visualisation", "Predictive analytics", "LLM integration"],
      device: "monitor",
      screen: "chart",
      kpis: [["Income", "R24.5k"], ["Spent", "R17.9k"], ["Debt", "−12%"]],
      accent: "#3b4652",
      ratio: "8/5",
      link: "",
      repo: "https://github.com/bhongo2oo41-sketch/AI-Personal-Finance-Analyst",
    },
    {
      slug: "ai-document-intelligence",
      number: "03",
      title: "AI Document Intelligence System",
      tags: ["AI Engineering", "NLP"],
      summary: "Upload a document, ask it questions, and get answers grounded in its contents.",
      problem:
        "Individuals and organisations often spend significant time manually searching through lengthy documents to find specific information, understand content and extract relevant insights.",
      solution:
        "An AI-powered document assistant that lets users upload documents and ask questions about their contents. Using document processing, embeddings and Retrieval-Augmented Generation (RAG), the system retrieves relevant information and generates contextual answers based on the uploaded documents.",
      skills: ["Python", "FastAPI", "React", "TypeScript", "Large Language Models (LLMs)", "Natural Language Processing (NLP)", "Embeddings & vector databases", "Retrieval-Augmented Generation (RAG)", "Document processing"],
      device: "monitor",
      screen: "docs",
      accent: "#3b4652",
      ratio: "8/5",
      link: "",
      repo: "https://github.com/bhongo2oo41-sketch/AI-Document-Intelligence-System",
    },
  ],
};
