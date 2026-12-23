# DsAlgo — Master DSA Taxonomy v1.1 Change Proposal

> **Status:** Proposal Only — **Awaiting Human Approval**
>
> **Strict Mode:** None of the existing taxonomy files (`master-dsa-taxonomy.md`, `master-dsa-taxonomy.json`, `research-sources.md`, `taxonomy-review.md`, `taxonomy-audit-report.md`, `audit-verification-report.md`), UI components, backend, database, or config files have been modified.
>
> **Inputs Reviewed:** All five files in `docs/taxonomy/` (`master-dsa-taxonomy.md`, `master-dsa-taxonomy.json`, `taxonomy-audit-report.md`, `audit-verification-report.md`, `taxonomy-review.md`).

---

## 1. Executive Summary & Guiding Principles

Version 1.0 (**250 canonical topics**) is structurally valid (`0` cycles, `0` self-references, `0` duplicate IDs/names, `0` orphans), so Version 1.1 is an **additive, surgical upgrade — not a rewrite**.

### Non-Negotiable Preservation Rules
1. **No silent deletions or ID renames:** Every existing v1.0 topic ID remains valid or is explicitly recorded in a `deprecatedIds` redirect map (`mergedInto` / `splitInto`).
2. **Preserve all valid educational metadata:** Valid summaries, aliases, prerequisites, and multi-source citations remain intact unless specifically corrected below.
3. **Zero fake citations:** Every new source reference must be a verified live URL (HTTP `200`) or verified bibliographic citation (author, title, venue/publisher, year, ISBN where applicable).
4. **Separate facts from choices:** Part A covers confirmed factual/structural fixes; Part B covers architectural choices requiring your explicit sign-off before v1.1 generation.

---

## 2. Proposed Schema Evolution (`1.0.0` → `1.1.0`) — **Proposal Only (Requires Approval)**

### Current v1.0 Topic Shape
```json
{
  "id": "ds-binary-heap",
  "name": "Binary Heap",
  "mainCategory": "Data Structures",
  "subcategory": "Heaps & Priority Queues",
  "entityType": "data_structure",
  "difficulty": "Beginner",
  "aliases": ["Priority Queue", "Min-Heap", "Max-Heap"],
  "prerequisites": ["ds-dynamic-array", "ds-binary-tree"],
  "relatedTopics": ["alg-heapsort", "alg-dijkstra", "pat-top-k", "pat-two-heaps"],
  "summary": "...",
  "sourceRefs": ["CLRS-4", "SW-4", "ODS"],
  "verificationStatus": "verified"
}
```

### Proposed v1.1 Topic Shape (Backward-Compatible Additions)
```json
{
  "id": "ds-binary-heap",
  "name": "Binary Heap",
  "mainCategory": "Data Structures",
  "subcategory": "Heaps & Priority Queues",
  "entityType": "data_structure",
  "isAbstract": false,
  "difficulty": "Beginner",
  "tracks": ["core"],
  "aliases": ["Min-Heap", "Max-Heap"],
  "prerequisites": ["ds-dynamic-array", "ds-binary-tree"],
  "recommendedPrerequisites": [],
  "prerequisiteAnyOf": [],
  "relatedTopics": ["alg-heapsort", "alg-dijkstra", "pat-top-k", "pat-two-heaps"],
  "typedRelations": [
    { "targetId": "adt-priority-queue", "relation": "implements" },
    { "targetId": "alg-heapsort", "relation": "usedBy" },
    { "targetId": "pat-top-k", "relation": "supports" }
  ],
  "summary": "...",
  "sourceRefs": ["CLRS-4", "SW-4", "ODS"],
  "verificationStatus": "verified",
  "statusNote": null,
  "deprecatedAliases": []
}
```

