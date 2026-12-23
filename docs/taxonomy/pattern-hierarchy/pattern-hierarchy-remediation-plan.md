# DsAlgo — Pattern Hierarchy v1.1 Remediation Plan

> **Status:** **Decisions `R1–R4` Approved & Final Reconciliation Complete (Awaiting Go-Ahead to Implement)**
> **Date:** `2026-12-23`
> **Mode:** **PLANNING ONLY** — zero edits applied to `pattern-hierarchy.json`, `pattern-hierarchy.md`, `pattern-classification-rules.md`, Master Taxonomy v1.1, existing audit reports, or UI/code/config.
> **Target Release (After Approval):** Pattern Hierarchy **`v1.2.0`** *(correcting all 11 verified defects from the `NOT APPROVED` final independent audit + all 8 human-review reconciliation items)*.
> **Companion Docs:** [`pattern-hierarchy-defect-traceability.md`](./pattern-hierarchy-defect-traceability.md) · [`pattern-hierarchy-remediation-test-plan.md`](./pattern-hierarchy-remediation-test-plan.md)

---

## 1. Guiding Principles & Non-Negotiables

1. **Preserve every valid existing node ID** (`120 / 120` preserved; zero deletions or renames).
2. **Strengthened D8 Research Evidence Standard (Do not invent citations or mark inaccessible/unverified claims as `verified`):**
   - **`HTTP 200` and source-key count `≥ 2` alone do NOT establish claim accuracy.**
   - Every `verified` node must satisfy **all four** D8 criteria: (a) **reachability / bibliographic existence** (`HTTP 200` or verified ISBN/DOI/venue), (b) **content relevance** (the cited section explicitly substantiates *that exact claim*, not just a related topic), (c) **independence** (genuinely independent sources, not mirrors/derivations), and (d) **honest fallback** (if section content cannot be verified directly, keep `verificationStatus: "needs_review"`).
3. **Do not add filler `relatedTopics` or artificial prerequisites** — keep fields empty or minimal where no strong, non-redundant conceptual relationship exists.
4. **Keep alternative techniques separate from genuine hybrids** — a `hybrid_technique` combines `≥ 2` cooperating components for *one* problem shape, not *either/or* alternatives for different problems.
5. **Keep Master Taxonomy v1.1 completely untouched** — flag long-term naming changes (`pat-state-compression-dp`) for a future Master Taxonomy revision.
6. **Separate mandatory defect fixes (Part A)** from **small optional choices for human approval (Part B)**.

---

## 2. Independent Verification Summary

All **11 defects** (`DEF-01` through `DEF-11`) were **independently re-verified** directly against raw JSON (`pattern-hierarchy.json`, `master-dsa-taxonomy.json`), Markdown (`pattern-hierarchy.md`, `pattern-classification-rules.md`, `pattern-hierarchy-testing-report.md`), and targeted live checks (`cp-algorithms.com`, `usaco.guide`, `CPH`, `ODS`, `KT`, `JE`, `CLRS-4`).

- **Confirmed valid:** **`11 / 11`** (4 Major, 4 Moderate, 3 Minor).
- **Important nuance discovered during re-verification:**
  - In **`DEF-02`**, `master-dsa-taxonomy.json`'s `pat-state-compression-dp` *does* list `cp-broken-profile-dp` and `tech-bitmask-dp` in its `relatedTopics` (alongside `tech-digit-dp` and `tech-memoization`), confirming the overlap — yet its `tracks` is `["core"]`, its title is *"Multi-Dimensional State Transition DP"*, and `cp-broken-profile-dp` itself is `Advanced` / `competitive` / `needs_review` (`CP-ALG`).
  - In **`DEF-04`**, live `HTTP 200` verification confirmed **`https://usaco.guide/adv/dp-more`** (note: the earlier draft URL `/advanced/dp-broken-profile` returned **HTTP 404** and is retired!) and **`https://cp-algorithms.com/dynamic_programming/profile-dynamics.html`** both explicitly contain **Broken Profile** DP content, alongside **`CPH`** (`https://cses.fi/book/book.pdf`, `HTTP 200`, Section 7.6 *Counting tilings*). This substantiates **`R3 Option A`** cleanly.
  - In **`DEF-08`**, blind addition of all `hybridComponents` into `prerequisites` would introduce redundant/artificial edges on nodes like `ph-dnc-cdq` (whose prerequisite `cp-cdq-dnc` already covers CDQ D&C + BIT + offline). The plan specifies **per-node surgical rules**, not blind duplication!

---

## 3. Part A — Exact Remediation Specifications (DEF-01 to DEF-11)

### Phase 1 — Major Defects (Blockers to Approval)

