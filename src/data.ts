import { CareerExperience, SkillItem } from "./types";

export const CV_SUMMARY = `Results-driven Senior Full Stack Web Developer with extensive experience designing, architecture-planning, and deploying scalable enterprise web applications. Expert across modern JavaScript ecosystems (React, Next.js, Node.js, Express, Fastify) and cloud infrastructure (AWS, Azure). Highly proficient in configuring custom, bare-metal environment setups from scratch on private hosting and Linux KVM/VPS. Proven track record of leading cross-functional engineering teams, establishing rigorous code review standards, and optimizing application performance. Adept at bridging technical execution with business strategy, maintaining a dual focus on seamless user experiences and robust backend systems. Highly adaptable and open to global relocation opportunities.`;

export const CAREER_EXPERIENCES: CareerExperience[] = [
  {
    id: "exp_1",
    role: "Remote Full Stack Developer & Deployment Specialist",
    company: "Silverhuset E.V. Holding AB",
    location: "Stockholm, Stockholm County (Remote)",
    period: "09/2022 - Present",
    highlights: [
      "Architect and maintain responsive, high-performance user interfaces utilizing React.js and Next.js, improving initial page load times and Core Web Vitals by 25%.",
      "Design, build, and secure a high-throughput Node.js network gateway to manage secure, optimized communication across platform APIs.",
      "Engineered a complete custom infrastructure setup from scratch on a Hostinger KVM VPS, successfully migrating all core services to the new private environment with minimal downtime.",
      "Own cloud infrastructure configuration and deployment workflows on Azure, implementing automated CI/CD pipelines that reduced deployment downtime and improved deployment speed by 70%.",
      "Champion Agile workflows and project tracking using Jira, Trello, and Confluence to ensure transparent documentation and high team execution velocity."
    ],
    metrics: [
      { label: "Core Web Vitals Improvement", value: "+25%", impact: "React & Next.js UI Optimizations" },
      { label: "Deployment Downtime Speed", value: "+70%", impact: "Automated Azure CI/CD Pipelines" },
      { label: "Infrastructure Cost Reduction", value: "35%", impact: "Migration to Hostinger KVM VPS" }
    ]
  },
  {
    id: "exp_2",
    role: "Remote Full Stack Developer & Supervisor",
    company: "Nation.dev",
    location: "Stockholm, Stockholm County (Remote)",
    period: "09/2022 - Present",
    highlights: [
      "Lead comprehensive code reviews for an engineering team, enforcing strict adherence to clean code architecture, design patterns, and best practices.",
      "Provide strategic technical guidance and mentorship to developers, successfully accelerating sprint delivery velocity by 20% and unblocking complex full-stack bottlenecks.",
      "Drive architectural decision-making for core platforms, ensuring scalable, high-performance, and maintainable solutions designed to handle high traffic volumes.",
      "Troubleshoot, debug, and optimize complex end-to-end systems, reducing critical production bugs across front-end and back-end environments.",
      "Collaborate closely with cross-functional product teams to consistently align technical execution with overarching business objectives."
    ],
    metrics: [
      { label: "Sprint Delivery Velocity", value: "+20%", impact: "Guidance & Mentorship" },
      { label: "Critical Production Bug Count", value: "-45%", impact: "Troubleshooting & Automated Testing" },
      { label: "Engineering Standards Review", value: "100%", impact: "Strict Clean Architecture Policies" }
    ]
  },
  {
    id: "exp_3",
    role: "Full Stack Developer & Team Lead",
    company: "Alt Commerce S.A.L.",
    location: "Antelias, Mount Lebanon Governorate",
    period: "09/2020 - 10/2022",
    highlights: [
      "Translated complex UI/UX designs into pixel-perfect, highly responsive websites, optimizing frontend delivery to achieve absolute cross-browser compatibility.",
      "Engineered high-performance RESTful APIs and leveraged Next.js Server-Side Rendering (SSR) and Client-Side Rendering (CSR) to maximize SEO and responsiveness.",
      "Owned end-to-end DevOps operations across AWS and private VPS hosting, implementing entire custom server environments from scratch and writing automated shell (SH) scripts and daemonized services that cut manual infrastructure management tasks by 30%.",
      "Led a dedicated development team through full software development lifecycles (SDLC) using Agile methodologies, maintaining a 95% on-time sprint completion rate.",
      "Architected enterprise e-commerce solutions utilizing Shopify and WordPress, maximizing platform security and application rendering performance.",
      "Designed highly reusable code libraries and component frameworks, shortening subsequent feature development cycles across projects."
    ],
    metrics: [
      { label: "On-Time Sprint Completion", value: "95%", impact: "Team Agile SDLC Lifecycles" },
      { label: "Manual DevOps Admin Time", value: "-30%", impact: "Automated SHELL scripts & Daemons" },
      { label: "E-Commerce Platform Security", value: "A+ Grade", impact: "Zero Breach Web Shell Configurations" }
    ]
  }
];

