export type Project = {
  slug: string;
  name: string;
  category: 'Full-stack' | 'AI' | 'Web' | 'Systems';
  summary: string;
  detail: string;
  stack: string[];
  repo: string;
  live?: string;
  status: string;
};

export const projects: Project[] = [
  {
    slug: 'fieldwork',
    name: 'Fieldwork',
    category: 'Web',
    summary: 'Seven engineering paths built around hands-on practice.',
    detail: 'An AI-assisted learning program with browser experiments, offline labs, project rubrics and a private work journal.',
    stack: ['JavaScript', 'HTML', 'CSS', 'Python'],
    repo: 'https://github.com/Theciderr/get-a-tech-job',
    live: 'https://get-a-tech-job.vercel.app',
    status: 'Learning program pilot',
  },
  {
    slug: 'studio-akasa',
    name: 'Studio Akása',
    category: 'Web',
    summary: 'Explore a courtyard house in an interactive 3D model.',
    detail: 'A studio website demo with a courtyard-house model authored in Three.js. Rotate with drag, buttons or keyboard, switch material views and explore concept studies. The brief form downloads locally.',
    stack: ['Three.js', 'JavaScript', 'Vite', 'CSS'],
    repo: 'https://github.com/Theciderr/akasa-demo',
    live: 'https://akasa-demo-wheat.vercel.app',
    status: 'Interactive demo',
  },
  {
    slug: 'content-engine',
    name: 'Content Engine',
    category: 'AI',
    summary: 'Turn research into video briefs and review edits locally.',
    detail: 'A local workspace for research, drafts, claim review and video exports. Codex-assisted briefs feed an FFmpeg editing queue, with version-specific approval before export. Publishing remains manual.',
    stack: ['Node.js', 'JavaScript', 'Codex CLI', 'FFmpeg'],
    repo: 'https://github.com/Theciderr/content-engine',
    live: 'https://content-engine-three-drab.vercel.app',
    status: 'Local workspace',
  },
  {
    slug: 'splitpay',
    name: 'SplitPay',
    category: 'Full-stack',
    summary: 'Split a group bill and open a UPI app to pay.',
    detail: 'An Expo prototype with group and expense workflows backed by a NestJS API. It opens external UPI apps. The prototype cannot verify completed payments.',
    stack: ['React Native', 'Expo', 'NestJS', 'PostgreSQL', 'Prisma'],
    repo: 'https://github.com/Theciderr/splitpay',
    live: 'https://splitpay-mobile-app-eight.vercel.app',
    status: 'Portfolio prototype',
  },
  {
    slug: 'f1-analytics',
    name: 'F1 Analytics',
    category: 'Full-stack',
    summary: 'Compare driver telemetry and replay simulated races.',
    detail: 'Compare driver telemetry, explore standings and replay a simulated race feed. A Python API processes FastF1 session data and caches responses in Redis.',
    stack: ['React', 'FastAPI', 'FastF1', 'Redis', 'Recharts'],
    repo: 'https://github.com/Theciderr/F1-dashboard',
    status: 'Analytics prototype',
  },
  {
    slug: 'mission-control',
    name: 'Mission Control',
    category: 'Full-stack',
    summary: 'Track 16 weeks of AI engineering tasks and job applications.',
    detail: 'Daily tasks, a skills matrix and a job-application pipeline share a PostgreSQL-backed workspace. Built as a single-user planner with API routes and persistent progress.',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Docker'],
    repo: 'https://github.com/Theciderr/ai-engineer-roadmap',
    live: 'https://ai-engineer-roadmap-gilt-six.vercel.app',
    status: 'Single-user prototype',
  },
  {
    slug: 'smart-mcb-tester',
    name: 'Smart MCB Tester',
    category: 'Systems',
    summary: 'A simulated testing bench for circuit-breaker inspection.',
    detail: 'A hackathon dashboard for test configuration, current and temperature telemetry, trip detection and batch reports using simulated data.',
    stack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Recharts'],
    repo: 'https://github.com/Theciderr/MCB-TESTER-SIH',
    live: 'https://mcb-tester-sih.vercel.app',
    status: 'Hackathon simulation',
  },
  {
    slug: 'as-metal-fabricators',
    name: 'A.S Metal Fabricators',
    category: 'Web',
    summary: 'Search metalwork designs and draft a quote request.',
    detail: 'A fabrication website demo with collection filters, shareable design links and a quote builder that prepares a WhatsApp message. The visitor reviews the message before sending it.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    repo: 'https://github.com/Theciderr/as-metals-demo-',
    live: 'https://as-metals-demo-ry78.vercel.app',
    status: 'Website demo',
  },
  {
    slug: 'dynamic-pricing',
    name: 'Dynamic Pricing Token',
    category: 'Systems',
    summary: 'A small Solidity experiment in volume-based token pricing.',
    detail: 'A smart-contract learning project with buy and sell functions and a price that responds to traded volume.',
    stack: ['Solidity', 'Ethereum'],
    repo: 'https://github.com/Theciderr/dynamic_pricing',
    status: 'Learning experiment',
  },
];
