import { Project } from '../types';

export const PROJECTS: Project[] = [
  {
    link: "https://github.com/pritisingh-09",
    img: "/images/design-debt-radar.png",
    name: "Design Debt Radar (in progress)",
    excerpt: `An AI tool that compares Figma designs with live frontend code and flags design-token drift, missing UI states, accessibility issues and component mismatches. Findings are ranked by user impact and confidence.`,
    tools: "Figma · React · Storybook · AI"
  },
  {
    link: "https://github.com/pritisingh-09",
    img: "/images/campaign-copilot.png",
    name: "Campaign Copilot (in progress)",
    excerpt: `An AI preflight check for marketing campaigns. It flags missing information, conflicting dates, budget mismatches and tracking gaps before launch. Evaluated against 30 labeled test cases.`,
    tools: "AI · Rule-based checks · Figma"
  },
  {
    link: "https://workloom-psi.vercel.app/sayless/extension",
    img: "/images/sayless.png",
    name: "Workloom: SayLess (live)",
    excerpt: `AI communication copilot that turns scattered thoughts into clear, confident and context-aware professional messages.`,
    tools: "Next.js · React · AI"
  },
  {
    link: "https://workloom-psi.vercel.app/skillswap",
    img: "/images/skillswap.png",
    name: "Workloom: SkillSwap (live)",
    excerpt: `Skill discovery and exchange platform that matches people through intelligent matching and collaborative learning.`,
    tools: "Next.js · React · AI"
  },
  {
    link: "https://workloom-psi.vercel.app/simuser",
    img: "/images/simuser.png",
    name: "Workloom: SimUser (in build)",
    excerpt: `Explore how simulated AI personas might experience your product and uncover potential friction.`,
    tools: "Next.js · React · AI"
  },
  {
    link: "https://workloom-psi.vercel.app/brief-checker",
    img: "/images/briefcheck.png",
    name: "Workloom: BriefCheck (coming soon)",
    excerpt: `Finds gaps, ambiguity and missing details in project briefs before execution begins.`,
    tools: "Next.js · React · AI"
  },
  {
    link: "https://workloom-psi.vercel.app/allyroom",
    img: "/images/allyroom.png",
    name: "AllyRoom (coming soon)",
    excerpt: `A centralized platform to host campaigns, manage projects, share resources and build partnerships.`,
    tools: "Next.js · React"
  },
];
