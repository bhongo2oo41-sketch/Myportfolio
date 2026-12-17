/* ==========================================================================
   PORTFOLIO CONTENT — edit this file only.
   Everything on the page is rendered from this object.
   ========================================================================== */
window.PROFILE = {
  name: "Your Name",
  initials: "YN",
  pronouns: "", // e.g. "she/her" — leave empty to hide
  headline: "Full-Stack Developer · I build fast, delightful products for the web",
  location: "Johannesburg, South Africa",
  email: "hello@example.com",
  resume: "resume.pdf", // put your CV in the repo root with this name
  avatar: "", // path/URL to a photo; empty = generated initials avatar
  cover: "", // path/URL to a banner image; empty = generated banner
  company: "Freelance",
  school: "University of Somewhere",

  links: {
    github: "https://github.com/bhongo2oo41-sketch",
    linkedin: "https://www.linkedin.com/in/your-handle",
    website: "https://bhongo2oo41-sketch.github.io/Myportfolio",
    x: "",
  },

  openTo: {
    title: "Open to work",
    roles: ["Full-Stack Developer", "Frontend Engineer", "Freelance projects"],
    detail: "Remote or hybrid · Available from January 2027",
  },

  stats: { views: 1284, impressions: 9420, connections: "500+" },

  about:
    "I'm a developer who cares about the details: the 60fps scroll, the accessible form, the API that's a joy to call. " +
    "Over the last few years I've shipped dashboards, e-commerce storefronts and internal tools with React, Node and Postgres.\n\n" +
    "I like owning features end to end — from the first Figma frame to the database migration to the deploy pipeline. " +
    "Right now I'm exploring edge rendering, design systems and AI-assisted UX.\n\n" +
    "Outside of code: photography, long runs and far too much coffee.",

  topSkills: ["TypeScript", "React", "Node.js", "PostgreSQL", "UI Engineering"],

  /* Featured: pinned items shown as cards in a horizontal carousel */
  featured: [
    { kind: "Project", title: "Pulse Analytics", desc: "Real-time product analytics dashboard.", link: "#post-1", hue: 212 },
    { kind: "Link", title: "My GitHub", desc: "Open-source work and experiments.", link: "https://github.com/bhongo2oo41-sketch", hue: 265 },
    { kind: "Article", title: "Shipping a design system in 6 weeks", desc: "What I learned building UI primitives.", link: "#post-3", hue: 160 },
    { kind: "Project", title: "Shopfront", desc: "Headless storefront with 98 Lighthouse.", link: "#post-2", hue: 25 },
  ],

  /* Activity: projects presented as feed posts */
  posts: [
    {
      id: "post-1",
      time: "2w",
      title: "Pulse Analytics",
      body:
        "Just shipped Pulse 🚀 — a real-time analytics dashboard that streams 50k events/min over WebSockets and renders them without dropping frames.\n\n" +
        "Highlights: virtualized tables, a custom canvas chart layer and a Postgres + TimescaleDB backend.",
      tags: ["React", "TypeScript", "WebSockets", "TimescaleDB"],
      live: "#",
      repo: "https://github.com/bhongo2oo41-sketch",
      hue: 212,
      likes: 128,
      comments: 14,
      reposts: 6,
    },
    {
      id: "post-2",
      time: "1mo",
      title: "Shopfront — headless e-commerce",
      body:
        "Rebuilt a client's storefront as a headless Next.js app. Time-to-interactive dropped from 6.1s to 1.4s and conversion went up 18%.\n\n" +
        "Edge-cached product pages, optimistic cart and Stripe checkout.",
      tags: ["Next.js", "Stripe", "Edge", "Tailwind"],
      live: "#",
      repo: "https://github.com/bhongo2oo41-sketch",
      hue: 25,
      likes: 94,
      comments: 9,
      reposts: 3,
    },
    {
      id: "post-3",
      time: "3mo",
      title: "Atlas UI — a design system",
      body:
        "Wrote up how we went from 14 button variants to one accessible component library used across 4 products. " +
        "Tokens, Storybook, visual regression tests and a lot of conversations with designers.",
      tags: ["Design Systems", "Storybook", "a11y"],
      live: "#",
      repo: "https://github.com/bhongo2oo41-sketch",
      hue: 160,
      likes: 211,
      comments: 31,
      reposts: 17,
    },
  ],

  experience: [
    {
      role: "Full-Stack Developer",
      company: "Freelance",
      type: "Self-employed",
      start: "Jan 2024",
      end: "Present",
      location: "Remote",
      bullets: [
        "Delivered 12+ web apps for startups and agencies, from MVP to production.",
        "Set up CI/CD, observability and automated testing for every client project.",
      ],
      skills: ["React", "Node.js", "PostgreSQL", "AWS"],
    },
    {
      role: "Frontend Engineer",
      company: "Acme Labs",
      type: "Full-time",
      start: "Mar 2022",
      end: "Dec 2023",
      location: "Cape Town · Hybrid",
      bullets: [
        "Led the migration of a 200k-line app from JavaScript to TypeScript.",
        "Built the company design system, cutting UI development time by ~30%.",
      ],
      skills: ["TypeScript", "React", "Storybook"],
    },
    {
      role: "Junior Web Developer",
      company: "Studio North",
      type: "Full-time",
      start: "Jun 2020",
      end: "Feb 2022",
      location: "Johannesburg",
      bullets: ["Built marketing sites and CMS integrations for 20+ brands."],
      skills: ["JavaScript", "WordPress", "SCSS"],
    },
  ],

  education: [
    {
      school: "University of Somewhere",
      degree: "BSc Computer Science",
      start: "2017",
      end: "2020",
      detail: "Graduated with distinction · Final project: a collaborative code editor",
    },
  ],

  certifications: [
    { name: "AWS Certified Developer – Associate", issuer: "Amazon Web Services", date: "2025" },
    { name: "Meta Front-End Developer", issuer: "Coursera", date: "2023" },
  ],

  skills: [
    { name: "TypeScript", endorsements: 42 },
    { name: "React", endorsements: 51 },
    { name: "Node.js", endorsements: 33 },
    { name: "PostgreSQL", endorsements: 21 },
    { name: "Next.js", endorsements: 27 },
    { name: "UI/UX Design", endorsements: 18 },
    { name: "AWS", endorsements: 15 },
    { name: "Testing (Jest, Playwright)", endorsements: 12 },
  ],

  recommendations: [
    {
      name: "Jordan Smith",
      title: "Engineering Manager at Acme Labs",
      relation: "Managed directly",
      text:
        "One of the most thoughtful engineers I've worked with. They took our messy front end and turned it into a system the whole team loves to work in.",
    },
    {
      name: "Priya Patel",
      title: "Founder, Brightside",
      relation: "Client",
      text: "Delivered our MVP two weeks early, communicated clearly the entire way and sweated every detail. We'll be working together again.",
    },
  ],

  stack: [
    { name: "React", note: "UI library" },
    { name: "TypeScript", note: "Language" },
    { name: "Node.js", note: "Runtime" },
    { name: "PostgreSQL", note: "Database" },
    { name: "Figma", note: "Design" },
  ],
};