### Summary of Proposed Top-Level Schema Changes
| Field | Change | Purpose | Approval Required? |
| --- | --- | --- | --- |
| `schemaVersion` | `"1.0.0"` → `"1.1.0"` | Tracks backward-compatible upgrade | No (standard versioning) |
| `deprecatedIds` (top-level map) | **New** `{ oldId: { reason, replacedBy: [...] } }` | Prevents broken bookmarks/links whenever a topic is split or merged | Recommended |
| `entityType` enum | Consider adding `"theorem"`, `"complexity_class"`, `"adt"` (or keep 5 values + `isAbstract: boolean`) | Fixes misclassification of theorems (`alg-crt`, `cp-sprague-grundy`), complexity (`par-parameterized`), and ADTs | **Yes — Decision D1** |
| `difficulty` + `tracks` | Keep `difficulty` as `Beginner \| Intermediate \| Advanced`; move `Competitive` to `tracks: ("core" \| "competitive" \| "theory" \| "systems")[]` | Aligns directly with `/roadmap`'s 3 tiers while preserving full competitive filtering | **Yes — Decision D2** |
| `prerequisiteAnyOf` / `recommendedPrerequisites` | **New optional arrays** | Models OR-dependencies (e.g., `par-meet-in-the-middle`: Hash Table **OR** Binary Search) and non-blocking recommendations (e.g., `ds-stack` for `par-recursion`) | **Yes — Decision D3** |
| `typedRelations` | **New optional array** alongside auto-symmetrized `relatedTopics` | Enables accurate Explore graph edges (`implements`, `uses`, `optimizes`, `generalizes`, `contrasts`, `supports`) | **Yes — Decision D4** |

---

## 3. Part A — Prioritized Confirmed Factual & Structural Corrections

These changes resolve verified technical errors, broken citations, difficulty inversions, and DAG defects identified in both `taxonomy-audit-report.md` and `audit-verification-report.md`.

### Priority P0 — Critical Factual, Conflation & Citation Fixes

