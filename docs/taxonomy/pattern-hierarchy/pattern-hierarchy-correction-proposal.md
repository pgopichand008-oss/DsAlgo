# DsAlgo — Pattern Hierarchy Correction Proposal (v1.0 → v1.1)

> **Status:** Proposal Only — **Awaiting Human Approval**
>
> **Strict Mode:** Zero edits applied to `pattern-hierarchy.json`, `pattern-hierarchy.md`, `master-dsa-taxonomy.json`, `master-dsa-taxonomy.md`, existing audits, or UI/code.

---

## 1. Guiding Policy

1. **Preserve every valid existing node ID** — re-parent or reclassify in place where possible; only create new IDs for genuinely distinct concepts or split roots.
2. **Respect Master Taxonomy v1.1** — flag where a future **v1.2 master taxonomy** tweak (e.g., renaming `pat-state-compression-dp` or clarifying `pat-merge-intervals`) would improve long-term naming without modifying v1.1 now.
3. **Zero artificial padding** — every proposed addition represents a widely taught, distinct subpattern, variation, strategy, or hybrid technique backed by reliable sources.
4. **Separate confirmed semantic fixes (Part A)** from **editorial choices requiring your decision (Part B)**.

---

## 2. Part A — Confirmed Semantic, Placement & Metadata Corrections

| ID | Affected Node | Current | Proposed Correction | Reason & Source | Affects v1.1 Mapping? | Prereq / Relation Impact |
| --- | --- | --- | --- | --- | --- | --- |
| **C1** | `ph-ipl-cyclic-placement` | `subpattern` under `ph-in-place-linear` | **Re-parent** under `ph-hash-lookup` (*Frequency Counting & Hash Lookup*). Narrow `ph-in-place-linear` to *In-Place Linked-List Pointer Rewiring*. | Cyclic placement is an **associative index-as-hash** pattern on arrays, unrelated to linked-list pointer rewiring. Matches v1.1 subcategory (*Associative Patterns*). Source: `v1.1`, `GFG` Cycle Sort contrast. | No (keeps `canonicalTopicId: "pat-cyclic-sort"`) | Replace prereq/related links to point to `ds-static-array`, `alg-counting-sort`. |
| **C2** | `ph-dnc-bit-coord` | `hybrid_technique` under `ph-dnc-agg` | **Re-parent** under `ph-query-decomp` (*Advanced Range & Offline Query Patterns*). | Uses **Coordinate Compression + Fenwick Tree**, **not** divide-and-conquer — it is an *alternative* to merge-sort inversion counting. Sources: `CP-ALG`, `USACO`, `CPH`. | No | Add `alternativeTo` / `relatedTopics` link to `ph-dnc-inversions`. |
| **C3** | `ph-bt-mitm` | `hybrid_technique` under `ph-backtracking`; `hybridComponents: ["par-brute-force", "par-meet-in-the-middle"]` | **Promote** to standalone root `ph-meet-in-the-middle` (`main_pattern`) OR child of new *Split-Space Search* node; fix `hybridComponents` → `["par-meet-in-the-middle", "ds-hash-table", "alg-binary-search"]`. | In v1.1, `par-meet-in-the-middle` is a **sibling paradigm** to `par-backtracking` (requires `par-brute-force`, not backtracking). Sources: `CPH` Ch. 5, `USACO`. | No (`canonicalTopicId` stays `null` or links `par-meet-in-the-middle` in notes) | Remove false implication of backtracking prerequisite; add `ph-backtracking` to `relatedTopics`. |
| **C4** | `ph-hl-freq-bucket` | `variation` directly under `ph-hash-lookup` | **Reclassify** `variation` → **`subpattern`**. | Counting occurrences is the core subpattern of `Frequency Counting & Hash Lookup`, not a minor tweak of another subpattern. Sources: `MIT-6006`, `CLRS-4`, `CPH`. | No | Unlocks proper child variations (`Bounded-Domain Counting Array`, `Window Frequency Delta`). |
| **C5** | `ph-dp-patterns` | `canonicalTopicId: "pat-state-compression-dp"` on the entire 16-node DP family root | Record an explicit `canonicalMappingNote` clarifying `pat-state-compression-dp` is v1.1's *"Multi-Dimensional State Transition DP"* — **and decide in H2** whether to keep `canonicalTopicId` on the root vs move to `ph-dp-bitmask`/`ph-dp-profile`. | Prevents misleading readers who assume `state-compression-dp` means only bitmask/profile DP. Sources: `CPH` Ch. 7, `KT` Ch. 6, `USACO`. | **Yes (proposed v1.2 rename `pat-dp-state-patterns`)** | None inside hierarchy. |
| **C6** | `ph-intervals` | Houses Merging + Intersection + Sweep, while Scheduling lives solely under `ph-greedy-exchange` | Add **`ph-int-scheduling`** (*Non-Overlapping Interval Scheduling*), **`ph-int-partitioning`** (*Min Concurrent Rooms*), and **`ph-int-weighted-dp`** (*Weighted Interval Scheduling: DP + BS* hybrid) directly under `ph-intervals`; cross-link `ph-int-scheduling` ↔ `ph-gr-earliest-finish`. | Interval Merging (sort by start, coalesce), Activity Selection (sort by end, greedy proof), Partitioning (concurrency heap/sweep), and Weighted Scheduling (DP + BS) use **distinct mechanisms**. Sources: `KT` Ch. 4.1 & 6.1, `CLRS-4` Ch. 15.1, `USACO`. | **Yes (flag v1.2 clarify `pat-merge-intervals` title)** | Links `ph-intervals` ↔ `ph-greedy-exchange` ↔ `ph-dp-patterns` ↔ `ph-bs-answer`. |
| **C7** | `ph-gm-functional-decomp` | `subpattern` under `ph-graph-modeling` (`canonicalTopicId: null`) | **Keep classification as-is.** Add child `variation` `ph-gm-functional-jump` (*K-Step Successor Jumps via Binary Lifting*) and cross-link `ph-fs-cycle-detect`. | Properly honors v1.1 D1 (`cp-functional-graph` is a graph class / `data_structure`). Sources: `CPH` Ch. 16, `USACO`. | No | Adds `alg-binary-lifting` link and `ph-fs-cycle-detect` cross-link. |

