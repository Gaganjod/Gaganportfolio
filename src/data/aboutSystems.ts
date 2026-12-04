export interface InfraTierSpec {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  stack: readonly string[];
  role: string;
  boundary: string;
  surface: "obsidian" | "titanium" | "ivory" | "cobalt";
}

export interface CicdStageSpec {
  id: string;
  step: string;
  label: string;
  tool: string;
  action: string;
  detail: string;
}

export const INFRA_TIERS: readonly InfraTierSpec[] = [
  {
    id: "edge",
    index: "L1",
    title: "EDGE & PROXY LAYER",
    subtitle: "Nginx Reverse Proxy · Next.js 15 SSR",
    stack: ["Nginx", "Next.js 15", "React.js", "Tailwind"],
    role: "Routes client traffic through Nginx TLS termination into SSR & App Router pages.",
    boundary: "HTTPS INGRESS → APP ROUTER",
    surface: "ivory",
  },
  {
    id: "api",
    index: "L2",
    title: "API & REAL-TIME MESH",
    subtitle: "Node.js · Express · JWT · Socket.io",
    stack: ["Node.js", "Express.js", "JWT", "Socket.io"],
    role: "Executes geospatial REST endpoints, bcrypt/JWT auth guards, and live dispatch events.",
    boundary: "REST + WEBSOCKETS → AUTH",
    surface: "titanium",
  },
  {
    id: "data",
    index: "L3",
    title: "DUAL DATA PERSISTENCE",
    subtitle: "MongoDB Documents · MySQL Relational",
    stack: ["MongoDB", "Mongoose", "MySQL", "SQL"],
    role: "Persists healthcare dispatch records, patient workflows, and structured relational schemas.",
    boundary: "NOSQL + RELATIONAL STORE",
    surface: "obsidian",
  },
  {
    id: "cloud",
    index: "L4",
    title: "CLOUD & OBSERVABILITY",
    subtitle: "AWS EC2 · Docker Compose · Nagios",
    stack: ["AWS EC2", "Docker", "Terraform", "Nagios"],
    role: "Runs containerized multi-service builds provisioned by Terraform/Ansible and monitored by Nagios.",
    boundary: "CONTAINERS → HEALTH PROBES",
    surface: "cobalt",
  },
] as const;

export const CICD_STAGES: readonly CicdStageSpec[] = [
  {
    id: "source",
    step: "01",
    label: "GIT PUSH",
    tool: "Git / GitHub",
    action: "Branch merge to main triggers automated pipeline",
    detail:
      "Clean, version-controlled commits across frontend, API, and infrastructure manifests kick off CI.",
  },
  {
    id: "ci",
    step: "02",
    label: "CI BUILD",
    tool: "GitHub Actions",
    action: "Type-check, lint & production bundle verification",
    detail:
      "Automated GitHub Actions workflow validates Next.js 15, TypeScript, and service dependencies.",
  },
  {
    id: "container",
    step: "03",
    label: "CONTAINER",
    tool: "Docker Compose",
    action: "Multi-container app & proxy images packaged",
    detail:
      "Docker & Docker Compose standardize Node.js, Next.js, and Nginx runtime environments.",
  },
  {
    id: "provision",
    step: "04",
    label: "IAC DEPLOY",
    tool: "Terraform + Ansible",
    action: "AWS EC2 infrastructure & Nginx proxy configured",
    detail:
      "Terraform provisions EC2 compute while Ansible automates server setup, Nginx routing, and deployment.",
  },
  {
    id: "observe",
    step: "05",
    label: "MONITOR",
    tool: "Nagios",
    action: "Continuous service uptime & health verification",
    detail:
      "Nagios monitors AWS EC2 host health, Nginx reverse proxy availability, and container endpoints.",
  },
] as const;