| Action ID | Topic ID(s) | Exact Proposed Change | Preserved / New ID(s) | Reasoning & Verified Source |
| --- | --- | --- | --- | --- |
| **P0-1** | `ads-sqrt-tree` | Remove incorrect alias `"Disjoint Sparse Table"`. Add **Disjoint Sparse Table** as a standalone `data_structure` (`O(n log n)` build/space, `O(1)` static associative query). Clarify Sqrt Tree (`O(n log log n)` build, `O(1)` query, `O(√n)` point update). | Keep `ads-sqrt-tree`; add `ads-disjoint-sparse-table` | Distinct structures with different update capabilities and build times. Sources: `CP-ALG` (`sqrt-tree.html`, `sparse-table.html`). |
| **P0-2** | `alg-lca-euler-rmq` | Change alias `"Tarjan/Bender-Farach-Colton LCA"` → `"Bender-Farach-Colton LCA"`. Add **Tarjan's Offline LCA** as a separate `algorithm` (DSU + single DFS, `O(n + q α(n))`). | Keep `alg-lca-euler-rmq`; add `alg-tarjan-offline-lca` | Conflates offline DSU algorithm with online Euler Tour ±1 RMQ algorithm. Sources: `CP-ALG` (`lca_tarjan.html`), GFG (`tarjans-off-line-lowest-common-ancestors-algorithm`), `CS166`. |
| **P0-3** | `ads-segment-tree` | Remove confusing alias `"Interval Tree (CP)"` (keep `"Tournament Tree"`). | Keep `ads-segment-tree` | Conflicts with `ads-interval-tree` (CLRS Ch. 17 overlapping-interval augmented BST). Source: `CLRS-4` (Ch. 17). |
| **P0-4** | `cp-cht` | Split into **Convex Hull Trick** (`technique`) and **Li Chao Tree** (`data_structure`). | Keep `cp-cht` (narrowed to CHT `technique`); add `cp-li-chao-tree` (`data_structure`) — zero broken IDs! | Conflates DP optimization technique with specialized segment-tree data structure. Sources: `CP-ALG` (`convex_hull_trick.html`), GFG (`introduction-to-li-chao-tree`). |
| **P0-5** | `ads-pairing-heap` | Replace unsupported `CP-ALG` citation with primary paper: **Fredman, Sedgewick, Sleator & Tarjan (1986)**, *"The pairing heap: A new form of self-adjusting heap"*, *Algorithmica*. | Keep `ads-pairing-heap` | `cp-algorithms.com` has no dedicated Pairing Heap article (only *Randomized Heap*). |
| **P0-6** | `ads-leftist-heap` | Replace unsupported `CP-ALG` citation with **Crane (1972) / Knuth TAOCP Vol. 3** (Leftist Heap) and **Sleator & Tarjan (1986)**, *"Self-Adjusting Heaps"*, *SIAM J. Comput.* (Skew Heap). Consider noting `ads-randomized-heap` (`CP-ALG`) as related. | Keep `ads-leftist-heap` | `cp-algorithms.com` covers Randomized Heap, not Leftist/Skew Heaps. |
| **P0-7** | `ads-wavelet-tree` | Replace unsupported `CP-ALG` citation with primary paper: **Grossi, Gupta & Vitter (2003)**, *"High-order entropy-compressed text indexes"*, *ACM–SIAM SODA 2003*. | Keep `ads-wavelet-tree` | `cp-algorithms.com` has no dedicated Wavelet Tree article. |
| **P0-8** | `alg-timsort` | Replace unsupported `NIST-DADS` citation with **Tim Peters (2002)**, CPython `Objects/listsort.txt` (`HTTP 200` verified) and GFG `timsort` (`HTTP 200` verified). | Keep `alg-timsort` | NIST DADS has no Timsort entry. |
| **P0-9** | `pat-cyclic-sort` | Remove unsupported `NIST-DADS` citation. Clarify summary & alias to explicitly contrast `O(n)` **Index-as-Hash (`1..n` placement)** against **Cycle Sort** (`O(n²)` optimal-write comparison sort documented on GFG). Keep `verificationStatus: "needs_review"` unless paired with a second formal source. | Keep `pat-cyclic-sort` | Prevents conflation with Cycle Sort (`GFG: /dsa/cycle-sort/`). |
| **P0-10** | `ads-lsm-tree` | Replace unsupported standalone `NIST-DADS` citation with primary paper: **O'Neil, Cheng, Gawlick & O'Neil (1996)**, *"The Log-Structured Merge-Tree (LSM-tree)"*, *Acta Informatica* (optionally note NIST DADS covers `SSTable`, not standalone LSM-Tree). | Keep `ads-lsm-tree` | Verified primary paper metadata. |
| **P0-11** | `ads-hyperloglog` | Add primary paper citation: **Flajolet, Fusy, Gandouet & Meunier (2007)**, *"HyperLogLog: the analysis of a near-optimal cardinality estimation algorithm"* alongside verified `NIST-DADS` reference. | Keep `ads-hyperloglog` | Resolves `taxonomy-review.md` note awaiting Flajolet et al. (2007) citation. |
| **P0-12** | `research-sources.md` | (a) Complete `KT` metadata: **1st ed., Pearson / Addison-Wesley, 2005, ISBN-13: `9780321295354`**. (b) Correct `NIST-DADS` note (`https://xlinux.nist.gov/dads/` still returns `HTTP 200` directly with no redirect). (c) Register new primary source keys: `FSST-86`, `ST-86`, `KNUTH-TAOCP3`, `GGV-03`, `ONEIL-96`, `FFGM-07`, `CPYTHON-SORT`, `GFG`. (d) Fix `SW-4` / `CPH` final redirect notes (`/home/`, `/book/index.php`). | Documentation update | Directly verified during audit + verification passes. |

*(Note: Also record the minor meta-correction in `taxonomy-audit-report.md` line 20 note if keeping historical audit trail unchanged — do NOT rewrite the historical audit report, simply note it here and address `par-online`/`par-approximation` aliases in P1-6 below.)*

---

### Priority P1 — Prerequisite DAG Repairs, Alias Precision & Structural Cleanups

