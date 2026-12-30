import type { Capability } from "./types";

export const site = {
  name: "John Dufresne",
  title: "Full stack developer",
  tagline:
    "I build web and mobile apps end to end, from the database schema to the last pixel, and I care most about the part people actually touch.",
  /** Shown under the hero buttons. Set to null to hide. */
  now: { label: "Software engineer at Letheia", detail: "building its in-app companion character system" } as
    | { label: string; detail: string }
    | null,
  location: "Hopewell Junction, New York",
  email: "jdufresne135@gmail.com",
  /** Set to null to hide your phone number from the site. */
  phone: "1 (845) 797-5694" as string | null,
  resume: "/JohnDufresneResume.pdf",
  photo: "/ProfileImage.jpg",
  links: {
    github: "https://github.com/jdufresne12",
    linkedin: "https://www.linkedin.com/in/john-dufresne-abb631264/",
  },
  education: {
    school: "University of Central Florida",
    degree: "B.S. Computer Science",
    graduated: "December 2024",
  },
  about: [
    "I'm a frontend-focused full stack developer with a Computer Science degree from the University of Central Florida. Most of my work lives in React, Next.js and React Native, but I'm just as comfortable designing the Postgres schema, writing the API and wiring up the deploy pipeline behind it.",
    "I like turning messy, manual workflows into tools people actually want to open, like the shop management system I built for an automotive garage, or the admin portal that replaced hand-edited sponsor content for Axis. At Letheia I work in Swift and SpriteKit, building its character system, which scratches the same itch as game development.",
    "My latest project is Procountable, an AI learning app I built and deployed on my own. It plans what to study each week, teaches it, and checks that it stuck.",
    "Outside of work, I'm usually tinkering around with cars, playing golf, or finding any excuse to be outdoors.",
  ],
} as const;

/** "What I do" — each item links to the projects that prove it. */
export const capabilities: Capability[] = [
  {
    title: "Frontend & mobile",
    body: "Responsive React and Next.js apps and cross-platform React Native clients, built from reusable components with state that stays predictable.",
    tools: ["React", "Next.js", "React Native", "TypeScript", "Tailwind CSS"],
    proof: ["procountable", "dirts-garage", "axis-sponsor-hub", "budget-buddy"],
  },
  {
    title: "Backend, data & AI",
    body: "REST APIs in Node and FastAPI, relational schemas in PostgreSQL, and auth that's done properly: JWT, OAuth, HTTP-only cookies. For AI features, background pipelines and schema-checked model output, with code making the final call.",
    tools: ["Node.js", "FastAPI", "PostgreSQL", "Drizzle ORM", "Vercel AI SDK", "AWS"],
    proof: ["procountable", "dirts-garage", "budget-buddy", "axis-sponsor-hub"],
  },
  {
    title: "DevOps & testing",
    body: "CI/CD with Jenkins and automated test suites with Jest and Appium, which cut post-release defects by 40% on the Army Reserve capstone. I also run Procountable in Docker on my own AWS server, with HTTPS, health checks and tested rollbacks.",
    tools: ["Jenkins", "Docker", "Jest", "Appium", "AWS", "Caddy"],
    proof: ["army-reserve-mercury", "procountable"],
  },
  {
    title: "Interactive & game systems",
    body: "Data-driven character rigs, layered rendering pipelines and runtime asset loading in SpriteKit, the kind of systems games are built on.",
    tools: ["Swift", "SpriteKit", "SwiftUI"],
    proof: ["letheia"],
  },
];