import { PersonalInfo, SkillsConfig, SocialLink, SiteMetadata } from '../types';

/**
 * PORTFOLIO CONFIGURATION FILE
 * Edit this file to customize your portfolio with your own information.
 */

export const PERSONAL_INFO: PersonalInfo = {
  name: "Priti Singh",
  title: "AI Product Manager",
  bio: `I'm an AI product manager who turns messy business problems into clear product workflows. Right now I'm a Product Associate at DeltaX, working across hyperlocal commerce, fintech, and enterprise AI products. Before that, I designed ad-tech product workflows and Figma prototypes, analyzed user sessions in Microsoft Clarity to find usability gaps, and built client-facing demos. I'm also building my own AI products, including Design Debt Radar and Campaign Copilot, and the Workloom suite. Because I trained as an engineer (B.E. in AI and Machine Learning, CGPA 9.01), I can work closely with developers, prototype ideas quickly, and make sure what ships solves a real user problem.`,
  location: "Bengaluru, India",
  email: "pritisingh0904@gmail.com",
  website: "https://github.com/pritisingh-09",
};

export const SKILLS: SkillsConfig = {
  technical: [
    "SQL",
    "Python",
    "LLMs",
    "AI agents",
    "Prompt engineering",
    "Figma",
    "Microsoft Clarity",
    "Power BI",
    "GitHub",
  ],
  interests: [
    "A/B testing",
    "Product roadmapping",
    "Wireframing",
    "Prototyping",
    "User journey mapping",
    "Requirement analysis",
  ],
  categories: {
    "Product": ["A/B testing", "Product roadmapping", "Wireframing", "Prototyping", "User journey mapping", "Requirement analysis"],
    "Technical & AI": ["SQL", "Python", "LLMs", "AI agents", "Prompt engineering"],
    "Tools": ["Figma", "Microsoft Clarity", "Power BI", "GitHub", "Google Analytics", "Excel"],
    "Soft Skills": ["Analytical thinking", "Cross-functional collaboration", "Problem-solving", "Adaptability"],
  },
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    platform: "GitHub",
    url: "https://github.com/pritisingh-09",
    icon: "/images/github-icon.png",
    label: "GitHub - Explore my projects and code",
  },
  {
    platform: "LinkedIn",
    url: "https://www.linkedin.com/in/priti-singh09/",
    icon: "/images/linkedIn-icon.png",
    label: "LinkedIn - Connect and share experiences",
  },
  {
    platform: "Email",
    url: "mailto:pritisingh0904@gmail.com",
    icon: "/images/gmail-icon.png",
    label: "Email - Get in touch",
  },
];

export const SITE_METADATA: SiteMetadata = {
  title: "Priti Singh | AI Product Manager",
  description: "Portfolio of Priti Singh, AI product manager building ad-tech, fintech and AI workflow products",
  keywords: [
    "portfolio",
    "AI product manager",
    "product management",
    "ad-tech",
    "product design",
    "user research",
  ],
  author: "Priti Singh",
  siteUrl: "https://pritisingh-portfolio.vercel.app",
  ogImage: "/images/og-image.png",
};

export const SEARCH_OPTIONS = [
  { name: "everything about you", value: "all" },
  { name: "about", value: "about" },
  { name: "works", value: "works" },
  { name: "writing", value: "writing" },
  { name: "images", value: "images" },
  { name: "social", value: "social" },
];

export const NAVIGATION_SECTIONS = {
  ALL: 'all',
  ABOUT: 'about',
  WORKS: 'works',
  PROJECTS: 'projects',
  WRITING: 'writing',
  BLOG: 'blog',
  IMAGES: 'images',
  SOCIAL: 'social',
} as const;
