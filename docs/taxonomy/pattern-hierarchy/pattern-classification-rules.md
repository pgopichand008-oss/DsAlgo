# DsAlgo — Pattern Classification Rules & Hierarchy Schema (v1.2)

> **Status:** Pattern Hierarchy **v1.2.3** — Implementing **DEF-01–DEF-11**, **`NEW-01`**, **`NEW-06`**, **`NEW-07`**, approved decisions **`R1=A`**, **`R2=A`**, **`R3=A`**, **`R4=B`**, `v1.2.1` semantic corrections, `v1.2.2` Merge Sort audit, and `v1.2.3` removal of artificial sorting-algorithm `prerequisiteAnyOf` groups from 5 nodes (`19`-field schema unchanged). Separate from Master DSA Taxonomy v1.1 (zero edits applied to `master-dsa-taxonomy.json` or `master-dsa-taxonomy.md`).

## 1. Why a Separate Hierarchy Exists

In Master DSA Taxonomy v1.1, **23 canonical `pattern` topics** live in a flat list by subcategory (plus cross-view non-pattern topics such as `tech-sweep-line` and `cp-functional-graph`). A flat list does not show learners:
- Which smaller **subpatterns** sit inside a family (e.g., *Fixed-Size* vs *Shrinkable* vs *At-Most-K* Sliding Window),
- Which **variations** tweak constraints (e.g., *0/1* vs *Unbounded* vs *Bounded Knapsack*, *Rerooting Tree DP*, *K-th-from-End Fixed-Offset List*),
- Which **strategies** guide state transitions (e.g., *Push DP vs Pull DP*, *Earliest Finish Time*, *Lazy Deletion Strategy*), or
- Which **hybrid techniques** combine two or more cooperating patterns/structures to beat a standard runtime limit (e.g., *Sliding Window + Monotonic Queue*, *BS on Answer + Greedy Feasibility*, *Prefix Sum + Hash Map*).

## 2. Node Type Definitions (Strict Distinctions)

Every node in `pattern-hierarchy.json` uses one of five hierarchical `nodeType` values — deliberately separate from concrete **Algorithms** and **Data Structures** (which are referenced by canonical Master Taxonomy v1.1 IDs rather than duplicated as pattern nodes):

| `nodeType` | Definition | Concrete Example | What It Is **Not** |
| --- | --- | --- | --- |
| `main_pattern` | Broad, reusable cross-problem mental model representing a distinct family of recurring problem shapes. | *Sliding Window*, *Two Pointers*, *Dynamic Programming State Patterns* | Not a single algorithm (e.g., KMP) or container (e.g., Hash Table). |
| `subpattern` | Cohesive structural form inside a `main_pattern`, sharing its core invariant but solving a recognizably distinct task shape. | *Variable-Size (Shrinkable) Window*, *Knapsack DP*, *Meet in the Middle* | Not a problem title or arbitrary difficulty split. |
| `variation` | Specialized parameterization, constraint twist, or input-specific adaptation of a pattern/subpattern. | *0/1 Knapsack*, *Rerooting Tree DP*, *K-th-from-End / Fixed-Offset Lead-Lag Pointers* | Not a separate main pattern family. |
| `strategy` | Operational rule, heuristic, or traversal/transition direction determining *how* a pattern executes. | *Push DP vs Pull DP*, *Earliest Finish Time*, *Lazy Deletion Strategy* | Not a standalone data structure. |
| `hybrid_technique` | Explicit composition of **≥ 2 cooperating** patterns, data structures, or algorithmic techniques for *one* problem shape. | *Sliding Window + Monotonic Queue*, *BS on Answer + Greedy Feasibility*, *Max Pair XOR via Binary Trie* | **Not** alternative *either/or* implementations for different problems (use `prerequisiteAnyOf` or sibling nodes instead). |

### Keeping Patterns Distinct from Algorithms, Data Structures & Techniques

| Concept Class | How Represented in v1.2 | Example |
| --- | --- | --- |
| **Data Structure / ADT** | Referenced via `dataStructures: string[]` (canonical v1.1 IDs) | `ds-deque`, `ds-binary-heap`, `ads-fenwick-tree` |
| **Algorithm** | Referenced via `algorithms: string[]` (canonical v1.1 IDs) | `alg-floyd-cycle`, `alg-mergesort`, `alg-01-bfs`, `alg-bfs` |
| **Algorithmic Technique** | Referenced via `techniques: string[]` (canonical v1.1 IDs) | `tech-sweep-line`, `tech-euler-tour`, `tech-bitmask-dp`, `tech-rerooting-dp` |
| **Other Pattern Nodes** | Cross-linked via `relatedTopics` (v1.1 IDs) or `hybridComponents` (v1.1/hierarchy IDs) | `ph-sw-at-most-k` → `pat-sliding-window` (via parent); `ph-bt-mitm` → `pat-subset-backtracking` |

