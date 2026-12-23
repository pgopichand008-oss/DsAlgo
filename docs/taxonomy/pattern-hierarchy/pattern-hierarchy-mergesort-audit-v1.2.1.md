# DsAlgo — Final Merge Sort Prerequisite Audit (`v1.2.1`)

> **Date:** `2026-12-23`
> **Mode:** **STRICTLY READ-ONLY AUDIT** — zero implementation files (`pattern-hierarchy.json`, `pattern-hierarchy.md`, `pattern-classification-rules.md`, Master Taxonomy v1.1) modified.
> **Target:** The **8 remaining nodes** referencing `alg-mergesort` outside `ph-dnc-agg`, `ph-dnc-inversions`, and the 3 interval nodes already corrected in `v1.2.1` (`ph-intervals`, `ph-int-merge`, `ph-int-scheduling`).

---

## 1. Master Taxonomy v1.1 Check (Generic Sorting Topic)

Direct inspection of `docs/taxonomy/master-dsa-taxonomy.json` confirms there is **NO generic `sorting` or `comparison-sort` topic**. Only concrete sorting algorithms exist:
- Comparison sorts: `alg-mergesort` (*Beginner*), `alg-quicksort` (*Intermediate*), `alg-heapsort` (*Intermediate*), `alg-timsort` (*Advanced*), `alg-introsort` (*Advanced*), `alg-insertion-sort` (*Beginner*), `alg-selection-sort` (*Beginner*), `alg-bubble-sort` (*Beginner*), `alg-shellsort` (*Intermediate*), `alg-3way-quicksort` (*Intermediate*).
- Non-comparison sorts: `alg-counting-sort` (*Beginner*), `alg-radix-sort` (*Intermediate*), `alg-bucket-sort` (*Intermediate*).

**Long-term backlog note (out of scope now):** Adding a single conceptual topic (e.g., `tech-comparison-sorting`) in a future Master Taxonomy revision would eliminate repeating concrete sorting triplets in `prerequisiteAnyOf`.

---

## 2. Node-by-Node Audit of the 8 Remaining Nodes

| # | Node ID & Name | Current `prerequisites` / `algorithms` | Actual Learning Requirement | Merge Sort Necessary? | Recommended Change | Action Type |
| --- | --- | --- | --- | :---: | --- | :---: |
| **1** | **`ph-tp-sorted-pair-sum`**<br>*Sorted Pair / K-Sum Reduction* (`Beginner`, `variation`) | `prereq`: `['pat-two-pointers']`<br>`alg`: `['alg-mergesort']` | Two Pointers (`pat-two-pointers`) over a **sorted** array. Sorting is only needed when input arrives unsorted. | **NO** | Remove `alg-mergesort` from `algorithms` → `algorithms: []`. Keep `prerequisites: ['pat-two-pointers']`. Do **not** add `prerequisiteAnyOf`. | **Remove** |
| **2** | **`ph-tp-two-sequence`**<br>*Parallel Two-Sequence Merge Walk* (`Beginner`, `subpattern`) | `prereq`: `['pat-two-pointers']`<br>`alg`: `['alg-mergesort']` | Two-pointer linear walk over two **already-sorted** sequences — this *is* the merge subroutine used inside Merge Sort. | **NO** *(conceptual link only)* | Keep `prerequisites: ['pat-two-pointers']`. Move `alg-mergesort` from `algorithms` → **`relatedTopics: ['alg-mergesort']`** (`algorithms: []`). | **Move to `relatedTopics`** |
| **3** | **`ph-ps-k-way-merge`**<br>*K-Way Sorted Merge* (`Intermediate`, `subpattern`) | `prereq`: `['ds-binary-heap']`<br>`alg`: `['alg-mergesort']` | Binary Heap (`ds-binary-heap`) maintaining frontier heads of `k` **already-sorted** streams (generalizes 2-way merge). | **NO** *(conceptual link only)* | Keep `prerequisites: ['ds-binary-heap']`. Move `alg-mergesort` from `algorithms` → **`relatedTopics: ['alg-mergesort']`** (`algorithms: []`). | **Move to `relatedTopics`** |
| **4** | **`ph-gr-earliest-finish`**<br>*Earliest Finish Time (Interval Selection)* (`Intermediate`, `strategy`) | `prereq`: `['par-greedy']`<br>`alg`: `['alg-mergesort']` | Greedy paradigm (`par-greedy`) + general finish-time sorting (`O(n log n)` comparison sort; stability not required). | **NO** | Keep `prerequisites: ['par-greedy']`. Set `algorithms: []`. Add **`prerequisiteAnyOf: [['alg-mergesort', 'alg-quicksort', 'alg-heapsort']]`** *(matches `ph-int-scheduling`)*. | **Use `prerequisiteAnyOf`** |
| **5** | **`ph-gr-lateness`**<br>*Exchange Comparator Strategy (Lateness / Ratio)* (`Intermediate`, `strategy`) | `prereq`: `['par-greedy']`<br>`alg`: `['alg-mergesort']` | Greedy paradigm (`par-greedy`) + custom pairwise exchange comparator sort (`O(n log n)`; stability not required for optimality). | **NO** | Keep `prerequisites: ['par-greedy']`. Set `algorithms: []`. Add **`prerequisiteAnyOf: [['alg-mergesort', 'alg-quicksort', 'alg-heapsort']]`**. | **Use `prerequisiteAnyOf`** |
| **6** | **`ph-int-partitioning`**<br>*Minimum Concurrent Rooms / Partitioning* (`Intermediate`, `subpattern`) | **`prereq`: `['alg-mergesort', 'ds-binary-heap']`**<br>`alg`: `[]` | Binary Heap (`ds-binary-heap`) + general start-time sorting *(or chronological endpoint sweep)*. **Current mandatory `alg-mergesort` is over-restricted.** | **NO** *(mandatory bug)* | Change `prerequisites` → **`['ds-binary-heap']`**. Add **`prerequisiteAnyOf: [['alg-mergesort', 'alg-quicksort', 'alg-heapsort']]`**. | **Fix mandatory → `anyOf`** |
| **7** | **`ph-int-weighted-dp`**<br>*Weighted Interval Scheduling (DP + Binary Search)* (`Intermediate`, `hybrid_technique`) | `prereq`: `['par-dynamic-programming', 'alg-binary-search']`<br>`alg`: `['alg-binary-search', 'alg-mergesort']` | DP (`par-dynamic-programming`) + Binary Search (`alg-binary-search`) + general finish-time sorting. | **NO** | Keep `prerequisites: ['par-dynamic-programming', 'alg-binary-search']`. Set `algorithms: ['alg-binary-search']`. Add **`prerequisiteAnyOf: [['alg-mergesort', 'alg-quicksort', 'alg-heapsort']]`**. | **Use `prerequisiteAnyOf`** |
| **8** | **`ph-bt-dup-skip`**<br>*Sorted Duplicate-Skipping Strategy* (`Intermediate`, `strategy`) | **`prereq`: `['par-backtracking', 'alg-mergesort']`**<br>`alg`: `['alg-mergesort']` | Backtracking (`par-backtracking`) + general sorting to group equal elements adjacently *(stability not required)*. **Current mandatory `alg-mergesort` is over-restricted.** | **NO** *(mandatory bug)* | Change `prerequisites` → **`['par-backtracking']`**. Set `algorithms: []`. Add **`prerequisiteAnyOf: [['alg-mergesort', 'alg-quicksort', 'alg-heapsort']]`**. | **Fix mandatory → `anyOf`** |