export const SKILLS_DATA: SkillItem[] = [
  // Primary Frontend Stack
  { name: "React (Hooks, Context, State)", category: "Frontend", level: 100, detail: "Primary frontend framework. Deep expertise in fine-tuning component lifecycle renderings, context systems, and modular custom hooks." },
  { name: "JavaScript / TypeScript", category: "Frontend", level: 98, detail: "ESNext capabilities, asynchronous patterns, absolute type-safety." },
  { name: "Vite Builder Tooling", category: "Frontend", level: 98, detail: "Preferred build speed engine. Custom bundle-splitting configs, HMR debugging, and zero-latency pipelines." },
  { name: "Tailwind CSS & Modern CSS", category: "Frontend", level: 95, detail: "Responsive utilities, beautiful grid systems, custom layout engines." },

  // Primary Backend Stack
  { name: "Node.js (Express & Fastify)", category: "Backend", level: 97, detail: "High-concurrency microservices, custom middleware & event loop routing." },
  { name: "RESTful Web APIs", category: "Backend", level: 97, detail: "Secure tokens, scalable schema formats, CORS, and endpoint optimization." },
  { name: "Next.js (SSR / ISR / CSR)", category: "Backend", level: 86, detail: "Framework familiarity, utilized optionally with primary preference for highly-customized React/Vite/Express setups." },

  // DevOps & Cloud Engineering
  { name: "Linux Bare-Metal, KVM & VPS", category: "DevOps & Cloud", level: 96, detail: "Nginx reverse proxy, Hostinger VPS environments, custom KVM hypervisor blocks, secure shell daemons." },
  { name: "Git & Version Control", category: "DevOps & Cloud", level: 96, detail: "Git-Flow architecture, upstream cherry-picks, strict conflict rebase strategies." },
  { name: "Shell Scripting (SH/Bash)", category: "DevOps & Cloud", level: 94, detail: "Custom automation daemons, cron utilities, service health scanners." },
  { name: "AWS Services", category: "DevOps & Cloud", level: 90, detail: "Scalable EC2 setups, Route53, secure S3 distribution assets." },
  { name: "Azure Services", category: "DevOps & Cloud", level: 88, detail: "Automated Azure pipelines, CI/CD automated deployment releases." },

  // Leadership & Process
  { name: "Engineering Leadership", category: "Management & Agile", level: 95, detail: "Mentorship, accelerating deliveries, leading thorough code audits & code quality standards." },
  { name: "Agile SDLC (Jira, Confluence)", category: "Management & Agile", level: 94, detail: "Transparent ticketing boards, scrum standups, comprehensive sprint retros." },

  // Secondary Technologies
  { name: "HTML5 / Canvas", category: "Frontend", level: 94, detail: "Semantic page DOM markup, robust SVG integrations, graphics overlays." },
  { name: "Shopify & WordPress Engine", category: "Backend", level: 85, detail: "Theme architecture, custom plugins, secure webhook listeners." }
];

export const EDUCATION_DATA = [
  {
    degree: "Computer Science (British Degree)",
    school: "Arab Open University / The Open University",
    location: "Antelias, Mount Lebanon Governorate",
    period: "Received 06/2023",
    detail: "Received prestigious dual British diploma accredited by The Open University, UK. Focus on Software Architecture, Data Structures, and Database Formulations."
  },
  {
    degree: "General Sciences",
    school: "N.D. Du Mont Carmel",
    location: "Fanar, Mount Lebanon Governorate",
    period: "Completed 06/2019",
    detail: "Advanced concentrations in Physics, Calculus, and Computer Mechanics."
  }
];
