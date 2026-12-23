# DsAlgo — Master DSA Taxonomy Review Notes (v1.1)

> **Status:** Upgraded to **v1.1** implementing approved decisions **D1–D8**. Awaiting final human review before starting learning chapter development.
>
> **Historical Trail Preserved:** [`taxonomy-audit-report.md`](./taxonomy-audit-report.md), [`audit-verification-report.md`](./audit-verification-report.md), and [`taxonomy-v1.1-change-proposal.md`](./taxonomy-v1.1-change-proposal.md) remain preserved unchanged for traceability.

## 1. Approved Decisions Applied (D1–D8)

| Decision | Status | How Applied in v1.1 |
| --- | --- | --- |
| **D1** — Entity Types | Applied | Expanded `entityType` to 8 values (`data_structure`, `adt`, `algorithm`, `pattern`, `technique`, `paradigm`, `theorem`, `complexity_class`). Added standalone ADTs (`adt-priority-queue`, `adt-map`, `adt-set`, `adt-ordered-map`), reclassified `ds-ordered-set` (`adt`), `alg-crt` & `cp-sprague-grundy` (`theorem`), `par-parameterized` & `cc-p-np-complexity` (`complexity_class`), `cp-functional-graph` (`data_structure`), `ads-cache-oblivious` (`paradigm`). |
| **D2** — Difficulty & Tracks | Applied | Restricted `difficulty` strictly to `Beginner`, `Intermediate`, `Advanced` (aligned with `/roadmap`). Moved `Competitive` into multi-label `tracks` (`core`, `competitive`, `theory`, `systems`). |
| **D3** — Prerequisites | Applied | Added `prerequisiteAnyOf` (e.g., `par-meet-in-the-middle`, `ds-min-queue`) and `recommendedPrerequisites` (e.g., `par-recursion`, `ds-stack`, `ds-queue`, `alg-dijkstra`, `tech-memoization`, `ads-bloom-filter`). Executed automated transitive reduction removing **24 redundant direct edges**. |
| **D4** — Relationships | Applied | Auto-symmetrized `relatedTopics` (**0 one-way edges**). Added directed `typedRelations` (`implements`, `uses`, `optimizes`, `generalizes`, `alternativeTo`, `contrasts`, `supports`) — intentionally **not** auto-symmetrized. |
| **D5** — Sweep Line Merge | Applied | Merged `pat-sweep-line` into canonical `tech-sweep-line`, preserved backward compatibility in `deprecatedIds`, and added `sweepLineCrossViewNote`. |
| **D6** — Partial Splits | Applied | Split `ds-min-stack-queue` → `ds-min-stack` + `ds-min-queue` (`deprecatedIds`), `ds-ordered-set` → Ordered Set ADT + `adt-ordered-map`, `alg-tarjan-scc` → Tarjan's SCC + `alg-kosaraju-scc`, `cp-cht` → CHT + `cp-li-chao-tree`, `ads-sqrt-tree` → Sqrt Tree + `ads-disjoint-sparse-table`, `alg-lca-euler-rmq` → BFC LCA + `alg-tarjan-offline-lca`. |
| **D7** — Systems Topics | Applied | Retained systems/engineering topics (`ads-lsm-tree`, `alg-timsort`, `ads-b-tree`, `ds-lru-cache`, `ads-bloom-filter`, `ads-count-min-sketch`, `ads-hyperloglog`, `tech-cache-conscious-layout`, `tech-word-level-parallelism`, `ds-circular-queue`, `alg-introsort`) tagged with `tracks: [..., "systems"]`. |
| **D8** — Source Verification | Applied | Automatically enforced: `verified` requires **≥ 2 independent sources** OR **1 seminal peer-reviewed paper / canonical primary spec** (`FSST-86`, `ST-86`, `KNUTH-TAOCP3`, `GGV-03`, `ONEIL-96`, `FFGM-07`, `CPYTHON-SORT`, `VITTER-85`, `BW-94`). All remaining single-source entries are automatically set to **`needs_review` (56 topics)**. |

## 2. Grouped Topics Retained for Future Chapter-Level Review (D6)

Per partial approval of **D6**, these less urgent paired entries stay grouped in v1.1 and are flagged in their `statusNote`:
- `alg-convex-hull` — *Graham Scan* / *Andrew's Monotone Chain*
- `alg-floyd-cycle` — *Floyd's Tortoise & Hare* / *Brent's Cycle Detection*
- `alg-euclidean-gcd` — *Euclidean Algorithm* / *Extended Euclidean Algorithm*
- `ads-y-fast-trie` — *X-Fast Trie* / *Y-Fast Trie*

## 3. Why 56 Topics Are Currently `needs_review` (D8)

Under strict **D8** enforcement, topics backed by a single non-seminal source (primarily single `CP-ALG`, `CLRS-4`, `KT`, `SW-4`, `CS166`, `ODS`, `CPH`, `USACO`, `NIST-DADS`, `ALGO-HW`, or `MIT-6851` references, plus `pat-cyclic-sort` with no formal source yet) were honestly downgraded from v1.0 `verified` to **`needs_review`**. Adding a second independent textbook/course verification will promote them in v1.2 without inflating confidence artificially.

## 4. Known Deferred / Optional Future Scope (Post-v1.1)
- **Additional structures/algorithms:** `Rope`, `Gap Buffer`, `Piece Table`, `R-Tree`, `Voronoi Diagram`, `Delaunay Triangulation`, `2D Segment/Fenwick Tree`, `Holm Dynamic Connectivity`, `Retroactive Data Structures`, `FM-Index` (companion entry to `alg-bwt`).
- **Additional math/CP topics:** `FWHT`, `Berlekamp–Massey`, `Generating Functions`, `Discrete Log (BSGS)`, `Matroid Intersection`, `Hall's / Kőnig's / Dilworth's Theorems`.
- **Outside core DSA:** Distributed consensus (Paxos/Raft), GPU/PRAM parallel algorithms, full ML algorithms, cryptography, quantum computing.

## 5. Human Review Sign-Off Checklist (v1.1)
- [ ] Review new counts & structure in [`master-dsa-taxonomy.md`](./master-dsa-taxonomy.md) (275 canonical topics, 2 deprecated IDs, 8 entity types, 3 difficulty levels, 4 tracks).
- [ ] Review the 56 `needs_review` entries flagged by strict D8 source enforcement (decide which to corroborate before locking v1.1 for frontend data modeling).
- [ ] Review validation outcomes in [`v1.1-testing-report.md`](./v1.1-testing-report.md).
- [ ] Approve taxonomy freeze before starting Phase 4 (Explorer UI / chapter data layer).