#### P1-A: Resolve All 5 Confirmed Difficulty Inversions
| Topic ID | Current Difficulty → Prereq | Proposed Fix | Result |
| --- | --- | --- | --- |
| `ds-ordered-set` | `Beginner` → `ds-red-black-tree` (`Intermediate`) | Decouple ADT from RB-Tree (remove `ds-red-black-tree` prereq; add `implements` reverse edge from `ds-red-black-tree` / `ds-avl-tree`). Split Ordered Set vs Ordered Map (see Part B **D1**). | Inversion eliminated |
| `pat-merge-intervals` | `Beginner` → `par-greedy` (`Intermediate`) | Move `par-greedy` to `relatedTopics`; keep sorting prereq (`alg-mergesort`). | Inversion eliminated |
| `pat-subset-backtracking` | `Beginner` → `par-backtracking` (`Intermediate`) | Raise `pat-subset-backtracking` difficulty from `Beginner` → `Intermediate`. | Matches recursion-tree complexity |
| `tech-tabulation` | `Beginner` → `par-dynamic-programming` (`Intermediate`) | Raise `tech-tabulation` and `tech-memoization` difficulty from `Beginner` → `Intermediate` (consistent with DP). | Consistent DP progression |
| `ads-bloom-filter` | `Intermediate` → `tech-universal-hashing` (`Advanced`) | Replace `tech-universal-hashing` prereq with `ds-hash-table` (alongside `ds-bit-array`); move `tech-universal-hashing` to `relatedTopics` / `recommendedPrerequisites`. | Intuitive Bloom Filter taught before hash families |

#### P1-B: Repair Illogical & Missing Prerequisites
| Topic ID | Change Type | Exact Edit | Reasoning |
| --- | --- | --- | --- |
| `par-greedy` | Remove | Remove `alg-mergesort` from `prerequisites` (keep `[]`, link sorting as `relatedTopics`). | Greedy paradigm does not require Mergesort specifically. |
| `ds-binary-tree` | Remove | Remove `ds-singly-linked-list` from `prerequisites` (move to `relatedTopics`). | Binary trees are independent of linked lists (can be array-backed). |
| `ds-n-ary-tree` | Remove | Remove `ds-dynamic-array` from `prerequisites`. | Avoids tying abstract tree definition to children-vector representation. |
| `par-recursion` | Soften | Move `ds-stack` from `prerequisites` to `relatedTopics` (or `recommendedPrerequisites`). | CS1 teaches recursion before explicit Stack implementation. |
| `ds-circular-queue` | Simplify | Depend on `ds-static-array` + `ds-queue` (once Queue ADT is decoupled from concrete list prereqs). | Removes unnecessary concrete-list dependency chain. |
| `alg-dijkstra` | Add | Add `par-greedy` to `prerequisites` (`alg-bfs` to `recommendedPrerequisites`/`relatedTopics`). | Correctness relies on greedy edge relaxation (`GFG: dijkstras-shortest-path-algorithm-greedy-algo-7`). |
| `alg-a-star` | Add | Add `alg-dijkstra` to `prerequisites`. | Directly builds on Dijkstra with an admissible heuristic (`GFG: a-search-algorithm`). |
| `alg-miller-rabin` | Add | Add `par-randomized` to `prerequisites`. | Probabilistic primality test (`CLRS-4` Ch. 31). |
| `ds-min-stack-queue` | Split (recommended) | Keep `ds-min-stack-queue`? Prefer splitting into `ds-min-stack` (prereq: `ds-stack`) and `ds-min-queue` (prereq: `ds-queue`, `ds-deque`) with `deprecatedIds` mapping `ds-min-stack-queue` → both! | Eliminates false `ds-deque` prerequisite on Min Stack. |
| `par-meet-in-the-middle` | Annotate | Express `ds-hash-table` **OR** `alg-binary-search` via `prerequisiteAnyOf` (if D3 approved) or clarify in `summary`. | Currently implies conjunctive AND. |

#### P1-C: Transitive Reduction (Remove 33 Redundant Prerequisite Edges)
Run automated **transitive reduction** on the finalized v1.1 prerequisite DAG so every entry stores **only direct prerequisites** (removing all 33 redundant edges such as `ds-circular-queue → ds-static-array` when implied via `ds-queue`, `alg-ford-fulkerson → ds-adjacency-list` implied via `alg-dfs`, `cp-sos-dp → tech-bit-manipulation` implied via `tech-bitmask-dp`, `ads-rollback-dsu → ds-dsu` implied via `tech-union-by-rank`). *Re-verify zero cycles and identical reachability closure before and after reduction.*

