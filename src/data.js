export const profile = {
  name: "Siddharth Chopra",
  shortName: "Siddharth",
  role: "Senior Software Engineer",
  company: "Atlassian",
  location: "Haryana / Delhi NCR, India",
  headline: "Building AI-powered systems & conversational experiences at scale.",
  summary:
    "Senior Software Engineer at Atlassian with 7+ years of experience across Atlassian and SAP Labs India. Currently leading the design to consume millions of Jira Service Management events and power AI-driven issue resolution—with deep experience across LLMs, chat platforms, rich-text editors, and enterprise cloud deployments.",
  linkedin: "https://www.linkedin.com/in/sid-2d/",
  github: "https://github.com/Sid-2D",
};

export const experiences = [
  {
    company: "Atlassian",
    totalDuration: "4 yrs 3 mos",
    roles: [
      {
        title: "Senior Software Engineer",
        period: "Mar 2026 – Present",
        location: "Haryana, India",
        highlights: [
          "Integrating Jira Service Management (JSM) with AI agents to help teams resolve issues faster than ever.",
          "Leading the architecture and design to consume millions of JSM events and route relevant context to the AI layer.",
        ],
      },
      {
        title: "Software Engineer",
        period: "Sep 2022 – Mar 2026",
        location: "Delhi, India",
        highlights: [
          "Powered conversational chat experiences for Jira Service Management across Slack, MS Teams, Portal, Help Center, Widget, and Email (Virtual Service Agent / Assist), driving a 50% increase in resolution rate and 40% CSAT improvement.",
          "Applied AI, LLMs, RAG, and clarifying questions across 20+ languages to deliver smart help at global enterprise scale.",
          "Collaborated with the Confluence team on frontend rich-text editing, the Atlassian Document Format (ADF) layer, and LLM-powered AI autocompletes for millions of active Confluence users.",
        ],
      },
    ],
  },
  {
    company: "SAP Labs India",
    totalDuration: "3 yrs 9 mos",
    roles: [
      {
        title: "Associate Developer",
        period: "Mar 2020 – Apr 2022",
        location: "Bengaluru, India",
        highlights: [
          "Built SAP Central Business Configuration (CBC), the unified deployment hub for S/4HANA Cloud, SuccessFactors, and Ariba.",
          "Joined shortly after inception and scaled backend, frontend, and database components to support Fortune 500 deployments.",
        ],
      },
      {
        title: "Scholar",
        period: "Aug 2018 – Mar 2020",
        location: "Bengaluru, India",
        highlights: [
          "Full-stack developer on SAP Conversational AI (formerly Recast.AI), joining at its inception at SAP.",
          "Contributed to core product design and development of the enterprise chatbot platform used by Fortune 500 companies.",
        ],
      },
      {
        title: "Fellowship — SAP Germany",
        period: "Jun 2019 – Jul 2019",
        location: "Germany",
        highlights: [
          "Won 1st prize at SAP Innovision 2k19 for integrating a conversational chatbot with a process bot (RPA).",
          "Awarded a fellowship in Germany to showcase the solution to senior SAP leadership.",
        ],
      },
    ],
  },
];

export const projects = [
  {
    name: "Request Resolver (JSM)",
    company: "Atlassian",
    tag: "Millions of Events",
    quote:
      "AI-powered agent in JSM (formerly Rovo Service) powered by an event-driven architecture consuming millions of JSM events and Teamwork Graph context—automating resolution plans across Standard, Premium, and Enterprise tiers (~13% faster resolution speeds).",
    link: "https://support.atlassian.com/jira-service-management-cloud/docs/explore-request-resolvers-capabilities/",
    linkLabel: "Atlassian Docs",
  },
  {
    name: "Virtual Service Agent & Assist (JSM)",
    company: "Atlassian",
    tag: "50% Resolution Lift · 20+ Languages",
    quote:
      "Unified AI conversational support across 6 channels (Slack, MS Teams, Help Center, Portal, Widget, Email) and 20+ languages—delivering a 50% increase in resolution rate and 40% CSAT improvement via RAG, hybrid search, and real-time streaming.",
    link: "https://www.atlassian.com/blog/how-we-build/automating-customer-support-with-jsm-virtual-agent",
    linkLabel: "Atlassian Engineering Blog",
  },
  {
    name: "Confluence Frontend & ADF Layer",
    company: "Atlassian · Confluence",
    tag: "250k Users/Site · 300k+ Customers",
    quote:
      "Worked on Confluence Cloud's frontend rich-text editor, the Atlassian Document Format (ADF) layer, and LLM-powered AI autocompletes—serving millions of active users across 300,000+ customers and sites scaling up to 250,000 users.",
    link: "https://developer.atlassian.com/cloud/jira/platform/apis/document/version-the-document/",
    linkLabel: "Atlassian ADF Docs",
  },
  {
    name: "SAP Conversational AI (CAI)",
    company: "SAP Labs India",
    tag: "Fortune 500 Scale",
    quote:
      "Enterprise end-to-end chatbot platform (formerly Recast.AI) for training, building, and deploying conversational AI assistants—built from inception at SAP for Fortune 500 companies.",
    link: "https://help.sap.com/viewer/product/SAP_CONVERSATIONAL_AI/latest/en-US",
    linkLabel: "SAP Help Portal",
  },
  {
    name: "Central Business Configuration",
    company: "SAP Labs India",
    tag: "Enterprise Cloud",
    quote:
      "SAP's One Configuration platform for centralized deployment of S/4HANA Cloud, SuccessFactors, and Ariba—built from inception to Fortune 500 enterprise scale.",
    link: "https://blogs.sap.com/2020/11/06/sap-central-business-configuration-collection/",
    linkLabel: "SAP Blog",
  },
  {
    name: "Outcome — IPU Results",
    company: "Open Source · Founder",
    tag: "400k+ Views",
    quote:
      "Ad-free, open-source single-page web app parsing IP University PDFs to display college/university rankings and downloadable reports—reaching ~400,000 organic page views.",
    link: "https://github.com/Sid-2D/Outcome-IPU",
    linkLabel: "GitHub Repo",
  },
];