---

## 3. Part B — Decisions Requiring Human Approval

| ID | Decision Question | Option A (Recommended) | Option B (Alternative) |
| --- | --- | --- | --- |
| **H1** | **Prefix Sum vs Difference Array** | Keep **one** family `ph-prefix-diff` (highlighting duality: integral vs discrete derivative) and add `2D Difference Array`, `Prefix/Suffix Decomposition`, and `Tree Prefix/Diff`. | Split `ph-difference-array` into its own `main_pattern` root (requires deciding `canonicalTopicId` link against `pat-prefix-sum`). |
| **H2** | **`ph-dp-patterns` canonical mapping** | Keep `canonicalTopicId: "pat-state-compression-dp"` temporarily with `canonicalMappingNote` so 23/23 v1.1 traceability remains automated, and queue rename to `pat-dp-state-patterns` in master taxonomy v1.2. | Set `ph-dp-patterns.canonicalTopicId = null` and map `pat-state-compression-dp` to a `State-Compression DP` sub-group covering Bitmask + Profile DP. |
| **H3** | **Meet in the Middle placement** | Promote `ph-meet-in-the-middle` to a standalone `main_pattern` root (19th root family). | Keep as sibling under a new `Exhaustive & Split-Space Search` root grouping Backtracking + Meet in the Middle. |
| **H4** | **Add all 28 verified missing nodes now?** | Add the **high-priority 18 core nodes** (marked ★ below) in pattern-hierarchy v1.1, keeping niche CP extras for v1.2. | Add all 28 meaningful nodes together in pattern-hierarchy v1.1. |

