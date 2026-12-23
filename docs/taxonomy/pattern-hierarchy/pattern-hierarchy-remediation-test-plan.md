# DsAlgo — Pattern Hierarchy v1.2 Remediation Test Plan

> **Status:** **Decisions `R1–R4` Approved & Final Reconciliation Complete (Awaiting Go-Ahead to Implement)**
> **Date:** `2026-12-23`
> **Mode:** Planning Only — executable *after* remediation implementation is approved and applied.
> **Quality Gate:** `Build → Test → Fix → Retest → Independently Verify → Approve` (no test may be skipped, weakened, or suppressed).

---

## 1. Existing Structural & Regression Suite (Re-Run Unchanged / Strengthened)

| Test ID | Assertion | Pass Criterion |
| --- | --- | --- |
| **S1** | Unique IDs & display names | `0` duplicate `ph-*` IDs; `0` duplicate node names. |
| **S2** | Bidirectional `parentId` ↔ `children` | Exact 100% agreement across all nodes; `0` missing/duplicate child IDs. |
| **S3** | Acyclic forest | `0` hierarchy cycles. |
| **S4** | Zero orphans & root classification | Every node reaches one of **`18` `main_pattern` roots** (including `ph-exhaustive-search`, which replaced `ph-backtracking` as root in H3); no non-root has `nodeType === "main_pattern"`. |
| **S5** | Valid enums, rationales & hybrid invariants | Valid `nodeType`, `difficulty`, `tracks`, `verificationStatus`; unique rationales ≥ 35 chars; hybrids declare ≥ 2 unique valid cooperating components; non-hybrids declare `[]`. |
| **S6** | Master Taxonomy v1.1 canonical pattern coverage | `23 / 23` (`100%`) unique 1-to-1 mappings; all `canonicalTopicId` entries have `entityType === "pattern"`. |
| **S7** | Cross-taxonomy reference, `prerequisiteAnyOf` CNF & `entityType` integrity | `0` dangling IDs across `dataStructures`, `algorithms`, `techniques`, `prerequisites`, `prerequisiteAnyOf` (OR within inner arrays, AND across groups, AND with `prerequisites`), and `relatedTopics`; non-empty inner arrays with unique IDs; no overlap between `prerequisites` and `prerequisiteAnyOf`; strict `entityType` alignment for `dataStructures`, `algorithms`, `techniques`. |
| **S8** | Source-key existence, content-based D8 & independence | Every key exists in `research-sources.md`; **`HTTP 200` and source count alone are insufficient** — every `verified` node must cite ≥ 2 genuinely independent, content-relevant sources (or 1 seminal paper); uncertain or unverified section claims stay `needs_review`. |
| **S9** | JSON `summaryCounts` & MD header parity | Internal JSON counts match aggregated actuals AND match `pattern-hierarchy.md` header exactly. |
| **P1** | v1.1 ID preservation | **`120 / 120`** prior v1.1 `ph-*` IDs still exist (`0` deletions, `0` renames). |

---

## 2. New Remediation-Specific Acceptance Tests (`RT-01` to `RT-12`)