#### `DEF-01` — Split Alternative Techniques Out of `ph-bit-max-xor`
- **Current state (verified in v1.1 JSON):** `ph-bit-max-xor` (`hybrid_technique`, **`canonicalTopicId: null`**, `Advanced`, `['competitive']`, `hybridComponents: ['ds-binary-trie', 'cp-xor-basis']`, `prerequisites: ['ds-binary-trie', 'cp-xor-basis']`, `sourceRefs: ['CP-ALG', 'USACO']`).
- **Canonical mapping verification (no invented mappings):** Verified directly in `master-dsa-taxonomy.json`: **no** canonical `pattern` topic exists for Max-XOR (`ds-binary-trie` and `cp-xor-basis` are `data_structure` topics, not `pattern` topics). Therefore **`ph-bit-max-xor` retains `canonicalTopicId: null`** after reclassification, and both new children also carry **`canonicalTopicId: null`**. Canonical `23 / 23` `pattern` coverage is completely unaffected.
- **Technical problem:** Binary Trie (max *pair* XOR) and GF(2) XOR Linear Basis (max *subset* XOR) are **alternative** structures solving **different** problems; neither depends on the other. Master Taxonomy v1.1 confirms `ds-binary-trie` is `Intermediate`/`core` while `cp-xor-basis` is `Advanced`/`competitive` (requiring `alg-gaussian-elimination`).
- **Exact proposed fix (`+2` new nodes; `0` IDs deleted):**
  1. Reclassify **`ph-bit-max-xor`** in place:
     - `name`: `"Max-XOR Selection (MSB-to-LSB Greedy)"`
     - `nodeType`: `"subpattern"`, `canonicalTopicId`: **`null`** *(preserved from v1.1; no Master v1.1 pattern exists)*
     - `difficulty`: `"Intermediate"`, `tracks`: `["core", "competitive"]`
     - `children`: `["ph-bit-max-pair-xor", "ph-bit-max-subset-xor"]`
     - `dataStructures`: `[]`, `hybridComponents`: `[]`, `prerequisites`: `["tech-bit-manipulation", "par-greedy"]`, `relatedTopics`: `["ds-binary-trie", "cp-xor-basis"]`
     - `sourceRefs`: `["CP-ALG", "USACO"]`, `verificationStatus`: `"verified"` *(confirm exact section relevance during implementation)*
  2. Add child **`ph-bit-max-pair-xor`** (**Approved `R4 — Option B`**):
     - `name`: `"Max Pair XOR via Binary Trie"`
     - `nodeType`: `"hybrid_technique"`, `parentId`: `"ph-bit-max-xor"`, `canonicalTopicId`: **`null`**
     - `difficulty`: `"Intermediate"`, `tracks`: `["core", "competitive"]`
     - `dataStructures`: `["ds-binary-trie"]`, `prerequisites`: `["ds-binary-trie", "par-greedy"]`, `hybridComponents`: `["par-greedy", "ds-binary-trie"]`
     - `sourceRefs`: **`["USACO"]`**, `verificationStatus`: **`"needs_review"`** *(held conservatively per **R4 Option B** until exact second source content is verified)*
  3. Add child **`ph-bit-max-subset-xor`**:
     - `name`: `"Max Subset XOR via Linear Basis"`
     - `nodeType`: `"hybrid_technique"`, `parentId`: `"ph-bit-max-xor"`, `canonicalTopicId`: **`null`**
     - `difficulty`: `"Advanced"`, `tracks`: `["competitive"]`
     - `dataStructures`: `["cp-xor-basis"]`, `prerequisites`: `["cp-xor-basis", "par-greedy"]`, `hybridComponents`: `["par-greedy", "cp-xor-basis"]`
     - `sourceRefs`: `["CP-ALG", "USACO"]`, `verificationStatus`: `"verified"` *(confirm exact article content relevance during implementation; downgrade to `needs_review` if unsubstantiated)*
- **Regression risk:** Low — `ph-bit-max-xor` ID preserved; local delta is `+2` nodes (combined v1.2 total is `124` — see §5); update `ph-bitwise.children` and `summaryCounts`.

#### `DEF-02` — Align `ph-dp-state-compression` With `pat-state-compression-dp`
- **Current state:** `ph-dp-state-compression` (`subpattern`, `canonicalTopicId: "pat-state-compression-dp"`, `tracks: ["competitive", "core"]`, `sourceRefs: ["CPH", "KT", "JE", "USACO"]`). Master Taxonomy v1.1 `pat-state-compression-dp` has `name: "Multi-Dimensional State Transition DP"`, `tracks: ["core"]`, `sourceRefs: ["CPH", "KT", "JE"]`.
- **Technical problem:** Title narrowed to *"Bitmask / Profile"*, `tracks` diverged to `['competitive', 'core']`, and `KT`/`JE` citations were carried over even though neither textbook covers Broken Profile DP.
- **Exact proposed fix (`0` new nodes; Master Taxonomy v1.1 untouched):**
  - Change `ph-dp-state-compression.tracks` → `["core"]` (matches canonical `pat-state-compression-dp`).
  - Narrow `ph-dp-state-compression.sourceRefs` → `["CPH", "USACO"]` (remove `KT` and `JE`, which remain appropriately on `ph-dp-patterns`).
  - Update `ph-dp-state-compression.classificationRationale` to explicitly note: *"Compactly encodes subset, boundary, or multi-dimensional discrete state configurations inside integer bitmasks or rolling profiles. Note: Master Taxonomy v1.1 titles canonical `pat-state-compression-dp` as 'Multi-Dimensional State Transition DP' (queued for v1.2 rename/clarification)."*
  - Keep `verificationStatus: "verified"` (`CPH` Ch. 7 + `USACO` Gold/Advanced).
