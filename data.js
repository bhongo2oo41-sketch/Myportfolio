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
    agents: { text: "agents", color: "violet", icon: "spark", href: "#/agents" },
    shipped: { text: "shipped", color: "orange", icon: "box", href: "#work" },
    say: { text: "say hello", color: "pink", icon: "smile", href: "mailto:" },
  },

  /* Projects. Each card is a little 3D scene drawn in CSS.
     device: laptop | monitor | phone | tv | kiosk
     screen: terminal | sky | chart | shop | app | shader | nodes | poster
     accent: any CSS colour (used for the device and screen)
     ratio:  card shape — e.g. "4/3", "1/1", "4/5", "5/6"
     image:  optional path to your own render/screenshot (replaces the scene) */
  projects: [
    {
      slug: "dev-toolkit",
      title: "My Dev Toolkit",
      summary: "A collection of scripts and AI prompts I use every day.",
      updated: "December 2026",
      read: "6 min read",
      device: "laptop",
      screen: "terminal",
      accent: "#2bb3a3",
      ratio: "4/3",
      link: "https://github.com/bhongo2oo41-sketch",
      body: [
        "Over the years I've collected a set of small tools that make day-to-day development faster: project scaffolds, git helpers, a few AI prompts for code review and writing tests.",
        "This project packages them into one installable toolkit, with docs and examples for each command.",
        "Write about the problem, what you built, and what you learned here.",
      ],
    },
    {
      slug: "watcher",
      title: "Uptime Watcher",
      summary: "A tiny monitor that pings my sites and blinks when one goes down.",
      updated: "November 2026",
      read: "4 min read",
      device: "tv",
      screen: "eye",
      accent: "#2a2e35",
      ratio: "4/5",
      link: "#",
      body: [
        "A small service that checks a list of URLs every minute and shows their status on an old-school screen.",
        "Built with Node.js, a cron job and a WebSocket feed to the dashboard.",
      ],
    },
    {
      slug: "sky",
      title: "Live Sky for Any City",
      summary: "A sky gradient that follows the real time of day.",
      updated: "October 2026",
      read: "5 min read",
      device: "monitor",
      screen: "sky",
      accent: "#3b4652",
      ratio: "1/1",
      link: "#",
      body: [
        "Pick a city and the background paints the sky as it looks there right now: dawn, noon, golden hour or night.",
        "Sun position is calculated in the browser; no API keys needed.",
      ],
    },
    {
      slug: "shader",
      title: "Mini Shader Playground",
      summary: "Write a few lines, watch colours flow.",
      updated: "September 2026",
      read: "7 min read",
      device: "kiosk",
      screen: "shader",
      accent: "#c9ced6",
      ratio: "6/5",
      link: "#",
      body: [
        "A playground for fragment shaders that runs in the browser with live reload.",
        "Includes presets, a colour picker and PNG export.",
      ],
    },
    {
      slug: "fit-app",
      title: "Level Up, a fitness app",
      summary: "Workouts that feel like a game.",
      updated: "August 2026",
      read: "9 min read",
      device: "phone",
      screen: "app",
      accent: "#4f46e5",
      ratio: "4/5",
      link: "#",
      body: [
        "A mobile app that turns workouts into quests, with XP, streaks and levels.",
        "React Native, a Node API and Postgres. Designed in Figma.",
      ],
    },
    {
      slug: "dashboard",
      title: "Pulse Analytics",
      summary: "A real-time dashboard for product metrics.",
      updated: "July 2026",
      read: "6 min read",
      device: "laptop",
      screen: "chart",
      accent: "#9aa3ad",
      ratio: "5/6",
      link: "#",
      body: [
        "Streams events over WebSockets and renders them without dropping frames.",
        "React, TypeScript, a canvas chart layer and TimescaleDB.",
      ],
    },
    {
      slug: "shop",
      title: "Spice Shop",
      summary: "An online store for a small family business.",
      updated: "June 2026",
      read: "5 min read",
      device: "laptop",
      screen: "shop",
      accent: "#d9d4cc",
      ratio: "4/5",
      link: "#",
      body: [
        "A fast storefront with product pages, a cart and Stripe checkout.",
        "Page loads went from six seconds to under two.",
      ],
    },
    {
      slug: "agents",
      title: "Agent Experiments",
      summary: "Small AI agents wired together to do real work.",
      updated: "May 2026",
      read: "8 min read",
      device: "monitor",
      screen: "nodes",
      accent: "#3b4652",
      ratio: "1/1",
      link: "#",
      body: [
        "Experiments chaining small AI agents: one researches, one drafts, one reviews.",
        "A node editor shows what each one is doing in real time.",
      ],
    },
    {
      slug: "game-db",
      title: "Game Item Database",
      summary: "Search and compare thousands of in-game items.",
      updated: "April 2026",
      read: "4 min read",
      device: "laptop",
      screen: "poster",
      accent: "#26282c",
      ratio: "1/1",
      link: "#",
      body: ["A fast, filterable database with shareable builds and side-by-side comparison."],
    },
  ],
};