| Test ID | Defect | Concrete Assertion / Verification Step | Pass Criterion |
| --- | :---: | --- | --- |
| **RT-01** | **DEF-01 / R4-B** | Inspect `ph-bit-max-xor`, `ph-bit-max-pair-xor`, `ph-bit-max-subset-xor` | `ph-bit-max-xor.nodeType == "subpattern"`, `hybridComponents == []`, and **`canonicalTopicId == None`** (no Master v1.1 `pattern` exists for Max-XOR; zero invented mappings); children have `canonicalTopicId == None` and are distinct `hybrid_technique` nodes pairing `par-greedy` with `ds-binary-trie` (pair XOR, `sourceRefs == ['USACO']`, `needs_review` per **R4-B**) and `cp-xor-basis` (subset XOR, `['CP-ALG', 'USACO']`, `verified` subject to content check); neither hybrid lists both alternative structures. |
| **RT-02** | **DEF-02** | Compare `ph-dp-state-compression` vs Master Taxonomy v1.1 `pat-state-compression-dp` | `tracks` matches (`['core']`); `KT` and `JE` absent from `ph-dp-state-compression.sourceRefs`; rationale explicitly notes Master v1.1 title difference. |
| **RT-03** | **DEF-03** | **Field-by-field** JSON ↔ `pattern-hierarchy.md` parity parser (structural + metadata!) | For **every** node, verify **`id`**, **`name`**, **`parentId`** (explicit or `root` marker matching nesting), **`children`** (all direct child IDs matched), **`canonicalTopicId`** (exact ID when non-null; zero bogus IDs when `null`), and every non-empty `tracks`, `dataStructures`, `algorithms`, `techniques`, `prerequisites`, `prerequisiteAnyOf` (preserving inner OR / outer AND groups), `relatedTopics`, `hybridComponents`, `sourceRefs`, `classificationRationale`, `difficulty`, `nodeType`, and `verificationStatus` appear accurately inside that node's Markdown block; zero empty `[]` artifacts printed. |
| **RT-04** | **DEF-04 / R3-A** | Strengthened content-based D8 audit of citation-audited & newly verified nodes | `CLRS-4` absent from `ph-bs-rotated` (`[]`, `needs_review`); `JE` absent from `ph-bt-dup-skip` (`['CPH']`, `needs_review`); `KT` absent from `ph-int-merge` (`['USACO']`, `needs_review`); `CPH` absent from `ph-sw-non-shrinking` (`['USACO']`, `needs_review`); `KT`/`JE` absent from `ph-dp-state-compression` (`['CPH','USACO']`, `verified`); `ph-dp-profile` substantiated by 2 independent content-verified sources (`usaco.guide/adv/dp-more`, `cp-algorithms.com/dynamic_programming/profile-dynamics.html`) — **`CPH` Sec. 7.6 added only after PDF content verification**; `ph-dp-rerooting`, `ph-bit-max-subset-xor`, and `ph-bit-max-xor` confirmed content-relevant or downgraded to `needs_review`. |
| **RT-05** | **DEF-05** | Automated scan of `pattern-classification-rules.md` | Contains `schemaVersion: "1.2.0"` (matching JSON); `0` obsolete `ph-sliding-window-*` IDs; §3.5 wording matches actual `canonicalTopicId: null` cross-view rule; documents optional `prerequisiteAnyOf: string[][]` with exact CNF semantics (OR within inner arrays, AND across groups, AND with `prerequisites`), `ph-bit-max-xor` `canonicalTopicId: null`, and legacy `ph-dnc-bit-coord` prefix; example JSON block validates cleanly against live node schema. |
| **RT-06** | **DEF-06** | Compare `difficulty` of all `23` canonically mapped nodes vs Master Taxonomy v1.1 | `ph-graph-modeling.difficulty == "Intermediate"`; **0 unexplained difficulty mismatches** across all 23 canonical mappings. |
| **RT-07** | **DEF-07** | Review & justify every empty `prerequisites` list across all nodes (no blanket non-empty rule) | `ph-tp-boundary-greedy-shrink` includes `'pat-two-pointers'`; **every** node with `prerequisites == []` (expected `2`: **`ph-qd-kth-order`** and **`ph-gm-layered`**, whose alternatives live in `prerequisiteAnyOf`) is explicitly reviewed and justified in documentation with **zero** artificial prerequisites introduced. |
| **RT-08** | **DEF-08** | Check surgical prerequisites, `prerequisiteAnyOf` CNF alternatives & transitive hybrid coverage | `ph-pd-tree-diff` includes `'pat-tree-dfs'` in `hybridComponents` & `prerequisites`; **`ph-gm-layered`** has `prerequisites == []` and **`prerequisiteAnyOf == [['alg-bfs', 'alg-01-bfs', 'alg-dijkstra']]`** (neither BFS nor Dijkstra universally mandatory); **`ph-qd-kth-order`** has `prerequisites == []` and **`prerequisiteAnyOf == [['ads-persistent-segtree', 'ads-wavelet-tree', 'ds-merge-sort-tree']]`** (none of the trees or coord compression mandatory); **`ph-bt-mitm`** has `nodeType == "subpattern"`, `hybridComponents == []`, `prerequisites == ['par-meet-in-the-middle']`, and **`prerequisiteAnyOf == [['ds-hash-table', 'alg-binary-search']]`**; `ph-int-sweep-events`, `ph-tree-euler-range`, `ph-dp-bitmask-sos` include direct component prerequisites; every hybrid component across all hybrids is either in `prerequisites` or transitively subsumed by a Master v1.1 prerequisite listed on that node (preserving minimal prereqs on `ph-dnc-cdq`, `ph-qd-mos-window`, `ph-qd-offline-rollback`). |
| **RT-09** | **DEF-09** | Check `relatedTopics` hygiene, exact BFS IDs & lateral link validity | `0` nodes list their own `canonicalTopicId` or own parent's `canonicalTopicId` in `relatedTopics`; `ph-graph-modeling.relatedTopics` uses exact Master v1.1 ID **`alg-01-bfs`** (*0-1 BFS*, distinct from **`alg-bfs`** = *BFS*); every newly added link resolves in Master v1.1 and passes manual relevance check (zero filler). |
| **RT-10** | **DEF-10 / R1-A** | Check `ph-fs-midpoint` and new `ph-tp-fixed-offset-list` | `ph-fs-midpoint` name/rationale covers relative-speed midpoint discovery only; `ph-tp-fixed-offset-list` exists under `ph-tp-same-direction` (`variation`, `Beginner`, `['core']`, `['ODS']`, `needs_review`). |
| **RT-11** | **DEF-11 / R2-A** | Check `ph-gm-multi-source`, `ph-dp-rerooting`, legacy alias note, & report wording | `ph-gm-multi-source.parentId == "ph-graph-modeling"` (with `ds-adjacency-list` included); `ph-dp-rerooting` exists under `ph-dp-tree` (`variation`, `Advanced`, `['competitive','core']`, `tech-rerooting-dp`, `['USACO','CP-ALG']`, `verified`); `ph-dnc-bit-coord` legacy prefix noted in changelog & rules; testing report file-count text matches actual directory listing. |
| **RT-12** | **ALL (Totals)** | Verify exact post-remediation totals (`R1=A, R2=A, R3=A, R4=B`) | Total `124` (`18` main roots incl. `ph-exhaustive-search`, `49` subpattern, `17` variation, `14` strategy, `26` hybrid); Difficulty `33`/`72`/`19`; Tracks `core: 110`, `competitive: 32`; Status `verified: 103`, `needs_review: 21`; `2` justified empty `prerequisites` (`ph-qd-kth-order`, `ph-gm-layered`); `120/120` v1.1 IDs preserved; added IDs are exactly `['ph-bit-max-pair-xor', 'ph-bit-max-subset-xor', 'ph-dp-rerooting', 'ph-tp-fixed-offset-list']`. |