- **Regression risk:** Low — `canonicalTopicId` remains `pat-state-compression-dp` (`23/23` preserved); `tracks` now matches v1.1 exactly.

#### `DEF-03` — Render Complete Node Metadata in `pattern-hierarchy.md`
- **Current state:** `pattern-hierarchy.md` omits `prerequisites` (`119/120` in JSON), `relatedTopics` (`19/120`), `sourceRefs` (`119/120`), per-node `tracks` (`120/120`), and non-root `dataStructures` (`69`), `algorithms` (`30`), `techniques` (`25`).
- **Exact proposed fix:**
  - Upgrade the Markdown generator script to render **every** node's structural identity and populated metadata fields:
    - Structural fields on every node: **`id`**, **`name`**, **`parentId`** (explicitly rendered or clearly marked `root` when `null`, matching tree nesting), **`children`** (explicitly matching direct child entries), and **`canonicalTopicId`** (exact canonical ID when non-null; omitted / `"none"` without bogus IDs when `null`).
    - Descriptive & relational fields (omitting labels whose array is empty rather than printing `[]`): `nodeType`, `difficulty`, `tracks`, `verificationStatus`, `classificationRationale`, `Data Structures`, `Algorithms`, `Techniques`, `Prerequisites`, `Prerequisite Alternatives` (`prerequisiteAnyOf`, preserving **OR within each inner array / AND across separate groups**), `Related`, `Combines` (hybrids only), and `Sources`.
- **Regression risk:** Low — Markdown file will grow (~600–750 lines instead of 387) — completely readable and auditable. Verified field-by-field by **`RT-03`**.

#### `DEF-04` — Correct Over-Claimed Citations & Honest D8 Status
- **Current state & exact per-node fix (zero invented citations):**

| Node ID | Current `sourceRefs` / Status | Issue Confirmed | Proposed `sourceRefs` / Status |
| --- | --- | --- | --- |
| `ph-bs-rotated` | `['CLRS-4']` / `needs_review` | `CLRS-4` has no rotated/bitonic binary search section | **`[]` / `needs_review`** *(honest; no unverified slug added)* |
| `ph-dp-state-compression` | `['CPH', 'KT', 'JE', 'USACO']` / `verified` | `KT`/`JE` do not cover Broken Profile DP | **`['CPH', 'USACO']` / `verified`** *(aligned with `DEF-02`)* |
| `ph-bt-dup-skip` | `['JE', 'CPH']` / `verified` | `JE` Ch. 2 does not teach sorted `i > start && a[i] == a[i-1]` loop | **`['CPH']` / `needs_review`** *(downgraded honestly per D8 until corroborated)* |
| `ph-int-merge` | `['KT', 'USACO']` / `verified` | `KT` teaches Scheduling & Partitioning, not coalescing overlapping spans | **`['USACO']` / `needs_review`** *(downgraded honestly per D8 until corroborated)* |
| `ph-sw-non-shrinking` | `['USACO', 'CPH']` / `verified` | `CPH` Ch. 8 covers standard 2-pointers / min window, not non-shrinking `if`-vs-`while` | **`['USACO']` / `needs_review`** *(downgraded honestly per D8 until corroborated)* |

- **Approved `R3 — Option A` (`ph-dp-profile`):** Under the strengthened D8 rule (*content relevance + independence, not `HTTP 200` alone*), **`https://usaco.guide/adv/dp-more`** (`HTTP 200`, verified content hit: `Broken Profile`) and **`https://cp-algorithms.com/dynamic_programming/profile-dynamics.html`** (`HTTP 200`, verified content hit: `broken profile` / `domino`) are two genuinely independent sources that explicitly cover Broken Profile DP. *(Stale 404 URL `/advanced/dp-broken-profile` is retired.)* **`CPH`** (`https://cses.fi/book/book.pdf`, `HTTP 200`) is **not** marked content-verified from `HTTP 200` alone: confirm exact **Section 7.6 (*Counting tilings*)** content inside the PDF during implementation before adding `CPH` to `ph-dp-profile.sourceRefs`. Whether `sourceRefs` ends as `["CP-ALG", "CPH", "USACO"]` (if Sec. 7.6 PDF content confirmed) or `["CP-ALG", "USACO"]`, **`verificationStatus: "verified"`** is solidly substantiated by two independent content-verified sources.
- **Implementation verification gate for new/kept `verified` claims:** During implementation, confirm exact article/section content relevance (not just domain `HTTP 200` or key count) for `ph-dp-rerooting` (`tech-rerooting-dp`: `USACO`, `CP-ALG`), `ph-bit-max-subset-xor` (`CP-ALG`, `USACO`), and `ph-bit-max-xor` (`CP-ALG`, `USACO`). If any cited section does not substantiate the exact claim, downgrade that node to **`needs_review`**.
- **Note on `CPH` / `USACO` concentration:** Do **not** blindly strip valid `CPH`/`USACO` citations across the other nodes; queue a chapter/section-level citation table (mapping `sourceRef → exact chapter/URL + content snippet`) as a future Phase 4 editorial enhancement.
- **Regression risk:** Low — D8 downgrades (`-3`: `ph-bt-dup-skip`, `ph-int-merge`, `ph-sw-non-shrinking`) are offset by verified additions/upgrade (`+3`: `ph-dp-profile` via **R3**, `ph-bit-max-subset-xor`, `ph-dp-rerooting`), leaving projected `verified: 103` and increasing `needs_review` honestly to `21` (see §5).