export const apps = [
  {
    name: "GhostDrop",
    kind: "Web App",
    image: "./apps/ghostdrop.jpg",
    imageAlt: "GhostDrop home screen with a drop area for files and a box to enter a code",
    description:
      "Send files straight from one device to another with a link or a short code. No accounts, nothing uploaded to a server, and interrupted transfers pick up where they stopped.",
    tech: ["WebRTC", "Peer-to-peer", "WebSockets"],
    link: "https://ghostdrop.sidplay.dev/",
    linkLabel: "Open GhostDrop",
  },
  {
    name: "Upwell",
    kind: "Game",
    image: "./apps/upwell.jpg",
    imageAlt: "Upwell gameplay: a small glowing creature climbing a dark well between green anchors",
    description:
      "A one-finger climbing game. Drag back and let go to fling yourself up the well, chain bounces to build your multiplier, and stay ahead of the Murk rising below.",
    tech: ["JavaScript", "HTML Canvas"],
    link: "https://upwell.sidplay.dev/",
    linkLabel: "Play Upwell",
    github: "https://github.com/Sid-2D/upwell",
  },
  {
    name: "Lord of the Physics",
    kind: "Game",
    image: "./apps/lord-of-the-physics.jpg",
    imageAlt: "Lord of the Physics menu with a pendulum, a spring, a Newton's cradle and a crate on a ramp",
    description:
      "A puzzle game where you bend gravity, friction and bounce to solve each level. First built in 2016, now redesigned with 25 levels, interactive lessons and a sandbox.",
    tech: ["TypeScript", "Phaser", "Box2D"],
    link: "https://loftp.sidplay.dev/",
    linkLabel: "Play Lord of the Physics",
    github: "https://github.com/Sid-2D/LordOfThePhysics",
  },
];

export const community = [
  {
    title: "Redefining System of Work with AI, Chaos Engineering & Hero Agents",
    event: "Atlassian Community Faridabad",
    description:
      "Co-presented with Ishan Arora (JSM team at Atlassian) to 200+ community members, sharing a first hands-on look at upcoming Hero Agents in Jira Service Management and how AI agents transform service workflows.",
    link: "https://ace.atlassian.com/events/details/atlassian-faridabad-presents-redefining-system-of-work-with-ai-chaos-engineering-and-hero-agents/",
    linkLabel: "View Event",
  },
];

export const skills = [
  "AI & LLMs",
  "Event-Driven Architecture",
  "Java & Spring Boot",
  "JavaScript / TypeScript",
  "React.js",
  "Node.js",
  "SQL & MongoDB",
  "Docker",
  "Microservices",
  "Conversational AI",
];

export const awards = [
  {
    quote: "1st Prize — Chatbot + RPA Integration",
    image: "./InnoVision.png",
    name: "SAP Innovision 2k19",
    description: "Won a fellowship to Germany to showcase to senior SAP leadership",
  },
  {
    quote: "Team Player",
    image: "./Team.png",
    name: "Quarterly Award @ SAP",
    description: "Recognized for execution and getting things done",
  },
  {
    quote: "I can reverse a linked list!",
    image: "./AlgoExpert.png",
    name: "AlgoExpert",
    description: "Solved over 100 algorithmic problems",
  },
];

export const education = [
  {
    institution: "Birla Institute of Technology and Science (BITS), Pilani",
    degree: "Master of Technology (M.Tech), Software Engineering",
    period: "2018 – 2020",
    note: "Sponsored by SAP",
  },
  {
    institution: "Netaji Subhas University of Technology, East Campus",
    degree: "B.Tech, Computer Science and Engineering",
    period: "2014 – 2018",
    note: "Formerly Ambedkar Institute of Advanced Communication Technologies and Research",
  },
];
