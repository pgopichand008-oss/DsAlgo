# Knowledge Gaps & Blocked Verifications — Array Fundamentals

> **Status:** Active Gap Register (Aligned to Language-Independent Teaching Philosophy) — **Do NOT mark research "100% Complete" until core blockers below are resolved or explicitly waived by human review.**
> **Date:** `2026-12-23`

---

## 1. External Verification Blockers (Honest Status)

| Gap ID | Scope | Item | Status | Why Blocked / Incomplete | Recommended Resolution |
| --- | --- | --- | --- | --- | --- |
| **GAP-01** | `Core DS` | **takeUforward (TUF) individual Array lesson bodies** | `PARTIALLY VERIFIED` | Legacy `/data-structure/array-data-structure/` URLs returned `404`; live SPA `/prep-hub/strivers-a2z-dsa-sheet` confirms `"Arrays 0 / 32"`, **not** article text. | Inspect via interactive browser session if TUF comparison parity is desired. |
| **GAP-02** | `Core DS` | **MIT 6.006 Spring 2020 Lecture 2 PDF (`MIT-L2-PDF`)** | `ACCESSIBLE — PDF UNPARSED` | HTTP `200` (`221,904` bytes), no PDF text parser installed here. Exact static/dynamic array sequence wording inside the PDF was **not** read. | Parse with a PDF tool or review manually before citing PDF page/theorem numbers. |
| **GAP-03** | `Core DS` | **CLRS 4th ed. (`CLRS-4`, Ch. 10 & 17) & Sedgewick & Wayne 4th ed. (`SW-4`, §1.3)** | `COMMERCIAL — UNREAD` | Commercial textbooks; not directly read in this session. | Human/licensed check to confirm exact section numbers and `cap/4` shrink potential-method proof. |
| **GAP-04** | `Core DS` | ***Competitive Programmer's Handbook* (`CPH-PDF`)** | `ACCESSIBLE — PDF UNPARSED` | HTTP `200` (`1,099,959` bytes); PDF body not text-parsed here. | Parse/inspect Chapter 4 before citing CPH specifics. |
| **GAP-05** | `Supplementary Impl.` | **Upstream `std::vector` growth-factor headers** | `SECONDARY CONSENSUS ONLY` | Reports of `2×` (GCC/Clang) and `1.5×` (MSVC) come from secondary sources, not directly fetched STL headers. | Check upstream `stl_vector.h` / `microsoft/STL` `<vector>` only if citing exact multipliers as primary-verified. |
| **GAP-06** | `Supplementary Impl.` | **Official Java SE `ArrayList` / Oracle Arrays docs** | `NOT YET FETCHED` | Not probed in this batch (only `cppreference` and CPython `PY-FAQ` were checked). | Fetch only if Java is desired in the optional supplementary appendix. |
| **GAP-07** | `Supplementary Impl.` | **CPython exact overallocation formula** | `PARTIALLY VERIFIED` | `PY-FAQ` confirms contiguous reference array + overallocation, not the exact formula in `Objects/listobject.c`. | Inspect `Objects/listobject.c` only if quoting exact growth ratios in supplementary notes. |

---

## 2. Conceptual & Pedagogical Gaps Found in Surveyed Sources

| Gap ID | Scope | Missing Concept / Weak Coverage | Why It Matters for DsAlgo | Planned Handling |
| --- | --- | --- | --- | --- |
| **CG-01** | `Core DS` | **Three-way array classification** (compile-time fixed vs runtime fixed vs dynamic) | Prevents terminology confusion without relying on language syntax. | Included conceptually in `concept-extraction.md` §3.1. |
| **CG-02** | `Core DS` | **Shrink-at-`1/2` thrashing counterexample** | Explains *why* hysteresis (`<= 1/3` or `<= 1/4`) is required, not just memorizing a rule. | Included visually in §3.5; formal proof linked to `tech-amortized-analysis`. |
| **CG-03** | `Supplementary Impl.` | **Container swap & invalidation nuances** (`O(n)` inline swap vs `O(1)` buffer swap; stale references after resize) | Clarifies physical storage ownership (inline vs indirection) without cluttering core lessons. | Quarantined to optional appendix §9.2 & §9.4. |
| **CG-04** | `Core DS` | **Flat 2D matrix vs array-of-row-arrays memory layout** | Commonly misrepresented when nested dynamic rows are drawn as one flat block. | Diagram note in §2.2 + supplementary note in §9.3 (`ds-matrix`). |
| **CG-05** | `Core DS` | **Linear (`+c`) vs geometric (`×k`) growth intuition** | Concrete numbers (`49,500` vs `1,023` copies at `N = 1,000`) make amortized `O(1)` memorable. | Included in §3.4. |
| **CG-06** | `Supplementary Impl.` | **Reference-array loitering in GC runtimes** | Practical memory-retention distinction after logical deletion. | Quarantined to optional appendix §9.3. |
| **CG-07** | `Core DS` | **Empty / boundary edge cases** | `n = 0`, `n = 1`, insert at `idx = n`, delete from empty array, overflow-safe `mid = lo + (hi - lo) // 2`. | Standard edge-case checklist for future lesson drafting. |
| **CG-08** | `Core DS` | **Cache-line & spatial locality source** | Avoid quoting specific cache-line byte sizes (e.g., 64 B) without verifying a computer-architecture reference (e.g., Hennessy & Patterson / Drepper). | Keep qualitative for beginners; cross-link `tech-cache-conscious-layout`. |

---

## 3. Master Taxonomy Notes (Do NOT Edit v1.1 Now)

Verified read-only against frozen `master-dsa-taxonomy.json` (`v1.1.0`):
- `ds-static-array` (`prerequisites: []`, `Beginner`, `verified`) — clean root foundation.
- `ds-dynamic-array` (`prerequisites: ['ds-static-array']`, `Beginner`, `verified`) — clean; formal amortized proof lives in `tech-amortized-analysis` (`Intermediate`).
- Non-existent IDs to avoid in cross-links: `ds-linked-list` (use `ds-singly-linked-list`, `ds-doubly-linked-list`, or `ds-circular-linked-list`) and `pat-difference-array` (combined under `pat-prefix-sum`).

---

## 4. Decisions Requiring Human Approval Before Lesson Drafting

1. **External blockers (`GAP-01`–`GAP-04`):** Accept the verified core web base (`GFG`, `ODS`, `USACO`, `cppreference`, `PY-FAQ`, `MIT-L2` meta) for future lesson drafting while keeping `GAP-01`–`GAP-04` flagged open — OR pause until `TUF`, `MIT-L2-PDF`, `CPH-PDF`, and `CLRS-4` are read directly?
2. **Supplementary appendix scope:** With language-independent core confirmed, confirm which optional language callouts (if any beyond C++ & CPython notes) should be kept when lessons are eventually designed (e.g., add Java `ArrayList` after checking `GAP-06`, or keep supplementary notes minimal).
3. **Depth split:** Confirm keeping `< 2N` copy intuition & thrashing example in `Array Fundamentals`, while deferring formal aggregate / accounting / potential proofs to `tech-amortized-analysis`.