---

### Phase 2 — Moderate Defects

#### `DEF-05` — Update `pattern-classification-rules.md`
- **Current lines confirmed:**
  - L32: `ph-sliding-window-at-most-k` → change to **`ph-sw-at-most-k`**.
  - L42: says *"with explicit `canonicalTopicId` links"* → rewrite to *"via `techniques` / `dataStructures` / `prerequisites` cross-references (while keeping `canonicalTopicId: null`)"*.
  - L45: `schemaVersion: "1.0.0"` → update to **`"1.2.0"`** (matching remediation release).
  - L49: `ph-sliding-window-mono-queue` → change to **`ph-sw-mono-queue`**.
  - Schema field contract (§4): document the optional **`prerequisiteAnyOf: string[][]`** field (default `[]`), adopted from Master Taxonomy v1.1 **D3**, with exact CNF semantics:
    - **OR within each inner array** (`["A", "B"]` → `A OR B`).
    - **AND across separate inner arrays** (`[["A", "B"], ["C", "D"]]` → `(A OR B) AND (C OR D)`).
    - **AND with `prerequisites`** (effective requirement = all mandatory `prerequisites` AND every `prerequisiteAnyOf` group satisfied).
    - **Validation & consumer contract:** every ID must exist in Master Taxonomy v1.1; inner arrays must be non-empty with unique IDs; no ID duplicated across `prerequisites` and `prerequisiteAnyOf`; Markdown (`DEF-03`) and future UI consumers must display `prerequisiteAnyOf` distinctly as `"Any of: ..."` alternatives rather than mandatory prerequisites.
  - Document the legacy `ph-dnc-bit-coord` ID prefix retained for compatibility (`DEF-11c`), and note that **`ph-bit-max-xor`** intentionally retains `canonicalTopicId: null` (no Master Taxonomy v1.1 `pattern` exists for Max-XOR).
- **Regression risk:** Zero (documentation alignment only).

#### `DEF-06` — Align `ph-graph-modeling.difficulty`
- **Current state:** `ph-graph-modeling.difficulty = "Beginner"` vs Master Taxonomy v1.1 `pat-graph-modeling.difficulty = "Intermediate"`.
- **Exact fix:** Update `ph-graph-modeling.difficulty` → **`"Intermediate"`**. *(Note: child `ph-gm-flood-fill` stays `"Beginner"` — pedagogically natural, documented as intentional just like `ph-bs-boundary` and `ph-bit-xor-cancel`.)*
- **Regression risk:** Zero (updates `summaryCounts.byDifficulty`).

#### `DEF-07` — Review & Document Empty `prerequisites` (`ph-tp-boundary-greedy-shrink`)
- **Current state:** `ph-tp-boundary-greedy-shrink` is the sole node out of `120` with `prerequisites: []`.
- **Policy correction (no blanket non-empty rule):** Do **not** require every node to have a non-empty `prerequisites` list — that would encourage artificial prerequisites (for example, on conceptual roots or nodes whose prerequisites are purely alternative-implementation groups under `prerequisiteAnyOf`). Instead, require **every empty `prerequisites` list to be explicitly reviewed and justified**.
- **Exact fix:** Set `ph-tp-boundary-greedy-shrink.prerequisites` → **`["pat-two-pointers"]`** (genuinely required because the strategy operates directly on Opposite-Ends Two Pointers; matches sibling `ph-tp-sorted-pair-sum` and parent `ph-tp-opposite-ends`). Do **not** add `par-greedy` as mandatory (it stays in `relatedTopics`). Also document explicit review justification for the **2 nodes** with empty mandatory `prerequisites: []` in v1.2 — **`ph-qd-kth-order`** and **`ph-gm-layered`** — because all implementation choices for both nodes are alternative groups under `prerequisiteAnyOf` (see `DEF-08`).
- **Regression risk:** Zero.

#### `DEF-08` — Fix Over-Restricted & Incomplete Prerequisites / Hybrid Components / Alternative Modeling
Surgical, non-artificial per-node updates. **v1.2 adopts optional `prerequisiteAnyOf: string[][]`** (default `[]`), mirroring **Master Taxonomy v1.1 D3** *(checked directly in `master-dsa-taxonomy.json`: `ds-min-queue` uses `[['ds-deque', 'ds-min-stack']]`, and `par-meet-in-the-middle` uses `[['ds-hash-table', 'alg-binary-search']]`; `pattern-hierarchy.json` v1.1 does not yet carry this field)*.