#### P1-D: Tighten Overly Broad / Misleading Aliases
| Topic ID | Alias Removed / Adjusted | Reason |
| --- | --- | --- |
| `ds-open-addressing` | Remove `"Linear Probing"` | Linear probing is one probing strategy (alongside quadratic/double hashing), not a synonym. |
| `ds-n-ary-tree` | Remove `"K-ary Tree"` | `K-ary Tree` bounds branching factor to `≤ k`, unlike unrestricted general trees. |
| `ds-string` | Remove `"Sequence"` | Too generic; conflicts with arrays/lists/general sequences. |
| `par-approximation` | Remove `"PTAS / FPTAS"` | Specific subclasses of approximation schemes, not synonyms for the whole paradigm. |
| `par-online` | Remove `"Competitive Analysis"` | Analysis framework evaluating online algorithms, not a synonym for the algorithms themselves. |
| `ds-red-black-tree` | Qualify `"Left-Leaning Red-Black Tree"` (note as variant in summary or future child node) | Distinct simplified variant (Sedgewick), not an identical synonym. |
| `alg-gaussian-elimination` | Qualify `"Gauss-Jordan Elimination"` (note as RREF variant in summary) | Distinct full row-reduction variant. |
| `ds-binary-heap` | Remove `"Priority Queue"` *(once `adt-priority-queue` is approved in D1)* | ADT vs concrete heap implementation (`algs4` §2.4). |
| `ds-hash-table` | Remove `"Dictionary"` *(once `adt-map` is approved in D1)* | ADT vs concrete hash implementation (`algs4` §3.1). |
| `alg-01-bfs` | Change `"Dial's Algorithm (k=1)"` → summary note ("special case of Dial's algorithm for edge weights in {0, 1}") | Avoids aliasing general `k`-bucket Dial's Algorithm to `0-1 BFS`. |
| `alg-ford-fulkerson` | Clarify summary & note as augmenting-path **method/framework** (deterministic runtime depends on path-selection subroutine) | Matches `CLRS-4` Ch. 24 and `CP-ALG`. |
| `alg-crt` | Rename display label to `"Chinese Remainder Theorem — Constructive Algorithm"` *(or split theorem vs algorithm under D1)* | Separates theorem from constructive Extended-GCD algorithm. |
| `cp-sprague-grundy` | Clarify/split theorem vs `mex`/nimber computation algorithm *(pending D1)* | A theorem is not an algorithm. |
| `par-parameterized` | Rename or reclassify *(pending D1)* | Complexity framework rather than a single algorithm paradigm (`KT` Ch. 10). |
| `cp-functional-graph` | Reclassify as graph class / rename to `"Functional Graph Cycle-Tree Decomposition"` *(pending D1)* | A functional graph is a graph family, not a pattern (`CPH` Ch. 16). |
| `ads-cache-oblivious` | Reclassify as design model/property (`technique` or `paradigm`) rather than a single concrete `data_structure` | Represents a family/model (`MIT-6851`). |
| `cp-dynamic-connectivity` | Rename display label clearly to `"Offline Dynamic Connectivity (Segment Tree over Time)"` and add optional cross-link to Holm–de Lichtenberg–Thorup online connectivity | Avoids conflating offline deletion with online dynamic connectivity (`CS166`). |

---

### Priority P2 — Relationship Graph Normalization & Completeness

1. **Symmetrize `relatedTopics` (eliminating 293 one-way edges):**
   - Generate bidirectional `relatedTopics` automatically in the build script so if `A` links `B`, `B` links `A` — guaranteeing seamless navigation in Explore views.
   - Optionally migrate to `typedRelations` pending **Decision D4**.
2. **Add the 9 missing patterns to `crossRelationships.patternToDataStructures`:**
   - `pat-in-place-reversal` → `ds-singly-linked-list`, `ds-doubly-linked-list`
   - `pat-dutch-national-flag` → `ds-static-array`, `ds-dynamic-array`
   - `pat-cyclic-sort` → `ds-static-array`, `ds-dynamic-array`
   - `pat-subset-backtracking` → `ds-dynamic-array`, `ds-stack`
   - `pat-merge-sort-inversions` → `ds-static-array`, `ds-dynamic-array`, `ads-fenwick-tree`
   - `pat-exchange-argument` → `ds-static-array`, `ds-dynamic-array`
   - `pat-state-compression-dp` → `ds-static-array`, `ds-matrix`, `ds-bit-array`
   - `cp-kth-order-range` → `ads-persistent-segtree`, `ads-wavelet-tree`
   - `cp-functional-graph` *(if retained as pattern)* → `ds-static-array`, `ds-adjacency-list`
