export type AlgoId = "dijkstra" | "bfs" | "dfs";

export interface GraphNodeSpec {
  id: string;
  label: string;
  x: number;
  y: number;
}

export interface GraphEdgeSpec {
  from: string;
  to: string;
  weight: number;
}

export interface GraphTraversalResult {
  algo: AlgoId;
  startId: string;
  targetId: string;
  visitOrder: string[];
  exploredEdges: Array<[string, string]>;
  path: string[];
  totalCost: number;
  complexity: string;
  cppPrimitive: string;
}

export interface DsaPatternTrack {
  id: string;
  code: string;
  title: string;
  complexity: string;
  stl: string;
  focus: string;
  range: readonly [number, number];
}

export const ALGO_META: Record<
  AlgoId,
  { label: string; complexity: string; cppPrimitive: string }
> = {
  dijkstra: {
    label: "DIJKSTRA",
    complexity: "O((V + E) log V)",
    cppPrimitive: "std::priority_queue<Hop, vector<Hop>, greater<>> pq;",
  },
  bfs: {
    label: "BFS",
    complexity: "O(V + E)",
    cppPrimitive: "std::queue<int> q; vector<bool> vis(V, false);",
  },
  dfs: {
    label: "DFS",
    complexity: "O(V + E)",
    cppPrimitive: "std::vector<int> st; // depth-first state stack",
  },
};

export const ALGO_NODES: readonly GraphNodeSpec[] = [
  { id: "N0", label: "00", x: 0.11, y: 0.5 },
  { id: "N1", label: "01", x: 0.25, y: 0.23 },
  { id: "N2", label: "02", x: 0.27, y: 0.54 },
  { id: "N3", label: "03", x: 0.24, y: 0.8 },
  { id: "N4", label: "04", x: 0.46, y: 0.2 },
  { id: "N5", label: "05", x: 0.48, y: 0.47 },
  { id: "N6", label: "06", x: 0.47, y: 0.77 },
  { id: "N7", label: "07", x: 0.67, y: 0.27 },
  { id: "N8", label: "08", x: 0.68, y: 0.56 },
  { id: "N9", label: "09", x: 0.65, y: 0.81 },
  { id: "N10", label: "10", x: 0.88, y: 0.45 },
];

export const ALGO_EDGES: readonly GraphEdgeSpec[] = [
  { from: "N0", to: "N1", weight: 3 },
  { from: "N0", to: "N2", weight: 2 },
  { from: "N0", to: "N3", weight: 5 },
  { from: "N1", to: "N4", weight: 4 },
  { from: "N1", to: "N5", weight: 6 },
  { from: "N2", to: "N5", weight: 3 },
  { from: "N2", to: "N6", weight: 4 },
  { from: "N3", to: "N6", weight: 2 },
  { from: "N4", to: "N7", weight: 3 },
  { from: "N5", to: "N7", weight: 2 },
  { from: "N5", to: "N8", weight: 3 },
  { from: "N6", to: "N8", weight: 4 },
  { from: "N6", to: "N9", weight: 2 },
  { from: "N7", to: "N8", weight: 4 },
  { from: "N7", to: "N10", weight: 6 },
  { from: "N8", to: "N10", weight: 2 },
  { from: "N9", to: "N8", weight: 2 },
  { from: "N9", to: "N10", weight: 5 },
];

function buildAdjacency(): Map<string, Array<{ to: string; weight: number }>> {
  const adj = new Map<string, Array<{ to: string; weight: number }>>();
  for (const node of ALGO_NODES) {
    adj.set(node.id, []);
  }
  for (const edge of ALGO_EDGES) {
    adj.get(edge.from)?.push({ to: edge.to, weight: edge.weight });
    adj.get(edge.to)?.push({ to: edge.from, weight: edge.weight });
  }
  return adj;
}

function edgeWeightBetween(a: string, b: string): number {
  const match = ALGO_EDGES.find(
    (e) => (e.from === a && e.to === b) || (e.from === b && e.to === a)
  );
  return match?.weight ?? 0;
}

function reconstructPath(
  prev: Map<string, string | null>,
  startId: string,
  targetId: string
): string[] {
  const path: string[] = [];
  let curr: string | null = targetId;
  while (curr) {
    path.unshift(curr);
    if (curr === startId) break;
    curr = prev.get(curr) ?? null;
  }
  return path[0] === startId ? path : [];
}

function computePathCost(path: readonly string[]): number {
  let cost = 0;
  for (let i = 0; i < path.length - 1; i++) {
    cost += edgeWeightBetween(path[i], path[i + 1]);
  }
  return cost;
}

