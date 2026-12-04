export type TokenKind =
  | "keyword"
  | "type"
  | "fn"
  | "string"
  | "number"
  | "comment"
  | "operator"
  | "plain";

export interface CodeToken {
  text: string;
  kind: TokenKind;
}

export type CodeLine = readonly CodeToken[];

export interface ExecutionLogLine {
  badge: string;
  text: string;
  accent?: boolean;
}

export interface WorkbenchMetric {
  label: string;
  value: string;
  meta: string;
}

export interface EngineeringModule {
  id: "cpp" | "fullstack" | "devops";
  index: string;
  tabLabel: string;
  filePath: string;
  languageBadge: string;
  runtimeChip: string;
  command: string;
  activeLine: number;
  lines: readonly CodeLine[];
  logs: readonly ExecutionLogLine[];
  metrics: readonly [WorkbenchMetric, WorkbenchMetric];
}

const t = (text: string, kind: TokenKind = "plain"): CodeToken => ({ text, kind });

export const ENGINEERING_MODULES: readonly EngineeringModule[] = [
  {
    id: "cpp",
    index: "01",
    tabLabel: "C++ / DSA",
    filePath: "src/engine/dispatch_graph.cpp",
    languageBadge: "C++20",
    runtimeChip: "5★ HACKERRANK · 200+ DSA",
    command: "g++ -std=c++20 -O3 dispatch_graph.cpp && ./route",
    activeLine: 9,
    lines: [
      [t("// Geospatial Shortest-Path Unit Router", "comment")],
      [t("template", "keyword"), t(" <", "operator"), t("typename", "keyword"), t(" Node", "type"), t(" = ", "operator"), t("int", "type"), t(">", "operator")],
      [t("[[nodiscard]]", "comment"), t(" ", "plain"), t("auto", "keyword"), t(" ", "plain"), t("route_nearest", "fn"), t("(", "operator"), t("const", "keyword"), t(" Graph& g, Node src)", "plain")],
      [t("{", "operator")],
      [t("  std::priority_queue<Hop, Vec, std::greater<>> pq;", "plain")],
      [t("  pq.emplace(", "plain"), t("0.0", "number"), t(", src); ", "plain"), t("// O((V + E) log V)", "comment")],
      [t("  while", "keyword"), t(" (!pq.empty()) {", "operator")],
      [t("    auto", "keyword"), t(" [km, u] = pq.top(); pq.pop();", "plain")],
      [t("    if", "keyword"), t(" (g.is_trauma_hub(u)) ", "plain"), t("return", "keyword"), t(" {u, km};", "plain")],
      [t("    relax_edges(g, u, km, pq);", "plain")],
      [t("  }", "operator")],
      [t("  return", "keyword"), t(" DispatchPlan::", "type"), t("fallback", "fn"), t("();", "operator")],
      [t("}", "operator")],
    ],
    logs: [
      { badge: "BUILD", text: "g++ -std=c++20 -O3 · 0 warnings · binary ready" },
      { badge: "0.42ms", text: "Trauma Hub #04 matched · 1.8 km shortest path", accent: true },
      { badge: "PASS", text: "200+ DSA benchmarks & 5★ HackerRank C++ verified" },
    ],
    metrics: [
      { label: "COMPLEXITY", value: "O((V+E) log V)", meta: "0.42 MS AVG" },
      { label: "DSA RECORD", value: "200+ SOLVED", meta: "5★ C++ · LEETCODE" },
    ],
  },
  {
    id: "fullstack",
    index: "02",
    tabLabel: "FULL-STACK",
    filePath: "app/api/dispatch/route.ts",
    languageBadge: "NEXT 15 · TS",
    runtimeChip: "GEOSPATIAL API · 5 KM RADIUS",
    command: "curl -X POST /api/dispatch -H 'Authorization: Bearer'",
    activeLine: 10,
    lines: [
      [t("// Medical Emergency Portal · Next.js 15 Route", "comment")],
      [t("export async function", "keyword"), t(" ", "plain"), t("POST", "fn"), t("(req: ", "plain"), t("Request", "type"), t(") {", "operator")],
      [t("  const", "keyword"), t(" { coords, userId } = ", "plain"), t("await", "keyword"), t(" verifyJWT", "fn"), t("(req);", "operator")],
      [t("  const", "keyword"), t(" hospitals = ", "plain"), t("await", "keyword"), t(" places.nearby", "fn"), t("({", "operator")],
      [t("    location: coords,", "plain")],
      [t("    radiusMeters: ", "plain"), t("5_000", "number"), t(", ", "plain"), t("// 5 km emergency radius", "comment")],
      [t("    sortBy: ", "plain"), t("\"RESPONSE_TIME\"", "string"), t(",", "operator")],
      [t("  });", "operator")],
      [t("  const", "keyword"), t(" unit = ", "plain"), t("await", "keyword"), t(" Dispatch.assign", "fn"), t("(hospitals, userId);", "operator")],
      [t("  return", "keyword"), t(" ", "plain"), t("Response", "type"), t(".json({ status: ", "plain"), t("\"DISPATCHED\"", "string"), t(", unit });", "operator")],
      [t("}", "operator")],
    ],
    logs: [
      { badge: "AUTH", text: "JWT signature & bcrypt user session validated" },
      { badge: "201 OK", text: "POST /api/dispatch · 14 ms · 4 hospitals within 5 km", accent: true },
      { badge: "SYNC", text: "MongoDB dispatch & medication schedule persisted" },
    ],
    metrics: [
      { label: "LATENCY", value: "14 MS · 201", meta: "5 KM GEO-INDEX" },
      { label: "CORE STACK", value: "NEXT 15", meta: "NODE · MONGODB · JWT" },
    ],
  },
  {
    id: "devops",
    index: "03",
    tabLabel: "DEVOPS",
    filePath: "infra/aws-ec2.tf",
    languageBadge: "TERRAFORM · HCL",
    runtimeChip: "DOCKER · ANSIBLE · CI/CD",
    command: "terraform apply -auto-approve && docker compose ps",
    activeLine: 7,
    lines: [
      [t("# Immutable AWS EC2 + Docker + Nginx Stack", "comment")],
      [t("resource", "keyword"), t(" ", "plain"), t("\"aws_instance\"", "string"), t(" ", "plain"), t("\"dispatch_node\"", "string"), t(" {", "operator")],
      [t("  ami           = var.ubuntu_lts_ami", "plain")],
      [t("  instance_type = ", "plain"), t("\"t3.medium\"", "string")],
      [t("  provisioner", "keyword"), t(" ", "plain"), t("\"ansible\"", "string"), t(" {", "operator")],
      [t("    playbook = ", "plain"), t("\"playbooks/docker-nginx.yml\"", "string")],
      [t("  }", "operator")],
      [t("  tags = {", "plain")],
      [t("    Service    = ", "plain"), t("\"medical-emergency-portal\"", "string")],
      [t("    Pipeline   = ", "plain"), t("\"github-actions-cicd\"", "string")],
      [t("    Monitoring = ", "plain"), t("\"nagios-active\"", "string")],
      [t("  }", "operator")],
      [t("}", "operator")],
    ],
    logs: [
      { badge: "CI/CD", text: "GitHub Actions build & Docker Compose image verified" },
      { badge: "EC2 UP", text: "Terraform provisioned t3.medium · Ansible TLS ready", accent: true },
      { badge: "NAGIOS", text: "Nginx reverse proxy healthy · 99.98% uptime probe" },
    ],
    metrics: [
      { label: "CLOUD NODE", value: "AWS EC2", meta: "DOCKER + NGINX" },
      { label: "AUTOMATION", value: "99.98% UP", meta: "TERRAFORM · NAGIOS" },
    ],
  },
] as const;