**Exact `prerequisiteAnyOf` Semantics (CNF):**
- **OR within each inner array** (`["X", "Y"]` means *X OR Y*).
- **AND between separate inner arrays** (`[["X", "Y"], ["Z", "W"]]` means `(X OR Y) AND (Z OR W)`).
- **AND with `prerequisites`:** `(all mandatory IDs in prerequisites) AND (for each inner group g in prerequisiteAnyOf: at least one ID in g)`.
- **Validation rules:** Every ID in `prerequisiteAnyOf` must resolve in Master Taxonomy v1.1; no empty inner arrays (`[]` inside `prerequisiteAnyOf` rejected); no duplicate IDs within an inner array; no ID duplicated across `prerequisites` and `prerequisiteAnyOf`.
- **Examples:**
  - *Single alternative group (`ph-gm-layered`):* `prerequisites: []`, `prerequisiteAnyOf: [["alg-bfs", "alg-01-bfs", "alg-dijkstra"]]` → requires *any one of* `alg-bfs`, `alg-01-bfs`, or `alg-dijkstra`.
  - *Mandatory + alternative group (`ph-bt-mitm`):* `prerequisites: ["par-meet-in-the-middle"]`, `prerequisiteAnyOf: [["ds-hash-table", "alg-binary-search"]]` → requires `par-meet-in-the-middle` **AND** (`ds-hash-table` **OR** `alg-binary-search`).
  - *Multi-group CNF pattern (illustrative):* `prerequisites: ["P"]`, `prerequisiteAnyOf: [["A", "B"], ["C", "D"]]` → requires `P` **AND** (`A` **OR** `B`) **AND** (`C` **OR** `D`).
  - *Rejected invalid cases:* `[[]]` (empty inner group), `[["alg-bfs", "alg-bfs"]]` (duplicate in group), `prerequisites: ["alg-bfs"]` + `prerequisiteAnyOf: [["alg-bfs", "alg-dijkstra"]]` (overlap with mandatory).
- **Consumers:** Markdown (`DEF-03`) and future UI consumers must render `prerequisiteAnyOf` explicitly as alternative `"Any of: ..."` groups, never flattening them into mandatory prerequisites.

| Node ID | Current Field(s) | Exact Proposed Change | Reason |
| --- | --- | --- | --- |
| `ph-pd-tree-diff` | `hybridComponents: ['pat-prefix-sum', 'alg-binary-lifting']`; `prerequisites: ['pat-prefix-sum', 'alg-binary-lifting']` | Add **`'pat-tree-dfs'`** to `hybridComponents` & `prerequisites`; add `alg-lca-euler-rmq`, `alg-tarjan-offline-lca` to `relatedTopics` | Bottom-up subtree aggregation is essential; LCA is not restricted to binary lifting only. |
| `ph-gm-layered` | `prerequisites: ['alg-dijkstra']`; `algorithms: ['alg-bfs', 'alg-dijkstra']` | Set **`prerequisites: []`** *(explicitly justified under `DEF-07`)*; set **`prerequisiteAnyOf: [['alg-bfs', 'alg-01-bfs', 'alg-dijkstra']]`**; set **`algorithms: ['alg-bfs', 'alg-01-bfs', 'alg-dijkstra']`**; clarify rationale distinguishing unweighted (`alg-bfs`), `{0,1}`-weighted (`alg-01-bfs`), and non-negative weighted (`alg-dijkstra`) layered state-space search | Neither BFS nor Dijkstra is universally mandatory — edge weights determine the shortest-path algorithm. |
| `ph-qd-kth-order` | `prerequisites: ['ads-persistent-segtree', 'tech-coordinate-compression']` | Set **`prerequisites: []`** *(explicitly justified under `DEF-07`)*; add **`prerequisiteAnyOf: [['ads-persistent-segtree', 'ads-wavelet-tree', 'ds-merge-sort-tree']]`** *(keep those 3 structures in `dataStructures` and keep `'tech-coordinate-compression'` in `relatedTopics` as optional for value-domain variants)* | **None** of Segment Tree, Persistent Segment Tree, Wavelet Tree, Merge Sort Tree, or Coordinate Compression is mandatory for every implementation — each tree is an alternative implementation (e.g., Merge Sort Tree handles raw values directly). |
| `ph-bt-mitm` | `nodeType: 'hybrid_technique'`; `prereq: ['par-meet-in-the-middle']`; `hyb: ['par-meet-in-the-middle', 'ds-hash-table', 'alg-binary-search']` | Reclassify **`nodeType: 'subpattern'`** (`hybridComponents: []`), keep `prerequisites: ['par-meet-in-the-middle']`, and add **`prerequisiteAnyOf: [['ds-hash-table', 'alg-binary-search']]`** *(mirrors Master Taxonomy v1.1 `par-meet-in-the-middle` exactly!)* | Hash Map and Binary Search are **alternative** lookup/join implementations — NOT both mandatory cooperating components. Keeps alternative techniques separate from genuine hybrids! |
| `ph-int-sweep-events` | `prereq: ['tech-sweep-line']`; `hyb: ['tech-sweep-line', 'ads-fenwick-tree']` | Add **`'ads-fenwick-tree'`** to `prerequisites` | Missing active DS component from prereqs. |
| `ph-tree-euler-range` | `prereq: ['pat-tree-dfs', 'tech-euler-tour']`; `hyb: ['tech-euler-tour', 'ads-fenwick-tree']` | Add **`'ads-fenwick-tree'`** to `prerequisites` | Missing range-query DS component from prereqs. |
| `ph-dp-bitmask-sos` | `prereq: ['cp-sos-dp']`; `hyb: ['tech-bitmask-dp', 'cp-sos-dp']` | Add **`'tech-bitmask-dp'`** to `prerequisites` | Required foundational DP component. |
| `ph-dnc-cdq` | `prereq: ['cp-cdq-dnc']`; `hyb: ['par-divide-and-conquer', 'ads-fenwick-tree', 'tech-offline-processing']` | **Keep `prereq: ['cp-cdq-dnc']` as-is** *(no artificial duplication)*; add explanatory note that `cp-cdq-dnc` already implies D&C + BIT + offline in Master Taxonomy v1.1 | Avoids redundant prereqs. |
| `ph-qd-mos-window` | `prereq: ['cp-mos-algorithm']`; `hyb: ['tech-offline-processing', 'tech-sqrt-decomposition', 'pat-two-pointers']` | **Keep `prereq: ['cp-mos-algorithm']` as-is**; note canonical algorithm already wraps sqrt + offline | Avoids artificial prereq bloat. |
| `ph-qd-offline-rollback` | `prereq: ['cp-dynamic-connectivity']`; `hyb: ['ads-rollback-dsu', 'ads-segment-tree', 'tech-offline-processing']` | **Keep `prereq: ['cp-dynamic-connectivity']` as-is** | Canonical technique already implies rollback DSU + time segtree + offline. |