---

## 4. Proposed Meaningful Depth Additions (28 Non-Artificial Nodes)

All entries below passed the non-artificial test (distinct problem shape, invariant, or complexity barrier; backed by cited sources). Items marked **★** are highest-value core additions.

| Family | Proposed Node ID | Name | `nodeType` | Difficulty | Sources |
| --- | --- | --- | --- | --- | --- |
| Sliding Window | `ph-sw-non-shrinking` | Non-Shrinking Max-Length Window ★ | `strategy` | Intermediate | `USACO`, `CPH` |
| Fast & Slow | `ph-fs-cycle-length` | Cycle Length Measurement | `variation` | Beginner | `CP-ALG`, `CPH` |
| Fast & Slow | `ph-fs-palindrome-list` | Midpoint + In-Place Reversal (List) ★ | `hybrid_technique` | Intermediate | `ODS` *(needs 2nd src)* |
| In-Place Lists | `ph-ipl-dummy-sentinel` | Dummy Sentinel Node Strategy ★ | `strategy` | Beginner | `ODS`, `SW-4` |
| Prefix & Diff | `ph-pd-prefix-suffix` | Prefix / Suffix Decomposition ★ | `subpattern` | Beginner | `USACO`, `CPH` |
| Prefix & Diff | `ph-pd-2d-diff` | 2D Difference Array ★ | `variation` | Intermediate | `USACO`, `CPH` |
| Prefix & Diff | `ph-pd-tree-diff` | Tree Prefix Sum / Difference on Trees ★ | `hybrid_technique` | Advanced | `USACO`, `CPH` |
| Hash Lookup | `ph-hl-bounded-array` | Bounded-Domain Counting Array | `variation` | Beginner | `CLRS-4`, `CPH` |
| Hash Lookup | `ph-hl-run-start` | Run-Start Expansion (Consecutive Runs) | `strategy` | Intermediate | `MIT-6006` *(needs 2nd src)* |
| Monotonic | `ph-mono-greedy-budget` | Greedy Monotonic Stack + Remaining Budget ★ | `hybrid_technique` | Intermediate | `USACO`, `CPH` |
| Monotonic | `ph-mono-2d-matrix` | 2D Binary Matrix → Histogram Reduction ★ | `variation` | Advanced | `CPH`, `USACO` |
| Binary Search | `ph-bs-rotated` | Piecewise Monotonic Search (Rotated / Bitonic) ★ | `subpattern` | Intermediate | `CLRS-4` *(needs 2nd src)* |
| Binary Search | `ph-bs-continuous` | Continuous / Floating-Point Binary Search ★ | `variation` | Intermediate | `CPH`, `USACO` |
| Binary Search | `ph-bs-kth-pair` | BS on Answer + Two Pointers / Matrix Count | `hybrid_technique` | Advanced | `USACO`, `CPH` |
| Intervals | `ph-int-scheduling` | Non-Overlapping Interval Scheduling ★ | `subpattern` | Intermediate | `KT`, `CLRS-4` |
| Intervals | `ph-int-partitioning` | Minimum Concurrent Rooms / Partitioning ★ | `subpattern` | Intermediate | `KT`, `USACO` |
| Intervals | `ph-int-weighted-dp` | Weighted Interval Scheduling (DP + BS) ★ | `hybrid_technique` | Intermediate | `KT` Ch. 6.1, `JE` |
| Intervals | `ph-int-gap-detection` | Uncovered Gap / Free-Time Extraction | `variation` | Beginner | `USACO` *(needs 2nd src)* |
| Priority | `ph-ps-indexed-pq` | Indexed Priority Queue (Decrease-Key) | `strategy` | Intermediate | `SW-4`, `CLRS-4` |
| Trees | `ph-tree-diameter` | Tree Diameter (Double-BFS / Two-Max DFS) ★ | `subpattern` | Intermediate | `CPH`, `USACO` |
| Trees | `ph-tree-centroid-dc` | Centroid Decomposition Path Counting | `hybrid_technique` | Advanced | `USACO`, `CP-ALG` |
| Graphs | `ph-gm-bipartite-color` | Bipartite 2-Coloring Check ★ | `subpattern` | Beginner | `CLRS-4`, `KT` |
| Graphs | `ph-gm-topo-dag-dp` | Topological Order + DAG DP ★ | `hybrid_technique` | Intermediate | `CLRS-4`, `CPH` |
| Graphs | `ph-gm-scc-condense-dp` | SCC Condensation + DAG DP | `hybrid_technique` | Advanced | `CPH`, `CP-ALG` |
| Graphs | `ph-gm-functional-jump` | K-Step Functional Jumps (Binary Lifting) | `variation` | Intermediate | `CPH`, `USACO` |
| Backtracking | `ph-bt-dup-skip` | Sorted Duplicate-Skipping Strategy ★ | `strategy` | Intermediate | `JE`, `CPH` |
| Greedy | `ph-gr-two-pass` | Two-Pass Left-Right Greedy | `variation` | Intermediate | `USACO` *(needs 2nd src)* |
| DP Patterns | `ph-dp-path-recon` | DP with Path Reconstruction ★ | `strategy` | Intermediate | `CLRS-4`, `JE` |
| DP Patterns | `ph-dp-prob` | Probability / Expected-Value DP | `subpattern` | Advanced | `CPH`, `KT` |
| DP Patterns | `ph-dp-game` | Impartial Game State DP | `subpattern` | Advanced | `CPH`, `IOI` |
| Queries | `ph-qd-mos-tree` | Mo's Algorithm on Trees (Euler Tour + Mo's) | `hybrid_technique` | Advanced | `CP-ALG`, `USACO` |
| Queries | `ph-qd-offline-sort` | Offline Sort-by-Threshold + DSU / BIT | `subpattern` | Advanced | `CP-ALG`, `USACO` |
| Bitwise | `ph-bit-kernighan` | Lowest-Set-Bit / Kernighan Strategy | `strategy` | Beginner | `CPH`, `CP-ALG` |
| Bitwise | `ph-bit-bitset-dp` | Bitset-Accelerated DP / Reachability | `hybrid_technique` | Advanced | `CPH`, `USACO` |

