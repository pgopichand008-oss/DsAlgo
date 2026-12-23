   # DsAlgo — Independent Taxonomy Quality Audit Report (Draft v1.0)

   > **Audit Scope:** Independent technical and editorial audit of `master-dsa-taxonomy.md`, `master-dsa-taxonomy.json`, `research-sources.md`, and `taxonomy-review.md`.
   >
   > **Strict Mode:** Read-only audit. None of the four existing taxonomy files, UI pages, or configs were modified. This report does **not** approve or publish Draft v1.0.

   ---

   ## 1. Executive Summary

   Draft v1.0 establishes a solid, well-structured foundation (**250 canonical topics**, **0 duplicate IDs/names**, **0 prerequisite cycles**, **0 self-references**, **0 orphan topics**, and verified summary counts). All **14 live reference URLs** returned **HTTP 200** during direct verification.

   However, this independent audit identified **concrete technical defects, unsubstantiated single-source citations, ADT/implementation conflations, prerequisite logic errors, asymmetric relationship graphs, and key missing foundational topics** that should be resolved before locking Version 1.1 or mapping the taxonomy into the frontend/database schema.

   ### Snapshot of Audit Findings

   | Audit Dimension | Result | Severity |
   | --- | --- | --- |
   | **Structural Integrity** | 0 cycles, 0 broken refs, 0 self-loops, 0 ID/name collisions, counts match JSON | Pass |
   | **Technical Alias / Factual Errors** | **4 critical factual/alias errors** (`ads-sqrt-tree`, `alg-lca-euler-rmq`, `ads-segment-tree`, `par-online`/`par-approximation`) | **Critical** |
   | **Citation Accuracy** | **6 misattributed/unsupported topic citations** (`ads-pairing-heap`, `ads-leftist-heap`, `ads-wavelet-tree`, `alg-timsort`, `pat-cyclic-sort`, `ads-lsm-tree`) + 57 single-source topics | **Critical** |
   | **Classification & ADT Conflation** | **9 ADT/method/theorem/structure misclassifications or conflations** | **High** |
   | **Prerequisite Graph** | **5 difficulty inversions**, **33 redundant transitive edges**, and **several illogical dependencies** (e.g., `par-greedy` → `alg-mergesort`, `ds-binary-tree` → `ds-singly-linked-list`) | **High** |
   | **Relationship Symmetry & Coverage** | **293 one-way vs 85 symmetric** `relatedTopics` edges; **9 patterns missing** from `patternToDataStructures`; only **25/74** DS appear in `dataStructureToPatterns` | **Medium** |
   | **Difficulty Model** | `Competitive` conflates *difficulty* with *domain/track*; currently mismatches `/roadmap` (3 tiers) | **Medium** |
   | **Coverage Gaps** | Missing core complexity theory (`P`, `NP`, `NP-Complete`, `NP-Hard`), formal ADTs, `2-3`/`2-3-4` trees, key string/geometry/math topics | **High** |

   ---

   ## 2. Critical Technical Errors

   These entries contain factually incorrect aliases, conflate distinct algorithms/data structures, or cite sources that do not actually document them.

   | Topic ID | Current Classification | Recommended Correction | Reason | Supporting Source | Confidence |
   | --- | --- | --- | --- | --- | --- |
   | `ads-sqrt-tree` | `Advanced Data Structures` / `data_structure` (alias: `"Disjoint Sparse Table"`) | Remove `"Disjoint Sparse Table"` alias and split **Disjoint Sparse Table** into its own `data_structure` entry. | Sqrt Tree (`O(n log log n)` build, `O(1)` query, `O(√n)` update) and Disjoint Sparse Table (`O(n log n)` build, `O(1)` query, static/immutable) are **two distinct data structures** with different asymptotics and update capabilities. | `CP-ALG` | **High** |
   | `alg-lca-euler-rmq` | `Algorithms` / `algorithm` (alias: `"Tarjan/Bender-Farach-Colton LCA"`) | Change alias to `"Bender-Farach-Colton LCA"` only. Add **Tarjan's Offline LCA** as a separate `algorithm` entry (or cross-reference under DSU). | Tarjan's offline LCA uses **Disjoint Set Union** and runs *offline* in `O(n + q α(n))`. Bender–Farach–Colton uses **Euler Tour + ±1 RMQ** and runs *online* in `O(n)` preprocessing / `O(1)` query. They are fundamentally different algorithms. | `CS166`, `CP-ALG` | **High** |
   | `ads-segment-tree` | `Advanced Data Structures` / `data_structure` (alias: `"Interval Tree (CP)"`) | Remove `"Interval Tree (CP)"` alias (keep `"Tournament Tree"` or add `"Range Tree (static 1D)"` note). | Creates dangerous naming confusion with `ads-interval-tree` (*Interval Tree*), a completely different augmented BST designed for overlapping interval queries. | `CLRS-4`, `CP-ALG` | **High** |
   | `cp-cht` | `Competitive Programming Concepts` / `technique` (`"Convex Hull Trick (CHT) & Li Chao Tree"`) | Split into two entries: **Convex Hull Trick** (`technique`) and **Li Chao Tree** (`data_structure`). | Conflates a DP optimization *technique* (maintaining a linear envelope via deque/stack) with a concrete *segment-tree-like data structure* (Li Chao Tree). | `USACO`, `CP-ALG` | **High** |
   | `ads-pairing-heap`, `ads-leftist-heap`, `ads-wavelet-tree` | `sourceRefs`: `["CP-ALG"]` (pairing/wavelet single-sourced to `CP-ALG`) | Replace or supplement `CP-ALG` with verified primary/textbook sources (e.g., Fredman et al. 1986 for Pairing Heap; Sleator & Tarjan 1986 for Skew Heap; Grossi et al. 2003 for Wavelet Tree). | Live check of `cp-algorithms.com` confirmed **none** of Pairing Heap, Leftist Heap, Skew Heap, or Wavelet Tree currently have dedicated articles there (it covers *Randomized Heap* instead). | Live site check (`cp-algorithms.com`) | **High** |
   | `alg-timsort`, `pat-cyclic-sort` | `sourceRefs`: `["NIST-DADS"]` | Replace `NIST-DADS` with authoritative primary references (Tim Peters' `listsort.txt` / Python docs for Timsort; remove or properly source Cyclic Placement). | Live check of `xlinux.nist.gov/dads/` confirmed neither **Timsort** nor **Cyclic Sort** has a dedicated entry in NIST DADS. | Live site check (`xlinux.nist.gov/dads/`) | **High** |
   | `ads-lsm-tree` | `sourceRefs`: `["NIST-DADS"]` | Cite O'Neil et al. (1996) and/or Kleppmann (*Designing Data-Intensive Applications*) and note NIST DADS documents `SSTable` (referencing LSM-trees) rather than a standalone LSM-Tree article. | Unsupported standalone citation in `NIST-DADS`. | Live site check (`xlinux.nist.gov/dads/`) | **High** |

   ---

   ## 3. Coverage Audit — Missing Topics

   Draft v1.0 covers foundational/intermediate DSA, classic graphs, and competitive programming well, but has notable gaps in **complexity theory**, **abstract data types**, **string indexing/compression**, **computational geometry**, and **mathematical foundations** (only adding genuinely important topics — not inflating count).

   | Area | Missing Topic | Recommended Category / Type | Reason Missing Matters | Supporting Source | Confidence |
   | --- | --- | --- | --- | --- | --- |
   | **Complexity Theory** | **Complexity Classes (`P`, `NP`, `co-NP`, `NP-Complete`, `NP-Hard`, `PSPACE`)** | `Algorithmic Paradigms` (or new `Theory & Complexity` domain) / concept or sub-taxonomy | Currently `par-approximation` and `par-reduction` exist, and `alg-hamiltonian-path` sits in `"NP-Hard & Exact Algorithms"`, **without defining P, NP, NP-Completeness, or Cook-Levin**. | `CLRS-4` (Ch. 34), `KT` (Ch. 8–9), `JE` (Ch. 12) | **High** |
   | **Complexity Theory** | **Cook–Levin Theorem & Classic NP-Complete Reductions (3-SAT, Clique, Vertex Cover, Subset Sum)** | `Algorithms` / Theory | Core university CS requirement missing despite `CLRS-4` and `KT` being primary sources. | `CLRS-4` (Ch. 34), `KT` (Ch. 8) | **High** |
   | **ADTs (Foundational)** | **Priority Queue ADT**, **Map / Dictionary ADT**, **Set ADT**, **Bag / Multiset ADT** | `Data Structures` / `data_structure` (with `isAbstract: true` flag) | Learners must distinguish *what operations an interface guarantees* from *which concrete structure implements it* (Heap vs Fibonacci Heap vs BST vs Hash Table). | `SW-4` (Ch. 1, 2, 3), `CLRS-4` | **High** |
   | **Balanced Trees** | **2-3 Tree** and **2-3-4 Tree** | `Data Structures` / `data_structure` | Essential pedagogical bridge between Binary Search Trees, Red-Black Trees (isometry), and B-Trees. | `SW-4` (Ch. 3), `CS166` | **High** |
   | **Graph Algorithms** | **Tarjan's Offline LCA** | `Algorithms` / `algorithm` | Distinct from Binary Lifting and Euler+RMQ; classic showcase of DSU. | `CP-ALG`, `CLRS-4` | **High** |
   | **Graph Algorithms** | **Dial's Algorithm** (Bucketed Dijkstra) & **Graph Coloring** | `Algorithms` / `algorithm` | Currently Dial's is only a narrow alias (`k=1`) on `alg-01-bfs`. | `CP-ALG`, `KT` (Ch. 8) | **Medium** |
   | **Graph Algorithms** | **Maximum Flow — Min-Cut Theorem** & **Bipartite Theorems (Hall's, Kőnig's)** | Theory / Reference nodes | Currently assumed implicitly inside `alg-ford-fulkerson` and `alg-hopcroft-karp`. | `CLRS-4` (Ch. 24–25), `KT` (Ch. 7) | **High** |
   | **String Algorithms** | **Kasai's LCP Algorithm**, **Ukkonen's Algorithm**, **SA-IS**, **Burrows–Wheeler Transform (BWT) & FM-Index** | `Algorithms` / `Advanced Data Structures` | `Kasai`, `Ukkonen`, and `SA-IS` are construction algorithms folded silently inside data structure entries; BWT/FM-Index are foundational text-indexing tools. | `CS166`, `CP-ALG` | **High** |
   | **Computational Geometry** | **Point-in-Polygon (Ray Casting / Winding Number)**, **Polygon Area (Shoelace)**, **Orientation Predicates (Cross Product)** | `Algorithms` / `algorithm` | `alg-convex-hull` cites "orientation predicates" without having them in the taxonomy; Shoelace and Point-in-Polygon are in `CPH` Ch. 29. | `CPH` (Ch. 29), `CP-ALG` | **High** |
   | **Computational Geometry** | **Voronoi Diagram** & **Delaunay Triangulation** | `Advanced Data Structures` / `Algorithms` | Standard advanced computational geometry topics absent from Draft v1.0. | Standard CG / `NIST-DADS` | **Medium** |
   | **Mathematical Foundations** | **Combinatorics Basics (Binomial Coefficients, Lucas's Theorem, Catalan Numbers)**, **Euler's Totient Function (φ)**, **Extended Math (Discrete Log / Baby-Step Giant-Step)** | `Algorithms` / `Algorithmic Techniques` | `CPH` Ch. 22 and `CP-ALG` Algebra section treat these as core prerequisites for modular & counting algorithms. | `CPH`, `CP-ALG` | **High** |
   | **Mathematical Foundations** | **Linear Recurrences & Berlekamp–Massey**, **Fast Walsh–Hadamard Transform (FWHT)**, **Generating Functions** | `Competitive Programming Concepts` | High-value competitive/advanced algebraic concepts referenced by CP-Algorithms and USACO Guide. | `CP-ALG`, `USACO` | **Medium** |
   | **Range Query Structures** | **Disjoint Sparse Table**, **2D Segment Tree / 2D Fenwick Tree**, **Merge Sort Tree** | `Advanced Data Structures` / `data_structure` | Major standard range-query structures omitted (Disjoint Sparse Table was erroneously aliased to Sqrt Tree). | `CP-ALG`, `CPH` | **High** |
   | **Randomized & Probabilistic** | **Reservoir Sampling**, **Probability Foundations (Linearity of Expectation, Tail Bounds)** | `Algorithms` / `Algorithmic Techniques` | `KT` Ch. 13 and `CS166` rely on linearity of expectation and Markov/Chernoff bounds to prove randomized algorithms and sketches. | `KT` (Ch. 13), `CS166`, `CPH` (Ch. 24) | **High** |
   | **Amortized Analysis** | **Aggregate / Accounting / Potential Methods** (split or sub-items under `tech-amortized-analysis`) | `Algorithmic Techniques` | Currently compressed into one paragraph; acceptable for v1.0, worth decomposing as learning units in v1.1. | `CLRS-4` (Ch. 16), `CS166` | **Low** |
   | **Text / Practical DS** | **Rope**, **Circular/Ring Buffer** (note alias ok), **Disjoint Set** variants | `Advanced Data Structures` | Practical editors/sequence structures worth considering for v1.1 breadth. | `NIST-DADS` | **Low** |

   *(Note: `data_structure` count check confirms Draft v1.0 has strong breadth in Advanced DS and Competitive DS, and does **not** need filler topics.)*

   ---

   ## 4. Classification Audit & Corrections

   Note: Draft v1.0's `entityType` vocabulary (`data_structure`, `algorithm`, `pattern`, `technique`, `paradigm`) **lacks a type for mathematical theorems, complexity classes, or problem classes** — which forced several theorems/frameworks into awkward categories.

   | Topic ID | Current Classification | Recommended Correction | Reason | Supporting Source | Confidence |
   | --- | --- | --- | --- | --- | --- |
   | `alg-crt` | `Algorithms` / `algorithm` (*Chinese Remainder Theorem*) | Rename to **Constructive CRT Algorithm** (if kept as `algorithm`), or add a `theorem`/`concept` classification for the theorem itself. | CRT is a mathematical *theorem*; the *algorithm* is computing the unique residue modulo `M` via Extended GCD. | `CLRS-4` (Ch. 31), `CP-ALG` | **High** |
   | `cp-sprague-grundy` | `Competitive Programming Concepts` / `algorithm` (*Sprague-Grundy Theorem & Nimbers*) | Reclassify as `theorem` (if schema adds `concept`/`theorem`) or split into **Sprague–Grundy Theorem** and **Mex / Grundy Value Computation (`algorithm`)**. | A theorem is not an algorithm. | `CPH` (Ch. 25) | **High** |
   | `alg-ford-fulkerson` | `Algorithms` / `algorithm` (*Ford-Fulkerson Method*) | Note clearly as a **method/framework** (or `technique`/`paradigm` subtype) rather than a fully specified deterministic algorithm. | As CLRS explicitly notes, Ford–Fulkerson is a *method* whose termination/runtime depends on how augmenting paths are selected (Edmonds–Karp, Dinic). | `CLRS-4` (Ch. 24) | **High** |
   | `par-parameterized` | `Algorithmic Paradigms` / `paradigm` (*Parameterized Complexity (FPT)*) | Reclassify to `Theory / Complexity` (or rename to **Fixed-Parameter Tractable (FPT) Design** if kept as a paradigm). | Parameterized complexity is a *computational complexity framework*, whereas bounded search trees / kernelization are actual algorithmic techniques. | `KT` (Ch. 10) | **High** |
   | `cp-functional-graph` | `Competitive Programming Concepts` / `pattern` (*Functional Graphs (Successor Graphs)*) | Reclassify as a **graph model / structure** (or rename to **Functional Graph Cycle–Tree Decomposition** as `pattern`/`technique`). | A functional graph is a mathematical class of directed graphs (out-degree = 1), not a problem-solving pattern. | `CPH` (Ch. 16) | **High** |
   | `ds-separate-chaining` & `ds-open-addressing` | `Data Structures` / `data_structure` | Either reclassify as `technique` (**Collision Resolution Strategies**) or keep as sub-implementations under `ds-hash-table` with an `implementationOf` relation. | Both are collision-resolution strategies within hash tables; classifying them identically to standalone containers blurs strategy vs structure. | `CLRS-4` (Ch. 11), `SW-4` (Ch. 3) | **Medium** |
   | `ds-ordered-set` | `Data Structures` / `data_structure` (`"Ordered Set / Balanced Map ADT"`) | Split into **Ordered Set ADT** and **Ordered Map ADT**; remove `"TreeMap"` / `"std::set / std::map"` from being mixed together. | Conflates two distinct abstract data types (`Set` vs `Map`). | `SW-4` (Ch. 3) | **High** |
   | `ds-binary-heap` | `Data Structures` / `data_structure` (alias: `"Priority Queue"`) | Remove `"Priority Queue"` alias; create a separate **Priority Queue ADT** node pointing to `Binary Heap`, `d-ary Heap`, `Binomial Heap`, `Fibonacci Heap`, `Pairing Heap`. | Priority Queue is an **ADT**; Binary Heap is one **implementation**. | `CLRS-4` (Ch. 6), `SW-4` (Ch. 2.4) | **High** |
   | `ds-hash-table` | `Data Structures` / `data_structure` (alias: `"Dictionary"`) | Remove `"Dictionary"` alias; create **Map / Dictionary ADT** separate from Hash Table implementation. | Dictionary/Map is an ADT also implementable by BSTs, Skip Lists, or Tries. | `CLRS-4` (Ch. 10–11), `SW-4` (Ch. 3) | **High** |
   | `tech-expression-parsing` | `Algorithmic Techniques` / `technique` (alias: `"Shunting-Yard Algorithm"`) | Reclassify Shunting-Yard specifically as `algorithm`, or keep Expression Parsing as `problem`/`technique` linking to Shunting-Yard & Recursive Descent. | Shunting-Yard (Dijkstra) is a concrete algorithm. | `CP-ALG` | **Medium** |
   | `tech-sweep-line` vs `pat-sweep-line` | Dual entries: `technique` AND `pattern` | **Merge** into a single canonical entry (recommended: `tech-sweep-line` as `technique`, tagged with applicable pattern usage). | Intentional duplication creates broken canonical uniqueness and risks confusing learners. | `CPH` (Ch. 30), `USACO` | **High** |
   | `ads-cache-oblivious` | `Advanced Data Structures` / `data_structure` | Reclassify as a **design paradigm/property** (`technique` or `paradigm`) rather than a single concrete data structure, or replace with concrete examples (e.g., *Static vEB Layout BST*, *Cache-Oblivious Funnel Sort*). | Represents a theoretical model/family, not one structure. | `MIT-6851` | **High** |
   | `cp-dynamic-connectivity` | `Competitive Programming Concepts` / `technique` | Keep `Offline Dynamic Connectivity` as `technique`/`algorithm`, and add **Online Dynamic Connectivity (Holm–de Lichtenberg–Thorup)** as a separate `data_structure` or `algorithm` note. | Currently conflates offline time-segment-tree deletion with general dynamic connectivity. | `CS166`, `CP-ALG` | **High** |

   *(Additional minor alias fixes: remove `"Linear Probing"` from `ds-open-addressing` aliases because it is only one probing variant; remove `"K-ary Tree"` from `ds-n-ary-tree`; remove `"Sequence"` from `ds-string`; remove `"PTAS / FPTAS"` from `par-approximation`; remove `"Competitive Analysis"` from `par-online`; distinguish `"Left-Leaning Red-Black Tree"` as a variant of `ds-red-black-tree`; distinguish `"Gauss-Jordan Elimination"` as a variant of `alg-gaussian-elimination`.)*

   ---

   ## 5. Prerequisite Audit

   ### A. Structural Checks
   - **Circular dependencies:** **0 found.** (The prerequisite graph is a valid DAG.)
   - **Self-references:** **0 found.**
   - **Overlap between `prerequisites` and `relatedTopics` on the same entry:** **0 found.**

   ### B. Difficulty Inversions (5 Found — Must Fix)

   | Topic ID | Current Difficulty | Prerequisite ID | Prereq Difficulty | Recommended Correction | Reason | Confidence |
   | --- | --- | --- | --- | --- | --- | --- |
   | `ds-ordered-set` | `Beginner` | `ds-red-black-tree` | `Intermediate` | Remove `ds-red-black-tree` as a prerequisite of the **ADT** (or mark `ds-ordered-set` as `Intermediate` if teaching it via RB-tree). | An abstract interface cannot require a harder specific implementation as a prerequisite. | **High** |
   | `pat-merge-intervals` | `Beginner` | `par-greedy` | `Intermediate` | Change `par-greedy` from prerequisite to `relatedTopics` (keep `sorting` as prereq), OR raise `pat-merge-intervals` to `Intermediate`. | Merging overlapping intervals requires sorting, not greedy proof theory. | **High** |
   | `pat-subset-backtracking` | `Beginner` | `par-backtracking` | `Intermediate` | Raise `pat-subset-backtracking` to `Intermediate` (or lower `par-backtracking` to `Beginner` alongside `par-recursion`). | A pattern implementing backtracking cannot be easier than backtracking itself. | **High** |
   | `tech-tabulation` | `Beginner` | `par-dynamic-programming` | `Intermediate` | Raise `tech-tabulation` (and `tech-memoization`) to match `par-dynamic-programming` (`Intermediate`), OR treat DP intro as `Beginner`/`Intermediate` consistently. | Inconsistent with `tech-memoization` (`Beginner` without DP prereq) and `tech-tabulation` (`Beginner` with `Intermediate` DP prereq). | **High** |
   | `ads-bloom-filter` | `Intermediate` | `tech-universal-hashing` | `Advanced` | Either lower `tech-universal-hashing` to `Intermediate` or change Bloom Filter's prereq to `ds-hash-table` + `ds-bit-array` (moving `tech-universal-hashing` to `relatedTopics` for formal analysis). | Intuitive Bloom Filters are taught with basic hashing before formal pairwise-independent hash families. | **High** |

   ### C. Illogical / Overly Rigid Prerequisites

   | Topic ID | Current Prerequisite | Recommended Correction | Reason | Confidence |
   | --- | --- | --- | --- | --- |
   | `par-greedy` | `alg-mergesort` | Remove `alg-mergesort`; replace with `[]` or `tech-asymptotic-analysis`. | The greedy paradigm does **not** require Mergesort specifically; sorting is merely a common helper step in certain greedy problems. | **High** |
   | `ds-binary-tree` | `ds-singly-linked-list` | Remove `ds-singly-linked-list` (move to `relatedTopics` as pointer analogy). | Binary trees are hierarchical structures conceptually independent of linked lists (and can also be array-backed!). | **High** |
   | `ds-n-ary-tree` | `ds-dynamic-array` | Remove `ds-dynamic-array` from conceptual prerequisites. | Conflates one common representation (children vector) with the abstract tree concept. | **Medium** |
   | `par-recursion` | `ds-stack` | Change `ds-stack` to `relatedTopics` (or mark as optional implementation detail). | Intro CS courses routinely teach recursion conceptually before implementing an explicit Stack data structure. | **Medium** |
   | `ds-circular-queue` | `ds-queue` (`ds-dynamic-array`, `ds-singly-linked-list`) | Define `ds-queue` as an ADT (no concrete list prereqs), then keep `ds-circular-queue` requiring `ds-static-array` + `Queue ADT`. | Removes redundant dependency chain and separates ADT from implementation. | **High** |
   | `alg-dijkstra` | `ds-binary-heap`, `ds-adjacency-list` | Add `par-greedy` (and `alg-bfs` as recommended/related). | Dijkstra's correctness fundamentally depends on greedy edge relaxation. | **High** |
   | `alg-prim` | `ds-binary-heap`, `ds-adjacency-list`, `par-greedy` | Also consider `ds-binary-heap` as *optional/implementation* rather than mandatory conceptual prereq (basic `O(V²)` Prim needs only an array). | Distinguishes conceptual algorithm from heap-accelerated implementation. | **Medium** |
   | `ds-min-stack-queue` | `ds-stack`, `ds-queue`, `ds-deque` | Split into **Minimum Stack** (requires `ds-stack`) and **Minimum Queue** (requires `ds-queue` + `ds-deque`). | `Min Stack` does **not** require `ds-deque` or `ds-queue`. | **High** |
   | `par-meet-in-the-middle` | `par-brute-force`, `ds-hash-table`, `alg-binary-search` | Clarify in schema or description that `ds-hash-table` **OR** `alg-binary-search` suffices (currently JSON implies conjunctive AND). | JSON prerequisite arrays lack `allOf` / `anyOf` semantics. | **Medium** |
   | `ds-matrix` → `ds-static-array`, `alg-binary-exponentiation` → `tech-bit-manipulation` | Currently required | Verify `tech-bit-manipulation` isn't over-specified for `alg-binary-exponentiation` (odd/even division by 2 works without bit tricks). | Minor pedagogical tightening. | **Low** |

   ### D. Missing Foundational Prerequisites (Notable Examples)
   - `alg-a-star` (`Intermediate`) omits `alg-dijkstra` from prerequisites (though `audit_taxonomy.py` shows `ds-binary-heap` was listed and `alg-dijkstra` is only in `relatedTopics`). Add `alg-dijkstra` as a prerequisite.
   - `alg-floyd-warshall` (`Intermediate`) lists `ds-adjacency-matrix` and `par-dynamic-programming` — good! Consider also linking `alg-bellman-ford` or shortest-path relaxation conceptually.
   - `alg-edmonds-karp` / `alg-dinic` / `alg-push-relabel` — `alg-ford-fulkerson` is already required, good.
   - `alg-miller-rabin` (`Advanced`) omits `par-randomized` from `prerequisites` (only in `relatedTopics`). Add `par-randomized` as prerequisite.
   - `alg-topological-sort` lists `alg-dfs` + `ds-queue` (because of Kahn's BFS approach) — good, though `alg-bfs` or in-degree concept is helpful.
   - `cp-sprague-grundy` omits `par-brute-force` or basic game states (`cp-minimax`).

   ### E. Redundant Transitive Prerequisites (**33 Found**)
   33 entries explicitly list a prerequisite already reachable through another direct prerequisite (e.g., `ds-circular-queue` lists `ds-static-array` even though `ds-queue` → `ds-dynamic-array` → `ds-static-array`; `alg-ford-fulkerson` lists `ds-adjacency-list` already implied via `alg-dfs`; `cp-sos-dp` lists `tech-bit-manipulation` implied via `tech-bitmask-dp`; `ads-rollback-dsu` lists `ds-dsu` implied via `tech-union-by-rank`).

   **Recommendation:** Adopt a strict **Direct Prerequisite Rule** (transitive reduction of the DAG) in Version 1.1 so roadmap rendering stays clean and acyclic without noisy redundant edges.

   ---

   ## 6. Relationship Audit

   1. **Extreme Asymmetry in `relatedTopics`:**
      - **85 symmetric edges** vs **293 one-way edges** (**77.5% asymmetric**).
      - **Impact:** In the future Explore / Graph UI, clicking from Topic A to Topic B will fail to show Topic A when exploring Topic B unless edges are normalized symmetrically (or typed with explicit directed verbs like `uses`, `optimizes`, `implements`, `generalizes`, `specializes`).
   2. **Incomplete Pattern ↔ Data Structure Map:**
      - **9 of 25 patterns (36%) are missing** from `crossRelationships.patternToDataStructures`:
      `pat-in-place-reversal`, `pat-dutch-national-flag`, `pat-cyclic-sort`, `pat-subset-backtracking`, `pat-merge-sort-inversions`, `pat-exchange-argument`, `pat-state-compression-dp`, `cp-kth-order-range`, `cp-functional-graph`.
      - Only **25 of 74 data structures** appear in `dataStructureToPatterns` (expected partially for niche structures like Fusion Trees or HyperLogLog, but foundational ones like `ds-trie`, `ds-bst`, `ds-avl-tree`, `ds-red-black-tree`, `ds-sparse-table`, `ads-treap`, `ads-splay-tree` are absent).
   3. **Untyped Relationships:**
      - `relatedTopics` currently mixes completely different semantic links: *implements* (`ds-red-black-tree` ↔ `ds-ordered-set`), *optimizes* (`alg-dinic` ↔ `alg-edmonds-karp`), *contrasts* (`alg-dfs` ↔ `alg-bfs`), and *applies* (`alg-kruskal` ↔ `ds-dsu`).
      - **Recommendation:** In Version 1.1 (or Phase 4 schema design), evolve `relatedTopics` into typed edges (`implements`, `uses`, `optimizes`, `generalizes`, `alternativeTo`, `appliedIn`).
   4. **Cross-category link errors found:**
      - `alg-01-bfs` → `alg-dijkstra` is good, but `pat-two-pointers` lists `alg-rotating-calipers` (good) while `alg-rotating-calipers` should also note `pat-sliding-window` or convexity monotonicity.
      - `ds-string` lacks links to `alg-z-function` and `alg-rabin-karp` (only links `alg-kmp`).
      - `ds-binary-heap` lists `pat-top-k` and `pat-two-heaps` but omits `pat-k-way-merge` in its own `relatedTopics` (it's in `dataStructureToPatterns`, creating drift between the two sections!).

   ---

   ## 7. Difficulty Audit & Recommendation on `Competitive`

   ### Current Difficulty Distribution
   | Main Category | Beginner | Intermediate | Advanced | Competitive |
   | --- | :---: | :---: | :---: | :---: |
   | Data Structures | 22 | 11 | 0 | 0 |
   | Algorithms | 13 | 40 | 19 | 16 |
   | Problem-Solving Patterns | 11 | 12 | 0 | 0 |
   | Algorithmic Techniques | 5 | 19 | 5 | 3 |
   | Algorithmic Paradigms | 3 | 6 | 5 | 0 |
   | Advanced Data Structures | 0 | 9 | 23 | 4 |
   | Competitive Programming Concepts | 0 | 2 | 0 | 22 |
   | **Total (250)** | **54** | **99** | **52** | **45** |

   ### Specific Difficulty Misalignments
   | Topic ID | Current Difficulty | Recommended | Reason | Confidence |
   | --- | --- | --- | --- | --- |
   | `ds-ordered-set` | `Beginner` | `Intermediate` (or decouple from RB-tree) | See Section 5B inversion. | **High** |
   | `pat-merge-intervals` | `Beginner` | `Intermediate` (or decouple from `par-greedy`) | See Section 5B inversion. | **High** |
   | `pat-subset-backtracking` | `Beginner` | `Intermediate` | Backtracking recursion trees are typically intermediate for true beginners. | **High** |
   | `tech-tabulation` / `tech-memoization` | `Beginner` | `Intermediate` | Dynamic programming itself is classified `Intermediate`. | **High** |
   | `alg-spfa` | `Competitive` | `Intermediate` or `Advanced` | Algorithmically simpler than `alg-johnson` (`Advanced`); it is just queue-optimized Bellman–Ford, though mainly used in CP contexts. | **High** |
   | `ads-sqrt-tree` | `Competitive` | `Advanced` (with `track: "competitive"`) | Specialized range query structure conceptually comparable to Sparse Table + Segment Tree. | **Medium** |
   | `alg-push-relabel` | `Advanced` | `Advanced` | Properly rated, though note it is explicitly *excluded* from IOI syllabus. | **High** |
   | `cp-functional-graph` | `Intermediate` | `Intermediate` | Properly rated as Intermediate — notice it illustrates why mixing `Competitive` as a difficulty tier with `Competitive Programming Concepts` as a category creates confusion! | **High** |
   | `cp-minimax` | `Intermediate` | `Intermediate` | Classic CS/AI topic, **not** uniquely competitive programming. | **High** |

   ### Recommendation: `Competitive` as Optional Track / Tag, NOT a Difficulty Level
   **Strongly recommend separating `difficulty` from `track` (learning goal/domain):**
   - **`difficulty`:** Strictly 3 core tiers matching DsAlgo's existing `/roadmap` page: **`Beginner`**, **`Intermediate`**, **`Advanced`** (with optional `Expert` / `Research` sub-badge if needed later).
   - **`tracks` (array tag, e.g., `["core", "competitive", "systems", "theory"]`):** Mark specialist topics (`cp-alien-trick`, `cp-cdq-dnc`, `cp-segment-tree-beats`, `alg-ntt`, `alg-pollard-rho`, `alg-edmonds-blossom`, `ads-fusion-tree`, `ads-lsm-tree`) as **`Advanced`** + **`track: "competitive"`** (or `"systems"` / `"theory"`).
   - **Why:** Topics like `alg-spfa` or `cp-functional-graph` are *not* harder than `alg-johnson` or `ads-fusion-tree` — they are simply *contest-oriented*. Separating difficulty from track aligns cleanly with `/roadmap`'s 3 tracks while preserving full filtering for competitive programmers!

   ---

   ## 8. Research-Source Audit

   Every URL listed in `docs/taxonomy/research-sources.md` was probed live over HTTPS on `2026-12-23`.

   | Source Key | Exists / Live Check | Title & Author / Org Verified? | URL Check & Final Destination | Supported Taxonomy Areas | Issues / Verification Notes | Confidence |
   | --- | --- | --- | --- | --- | --- | --- |
   | `CLRS-4` | Commercial textbook (no URL) | Yes (*Introduction to Algorithms*, 4th ed., Cormen/Leiserson/Rivest/Stein, MIT Press, 2022, ISBN `9780262046305`) | N/A (bibliographic citation only) | Core DS, sorting, hashing, RB/B-trees, DSU, graphs, flows, bipartite matching, online, FFT, strings, NP, approx | No URL provided; chapter-level mapping relies on published TOC metadata, not page-level inspection. | **High** (existence) / **Medium** (granular citations) |
   | `KT` | Commercial textbook (no URL) | Partial (*Algorithm Design*, Kleinberg & Tardos, Pearson) | N/A (missing year/edition/ISBN) | Stable matching, greedy, D&C, DP, flows, NP/PSPACE, parameterized, approx, local search, randomized | **Incomplete citation:** Add edition (`1st`), year (`2005`), and ISBN-13 (`9780321295354` — verify against publisher before committing). | **Medium** |
   | `JE` | **HTTP 200** | Yes (*Algorithms*, Jeff Erickson, UIUC) | `https://jeffe.cs.illinois.edu/teaching/algorithms/` | Recursion, reductions, backtracking, DP, greedy, DFS/BFS, MST, shortest paths, flows, NP-hardness | Clean, legally accessible direct URL. | **High** |
   | `SW-4` | **HTTP 200** | Yes (*Algorithms*, 4th ed., Sedgewick & Wayne, Princeton) | `https://algs4.cs.princeton.edu/` → redirects to `/home/` | Elementary ADTs, sorting, symbol tables, RB-trees, hashing, graphs, strings, compression, B-trees, suffix arrays | Verified live; minor note that URL redirects to `/home/`. | **High** |
   | `ODS` | **HTTP 200** | Yes (*Open Data Structures*, Pat Morin) | `https://opendatastructures.org/` | Lists, skip lists, hash tables, trees, treaps, scapegoat, RB-trees, heaps, sorting, graphs, integer DS, external memory | Clean, legally accessible open textbook. | **High** |
   | `MIT-6006` | **HTTP 200** | Yes (*6.006 Introduction to Algorithms*, Spring 2020, MIT OCW) | `https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/` | Undergrad algorithms, analysis, hashing, sorting, dynamic arrays, trees, graphs, DP | Verified live. | **High** |
   | `MIT-6851` | **HTTP 200** | Yes (*6.851 Advanced Data Structures*, Spring 2012, Prof. Erik Demaine, MIT OCW) | `https://ocw.mit.edu/courses/6-851-advanced-data-structures-spring-2012/` | Persistence, retroactivity, dynamic optimality, cache-oblivious, Word-RAM/integer DS, dynamic trees | Verified live. | **High** |
   | `CS166` | **HTTP 200** | Yes (*CS166: Advanced Data Structures*, Keith Schwarz, Stanford) | `https://web.stanford.edu/class/cs166/` | RMQ, Cartesian trees, Method of Four Russians, suffix structures, SA-IS, amortized, heaps, splay, sketches, cuckoo, fusion, dynamic connectivity | Verified live; topic coverage cross-checked directly via site search (Bloom filter, Count-Min Sketch, Dynamic Connectivity, Cartesian trees all confirmed). | **High** |
   | `NIST-DADS` | **HTTP 200** | Yes (*Dictionary of Algorithms and Data Structures*, Paul E. Black, NIST) | `https://xlinux.nist.gov/dads/` (no redirect!) | General definitions & aliases | **Correction needed in `research-sources.md`:** Note claiming it migrated off `xlinux.nist.gov` is inaccurate — live URL still returns 200 directly. **Citation error:** Does **not** contain Timsort or Cyclic Sort entries, and covers `SSTable` rather than a standalone `LSM-Tree` article. | **High** |
   | `CPH` | **HTTP 200** | Yes (*Competitive Programmer's Handbook*, Antti Laaksonen, CSES) | `https://cses.fi/book/` → `/book/index.php`; problemset HTTP 200 | Basic techniques, graphs, trees, flows, number theory, combinatorics, game theory, strings, sqrt, geometry, sweep line | Verified live. | **High** |
   | `CP-ALG` | **HTTP 200** | Yes (*CP-Algorithms*, contributors) | `https://cp-algorithms.com/` & GitHub `navigation.md` HTTP 200 | Algebra, DS, DP optimizations, strings, linear algebra, graphs, geometry, offline deletion | **Citation error:** Does **not** currently have dedicated articles for **Pairing Heap**, **Leftist/Skew Heap**, or **Wavelet Tree** (it covers *Randomized Heap*). | **High** |
   | `USACO` | **HTTP 200** | Yes (*USACO Guide*, Competitive Programming Initiative) | `https://usaco.guide/` | Bronze/Silver/Gold/Platinum/Advanced roadmap, DP opts (incl. *Lagrangian Relaxation / Aliens Trick*, *Slope Trick*), tree decompositions | Verified live; confirmed *Lagrangian Relaxation (aka Aliens Trick)* and *Slope Trick* exist directly under Advanced → Convexity. | **High** |
   | `IOI` | **HTTP 200** | Yes (*IOI Syllabus*, International Scientific Committee) | `https://ioinformatics.org/page/syllabus/11` | Olympiad inclusions & explicit exclusions (excludes general graph matching, push-relabel/MCMF, KMP/suffix strings, complex heaps) | Verified live. | **High** |
   | `ALGO-HW` | **HTTP 200** | Yes (*Algorithms for Modern Hardware*, Sergey Slotin / Algorithmica) | `https://en.algorithmica.org/` | Cache-conscious layouts, SWAR/SIMD, hardware-aware sorting/search | Verified live. | **High** |

   ### Single-Source Topic Risk
   - **57 of 250 topics (22.8%)** currently rely on a **single source**: `CP-ALG` (22), `NIST-DADS` (8), `CLRS-4` (7), `KT` (4), `SW-4` (4), `CS166` (4), `ODS` (2), `CPH` (2), `USACO` (2), `ALGO-HW` (1), `MIT-6851` (1).
   - Recommend requiring **at least 2 independent sources** (or primary paper citation) for any topic marked `verified` in Version 1.1.

   ---

   ## 9. Recommended Changes for Version 1.1

   ### Priority 1 — Fix Factual & Citation Errors (Required Before Locking Schema)
   1. Split `ads-sqrt-tree` and add **Disjoint Sparse Table** as a separate entry.
   2. Fix `alg-lca-euler-rmq` alias (remove `"Tarjan/..."`) and add **Tarjan's Offline LCA** separately.
   3. Remove `"Interval Tree (CP)"` alias from `ads-segment-tree`.
   4. Split `cp-cht` into **Convex Hull Trick** (`technique`) and **Li Chao Tree** (`data_structure`).
   5. Replace unsupported `CP-ALG` citations on `ads-pairing-heap`, `ads-leftist-heap`, `ads-wavelet-tree` and unsupported `NIST-DADS` citations on `alg-timsort`, `pat-cyclic-sort`, `ads-lsm-tree` with primary papers/official docs.
   6. Update `KT` metadata (edition, year, ISBN) and `NIST-DADS` status note in `research-sources.md`.

   ### Priority 2 — Clean Up Classification, ADTs & Duplicates
   7. Add **`isAbstract` / ADT distinction** and create standalone ADT nodes for **Priority Queue ADT**, **Map / Dictionary ADT**, **Set ADT**, **Ordered Set ADT**, **Ordered Map ADT**.
   8. Merge `pat-sweep-line` and `tech-sweep-line` into a single canonical entry.
   9. Split `ds-min-stack-queue` into **Minimum Stack** and **Minimum Queue**.
   10. Reclassify/refine `alg-crt`, `cp-sprague-grundy`, `par-parameterized`, `cp-functional-graph`, and `ads-cache-oblivious` (either introduce `concept`/`theorem`/`complexity_class` entity types or rename accurately).
   11. Tighten overly broad aliases (`"Priority Queue"`, `"Dictionary"`, `"Sequence"`, `"Linear Probing"`, `"K-ary Tree"`, `"PTAS / FPTAS"`, `"Competitive Analysis"`).

   ### Priority 3 — Repair Prerequisite DAG & Relationship Graph
   12. Resolve all **5 difficulty inversions** (`ds-ordered-set`, `pat-merge-intervals`, `pat-subset-backtracking`, `tech-tabulation`, `ads-bloom-filter`).
   13. Remove illogical prerequisites (`par-greedy` → `alg-mergesort`, `ds-binary-tree` → `ds-singly-linked-list`, `ds-n-ary-tree` → `ds-dynamic-array`, `par-recursion` → `ds-stack`).
   14. Add missing prerequisites (`alg-a-star` → `alg-dijkstra`, `alg-dijkstra` → `par-greedy`, `alg-miller-rabin` → `par-randomized`).
   15. Perform **transitive reduction** to remove the 33 redundant transitive prerequisite edges.
   16. Symmetrize `relatedTopics` (or replace with typed directed edges) and add the **9 missing patterns** to `patternToDataStructures`.

   ### Priority 4 — Fill High-Value Coverage Gaps & Separate Track from Difficulty
   17. Split `difficulty` (`Beginner` / `Intermediate` / `Advanced`) from `tracks` (`core`, `competitive`, `theory`, `systems`).
   18. Add essential missing foundations: `P/NP/NP-Completeness/PSPACE`, `Cook-Levin Theorem`, `2-3 / 2-3-4 Trees`, `Point-in-Polygon`, `Polygon Area (Shoelace)`, `Orientation Predicates`, `Kasai LCP`, `Ukkonen`, `BWT / FM-Index`, `Combinatorics Basics (Binomial / Catalan / Euler Totient)`, `Reservoir Sampling`, and `Linearity of Expectation / Tail Bounds`.

   ---

   ## 10. Questions Requiring Human Decisions

   1. **Schema expansion for theorems & complexity classes:** Should `entityType` stay strictly limited to the original 5 values (`data_structure`, `algorithm`, `pattern`, `technique`, `paradigm`), or add `theorem`, `complexity_class`, and `adt` (or an `isAbstract` boolean on `data_structure`)?
   2. **`Competitive` tier vs tag:** Should `Competitive` remain a 4th difficulty level, or move to a `tracks` tag (`core`, `competitive`, `systems`, `theory`) so difficulty stays aligned with `/roadmap`'s 3 tiers (`Beginner`, `Intermediate`, `Advanced`)?
   3. **Sweep Line & duplicate-view policy:** Confirm merging `pat-sweep-line` and `tech-sweep-line` into one canonical node (while allowing it to appear in both browse views via tags).
   4. **Granularity of grouped algorithms:** Should closely paired entries (`Tarjan` vs `Kosaraju`, `Graham Scan` vs `Monotone Chain`, `Floyd` vs `Brent`, `Euclidean` vs `Extended Euclidean`, `X-Fast` vs `Y-Fast Trie`) be split into separate nodes *now* in v1.1 or kept grouped until chapter authoring?
   5. **Scope boundary for Systems/Engineering topics:** Should `ads-lsm-tree`, `alg-timsort`, and `tech-cache-conscious-layout` live inside the core DSA taxonomy or inside an optional `"Systems & Practical Engineering"` extension track?
   6. **Two-source verification rule:** Should Version 1.1 mandate at least 2 independent verified sources (or 1 seminal peer-reviewed paper) before any topic can move from `needs_review` to `verified`?
   7. **Typed relationship graph:** Should `relatedTopics` simply be auto-symmetrized as untyped edges in v1.1, or upgraded to typed edges (`uses`, `implements`, `optimizes`, `generalizes`, `alternativeTo`) before building the Explore visualization?

   ---

   _Audit completed without modifying any existing taxonomy files, UI code, or dependencies. Awaiting human review before generating Version 1.1._