- **Note:** Updating the test rule from *"every hybridComponent must be in prerequisites"* to *"every hybridComponent must be in `prerequisites` OR transitively subsumed by a listed canonical prerequisite in Master Taxonomy v1.1"* keeps prerequisites clean AND truthful!

---

### Phase 3 — Minor Defects & Polish

#### `DEF-09` — Clean Redundant Self-Parent Links & Add Selective High-Value `relatedTopics`
- **Remove 3 redundant self-parent links:**
  1. `ph-ipl-cyclic-placement`: `['alg-counting-sort', 'pat-hash-lookup']` → **`['alg-counting-sort']`**
  2. `ph-int-scheduling`: `['pat-exchange-argument', 'pat-merge-intervals']` → **`['pat-exchange-argument']`**
  3. `ph-int-partitioning`: `['pat-merge-intervals']` → **`[]`**
- **Add ONLY genuinely valuable cross-links to existing Master Taxonomy v1.1 topics (no filler to shrink `empty_rel`!):**
  - `ph-graph-modeling.relatedTopics`: `['alg-01-bfs']` *(verified in Master Taxonomy v1.1: **`alg-01-bfs`** = `"0-1 BFS"` for `{0,1}` edge weights — distinct from **`alg-bfs`** = `"Breadth-First Search (BFS)"`, which stays in `ph-graph-modeling.algorithms` & `prerequisites`!)*
  - `ph-tree-dfs.relatedTopics`: `['alg-binary-lifting', 'alg-lca-euler-rmq', 'alg-tarjan-offline-lca']`
  - `ph-tree-small-to-large.relatedTopics`: `['cp-hld', 'cp-centroid-decomposition']`
  - `ph-dnc-agg.relatedTopics`: `['alg-closest-pair', 'cp-dnc-dp']`
  - `ph-dp-interval.relatedTopics`: `['cp-knuth-dp']`
  - `ph-dp-push-pull.relatedTopics`: `['tech-matrix-exponentiation']`
  - `ph-bs-parametric.relatedTopics`: `['cp-alien-trick']`
  - `ph-dp-patterns.relatedTopics`: `['tech-memoization', 'tech-tabulation', 'cp-cht', 'cp-li-chao-tree', 'cp-dnc-dp', 'cp-slope-trick']`
  - `ph-query-decomp.relatedTopics`: `['ds-sparse-table', 'ads-disjoint-sparse-table']`
  - `ph-gm-bipartite-color.relatedTopics`: `['alg-kuhn']`
  - `ph-gm-topo-dag-dp.relatedTopics`: `['alg-tarjan-scc', 'alg-kosaraju-scc']`
  - `ph-hl-canonical-key.relatedTopics`: `['tech-string-hashing']`
  - `ph-qd-kth-order.relatedTopics`: `['tech-coordinate-compression']` *(optional value-domain optimization — see `DEF-08`)*
- Leave remaining nodes with `relatedTopics: []` wherever no strong lateral link exists!