3. **Sync `ds-binary-heap` & `ds-string` missing direct links** (`ds-binary-heap` ↔ `pat-k-way-merge`; `ds-string` ↔ `alg-z-function`, `alg-rabin-karp`).
4. **Derive `dataStructureToPatterns` purely from `patternToDataStructures`** inside the generator script so the two maps can never drift.
5. **Reconcile `ds-dsu` / `ds-trie` / `ds-bst` / `ds-avl-tree` / `ds-red-black-tree` / `ds-sparse-table` / `ads-treap` / `ads-splay-tree` pattern coverage** where meaningful (e.g., `ds-sparse-table` supporting RMQ/binary-lifting queries; `ds-trie` supporting prefix-matching patterns).

---

### Priority P3 — High-Value Missing Foundational Topics (Targeted Additions Only)

No filler topics. Add only verified foundational gaps supported by core textbooks/courses:

| Proposed ID | Name | Category / Type | Difficulty (v1.1 proposed) | Source(s) |
| --- | --- | --- | --- | --- |
| `thm-complexity-classes` *(or `par-complexity-classes` pending D1)* | Complexity Classes (`P`, `NP`, `co-NP`, `NP-Complete`, `NP-Hard`, `PSPACE`) | Theory & Complexity | Advanced | `CLRS-4` (Ch. 34), `KT` (Ch. 8–9), `JE` (Ch. 12), `GFG` |
| `thm-cook-levin` | Cook–Levin Theorem & Classic NP-Complete Reductions | Theory & Complexity | Advanced | `CLRS-4` (Ch. 34), `KT` (Ch. 8), `GFG` (`introduction-to-np-completeness`) |
| `ds-2-3-tree` | 2-3 Tree | Data Structures / `data_structure` | Intermediate | `SW-4` (Ch. 3) |
| `ds-2-3-4-tree` | 2-3-4 Tree | Data Structures / `data_structure` | Intermediate | `SW-4` (Ch. 3), `CS166` |
| `ads-disjoint-sparse-table` | Disjoint Sparse Table | Advanced DS / `data_structure` | Advanced (`track: competitive`) | `CP-ALG` (`sparse-table.html`) |
| `alg-tarjan-offline-lca` | Tarjan's Offline LCA | Algorithms / `algorithm` | Advanced (`track: competitive`) | `CP-ALG` (`lca_tarjan.html`), `GFG` |
| `cp-li-chao-tree` | Li Chao Tree | CP Concepts / `data_structure` | Advanced (`track: competitive`) | `CP-ALG` (`convex_hull_trick.html`), `GFG` |
| `alg-orientation-predicate` | Orientation Predicates (Cross Product / CCW) | Algorithms / `algorithm` | Beginner | `CPH` (Ch. 29), `CP-ALG` |
| `alg-polygon-area` | Polygon Area (Shoelace Formula) | Algorithms / `algorithm` | Intermediate | `CPH` (Ch. 29), `CP-ALG` |
| `alg-point-in-polygon` | Point-in-Polygon (Ray Casting / Winding Number) | Algorithms / `algorithm` | Intermediate | `CPH` (Ch. 29), `CP-ALG` |
| `alg-kasai-lcp` | Kasai's LCP Algorithm | Algorithms / `algorithm` | Advanced | `CP-ALG`, `CS166` |
| `alg-ukkonen` | Ukkonen's Suffix Tree Algorithm | Algorithms / `algorithm` | Advanced | `CP-ALG`, `CS166` |
| `alg-sais` | SA-IS (Linear Suffix Array Construction) | Algorithms / `algorithm` | Advanced | `CS166` |
| `alg-bwt` | Burrows–Wheeler Transform (BWT) & FM-Index | Advanced DS / `algorithm` | Advanced | `NIST-DADS` / primary paper (confirm exact citation before adding!) |
| `tech-combinatorics-basics` | Binomial Coefficients, Lucas's Theorem & Catalan Numbers | Algorithmic Techniques | Intermediate | `CPH` (Ch. 22), `CP-ALG` |
| `tech-euler-totient` | Euler's Totient Function (φ) | Algorithmic Techniques | Intermediate | `CPH` (Ch. 21), `CP-ALG` |
| `alg-reservoir-sampling` | Reservoir Sampling | Algorithms / `algorithm` | Intermediate | `KT` (Ch. 13), `NIST-DADS` (confirm before finalizing!) |
| `tech-probability-foundations` | Linearity of Expectation & Tail Bounds (Markov / Chernoff) | Algorithmic Techniques | Advanced | `KT` (Ch. 13), `CS166`, `CPH` (Ch. 24) |
| `alg-dials` | Dial's Algorithm (Bucketed Dijkstra) | Algorithms / `algorithm` | Intermediate (`track: competitive`) | `CP-ALG` |
| `ds-merge-sort-tree` | Merge Sort Tree | Advanced DS / `data_structure` | Advanced (`track: competitive`) | `CP-ALG` |

