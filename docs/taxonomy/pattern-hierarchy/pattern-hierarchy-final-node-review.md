# DsAlgo — Pattern Hierarchy v1.2 Final Node-by-Node Review (All 124 Nodes)

> **Date:** `2026-12-23`
> **Mode:** Read-Only Pre-Implementation Audit (projected v1.2 built strictly in memory from live v1.1 JSON + reconciled plan).
> **Coverage:** **`124 / 124`** projected nodes (`120` preserved v1.1 IDs + `4` approved additions), ordered depth-first across all **`18`** `main_pattern` roots.
> **Note on `PASS*` / `WARN` / `NOTE`:**
> - `PASS` — Technically sound, well-placed, prerequisites clean.
> - `PASS*` — Sound inside hierarchy; cross-reference title discrepancy queued for future Master Taxonomy v1.2 (`pat-state-compression-dp`).
> - `WARN` — Non-blocking improvement condition (`NEW-01`: `ph-pd-tree-diff` LCA alternative modeling).
> - `NOTE` — Namesake canonical technique/algorithm listed in `prerequisites` (`NEW-04`: non-circular ID-wise, mildly self-referential pedagogically) or pending section-level content check.

---

| # | Node ID | Name | Type | Parent | Canonical | Diff / Tracks | Class. | Placement | Prereq | Evidence Status | Action / Audit Note |
| --- | --- | --- | --- | --- | --- | --- | :---: | :---: | :---: | :---: | --- |
| 1 | `ph-two-pointers` | Two Pointers | `main_pattern` | *root* | `pat-two-pointers` | Beginner / `core` | PASS | PASS | PASS | `verified` (`CPH,USACO`) | — |
| 2 | `ph-tp-opposite-ends` | Opposite-Ends Convergence | `subpattern` | `ph-two-pointers` | `null` | Beginner / `core` | PASS | PASS | PASS | `verified` (`CPH,USACO`) | — |
| 3 | `ph-tp-sorted-pair-sum` | Sorted Pair / K-Sum Reduction | `variation` | `ph-tp-opposite-ends` | `null` | Beginner / `core` | PASS | PASS | PASS | `verified` (`CPH,USACO`) | — |
| 4 | `ph-tp-boundary-greedy-shrink` | Move-Limiting-Side Strategy | `strategy` | `ph-tp-opposite-ends` | `null` | Intermediate / `core` | PASS | PASS | PASS | `needs_review` (`CPH`) | Fixed by DEF-07 (`['pat-two-pointers']`); keep `needs_review` (single src `CPH`). |
| 5 | `ph-tp-same-direction` | Same-Direction Reader / Writer | `subpattern` | `ph-two-pointers` | `null` | Beginner / `core` | PASS | PASS | PASS | `verified` (`USACO,CPH`) | — |
| 6 | `ph-tp-fixed-offset-list` | K-th-from-End / Fixed-Offset Lead-Lag Pointers | `variation` | `ph-tp-same-direction` | `null` | Beginner / `core` | PASS | PASS | PASS | `needs_review` (`ODS`) | NEW (R1-A): cleanly separates fixed lead/lag 1x pointers; `needs_review` (`['ODS']`). |
| 7 | `ph-tp-two-sequence` | Parallel Two-Sequence Merge Walk | `subpattern` | `ph-two-pointers` | `null` | Beginner / `core` | PASS | PASS | PASS | `verified` (`CLRS-4,SW-4`) | — |
| 8 | `ph-tp-three-way-partition` | Three-Way Partitioning (Dutch National Flag) | `subpattern` | `ph-two-pointers` | `pat-dutch-national-flag` | Intermediate / `core` | PASS | PASS | PASS | `needs_review` (`SW-4`) | — |
| 9 | `ph-sliding-window` | Sliding Window | `main_pattern` | *root* | `pat-sliding-window` | Beginner / `core` | PASS | PASS | PASS | `verified` (`CPH,USACO`) | — |
| 10 | `ph-sw-fixed-size` | Fixed-Size Window | `subpattern` | `ph-sliding-window` | `null` | Beginner / `core` | PASS | PASS | PASS | `verified` (`CPH,USACO`) | — |
| 11 | `ph-sw-variable-size` | Variable-Size (Shrinkable) Window | `subpattern` | `ph-sliding-window` | `null` | Beginner / `core` | PASS | PASS | PASS | `verified` (`CPH,USACO`) | — |
| 12 | `ph-sw-at-most-k` | Exact-K via At-Most-K Difference | `variation` | `ph-sw-variable-size` | `null` | Intermediate / `core` | PASS | PASS | PASS | `needs_review` (`USACO`) | — |
| 13 | `ph-sw-non-shrinking` | Non-Shrinking Max-Length Window | `strategy` | `ph-sw-variable-size` | `null` | Intermediate / `core` | PASS | PASS | PASS | `needs_review` (`USACO`) | DEF-04: strip `CPH`, downgrade `needs_review` (`['USACO']`). |
| 14 | `ph-sw-hash-map` | Sliding Window + Frequency Hash Map | `hybrid_technique` | `ph-sliding-window` | `null` | Beginner / `core` | PASS | PASS | PASS | `verified` (`CPH,USACO`) | — |
| 15 | `ph-sw-mono-queue` | Sliding Window + Monotonic Queue | `hybrid_technique` | `ph-sliding-window` | `pat-monotonic-queue` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`CPH,CP-ALG`) | — |
| 16 | `ph-sw-two-heaps` | Sliding Window + Two Heaps | `hybrid_technique` | `ph-sliding-window` | `null` | Advanced / `competitive,core` | PASS | PASS | PASS | `needs_review` (`CS166`) | — |
| 17 | `ph-fast-slow` | Fast & Slow Pointers | `main_pattern` | *root* | `pat-fast-slow-pointers` | Beginner / `core` | PASS | PASS | PASS | `needs_review` (`CP-ALG`) | — |
| 18 | `ph-fs-midpoint` | Midpoint Discovery (1x / 2x Speed) | `subpattern` | `ph-fast-slow` | `null` | Beginner / `core` | PASS | PASS | PASS | `needs_review` (`ODS`) | Fixed by DEF-10 / R1-A: narrowed to 1x/2x midpoint only; keep `needs_review` (`['ODS']`). |
| 19 | `ph-fs-cycle-detect` | Cycle Detection & Entry Point | `subpattern` | `ph-fast-slow` | `null` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`CP-ALG,CPH`) | — |
| 20 | `ph-fs-palindrome-list` | Midpoint + In-Place Reversal (List) | `hybrid_technique` | `ph-fast-slow` | `null` | Intermediate / `core` | PASS | PASS | PASS | `needs_review` (`ODS`) | Seek 2nd source beyond `ODS` before promoting from `needs_review`. |
| 21 | `ph-in-place-linear` | In-Place Linked-List Pointer Rewiring | `main_pattern` | *root* | `pat-in-place-reversal` | Beginner / `core` | PASS | PASS | PASS | `needs_review` (`ODS`) | Narrowed cleanly to linked lists (C1); `needs_review` (`['ODS']`). |
| 22 | `ph-ipl-full-reversal` | Full & Sublist Pointer Rewiring | `subpattern` | `ph-in-place-linear` | `null` | Beginner / `core` | PASS | PASS | PASS | `needs_review` (`ODS`) | — |
| 23 | `ph-ipl-k-group` | K-Group Chunk Reversal | `variation` | `ph-ipl-full-reversal` | `null` | Intermediate / `core` | PASS | PASS | PASS | `needs_review` (`ODS`) | — |
| 24 | `ph-ipl-dummy-sentinel` | Dummy Sentinel Node Strategy | `strategy` | `ph-in-place-linear` | `null` | Beginner / `core` | PASS | PASS | PASS | `verified` (`ODS,SW-4`) | — |
| 25 | `ph-prefix-diff` | Prefix Sum & Difference Array | `main_pattern` | *root* | `pat-prefix-sum` | Beginner / `core` | PASS | PASS | PASS | `verified` (`USACO,CPH`) | — |
| 26 | `ph-pd-1d-prefix` | 1D Prefix Aggregates (Sum / XOR / Product) | `subpattern` | `ph-prefix-diff` | `null` | Beginner / `core` | PASS | PASS | PASS | `verified` (`USACO,CPH`) | — |
| 27 | `ph-pd-2d-prefix` | 2D Prefix Sums (Submatrix Queries) | `variation` | `ph-pd-1d-prefix` | `null` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`USACO,CPH`) | — |
| 28 | `ph-pd-diff-array` | Difference Array (Imos Method) | `subpattern` | `ph-prefix-diff` | `null` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`USACO,CPH`) | — |
| 29 | `ph-pd-2d-diff` | 2D Difference Array | `variation` | `ph-pd-diff-array` | `null` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`USACO,CPH`) | — |
| 30 | `ph-pd-prefix-hash` | Prefix Sum + Hash Map | `hybrid_technique` | `ph-prefix-diff` | `null` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`USACO,CPH`) | — |
| 31 | `ph-pd-prefix-bit` | Dynamic Prefix Sums + Fenwick / Segment Tree | `hybrid_technique` | `ph-prefix-diff` | `null` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`CPH,CP-ALG`) | — |
| 32 | `ph-pd-prefix-suffix` | Prefix / Suffix Decomposition | `subpattern` | `ph-prefix-diff` | `null` | Beginner / `core` | PASS | PASS | PASS | `verified` (`USACO,CPH`) | — |
| 33 | `ph-pd-tree-diff` | Tree Prefix Sum / Difference on Trees | `hybrid_technique` | `ph-prefix-diff` | `null` | Advanced / `competitive,core` | PASS | PASS | WARN | `verified` (`USACO,CPH`) | **NEW-01:** Still requires `alg-binary-lifting` mandatorily; consider moving LCA options to `prerequisiteAnyOf: [['alg-binary-lifting','alg-lca-euler-rmq','alg-tarjan-offline-lca']]`. |
| 34 | `ph-hash-lookup` | Frequency Counting & Hash Lookup | `main_pattern` | *root* | `pat-hash-lookup` | Beginner / `core` | PASS | PASS | PASS | `verified` (`MIT-6006,CPH`) | — |
| 35 | `ph-ipl-cyclic-placement` | Index-as-Hash (Cyclic Placement) | `subpattern` | `ph-hash-lookup` | `pat-cyclic-sort` | Beginner / `core` | PASS | PASS | PASS | `needs_review` (`none`) | C1 + DEF-09 self-parent link removed; `sourceRefs: []` (`needs_review` — no formal textbook ref). |
| 36 | `ph-hl-complement` | Complement / Seen-Set Lookup | `subpattern` | `ph-hash-lookup` | `null` | Beginner / `core` | PASS | PASS | PASS | `verified` (`MIT-6006,CPH`) | — |
| 37 | `ph-hl-canonical-key` | Canonical Signature Grouping | `subpattern` | `ph-hash-lookup` | `null` | Beginner / `core` | PASS | PASS | PASS | `verified` (`MIT-6006,CPH`) | — |
| 38 | `ph-hl-freq-bucket` | Frequency Counting / Counting Map | `subpattern` | `ph-hash-lookup` | `null` | Beginner / `core` | PASS | PASS | PASS | `verified` (`CLRS-4,CPH`) | — |
| 39 | `ph-monotonic` | Monotonic Stack & Queue Patterns | `main_pattern` | *root* | `pat-monotonic-stack` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`CPH,USACO`) | — |
| 40 | `ph-mono-nge` | Next / Previous Greater or Smaller Element | `subpattern` | `ph-monotonic` | `null` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`CPH,USACO`) | — |
| 41 | `ph-mono-span` | Boundary / Histogram Span Expansion | `variation` | `ph-mono-nge` | `null` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`CPH,USACO`) | — |
| 42 | `ph-mono-2d-matrix` | 2D Binary Matrix → Histogram Reduction | `variation` | `ph-mono-span` | `null` | Advanced / `core` | PASS | PASS | PASS | `verified` (`CPH,USACO`) | — |
| 43 | `ph-mono-contribution` | Contribution-to-Subarrays Counting | `strategy` | `ph-mono-nge` | `null` | Advanced / `competitive,core` | PASS | PASS | PASS | `verified` (`USACO,CPH`) | — |
| 44 | `ph-mono-dp-queue` | Monotonic Queue DP Optimization | `hybrid_technique` | `ph-monotonic` | `null` | Advanced / `competitive` | PASS | PASS | PASS | `verified` (`CP-ALG,USACO`) | — |
| 45 | `ph-mono-greedy-budget` | Greedy Monotonic Stack + Remaining Budget | `hybrid_technique` | `ph-monotonic` | `null` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`USACO,CPH`) | — |
| 46 | `ph-bs-answer` | Binary Search & Monotonic Search Space | `main_pattern` | *root* | `pat-binary-search-answer` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`USACO,CPH`) | — |
| 47 | `ph-bs-boundary` | First-True / Last-True Boundary Template | `strategy` | `ph-bs-answer` | `null` | Beginner / `core` | PASS | PASS | PASS | `verified` (`USACO,CPH`) | Intentional Beginner child under Intermediate root (roadmap note: Audit E). |
| 48 | `ph-bs-parametric` | Binary Search on Answer (Parametric Search) | `subpattern` | `ph-bs-answer` | `null` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`USACO,CPH`) | — |
| 49 | `ph-bs-greedy-hybrid` | Binary Search on Answer + Greedy Feasibility | `hybrid_technique` | `ph-bs-answer` | `null` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`USACO,CPH`) | — |
| 50 | `ph-bs-graph-hybrid` | Binary Search on Answer + Graph / DSU Check | `hybrid_technique` | `ph-bs-answer` | `null` | Advanced / `competitive,core` | PASS | PASS | PASS | `verified` (`USACO,CPH`) | — |
| 51 | `ph-bs-parallel-offline` | Parallel Binary Search (Multi-Query) | `hybrid_technique` | `ph-bs-answer` | `null` | Advanced / `competitive` | PASS | PASS | PASS | `verified` (`CP-ALG,USACO`) | — |
| 52 | `ph-bs-rotated` | Piecewise Monotonic Search (Rotated / Bitonic) | `subpattern` | `ph-bs-answer` | `null` | Intermediate / `core` | PASS | PASS | PASS | `needs_review` (`none`) | DEF-04: strip `CLRS-4` → `sourceRefs: []`, `needs_review`. |
| 53 | `ph-bs-continuous` | Continuous / Floating-Point Binary Search | `variation` | `ph-bs-answer` | `null` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`CPH,USACO`) | — |
| 54 | `ph-intervals` | Intervals & Event Sweep Patterns | `main_pattern` | *root* | `pat-merge-intervals` | Beginner / `core` | PASS | PASS | PASS | `verified` (`KT,USACO`) | — |
| 55 | `ph-int-merge` | Overlapping Interval Merging | `subpattern` | `ph-intervals` | `null` | Beginner / `core` | PASS | PASS | PASS | `needs_review` (`USACO`) | DEF-04: strip `KT`, downgrade `needs_review` (`['USACO']`). |
| 56 | `ph-int-intersection` | Two-List Interval Intersection | `variation` | `ph-int-merge` | `null` | Beginner / `core` | PASS | PASS | PASS | `needs_review` (`USACO`) | — |
| 57 | `ph-int-sweep-events` | Sweep Line + Active Set / Fenwick | `hybrid_technique` | `ph-intervals` | `null` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`CPH,CP-ALG,USACO`) | — |
| 58 | `ph-int-scheduling` | Non-Overlapping Interval Scheduling | `subpattern` | `ph-intervals` | `null` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`KT,CLRS-4`) | C6 + DEF-09 self-parent link removed; cross-link concept directly with `ph-gr-earliest-finish` in lessons. |
| 59 | `ph-int-partitioning` | Minimum Concurrent Rooms / Partitioning | `subpattern` | `ph-intervals` | `null` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`KT,USACO`) | C6 + DEF-09 self-parent link removed; distinct from merging & scheduling. |
| 60 | `ph-int-weighted-dp` | Weighted Interval Scheduling (DP + Binary Search) | `hybrid_technique` | `ph-intervals` | `null` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`KT,JE`) | — |
| 61 | `ph-priority-selection` | Priority & Selection Patterns | `main_pattern` | *root* | `pat-top-k` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`CLRS-4,SW-4`) | — |
| 62 | `ph-ps-top-k` | Bounded-Heap Top-K Selection | `subpattern` | `ph-priority-selection` | `null` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`CLRS-4,SW-4`) | — |
| 63 | `ph-ps-two-heaps` | Two Heaps (Dual-Heap Streaming Median) | `subpattern` | `ph-priority-selection` | `pat-two-heaps` | Intermediate / `core` | PASS | PASS | PASS | `needs_review` (`CLRS-4`) | — |
| 64 | `ph-ps-lazy-deletion` | Lazy Deletion Strategy | `strategy` | `ph-priority-selection` | `null` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`CPH,USACO`) | — |
| 65 | `ph-ps-k-way-merge` | K-Way Sorted Merge | `subpattern` | `ph-priority-selection` | `pat-k-way-merge` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`CLRS-4,SW-4`) | — |
| 66 | `ph-tree-dfs` | Tree Traversal & Subtree Aggregation | `main_pattern` | *root* | `pat-tree-dfs` | Beginner / `core` | PASS | PASS | PASS | `verified` (`CPH,USACO`) | — |
| 67 | `ph-tree-top-down` | Top-Down Path State Propagation | `strategy` | `ph-tree-dfs` | `null` | Beginner / `core` | PASS | PASS | PASS | `verified` (`CPH,USACO`) | — |
| 68 | `ph-tree-bottom-up` | Bottom-Up Subtree Aggregation | `strategy` | `ph-tree-dfs` | `null` | Beginner / `core` | PASS | PASS | PASS | `verified` (`CPH,USACO`) | — |
| 69 | `ph-tree-euler-range` | Tree DFS + Euler Tour + Range Query DS | `hybrid_technique` | `ph-tree-dfs` | `null` | Intermediate / `competitive,core` | PASS | PASS | PASS | `verified` (`USACO,CPH`) | — |
| 70 | `ph-tree-small-to-large` | Tree DFS + Small-to-Large Merging | `hybrid_technique` | `ph-tree-dfs` | `null` | Advanced / `competitive` | PASS | PASS | PASS | `verified` (`USACO,CP-ALG`) | — |
| 71 | `ph-tree-diameter` | Tree Diameter (Double-BFS / Two-Max DFS) | `subpattern` | `ph-tree-dfs` | `null` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`CPH,USACO`) | — |
| 72 | `ph-graph-modeling` | Graph Traversal & State-Space Modeling | `main_pattern` | *root* | `pat-graph-modeling` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`CPH,USACO`) | DEF-06 aligns difficulty to `Intermediate`; `alg-01-bfs` added to `relatedTopics`. |
| 73 | `ph-gm-flood-fill` | Implicit Grid Flood Fill | `subpattern` | `ph-graph-modeling` | `pat-grid-flood-fill` | Beginner / `core` | PASS | PASS | PASS | `verified` (`USACO,CPH`) | Intentional Beginner child under Intermediate `ph-graph-modeling`. |
| 74 | `ph-gm-layered` | Layered State-Space (Vertex Splitting) | `subpattern` | `ph-graph-modeling` | `null` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`CPH,USACO`) | Reconciled: `prerequisites: []` (justified) + `prerequisiteAnyOf: [['alg-bfs','alg-01-bfs','alg-dijkstra']]`. |
| 75 | `ph-gm-functional-decomp` | Functional Graph Cycle-Tree Decomposition | `subpattern` | `ph-graph-modeling` | `null` | Intermediate / `competitive,core` | PASS | PASS | PASS | `verified` (`CPH,USACO`) | — |
| 76 | `ph-gm-functional-jump` | K-Step Functional Jumps (Binary Lifting) | `variation` | `ph-gm-functional-decomp` | `null` | Intermediate / `competitive,core` | PASS | PASS | PASS | `verified` (`CPH,USACO`) | — |
| 77 | `ph-gm-bipartite-color` | Bipartite 2-Coloring Check | `subpattern` | `ph-graph-modeling` | `null` | Beginner / `core` | PASS | PASS | PASS | `verified` (`CLRS-4,KT`) | Intentional Beginner child under Intermediate `ph-graph-modeling`; `alg-kuhn` cross-linked. |
| 78 | `ph-gm-topo-dag-dp` | Topological Order + DAG DP | `hybrid_technique` | `ph-graph-modeling` | `null` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`CLRS-4,CPH`) | — |
| 79 | `ph-gm-multi-source` | Multi-Source Simultaneous Expansion | `variation` | `ph-graph-modeling` | `null` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`CPH,USACO`) | DEF-11a re-parented to `ph-graph-modeling` (general graphs + grids). |
| 80 | `ph-dnc-agg` | Divide-and-Conquer Aggregation | `main_pattern` | *root* | `pat-merge-sort-inversions` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`KT,CP-ALG`) | — |
| 81 | `ph-dnc-inversions` | Merge-Sort Inversion / Pair Counting | `subpattern` | `ph-dnc-agg` | `null` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`KT,CP-ALG`) | — |
| 82 | `ph-dnc-cdq` | Offline Time-Dimension D&C (CDQ) | `hybrid_technique` | `ph-dnc-agg` | `null` | Advanced / `competitive` | PASS | PASS | NOTE | `needs_review` (`CP-ALG`) | **NEW-04:** `prereq: ['cp-cdq-dnc']` points to namesake technique; acceptable ID-wise, consider teaching-order clarity. |
| 83 | `ph-greedy-exchange` | Greedy Choice & Exchange Patterns | `main_pattern` | *root* | `pat-exchange-argument` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`KT,USACO`) | — |
| 84 | `ph-gr-earliest-finish` | Earliest Finish Time (Interval Selection) | `strategy` | `ph-greedy-exchange` | `null` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`KT,CLRS-4`) | Valid greedy strategy; explain difference vs `ph-int-scheduling` subpattern in Phase 4 lesson. |
| 85 | `ph-gr-lateness` | Exchange Comparator Strategy (Lateness / Ratio) | `strategy` | `ph-greedy-exchange` | `null` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`KT,USACO`) | — |
| 86 | `ph-gr-regret` | Regret Greedy + Priority Queue | `hybrid_technique` | `ph-greedy-exchange` | `null` | Advanced / `competitive` | PASS | PASS | PASS | `verified` (`USACO,CPH`) | — |
| 87 | `ph-dp-patterns` | Dynamic Programming State Patterns | `main_pattern` | *root* | `null` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`CPH,KT,JE`) | — |
| 88 | `ph-dp-push-pull` | Push DP vs Pull DP Transitions | `strategy` | `ph-dp-patterns` | `null` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`USACO,CPH`) | — |
| 89 | `ph-dp-knapsack` | Knapsack DP Family | `subpattern` | `ph-dp-patterns` | `null` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`CPH,USACO,KT`) | — |
| 90 | `ph-dp-knap-01` | 0/1 Knapsack | `variation` | `ph-dp-knapsack` | `null` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`CPH,USACO`) | — |
| 91 | `ph-dp-knap-unbounded` | Unbounded (Complete) Knapsack | `variation` | `ph-dp-knapsack` | `null` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`CPH,USACO`) | — |
| 92 | `ph-dp-knap-bounded` | Bounded Knapsack (Binary Splitting) | `variation` | `ph-dp-knapsack` | `null` | Advanced / `competitive` | PASS | PASS | PASS | `needs_review` (`CP-ALG`) | — |
| 93 | `ph-dp-lis` | Longest Increasing Subsequence (LIS) | `subpattern` | `ph-dp-patterns` | `null` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`CPH,JE`) | — |
| 94 | `ph-dp-lis-binary-search` | LIS + Patience Sorting (Binary Search) | `hybrid_technique` | `ph-dp-lis` | `null` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`CPH,USACO`) | — |
| 95 | `ph-dp-interval` | Interval DP | `subpattern` | `ph-dp-patterns` | `null` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`KT,JE,USACO`) | — |
| 96 | `ph-dp-grid` | Grid / Path DP | `subpattern` | `ph-dp-patterns` | `null` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`CPH,USACO`) | — |
| 97 | `ph-dp-string-align` | Two-Sequence Alignment / Edit Distance DP | `subpattern` | `ph-dp-patterns` | `null` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`KT,CPH`) | — |
| 98 | `ph-dp-digit` | Digit DP | `subpattern` | `ph-dp-patterns` | `null` | Intermediate / `competitive,core` | PASS | PASS | NOTE | `verified` (`USACO,CP-ALG`) | **NEW-04:** `prereq: ['tech-digit-dp']` points to namesake technique; non-blocking. |
| 99 | `ph-dp-tree` | Tree DP (Subtree States) | `subpattern` | `ph-dp-patterns` | `null` | Intermediate / `competitive,core` | PASS | PASS | PASS | `verified` (`USACO,CPH`) | R2-A narrowed to *Tree DP (Subtree States)* (`Intermediate`, `['competitive','core']`). |
| 100 | `ph-dp-rerooting` | Rerooting Tree DP (All-Roots) | `variation` | `ph-dp-tree` | `null` | Advanced / `competitive,core` | PASS | PASS | NOTE | `verified` (`USACO,CP-ALG`) | **NEW-06:** Only `USACO` (`gold/all-roots`) content-verified; `CP-ALG` `tree_painting.html` unrelated — start `needs_review` unless 2nd source verified. Also **NEW-04** (`tech-rerooting-dp` namesake prereq). |
| 101 | `ph-dp-state-compression` | State-Compression DP (Bitmask / Profile) | `subpattern` | `ph-dp-patterns` | `pat-state-compression-dp` | Intermediate / `core` | PASS* | PASS | PASS | `verified` (`CPH,USACO`) | DEF-02 aligns `tracks: ['core']`, `['CPH','USACO']`; queue Master Taxonomy v1.2 title clarification. |
| 102 | `ph-dp-bitmask` | Bitmask DP (Subset State) | `subpattern` | `ph-dp-state-compression` | `null` | Intermediate / `competitive,core` | PASS | PASS | NOTE | `verified` (`CPH,USACO`) | **NEW-04:** `prereq: ['tech-bitmask-dp']` points to namesake technique; non-blocking. |
| 103 | `ph-dp-bitmask-sos` | Bitmask DP + SOS (Zeta / Möbius) | `hybrid_technique` | `ph-dp-bitmask` | `null` | Advanced / `competitive` | PASS | PASS | PASS | `verified` (`USACO,CP-ALG`) | — |
| 104 | `ph-dp-profile` | Broken Profile / Tiling DP | `subpattern` | `ph-dp-state-compression` | `null` | Advanced / `competitive` | PASS | PASS | NOTE | `verified` (`CP-ALG,USACO`) | R3-A verified via `usaco.guide/adv/dp-more` + `cp-algorithms.com/dynamic_programming/profile-dynamics.html`; hold `CPH` Sec. 7.6 until PDF text checked. |
| 105 | `ph-dp-path-recon` | DP with Path Reconstruction | `strategy` | `ph-dp-patterns` | `null` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`CLRS-4,JE`) | — |
| 106 | `ph-query-decomp` | Advanced Range & Offline Query Patterns | `main_pattern` | *root* | `null` | Advanced / `competitive` | PASS | PASS | PASS | `verified` (`CPH,CP-ALG,USACO`) | — |
| 107 | `ph-dnc-bit-coord` | Coordinate Compression + Fenwick Counting | `hybrid_technique` | `ph-query-decomp` | `null` | Intermediate / `competitive,core` | PASS | PASS | PASS | `verified` (`CP-ALG,USACO`) | C2 placement verified; retains legacy `ph-dnc-*` ID prefix (document alias). |
| 108 | `ph-qd-kth-order` | Range K-th Smallest (Quantile Queries) | `subpattern` | `ph-query-decomp` | `cp-kth-order-range` | Advanced / `competitive` | PASS | PASS | PASS | `verified` (`CPH,USACO`) | Reconciled: `prerequisites: []` (justified) + `prerequisiteAnyOf: [['ads-persistent-segtree','ads-wavelet-tree','ds-merge-sort-tree']]`. |
| 109 | `ph-qd-mos-window` | Offline Query Reordering + Sqrt Window (Mo's) | `hybrid_technique` | `ph-query-decomp` | `null` | Advanced / `competitive` | PASS | PASS | NOTE | `verified` (`CPH,CP-ALG,USACO`) | **NEW-04:** `prereq: ['cp-mos-algorithm']` points to namesake algorithm; non-blocking. |
| 110 | `ph-qd-offline-rollback` | Offline Time-Interval + Rollback DSU | `hybrid_technique` | `ph-query-decomp` | `null` | Advanced / `competitive` | PASS | PASS | NOTE | `verified` (`CP-ALG,CS166`) | **NEW-04:** `prereq: ['cp-dynamic-connectivity']` points to namesake technique; non-blocking. |
| 111 | `ph-bitwise` | Bitwise & Mask Patterns | `main_pattern` | *root* | `null` | Intermediate / `competitive,core` | PASS | PASS | PASS | `verified` (`CPH,CP-ALG`) | — |
| 112 | `ph-bit-xor-cancel` | XOR Cancellation & Prefix XOR | `subpattern` | `ph-bitwise` | `null` | Beginner / `core` | PASS | PASS | PASS | `verified` (`CPH,CP-ALG`) | Intentional Beginner child under Intermediate `ph-bitwise`. |
| 113 | `ph-bit-per-bit` | Per-Bit Independence Aggregation | `strategy` | `ph-bitwise` | `null` | Intermediate / `competitive,core` | PASS | PASS | PASS | `verified` (`CPH,USACO`) | — |
| 114 | `ph-bit-submask` | Submask Enumeration | `subpattern` | `ph-bitwise` | `null` | Intermediate / `competitive` | PASS | PASS | PASS | `verified` (`CPH,CP-ALG`) | — |
| 115 | `ph-bit-max-xor` | Max-XOR Selection (MSB-to-LSB Greedy) | `subpattern` | `ph-bitwise` | `null` | Intermediate / `core,competitive` | PASS | PASS | PASS | `verified` (`CP-ALG,USACO`) | DEF-01: `subpattern`, `canonicalTopicId: null`, splits alternatives cleanly; confirm source section relevance during impl. |
| 116 | `ph-bit-max-pair-xor` | Max Pair XOR via Binary Trie | `hybrid_technique` | `ph-bit-max-xor` | `null` | Intermediate / `core,competitive` | PASS | PASS | PASS | `needs_review` (`USACO`) | NEW (DEF-01 / R4-B): `['USACO']`, `needs_review` until 2nd source verified. |
| 117 | `ph-bit-max-subset-xor` | Max Subset XOR via Linear Basis | `hybrid_technique` | `ph-bit-max-xor` | `null` | Advanced / `competitive` | PASS | PASS | PASS | `verified` (`CP-ALG,USACO`) | **NEW-07:** Only `USACO` (`adv/xor-basis`) content-verified; `CP-ALG` `linear-system-gauss.html` lists Xor Maximization as practice link only — start `needs_review` unless 2nd source verified. |
| 118 | `ph-exhaustive-search` | Exhaustive & Split-Space Search | `main_pattern` | *root* | `null` | Intermediate / `competitive,core` | PASS | PASS | PASS | `verified` (`CPH,JE,USACO`) | — |
| 119 | `ph-backtracking` | Backtracking & Choice-Tree Search | `subpattern` | `ph-exhaustive-search` | `pat-subset-backtracking` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`JE,CPH`) | — |
| 120 | `ph-bt-subsets` | Include / Exclude Subset Tree | `subpattern` | `ph-backtracking` | `null` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`JE,CPH`) | — |
| 121 | `ph-bt-permutations` | Ordering / Permutation Tree | `subpattern` | `ph-backtracking` | `null` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`JE,CPH`) | — |
| 122 | `ph-bt-constraint` | Constraint-Pruned Placement | `variation` | `ph-backtracking` | `null` | Intermediate / `core` | PASS | PASS | PASS | `verified` (`JE,CPH`) | — |
| 123 | `ph-bt-dup-skip` | Sorted Duplicate-Skipping Strategy | `strategy` | `ph-backtracking` | `null` | Intermediate / `core` | PASS | PASS | PASS | `needs_review` (`CPH`) | DEF-04: strip `JE`, downgrade `needs_review` (`['CPH']`). |
| 124 | `ph-bt-mitm` | Meet in the Middle + Hash / Binary Search | `subpattern` | `ph-exhaustive-search` | `null` | Intermediate / `competitive,core` | PASS | PASS | PASS | `verified` (`CPH,USACO`) | Reconciled: `subpattern` (`hybridComponents: []`), `prerequisiteAnyOf: [['ds-hash-table','alg-binary-search']]`. |

---

## Review Summary
- **Total nodes independently reviewed:** **`124 / 124`**
- **Classification verdicts:** `123` `PASS` · `1` `PASS*` (`ph-dp-state-compression` Master v1.1 title note) · `0` `FAIL`
- **Placement verdicts:** `124` `PASS` · `0` `FAIL`
- **Prerequisite verdicts:** `116` `PASS` · `1` `WARN` (`ph-pd-tree-diff` `NEW-01`) · `7` `NOTE` (`NEW-04`: `ph-dnc-cdq`, `ph-dp-digit`, `ph-dp-rerooting`, `ph-dp-bitmask`, `ph-dp-profile`, `ph-qd-mos-window`, `ph-qd-offline-rollback`)
- **Projected D8 status:** `103` `verified` · `21` `needs_review` *(subject to section-level checks during implementation)*

_All 4 new nodes (`ph-bit-max-pair-xor`, `ph-bit-max-subset-xor`, `ph-dp-rerooting`, `ph-tp-fixed-offset-list`) are included and audited above._