#### `DEF-10` — Resolve `ph-fs-midpoint` Conflation (**Approved `R1 — Option A`**)
- Narrow `ph-fs-midpoint` (*ID preserved!*) to **`"Midpoint Discovery (1x / 2x Speed)"`** and clarify its rationale strictly covers relative-speed midpoint traversal (`['ODS']`, `needs_review`).
- Add **`ph-tp-fixed-offset-list`** (*K-th-from-End / Fixed-Offset Lead-Lag Pointers*, `variation`, `Beginner`, `tracks: ['core']`, `parentId: 'ph-tp-same-direction'`, `dataStructures: ['ds-singly-linked-list']`, `prerequisites: ['pat-two-pointers', 'ds-singly-linked-list']`, `sourceRefs: ['ODS']`, `verificationStatus: 'needs_review'`).

#### `DEF-11` — Remaining Hierarchy & Documentation Polish (**Approved `R2 — Option A`**)
- **(a) `ph-gm-multi-source`:** Re-parent from grid-only `ph-gm-flood-fill` → **`ph-graph-modeling`** (update `dataStructures` to `['ds-adjacency-list', 'ds-matrix', 'ds-queue']`; multi-source BFS works on general graphs as well as grids!).
- **(b) `ph-dp-tree` (`R2 — Option A`):** Keep `ph-dp-tree` ID preserved (narrow to *Tree DP (Subtree States)*, `Intermediate`, **keep existing `tracks: ['competitive', 'core']`**). Add child **`ph-dp-rerooting`** (*Rerooting Tree DP (All-Roots)*, `variation`, `Advanced`, `tracks: ['competitive', 'core']`, `parentId: 'ph-dp-tree'`, `techniques: ['tech-rerooting-dp']`, `prerequisites: ['pat-tree-dfs', 'par-dynamic-programming', 'tech-rerooting-dp']`, `sourceRefs: ['USACO', 'CP-ALG']`, `verificationStatus: 'verified'` — matches Master Taxonomy v1.1 `tech-rerooting-dp`).
- **(c) `ph-dnc-bit-coord`:** Retain ID for compatibility; document legacy `ph-dnc-*` prefix explicitly in changelog & classification rules.
- **(d) `pattern-hierarchy-testing-report.md` §5:** Update *"All 7 deliverables"* wording to exact file count & role grouping.

---

## 4. Part B — Confirmed Human Decisions (`R1–R4` — Approved)

| ID | Approved Option | Exact Specification |
| --- | :---: | --- |
| **R1** | **Option A** | Narrow `ph-fs-midpoint` to genuine 1x/2x midpoint discovery; add `ph-tp-fixed-offset-list` (`variation`, `Beginner`, `['core']`, `needs_review`) under `ph-tp-same-direction`. |
| **R2** | **Option A** | Add `ph-dp-rerooting` (`variation`, `Advanced`, `['competitive', 'core']`, `tech-rerooting-dp`, `['USACO', 'CP-ALG']`, `verified`) as child under `ph-dp-tree`. |
| **R3** | **Option A** | Verified live URLs: `https://usaco.guide/adv/dp-more` (`HTTP 200`, contains `Broken Profile`; stale 404 URL `/advanced/dp-broken-profile` discarded), `https://cp-algorithms.com/dynamic_programming/profile-dynamics.html` (`HTTP 200`, contains `broken profile` / `domino`), and `https://cses.fi/book/book.pdf` (`HTTP 200`, Sec. 7.6 *Counting tilings*). Update `ph-dp-profile` → `['CP-ALG', 'CPH', 'USACO']`, `verified`. |
| **R4** | **Option B** | Initialize `ph-bit-max-pair-xor` with **`['USACO']`** and **`needs_review`**. Do **not** mark `verified` without exact second source verification. |

---

## 5. Exact Projected v1.2 Counts & Complete Root Reconciliation (18 Roots)

### Root Family Reconciliation (Why `ph-exhaustive-search` Keeps Total Roots = **`18`**)
In v1.0, `ph-backtracking` was a standalone `main_pattern` root (`18` roots total). In **v1.1 (H3 Option B)**, **`ph-exhaustive-search`** (*Exhaustive & Split-Space Search*) was introduced as a new `main_pattern` root and **`ph-backtracking`** was reclassified in place to `subpattern` (`parentId: "ph-exhaustive-search"`, keeping `canonicalTopicId: "pat-subset-backtracking"`). Net root delta: `18 - 1 + 1 = 18`. **v1.2 adds zero new roots.**