**Optional / Deferred Beyond v1.1** (keep out of v1.1 unless requested): `Rope`, `Voronoi Diagram`, `Delaunay Triangulation`, `FWHT`, `Berlekamp–Massey`, `Generating Functions`, `2D Segment/Fenwick Tree`, `Matroid Intersection`, `Retroactive DS`, `Holm Dynamic Connectivity`.

---

## 4. Part B — Decisions Requiring Human Approval (Unresolved)

Do **not** implement these until you approve a direction for each:

| ID | Decision Question | Option A (Recommended) | Option B (Alternative) | Impact |
| --- | --- | --- | --- | --- |
| **D1** | **Expand `entityType`?** | Add `adt`, `theorem`, `complexity_class` (or keep `data_structure` + `isAbstract: true` for ADTs) | Keep strictly 5 values (`data_structure`, `algorithm`, `pattern`, `technique`, `paradigm`) and annotate subtypes in metadata | Fixes misclassifications of `alg-crt`, `cp-sprague-grundy`, `par-parameterized`, `ds-ordered-set`, `Priority Queue ADT`, `Map/Dictionary ADT`, `Set ADT`. |
| **D2** | **Move `Competitive` out of `difficulty`?** | Keep `difficulty` as 3 tiers (`Beginner`, `Intermediate`, `Advanced`) matching `/roadmap`, and add `tracks: ["core" \| "competitive" \| "theory" \| "systems"]` | Keep `Competitive` as a 4th difficulty level (requires updating `/roadmap` later) | Affects 45 topics currently labeled `Competitive` (e.g., `alg-spfa`, `cp-functional-graph`, `ads-sqrt-tree`). |
| **D3** | **Add `prerequisiteAnyOf` / `recommendedPrerequisites`?** | Add both optional arrays so OR-deps (`par-meet-in-the-middle`) and soft recs (`par-recursion` → `ds-stack`) are modeled precisely | Keep single conjunctive `prerequisites` array and document exceptions in `summary` | Improves accuracy of future interactive prerequisite graphs. |
| **D4** | **Typed relationship edges?** | Auto-symmetrize `relatedTopics` **and** introduce `typedRelations` (`implements`, `uses`, `optimizes`, `generalizes`, `contrasts`, `supports`) | Auto-symmetrize untyped `relatedTopics` only for v1.1 | Enables richer future Explore visualization; adds ~50–100 lines of schema/validation logic. |
| **D5** | **Merge `pat-sweep-line` and `tech-sweep-line`?** | Merge into canonical `tech-sweep-line` and add `pat-sweep-line` to `deprecatedIds` pointing to `tech-sweep-line` (tag it for Pattern view) | Keep both separate entries cross-linked | Eliminates the single intentional duplicate in v1.0. |
| **D6** | **Split grouped algorithms now or later?** | Split **high-confusion pairs now** (`ds-min-stack-queue` → Min Stack + Min Queue; `ds-ordered-set` → Ordered Set + Ordered Map; `alg-tarjan-scc` → Tarjan + Kosaraju) and defer minor splits (`Graham`/`Monotone`, `Floyd`/`Brent`, `Euclidean`/`Extended`) to chapter authoring | Split all grouped entries now (~8 extra nodes) OR keep all grouped until chapter authoring | Balances canonical precision vs keeping v1.1 compact. |
| **D7** | **Systems/Engineering track placement?** | Keep `ads-lsm-tree`, `alg-timsort`, `tech-cache-conscious-layout` inside the taxonomy tagged `tracks: ["systems"]` | Move them out of core DSA into a separate future Systems doc | Preserves breadth without cluttering core DSA roadmap. |
| **D8** | **Two-source verification mandate?** | Require **≥ 2 independent verified sources** (or 1 seminal peer-reviewed paper) for `verificationStatus: "verified"`; mark remaining single-source topics `needs_review` until corroborated | Allow single authoritative textbook/course source (`CLRS-4`, `KT`, `CS166`, `MIT-6851`) to count as `verified` | Determines how many of the 57 single-source entries stay `needs_review` in v1.1. |