---

## 3. Detailed Technical & Pedagogical Justifications

- **Why NOT blindly replace all 8 with `['alg-mergesort', 'alg-quicksort', 'alg-heapsort']`?**
  - **`ph-tp-sorted-pair-sum`** often receives an *already-sorted* array; adding mandatory sorting alternatives creates an artificial prerequisite for the core 2-Sum sorted case.
  - **`ph-tp-two-sequence`** and **`ph-ps-k-way-merge`** operate on *already-sorted* inputs and **never call Merge Sort**. Linking `alg-mergesort` in `relatedTopics` teaches students the genuine conceptual bridge (*"this is the merge step inside Merge Sort" / "this generalizes 2-way merge to k-way"*) without misrepresenting Merge Sort as a required implementation algorithm.
- **Why `prerequisiteAnyOf` IS right for #4–#8:**
  - In all 5 nodes, **sorting the input is mathematically required before the core algorithm runs** (`earliest-finish`, `exchange-comparator`, `interval-partitioning`, `weighted-interval-dp`, `sorted-duplicate-skipping`), yet **none** depends on Merge Sort specifically (nor on sort stability).
  - Listing `['alg-mergesort', 'alg-quicksort', 'alg-heapsort']` mirrors the approved `v1.2.1` interval pattern (`ph-intervals`, `ph-int-merge`, `ph-int-scheduling`) and keeps `alg-mergesort` (*Beginner*) available as an accessible path.
  - **Pedagogical nuances noted honestly:** Counting/Radix Sort also work for bounded integer keys on #4–#8, and permutation duplicate-skipping can alternatively use a per-level `used` hash set (avoiding sorting). These notes belong in Phase 4 lesson prose rather than inflating `prerequisiteAnyOf`.
  - **Note on `ph-int-partitioning`:** An endpoint sweep does not require `ds-binary-heap` (it uses `tech-sweep-line`); left out of scope here because this audit focuses strictly on `alg-mergesort`, flagged cleanly for optional future review.

---

## 4. Genuine Merge Sort Nodes Confirmed & Left Untouched (2 Nodes)

| Node ID | Current State | Why `alg-mergesort` MUST Stay |
| --- | --- | --- |
| **`ph-dnc-agg`** | `prereq: ['par-divide-and-conquer']`, `alg: ['alg-mergesort']` | Core family root built around piggybacking cross-half aggregation onto Merge Sort's split-and-merge recursion. |
| **`ph-dnc-inversions`** | `prereq: ['alg-mergesort']`, `alg: ['alg-mergesort']` | Literally *Merge-Sort* inversion counting — Quicksort and Heapsort do **not** implement this algorithm. |

---

## 5. Projected Impact If Approved (`v1.2.1 → v1.2.2`)
- **Total nodes:** **`124`** (unchanged; **`0`** added, **`0`** deleted, **`0`** renamed)
- **Canonical mappings:** **`23 / 23`** (unchanged)
- **Schema:** **`19` fields/node** (unchanged — zero schema changes!)
- **Nodes using `prerequisiteAnyOf`:** `7` → **`12`** (`+5`: #4–#8)
- **Empty `prerequisites: []`:** **`4`** (unchanged)
- **Mandatory `alg-mergesort` prerequisites remaining:** `3` (`ph-dnc-inversions`, `ph-int-partitioning`, `ph-bt-dup-skip`) → **`1`** (`ph-dnc-inversions` only — genuinely algorithm-specific!)
- **Master Taxonomy v1.1:** **Zero changes.**

_Read-only audit complete. Zero implementation files modified. Awaiting human review and approval before applying any of the 8 recommended updates._