| # | Root ID | `canonicalTopicId` | Display Name |
| --- | --- | --- | --- |
| 1 | `ph-two-pointers` | `pat-two-pointers` | Two Pointers |
| 2 | `ph-sliding-window` | `pat-sliding-window` | Sliding Window |
| 3 | `ph-fast-slow` | `pat-fast-slow-pointers` | Fast & Slow Pointers |
| 4 | `ph-in-place-linear` | `pat-in-place-reversal` | In-Place Linked-List Pointer Rewiring |
| 5 | `ph-prefix-diff` | `pat-prefix-sum` | Prefix Sum & Difference Array |
| 6 | `ph-hash-lookup` | `pat-hash-lookup` | Frequency Counting & Hash Lookup |
| 7 | `ph-monotonic` | `pat-monotonic-stack` | Monotonic Stack & Queue Patterns |
| 8 | `ph-bs-answer` | `pat-binary-search-answer` | Binary Search & Monotonic Search Space |
| 9 | `ph-intervals` | `pat-merge-intervals` | Intervals & Event Sweep Patterns |
| 10 | `ph-priority-selection` | `pat-top-k` | Priority & Selection Patterns |
| 11 | `ph-tree-dfs` | `pat-tree-dfs` | Tree Traversal & Subtree Aggregation |
| 12 | `ph-graph-modeling` | `pat-graph-modeling` | Graph Traversal & State-Space Modeling |
| 13 | `ph-dnc-agg` | `pat-merge-sort-inversions` | Divide-and-Conquer Aggregation |
| 14 | `ph-greedy-exchange` | `pat-exchange-argument` | Greedy Choice & Exchange Patterns |
| 15 | `ph-dp-patterns` | `null` | Dynamic Programming State Patterns |
| 16 | `ph-query-decomp` | `null` | Advanced Range & Offline Query Patterns |
| 17 | `ph-bitwise` | `null` | Bitwise & Mask Patterns |
| 18 | `ph-exhaustive-search` | `null` | Exhaustive & Split-Space Search *(added in H3; hosts `ph-backtracking` & `ph-bt-mitm`)* |

### Projected Node Totals (`v1.1 → v1.2`)

> Updated for `ph-bt-mitm` reclassification (`hybrid_technique → subpattern` with `prerequisiteAnyOf: [['ds-hash-table', 'alg-binary-search']]`). Zero project files modified.

| Metric | v1.1 Baseline | Projected v1.2 | Delta |
| --- | :---: | :---: | :---: |
| **Total nodes** | **`120`** | **`124`** | **`+4`** |
| **Preserved v1.1 IDs** | `120` | **`120 / 120`** (`0` deleted, `0` renamed) | **`0` lost** |
| **Added node IDs (`4`)** | — | `ph-bit-max-pair-xor`, `ph-bit-max-subset-xor`, `ph-dp-rerooting`, `ph-tp-fixed-offset-list` | `+4` |
| **`main_pattern`** | `18` | **`18`** | `0` |
| **`subpattern`** | `47` | **`49`** | `+2` (`ph-bit-max-xor`, `ph-bt-mitm` reclassified) |
| **`variation`** | `15` | **`17`** | `+2` (`ph-tp-fixed-offset-list`, `ph-dp-rerooting`) |
| **`strategy`** | `14` | **`14`** | `0` |
| **`hybrid_technique`** | `26` | **`26`** | `0` (`-2` [`ph-bit-max-xor`, `ph-bt-mitm`] + `2` new XOR hybrids) |
| **Difficulty — `Beginner`** | `33` | **`33`** | `0` (`-1` `ph-graph-modeling` + `1` `ph-tp-fixed-offset-list`) |
| **Difficulty — `Intermediate`** | `69` | **`72`** | `+3` (`ph-graph-modeling`, `ph-bit-max-xor`, `ph-bit-max-pair-xor`) |
| **Difficulty — `Advanced`** | `18` | **`19`** | `+1` (`-1` `ph-bit-max-xor` + `ph-bit-max-subset-xor` + `ph-dp-rerooting`) |
| **Track — `core`** *(multi-label)* | `106` | **`110`** | `+4` (`ph-bit-max-xor`, `ph-bit-max-pair-xor`, `ph-tp-fixed-offset-list`, `ph-dp-rerooting`) |
| **Track — `competitive`** *(multi-label)* | `30` | **`32`** | `+2` (`-1` `ph-dp-state-compression` + `ph-bit-max-pair-xor` + `ph-bit-max-subset-xor` + `ph-dp-rerooting`) |
| **Status — `verified`** | `103` | **`103`** | `0` (`-3` downgrades + `ph-dp-profile` + `ph-bit-max-subset-xor` + `ph-dp-rerooting` — *pending content checks during impl*) |
| **Status — `needs_review`** | `17` | **`21`** | `+4` (`+3` downgrades + `ph-bit-max-pair-xor` + `ph-tp-fixed-offset-list` - `ph-dp-profile`) |
| **Reviewed empty `prerequisites: []`** | `1` *(unreviewed)* | **`2`** *(both justified via `prerequisiteAnyOf`)* | `ph-qd-kth-order`, `ph-gm-layered` |

- **Master Taxonomy v1.1:** **Zero changes.**
- **Implementation order once approved to execute:** JSON updates (`v1.2.0`) → Markdown generator upgrade (`DEF-03`) → `pattern-classification-rules.md` (`DEF-05`) & reports (`DEF-11d`) → full automated + semantic remediation test suite (`S1–S9`, `P1`, `RT-01–RT-12`, `SC-01–SC-04`) → content-level D8 check → independent post-fix verification (`SC-04`) → human approval.

_Final reconciliation complete (`R1=A`, `R2=A`, `R3=A`, `R4=B`). Zero project files modified. Awaiting final human approval before starting implementation._