---

## 5. ID Preservation & Deprecation Policy

No v1.0 ID will ever be silently removed. Any split or merge will be recorded under top-level `deprecatedIds`:

```json
"deprecatedIds": {
  "pat-sweep-line": {
    "reason": "Merged into canonical Sweep Line Technique entry to preserve uniqueness (if D5 Option A approved).",
    "replacedBy": ["tech-sweep-line"]
  },
  "ds-min-stack-queue": {
    "reason": "Split so Min Stack does not inherit Min Queue's Deque prerequisite (if D6 approved).",
    "replacedBy": ["ds-min-stack", "ds-min-queue"]
  }
}
```

- `ads-sqrt-tree` stays valid (`ads-disjoint-sparse-table` added alongside).
- `cp-cht` stays valid (`cp-li-chao-tree` added alongside).
- `alg-lca-euler-rmq` stays valid (`alg-tarjan-offline-lca` added alongside).

---

## 6. Testing & Validation Requirements for v1.1 Build

When v1.1 is approved and generated, an automated validation script **must pass 100%** of these gates before replacing or publishing v1.0:

1. **Schema validation:** Every topic satisfies the approved v1.1 JSON Schema (required fields, valid enums, no extraneous typos).
2. **ID & name uniqueness:** `0` duplicate canonical IDs, `0` duplicate names, `0` alias-to-name collisions across distinct entries.
3. **Deprecation coverage:** Every v1.0 ID (`250` IDs from `master-dsa-taxonomy.json` v1.0) appears in either `v1.1.topics` **or** `v1.1.deprecatedIds` (100% traceability, `0` silent deletions).
4. **DAG & transitive integrity:**
   - `0` circular dependencies in `prerequisites`.
   - `0` self-references in `prerequisites`, `recommendedPrerequisites`, or `relatedTopics`.
   - `0` redundant transitive edges in `prerequisites` (after transitive reduction).
   - `0` difficulty inversions (`difficulty(topic) >= difficulty(prereq)` for every hard prerequisite).
5. **Relationship symmetry & map sync:**
   - `100%` symmetry in `relatedTopics` (`0` one-way edges).
   - `100%` of `entityType == "pattern"` entries mapped in `patternToDataStructures` (or explicitly documented why not).
   - `dataStructureToPatterns` computed deterministically from `patternToDataStructures`.
6. **Source integrity:**
   - Every `sourceRefs` key exists in `research-sources.md`.
   - Every external URL in `research-sources.md` verified live (`HTTP 200`, or bot-blocked status explicitly noted).
   - Enforce Decision D8 minimum source rule for `verificationStatus: "verified"`.
7. **Sync check:** Regenerate `master-dsa-taxonomy.md` directly from `master-dsa-taxonomy.json` and assert summary counts match exactly.
8. **Optional app check:** Confirm zero unintended edits to `src/`, `index.html`, or `package.json`.

---

## 7. Unresolved Technical Details to Confirm Before Editing

- Verify exact primary paper/source reference for **`alg-bwt`** (Burrows & Wheeler, 1994, DEC SRC Research Report 124; Ferragina & Manzini, 2000 for FM-Index) and **`alg-reservoir-sampling`** (Vitter, 1985, *ACM TOMS*) via search before adding them to `research-sources.md` during v1.1 implementation.
- Check live canonical URLs for newly proposed paper records (ACM DL / DOI / publisher pages) — never cite unverified links.

---

_Proposal complete. No existing taxonomy files, UI code, backend, database, or configuration files were modified. Awaiting human approval on Decisions D1–D8 before creating Master DSA Taxonomy v1.1._