*(Count note: 34 candidate nodes listed — **20 marked ★** as recommended Priority 1 core additions for pattern-hierarchy v1.1; remaining 14 optional. Single-source rows explicitly flagged to stay `needs_review` per D8 until corroborated.)*

---

## 5. Testing Policy for Pattern Hierarchy v1.1

When approved and implemented, apply: **Build → Test → Fix → Retest → Independently Verify → Approve.**
1. Re-run all 9 structural checks (IDs, `parentId`/`children`, acyclicity, zero orphans, `nodeType`/`hybridComponents`, 23/23 v1.1 patterns, cross-ref & `entityType` alignment, D8 compliance, MD/JSON sync).
2. Add **new semantic validation checks**:
   - Confirm `ph-ipl-cyclic-placement` parent is `ph-hash-lookup` (not linked-list rewiring).
   - Confirm `ph-dnc-bit-coord` parent is `ph-query-decomp` (not `ph-dnc-agg`).
   - Confirm `ph-bt-mitm` is NOT nested under `ph-backtracking` and lists `ds-hash-table` + `alg-binary-search` in `hybridComponents`.
   - Confirm `ph-hl-freq-bucket` has `nodeType === "subpattern"`.
   - Confirm `ph-intervals` contains distinct Merging vs Scheduling vs Partitioning vs Weighted DP nodes.
   - Confirm `ph-dp-patterns` carries explicit `canonicalMappingNote` (or updated mapping per H2).
   - Confirm `0` unintended edits to Master Taxonomy v1.1 or UI/configs.

---

_Proposal complete. Awaiting human decisions on **H1–H4** before updating `pattern-hierarchy.json` and `pattern-hierarchy.md`._
