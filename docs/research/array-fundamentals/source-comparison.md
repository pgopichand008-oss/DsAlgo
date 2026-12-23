# Source Comparison — Array Fundamentals

> **Purpose:** Side-by-side comparison of verified sources listed in [source-register.md](./source-register.md), separating **universal data-structure concepts** from **optional implementation-specific behavior**.
> **Important:** Comparisons cite only content directly verified (or explicitly mark `PARTIAL` / `N/A` / `UNPARSED`). No claims are extrapolated from unread textbooks or JS-hidden pages.

---

## 1. Cross-Source Coverage Matrix

### 1A. Universal Data-Structure Concepts (DsAlgo Core Focus)

| Concept | `GFG-INTRO` / `GFG-OPS` / `GFG-DYN` | `ODS-2.1` (Pat Morin) | `CPPREF-VEC` | `USACO-DS` | `PY-FAQ` | `MIT-L2` | `TUF-A2Z` | `CP-ALG` |
| --- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Definition & linear sequence | ✅ | ✅ | ✅ | ✅ | ✅ | 🟡 Meta only | 🟡 Index only (`0/32`) | ❌ N/A |
| Contiguous slots: values vs references | ✅ (`GFG-OPS`) | Implicit | ✅ (values) | Implicit | ✅ (references) | 🟡 PDF unparsed | ❓ Body hidden | ❌ N/A |
| Compile-time vs runtime fixed vs dynamic | ⚠️ Conflated partly | ✅ Focuses dynamic | ✅ (with `array`) | ✅ | Dynamic only | 🟡 PDF unparsed | ❓ Body hidden | ❌ N/A |
| 0-based vs 1-based indexing | ✅ (`0`-based noted) | ✅ (`0`-based) | ✅ (`0`-based) | ✅ (`0`-based) | ✅ (`0`-based) | 🟡 PDF unparsed | ❓ Body hidden | ❌ N/A |
| Shifting cost for insert/delete | ✅ | ✅ (`n - i` shifts) | ✅ (dist. to end) | ✅ (flags middle remove) | Mentions resize | 🟡 PDF unparsed | ❓ Body hidden | ❌ N/A |
| Geometric growth (`2×`) mechanics | ✅ (`GFG-DYN`) | ✅ (`max(2*n, 1)`) | Implicit (factor free) | Implicit | Overallocates | 🟡 PDF unparsed | ❓ Body hidden | ❌ N/A |
| Amortized analysis proof / reasoning | ❌ Skipped (`O(n)` copy only) | ✅ (`Lemma 2.1`, `Theorem 2.1`) | States amortized `O(1)` | Minimal | ❌ Skipped | 🟡 PDF unparsed | ❓ Body hidden | ❌ N/A |
| Shrink threshold / thrashing prevention | ❌ Omitted (toy zero-write) | ✅ (`a.length >= 3*n`) | Manual shrink only | ❌ Omitted | ❌ Not detailed | 🟡 PDF unparsed | ❓ Body hidden | ❌ N/A |
| Searching (linear & binary) | ✅ | Outside §2.1 | Separate library | ✅ Mentions BS | Outside FAQ | 🟡 PDF unparsed | 🟡 Separate tracks | ❌ Separate article |

### 1B. Optional Implementation-Specific Details (Supplementary Reference Only)

| Detail | `GFG-DYN` | `ODS-2.1` | `CPPREF-VEC*` / `CPPREF-ARR*` | `USACO-DS` | `PY-FAQ` |
| --- | :---: | :---: | :---: | :---: | :---: |
| Stale pointer / iterator invalidation | ❌ Omitted | N/A | ✅ Exact rules | ❌ Omitted | N/A (managed refs) |
| Inline vs buffer-header `swap()` (`O(n)` vs `O(1)`) | ❌ Omitted | N/A | ✅ Verified | ❌ Omitted | N/A |
| Runtime bounds checks vs unchecked access | Not detailed | Bounds assumed | Unchecked `[]` / checked `.at()` | Not detailed | Checked |

Legend: `✅` Verified in body · `⚠️` Present with caveat/oversimplification · `🟡` Only metadata/index verified · `❌` Omitted or N/A · `❓` JS-rendered, unverified

---

## 2. Key Agreements Across Independent Sources

1. **Contiguous slots foundation `[Universal DS]`:** `GFG-INTRO`, `GFG-OPS`, `CPPREF-VEC`, `CPPREF-ARR`, and `PY-FAQ` all ground arrays in contiguous memory slots (either raw values or uniform-size references).
2. **`O(1)` random access `[Universal DS]`:** `CPPREF-VEC`, `PY-FAQ`, `ODS-2.1`, and `GFG-OPS` agree positional indexing takes constant time independent of array length or index.
3. **`O(n)` front/middle insert & delete `[Universal DS]`:** `ODS-2.1`, `CPPREF-VEC`, `USACO-DS`, and `GFG-OPS` agree non-end edits require linear shifting.
4. **Geometric growth → amortized `O(1)` append `[Universal DS]`:** `ODS-2.1` proves linear total resize work under `2×` doubling, matching `CPPREF-VEC`'s amortized `O(1)` guarantee and `GFG-DYN`'s doubling description.
5. **CP-Algorithms boundary:** `CP-ALG` omits a standalone Array Fundamentals guide and starts `Data Structures → Fundamentals` at *Minimum Stack / Minimum Queue* and *Sparse Table*.