---

## 3. Scope Protection & Post-Fix Verification Checks

| Check ID | Scope Check | Pass Criterion |
| --- | --- | --- |
| **SC-01** | Master Taxonomy v1.1 untouched | `master-dsa-taxonomy.json`, `master-dsa-taxonomy.md`, `research-sources.md`, `taxonomy-review.md` timestamps & contents unchanged. |
| **SC-02** | Historical audit docs untouched | Earlier audit reports, correction proposals, and `pattern-hierarchy-final-*` files remain preserved. |
| **SC-03** | App / UI / backend / DB / config untouched | `git status -s` shows zero changes outside `docs/taxonomy/pattern-hierarchy/`. |
| **SC-04** | Independent post-fix re-audit | Run fresh independent read-only check verifying `S1–S9`, `P1`, **`RT-01–RT-12`**, and `SC-01–SC-03` before recommending **`APPROVED`**. |

---

## 4. Blocked Checks (Disclosed Upfront)
- Commercial textbook full-text page verification (`CLRS-4`, `KT`) remains **`BLOCKED`** without licensed full text.
- Paywalled papers remain **`BLOCKED`**.
- LeetCode tag pages remain **`BLOCKED`** (`HTTP 403` bot protection).
- Formal textbook citation for `pat-cyclic-sort` (`ph-ipl-cyclic-placement`) remains **`NEEDS REVIEW`**.

---

_Final reconciliation complete (**`R1=A`**, **`R2=A`**, **`R3=A`**, **`R4=B`**). Execute this plan only after final human go-ahead to begin implementation._