**No artificial levels:** A `main_pattern` only contains child nodes where genuine, widely recognized subpatterns/variations/strategies/hybrids exist. Depth varies naturally from 1 to 4 levels.

## 3. Classification Decision Rules

1. **Test for `main_pattern`:** Does this mental model recur across multiple unrelated problem domains and/or multiple data structures? If it solves only one exact named task (e.g., *Longest Common Subsequence* or *Dijkstra*), classify it as an `algorithm`, **not** a pattern.
2. **Test for `subpattern` vs `variation`:** Does it change the **invariant/algorithmic shape** (e.g., *Fixed* vs *Shrinkable* window → `subpattern`), or only a **parameter/multiplicity/boundary** (e.g., *0/1* vs *Unbounded* knapsack → `variation`)?
3. **Test for `strategy`:** Does it specify a **choice rule or update direction** (e.g., *Push vs Pull DP*, *Earliest Finish Time*) rather than a structural problem shape?
4. **Test for `hybrid_technique`:** Must list **≥ 2 cooperating** entries in `hybridComponents` combining distinct ideas for one problem shape. Alternative implementations (e.g., *Binary Trie* for max pair XOR vs *XOR Basis* for max subset XOR; *Hash Map* vs *Binary Search* in Meet in the Middle) must **not** be fused into a single hybrid.
5. **Cross-view handling for `tech-sweep-line` and `cp-functional-graph`:** Because Master Taxonomy v1.1 intentionally classifies `tech-sweep-line` as `technique` (D5 merge) and `cp-functional-graph` as `data_structure` (D1), neither is duplicated as a `main_pattern`. Both are cross-referenced inside the relevant pattern family via `techniques`, `dataStructures`, and `prerequisites` **while keeping `canonicalTopicId: null`** on the hierarchy nodes (`ph-int-sweep-events`, `ph-gm-functional-decomp`).
6. **Legacy ID compatibility notes:**
   - `ph-dnc-bit-coord` retains its legacy `ph-dnc-*` prefix under `ph-query-decomp` strictly to preserve v1.0/v1.1 ID compatibility (C2 re-parenting).
   - `ph-bit-max-xor` intentionally retains `canonicalTopicId: null` because Master Taxonomy v1.1 has no Max-XOR `pattern` topic (`ds-binary-trie` and `cp-xor-basis` are `data_structure` entities).
   - `pat-state-compression-dp` maps to `ph-dp-state-compression` (`tracks: ["core"]`); Master Taxonomy v1.1's historical display title (*"Multi-Dimensional State Transition DP"*) is queued for a future Master Taxonomy revision.
7. **Empty `prerequisites` policy (DEF-07):** No blanket non-empty rule is imposed. Every node with `prerequisites: []` must be explicitly reviewed and justified (in v1.2.1: **`ph-gm-layered`**, **`ph-int-merge`**, **`ph-intervals`**, and **`ph-qd-kth-order`**, whose implementation choices live in `prerequisiteAnyOf`).
8. **Strengthened two-source verification (D8):** `HTTP 200` and source-key count `≥ 2` alone do **not** establish claim accuracy. Every node marked `verified` requires **≥ 2 genuinely independent, content-relevant sources** from `research-sources.md` (or 1 verified seminal paper/spec) that explicitly substantiate that exact claim. Uncertain or unverified section-level claims remain `needs_review`.

## 4. `pattern-hierarchy.json` Schema (`schemaVersion: "1.2.3"`)

```json
{
  "id": "ph-sw-mono-queue",
  "name": "Sliding Window + Monotonic Queue",
  "nodeType": "hybrid_technique",
  "parentId": "ph-sliding-window",
  "children": [],
  "canonicalTopicId": "pat-monotonic-queue",
  "difficulty": "Intermediate",
  "tracks": ["core"],
  "classificationRationale": "Pairs a moving window with a monotonic deque invariant to query window min/max in O(1) amortized time.",
  "dataStructures": ["ds-deque", "ds-min-queue"],
  "algorithms": [],
  "techniques": ["tech-amortized-analysis"],
  "prerequisites": ["pat-sliding-window", "ds-deque"],
  "prerequisiteAnyOf": [],
  "relatedTopics": [],
  "hybridComponents": ["pat-sliding-window", "ds-deque"],
  "hybridComponentAnyOf": [],
  "sourceRefs": ["CPH", "CP-ALG"],
  "verificationStatus": "verified"
}
```