export function solveGraphTraversal(
  algo: AlgoId,
  startId: string,
  targetId: string
): GraphTraversalResult {
  const adj = buildAdjacency();
  const visitOrder: string[] = [];
  const exploredEdges: Array<[string, string]> = [];
  const prev = new Map<string, string | null>([[startId, null]]);

  if (algo === "dijkstra") {
    const dist = new Map<string, number>();
    const settled = new Set<string>();
    for (const node of ALGO_NODES) {
      dist.set(node.id, Infinity);
    }
    dist.set(startId, 0);

    while (settled.size < ALGO_NODES.length) {
      let bestId: string | null = null;
      let bestDist = Infinity;
      for (const node of ALGO_NODES) {
        if (settled.has(node.id)) continue;
        const d = dist.get(node.id) ?? Infinity;
        if (d < bestDist) {
          bestDist = d;
          bestId = node.id;
        }
      }
      if (!bestId || bestDist === Infinity) break;

      settled.add(bestId);
      visitOrder.push(bestId);
      if (bestId === targetId) break;

      for (const next of adj.get(bestId) ?? []) {
        if (settled.has(next.to)) continue;
        exploredEdges.push([bestId, next.to]);
        const candidate = bestDist + next.weight;
        if (candidate < (dist.get(next.to) ?? Infinity)) {
          dist.set(next.to, candidate);
          prev.set(next.to, bestId);
        }
      }
    }
  } else if (algo === "bfs") {
    const visited = new Set<string>([startId]);
    const queue: string[] = [startId];

    while (queue.length > 0) {
      const curr = queue.shift()!;
      visitOrder.push(curr);
      if (curr === targetId) break;

      for (const next of adj.get(curr) ?? []) {
        if (visited.has(next.to)) continue;
        visited.add(next.to);
        prev.set(next.to, curr);
        exploredEdges.push([curr, next.to]);
        queue.push(next.to);
      }
    }
  } else {
    const visited = new Set<string>();
    const stack: Array<{ id: string; parent: string | null }> = [
      { id: startId, parent: null },
    ];

    while (stack.length > 0) {
      const { id, parent } = stack.pop()!;
      if (visited.has(id)) continue;
      visited.add(id);
      if (parent) {
        prev.set(id, parent);
        exploredEdges.push([parent, id]);
      }
      visitOrder.push(id);
      if (id === targetId) break;

      const neighbors = [...(adj.get(id) ?? [])].reverse();
      for (const next of neighbors) {
        if (!visited.has(next.to)) {
          stack.push({ id: next.to, parent: id });
        }
      }
    }
  }

  const path = reconstructPath(prev, startId, targetId);
  const meta = ALGO_META[algo];

  return {
    algo,
    startId,
    targetId,
    visitOrder,
    exploredEdges,
    path,
    totalCost: computePathCost(path),
    complexity: meta.complexity,
    cppPrimitive: meta.cppPrimitive,
  };
}

export const DSA_PATTERN_TRACKS: readonly DsaPatternTrack[] = [
  {
    id: "arrays-pointers",
    code: "01",
    title: "Arrays & Two Pointers",
    complexity: "O(N) · O(1)",
    stl: "std::vector · sliding window",
    focus: "Prefix sums, monotonic scans, binary search on answer, and in-place partitioning.",
    range: [0, 41],
  },
  {
    id: "graphs-paths",
    code: "02",
    title: "Graphs & Shortest Paths",
    complexity: "O((V+E) log V)",
    stl: "std::priority_queue · DSU",
    focus: "Dijkstra routing, BFS/DFS traversals, topological ordering, and connected components.",
    range: [42, 79],
  },
  {
    id: "dynamic-programming",
    code: "03",
    title: "Dynamic Programming",
    complexity: "O(N·M) -> O(M)",
    stl: "memoization · state tables",
    focus: "Knapsack transitions, LIS, grid paths, interval DP, and space-compressed rollups.",
    range: [80, 113],
  },
  {
    id: "trees-tries",
    code: "04",
    title: "Trees, BST & Tries",
    complexity: "O(H) · O(L)",
    stl: "recursion · prefix trie",
    focus: "LCA queries, balanced traversal invariants, diameter computation, and trie matching.",
    range: [114, 145],
  },
  {
    id: "strings-hashing",
    code: "05",
    title: "Strings & Hashing",
    complexity: "O(N) AVG",
    stl: "std::unordered_map · KMP",
    focus: "Frequency signatures, rolling hashes, anagram windows, and linear pattern matching.",
    range: [146, 173],
  },
  {
    id: "heaps-greedy",
    code: "06",
    title: "Heaps, Stacks & Greedy",
    complexity: "O(N log K)",
    stl: "std::deque · monotonic stack",
    focus: "Top-K streaming selection, interval scheduling, and next-greater-element pipelines.",
    range: [174, 199],
  },
] as const;