---

## 3. Notable Disagreements, Terminology Differences & Oversimplifications

### 3.1 "Static Array" Naming `[Universal DS]`
- Beginner tutorials often use "static array" loosely to mean *any* fixed-size array.
- Conceptually, **three** cases exist: compile-time fixed, runtime fixed-size, and auto-resizing dynamic.
- **DsAlgo alignment:** Teach all three conceptually in language-neutral terms without tying the core definition to C/C++/Java syntax.

### 3.2 Contiguous *Values* vs Contiguous *References* `[Universal DS]`
- `GFG-INTRO` says *"elements or their references are stored in contiguous memory locations"*, and `GFG-OPS` contrasts primitive value arrays with object reference arrays.
- `PY-FAQ` confirms dynamic language containers like CPython `list` store contiguous *references*, not inline objects.
- Omitting the "or references" nuance misleads learners about what actually sits inside each slot.

### 3.3 Deletion Semantics `[Universal DS + Implementation Note]`
- **`GFG-DYN`** oversimplifies end-deletion as *"simply store zero at last index"* — an artifact of a toy integer wrapper (unnecessary for plain values, whereas GC reference arrays specifically care about clearing dead references to prevent loitering).
- **`ODS-2.1`** shifts elements left on `remove(i)`, decrements `n`, and resizes only when `a.length >= 3 * n`.
- **`CPPREF-VEC`** destroys the erased element and shifts trailing items without auto-shrinking `capacity()` (requiring explicit non-binding `shrink_to_fit()`).

### 3.4 Shrink Thresholds `[Universal DS]`
- **`ODS-2.1`:** Shrink when `a.length >= 3 * n` (`<= 1/3` load) to `max(2 * n, 1)`.
- **Classic textbook convention (pending direct read):** Shrink at `<= 1/4` load to `cap / 2`.
- **No-auto-shrink policy (e.g., `CPPREF-VEC`):** Retain buffer capacity until explicitly shrunk.
- **Core universal principle:** Any constant hysteresis gap between grow (`1.0`) and shrink (`<= 1/3` or `<= 1/4`) prevents `O(n)` alternating push/pop thrashing.

### 3.5 Growth Factor `[Universal DS + Implementation Note]`
- `ODS-2.1` uses **`2×`** for simple `< 2N` proofs.
- Specific multipliers (`2×` vs `1.5×`, or CPython over-allocation) are **implementation-defined** choices trading copy frequency against unused slack and allocator reuse.

### 3.6 Container `swap()` Complexity `[Implementation Note]`
- **`O(n)`** when elements live directly inside the container object (`std::array::swap`, `CPPREF-ARR-SWAP`).
- **`O(1)`** when the container owns a header pointer to a separate heap buffer (`std::vector::swap`, `CPPREF-VEC-SWAP`).
- Kept strictly in the supplementary appendix as a crisp illustration of *inline storage vs indirection*.

---

## 4. Common Skipped Steps Identified in Public Tutorials

| Skipped Step | Scope | Where Missing | Impact on Learners |
| --- | --- | --- | --- |
| *Why* doubling is `O(1)` amortized (`< 2N` copies vs `Θ(N^2)` for `+c`) | `Core DS` | `GFG-DYN`, `USACO-DS` | Learners memorize Big-O without intuition or geometric reasoning. |
| Shrink-at-`1/2` thrashing failure | `Core DS` | `GFG-DYN`, `USACO-DS` | Learners assume halving at 50% is safe, silently creating `O(n)` oscillations. |
| `size` vs `capacity` distinction | `Core DS` | `GFG-INTRO` | Confuses fixed-array bounds with dynamic-array growth. |
| Flat 2D matrix vs array-of-row-arrays layout | `Core DS` | Most intro tutorials | Misrepresents memory contiguity across rows in diagrams. |
| Value slots vs reference slots | `Core DS` | Many casual intros | Learners wrongly picture variable-size objects packed inline. |
| Stale direct-address / iterator invalidation | `Supplementary Impl.` | `GFG-DYN`, `USACO-DS` | Practical systems pitfall when holding raw references across resizing. |

---

## 5. Open Questions for Human Review

1. Should DsAlgo introduce the `< 2N` doubling copy **intuition and visual table** directly in `Array Fundamentals`, while deferring formal aggregate/accounting/potential proofs to `tech-amortized-analysis`?
2. Which optional languages (if any beyond C++ and CPython reference-slot notes) should appear in the **supplementary appendix** (e.g., Java `ArrayList` after checking `GAP-06`)?
3. How much qualitative hardware locality context should live in `Array Fundamentals` vs linking forward to `tech-cache-conscious-layout` (`Advanced`)?