### Field Contract (19 Fields per Node)
- `id`: Unique stable kebab-case identifier prefixed with `ph-`.
- `name`: Unique human-readable display name.
- `nodeType`: One of `main_pattern | subpattern | variation | strategy | hybrid_technique`.
- `parentId`: `null` for root `main_pattern` nodes (`18` roots); valid existing `ph-*` ID otherwise.
- `children`: Exact inverse list of nodes whose `parentId === this.id`.
- `canonicalTopicId`: Matching canonical `pattern` ID in `master-dsa-taxonomy.json` v1.1 (`23/23` mapped 1-to-1), or `null` otherwise.
- `difficulty`: `Beginner | Intermediate | Advanced` (aligned with v1.1 D2).
- `tracks`: Non-empty subset of `["core", "competitive", "theory", "systems"]`.
- `classificationRationale`: Concise original explanation of the node's classification decision (≥ 35 characters).
- `dataStructures`, `algorithms`, `techniques`, `prerequisites`, `relatedTopics`: Every ID must resolve cleanly in `master-dsa-taxonomy.json` v1.1 with matching `entityType` for `dataStructures` (`data_structure`/`adt`), `algorithms` (`algorithm`), and `techniques` (`technique`).
- `prerequisiteAnyOf` *(new optional field in v1.2, adopted from Master Taxonomy v1.1 D3)*: `string[][]` defaulting to `[]`, encoding **CNF semantics**:
  - **OR within each inner array** (`["X", "Y"]` means *X OR Y*).
  - **AND across separate inner arrays** (`[["X", "Y"], ["Z", "W"]]` means `(X OR Y) AND (Z OR W)`).
  - **AND with `prerequisites`**: effective requirement = `(all IDs in prerequisites) AND (at least one ID from each inner array in prerequisiteAnyOf)`.
  - **Validation**: every ID must exist in Master Taxonomy v1.1; inner arrays must be non-empty with unique IDs; no ID duplicated across `prerequisites` and `prerequisiteAnyOf`.
  - **Consumer contract**: Markdown (`pattern-hierarchy.md`) and future UI consumers must render `prerequisiteAnyOf` distinctly as `"Any of: ..."` alternatives rather than flattening them into mandatory prerequisites.
  - **Example (`ph-gm-layered`):** `prerequisites: []`, `prerequisiteAnyOf: [["alg-bfs", "alg-01-bfs", "alg-dijkstra"]]` (unweighted BFS, `{0,1}`-weighted 0-1 BFS, or weighted Dijkstra).
  - **Example (`ph-bt-mitm`):** `prerequisites: ["par-meet-in-the-middle"]`, `prerequisiteAnyOf: [["ds-hash-table", "alg-binary-search"]]`.
- `hybridComponents`: Empty except for `hybrid_technique` nodes (which must declare **≥ 2** unique valid **mandatory cooperating** v1.1 or `ph-*` IDs). Do not place an *either/or* alternative inside `hybridComponents` — use `hybridComponentAnyOf` instead.
- `hybridComponentAnyOf` *(new backward-compatible optional field in v1.2.1)*: `string[][]` defaulting to `[]`, encoding **CNF semantics** identical to `prerequisiteAnyOf`:
  - **OR within each inner array** (`["A", "B"]` means *A OR B*).
  - **AND across separate inner arrays** (`[["A", "B"], ["C", "D"]]` means `(A OR B) AND (C OR D)`).
  - **AND with `hybridComponents`**: effective hybrid composition = `(all mandatory IDs in hybridComponents) AND (at least one ID from each inner array in hybridComponentAnyOf)`.
  - **Validation**: empty `[]` on non-hybrids; every ID must exist in Master Taxonomy v1.1 or `pattern-hierarchy.json`; inner arrays must be non-empty with unique IDs; no ID duplicated across `hybridComponents` and `hybridComponentAnyOf`.
  - **Example (`ph-pd-tree-diff`):** `hybridComponents: ["pat-prefix-sum", "pat-tree-dfs"]`, `hybridComponentAnyOf: [["alg-binary-lifting", "alg-lca-euler-rmq", "alg-tarjan-offline-lca"]]`.
  - **Consumer contract**: Markdown renders this distinctly as `**Combines (Any Of):**`, preserving OR/AND grouping.
- `sourceRefs`: Every key must exist in `docs/taxonomy/research-sources.md`.
- `verificationStatus`: Strictly derived from strengthened D8 (`verified` vs `needs_review`).

### Future Extensibility Notes (Non-Blocking)
- `aliases`, `typedRelations`, and structured per-claim `sourceEvidence` fields exist in Master Taxonomy v1.1 (for `aliases`/`typedRelations`) or are deferred to Phase 4 lesson authoring. Consumers needing topic aliases or directed typed relations should read them from `master-dsa-taxonomy.json` v1.1 via `canonicalTopicId` or cross-referenced IDs.
