# Concept Extraction — Array Fundamentals

> **Purpose:** Language-independent, research-backed knowledge extraction for **human review** prior to any lesson writing.
> **Teaching Philosophy:** *Understand the concept → Understand the intuition → Visualize the mechanism → Explore examples → Understand complexity → Connect related concepts.*
> **Scope Note:** DsAlgo teaches Data Structures and Problem-Solving Patterns — **not** programming-language syntax. Universal array concepts form the main body (§§1–8). Language-specific behaviors appear **only** in the optional supplementary appendix (§9) where they illuminate an important distinction.
> **Evidence:** Grounded in [source-register.md](./source-register.md) and mathematically verified via `verify_array_math.py` (see [verification-report.md](./verification-report.md)). Not a finished student-facing lesson.

---

## Scope & Learning-Flow Coverage (1–10)

| # | Requested Scope Area | Section | Type | Primary Sources |
| --- | --- | --- | --- | --- |
| 1 | What is an array? | §1 | Universal DS | `GFG-INTRO`, `GFG-OPS`, `ODS-CH2`, `PY-FAQ` |
| 2 | Why arrays exist & problems solved | §1 | Universal DS | `USACO-DS`, `GFG-OPS`, `ODS-2.1` |
| 3 | Contiguous memory representation | §2 | Universal DS | `GFG-INTRO`, `GFG-OPS`, `CPPREF-VEC`, `PY-FAQ` |
| 4 | Static vs dynamic arrays | §3 | Universal DS | `GFG-DYN`, `ODS-2.1`, `CPPREF-ARR`, `CPPREF-VEC`, `USACO-DS` |
| 5 | Indexing and random access | §4.1 | Universal DS | `GFG-INTRO`, `CPPREF-VEC`, `PY-FAQ` |
| 6 | Traversal | §4.2 | Universal DS | `GFG-INTRO`, `USACO-DS` |
| 7 | Insertion and deletion | §4.3 | Universal DS | `GFG-INTRO`, `GFG-DYN`, `ODS-2.1`, `USACO-DS` |
| 8 | Searching | §4.4 | Universal DS | `GFG-INTRO`, `GFG-OPS`, `USACO-DS` |
| 9 | Time & space complexity (with reasoning) | §5 | Universal DS | `ODS-2.1`, `CPPREF-VEC`, `verify_array_math.py` |
| 10 | Advantages, limitations & misconceptions | §6–§7 | Universal DS | `GFG-OPS`, `ODS-2.1`, `PY-FAQ`, `CPPREF-VEC*` |
| + | Related concepts & pattern connections | §8 | Universal DS | Master Taxonomy `v1.1.0` & Pattern Hierarchy `v1.2.3` |
| + | Optional implementation distinctions | §9 | Supplementary | `CPPREF-ARR*`, `CPPREF-VEC*`, `PY-FAQ`, `GFG-OPS` |

---

## 1. Concept & Intuition: What Is an Array and Why Does It Exist?

### Core Definition (Universal)
An **array** is an ordered, indexed sequence that places **equal-sized slots side-by-side** in one continuous block of memory. Because every slot has the exact same width and sits immediately next to its neighbors, you can jump straight to *any* position in a single calculation — without scanning from the start.

### Everyday Intuition
Picture a single row of identical numbered lockers starting at locker `0`:
- You do **not** have to walk past lockers `0, 1, 2, 3` to open locker `4`. If you know where locker `0` begins and how wide each locker is, you walk straight to locker `4`.
- The trade-off is physical rigidity: if you want to squeeze a new locker *between* lockers `2` and `3`, you have to shift lockers `3, 4, ...` down to keep the row unbroken. If the wall runs out of room, you must move everyone to a longer wall.

### Why Arrays Exist (Problems They Solve)
- **Instant positional access:** Algorithms like binary search, prefix sums, implicit heaps, lookup tables, and DP tables depend on reaching position `i` directly in constant time (`O(1)`).
- **Minimal memory overhead:** When slots hold raw values directly, an array needs **zero extra link pointers** per element (unlike node-based structures such as linked lists).
- **Predictable sequential layout:** Adjacent elements live at adjacent memory addresses, which matches how computers naturally scan memory sequentially *(see [knowledge-gaps.md](./knowledge-gaps.md) `CG-08` for hardware cache citation caveat)*.
- **Building block for other structures:** Stacks, queues, deques, heaps, hash tables, segment trees, Fenwick trees, sparse tables, and suffix arrays are commonly built on top of arrays.

### Key Terms (Universal)
- **Element:** One logical item stored in the sequence.
- **Index:** The integer position identifying a slot (`0 .. n - 1` in 0-based indexing, or `1 .. n` in 1-based indexing).
- **Slot width (`w`):** The fixed byte size of each slot.
- **Size (`n`):** How many valid logical elements are **currently stored**.
- **Capacity (`cap`):** How many contiguous slots are **currently reserved** in memory (`0 <= n <= cap`).

---

## 2. Visual Memory Model: Contiguous Storage

### 2.1 One-Dimensional Contiguous Layout & Address Arithmetic
If the array starts at address `base` and each slot has width `w` bytes:
- **0-based indexing:** `address(i) = base + i * w`   (index *is* the offset — zero subtraction needed)
- **1-based indexing:** `address(i) = base + (i - 1) * w`

```text
Visual 1D Array (n = 5, cap = 5, w = 4 bytes, base = 0x1000)

0-based index:     [  0  ]  [  1  ]  [  2  ]  [  3  ]  [  4  ]
1-based index:     [  1  ]  [  2  ]  [  3  ]  [  4  ]  [  5  ]
Stored value:      |  10 |  |  20 |  |  30 |  |  40 |  |  50 |
Byte address:      0x1000   0x1004   0x1008   0x100C   0x1010
                     ^        +4       +8      +12      +16
                   base
```

Verified calculation (`verify_array_math.py`): 0-based index `2` and 1-based index `3` both resolve to **`0x1008`**.

### 2.2 Two-Dimensional Grids (Row-Major vs Column-Major)
Computer memory is fundamentally one-dimensional, so a contiguous `R × C` grid is laid out linearly in one of two standard orders:
- **Row-major** (row after row): `offset(r, c) = r * C + c`
- **Column-major** (column after column): `offset(r, c) = c * R + r`

```text
Logical 3×4 Grid              Row-Major Linear Order (cells flattened)
    c=0  c=1  c=2  c=3        [0,0][0,1][0,2][0,3] | [1,0][1,1][1,2][1,3] | [2,0][2,1][2,2][2,3]
r=0 [ a ][ b ][ c ][ d ]       offset: 0..3           4..7                   8   9*  10  11
r=1 [ e ][ f ][ g ][ h ]
r=2 [ i ][ j*][ k ][ l ]      Column-Major Linear Order
                              [0,0][1,0][2,0] | [0,1][1,1][2,1] | ...
                               offset: 0..2      3    4    5*
```

Verified calculation (`R = 3, C = 4, w = 4, base = 0x1000`, cell `[2][1]` marked `*`):
- Row-major: `offset = 9` → `0x1000 + 36 = 0x1024`
- Column-major: `offset = 5` → `0x1000 + 20 = 0x1014`

*(Universal note: A true flat 2D matrix is one contiguous block. By contrast, an "array of separate row arrays" keeps each row contiguous internally, while different rows may live anywhere in memory — see §9.3.)*

### 2.3 Universal Storage Distinction: Value Slots vs Reference Slots
Every array keeps its **slots** contiguous — what differs across systems is what lives *inside* each slot:

```text
(A) Value-Slot Array                     (B) Reference-Slot Array
Contiguous actual values                 Contiguous uniform pointers -> scattered objects

+----+----+----+----+                    +-----+-----+-----+-----+
| 10 | 20 | 30 | 40 |                    | ref | ref | ref | ref |
+----+----+----+----+                    +--+--+--+--+--+--+--+--+
                                            |     |     |     |
                                            v     |     v     +---> [ Object D ]
                                       [ Obj A ]  v                (anywhere in memory)
                                              [ Obj B ]   [ Obj C ]
```

- **Value-slot layout:** Compact, zero pointer indirection; requires uniform element size (`GFG-OPS`, `CPPREF-VEC`).
- **Reference-slot layout:** Allows variable-sized or mixed-type objects to sit behind uniform pointer-sized slots, so `O(1)` indexing still works — at the cost of one extra pointer jump and scattered target objects (`GFG-OPS`, `PY-FAQ`).

---

## 3. Array Lifetimes & Resizing: Fixed vs Dynamic Arrays

### 3.1 Three-Way Conceptual Classification
Many beginner guides say "static vs dynamic", collapsing two distinct fixed-size cases. Conceptually, there are **three** models:

| Category | When Capacity Is Chosen | Can Capacity Change Later? | Typical Use Case |
| --- | --- | --- | --- |
| **Compile-time fixed array** | Before the program runs | No | Small, permanently known sizes (e.g., 7 days, 26 letters) |
| **Runtime fixed-size array** | When created (from input `n`) | No | Input size `n` is known up front and never grows |
| **Dynamic (resizing) array** | Grows/shrinks automatically as needed | **Yes** | Sequence length is unknown or changes over time |

### 3.2 `size` vs `capacity` (Visual)
```text
Dynamic Array right after inserting 5 elements into a buffer of 8 slots:

Index:     [  0  ]  [  1  ]  [  2  ]  [  3  ]  [  4  ]  [  5  ]  [  6  ]  [  7  ]
Content:   |  10 |  |  20 |  |  30 |  |  40 |  |  50 |  | --- |  | --- |  | --- |
           <---------------- size = 5 ----------------> <----- unused slack ----->
           <---------------------------- capacity = 8 ---------------------------->
```
Appending while `size < capacity` simply writes into the next unused slot and increments `size` (`O(1)`).

### 3.3 Dynamic Resizing Mechanism (Visual Step-by-Step)
When `size == capacity` and one more item arrives:
1. **Allocate** a larger contiguous buffer (commonly `2×` or `1.5×` the old capacity).
2. **Copy / move** all `size` existing elements into the new buffer.
3. **Discard** the old buffer and redirect the array metadata to the new buffer + updated `capacity`.
4. **Place** the new item at index `size` and increment `size`.

```text
Step 0 (full, size=4, cap=4):    [ 10 | 20 | 30 | 40 ]   <-- append 50? No room!

Step 1 (allocate cap=8):         [ __ | __ | __ | __ | __ | __ | __ | __ ]
Step 2 (copy 4 items):           [ 10 | 20 | 30 | 40 | __ | __ | __ | __ ]
Step 3 (release old, switch):    old buffer freed; cap = 8
Step 4 (write 50, size=5):       [ 10 | 20 | 30 | 40 | 50 | __ | __ | __ ]
```

*(Verified pattern in `ODS-2.1`: `array<T> b(max(2 * n, 1))`, copy `0..n-1`, replace `a = b`.)*

### 3.4 Intuition: Why Geometric Growth Works & Why Linear Growth Fails
Imagine moving apartments as your collection grows:
- **Linear growth (`+10` boxes each time):** At `1,000` items, you moved almost **100 times**, hauling `10 + 20 + 30 + ... + 990 = 49,500` boxes! Total work explodes quadratically (`Θ(N^2)`).
- **Geometric growth (`2×` doubling each time):** Every time you double, you already did `cap / 2` cheap appends since the last move, and those cheap appends pay for copying the existing items. Total copies stay **strictly less than `2N`** (`1 + 2 + 4 + ... + 2^k = 2^(k+1) - 1 < 2N`) — so each append costs **`O(1)` amortized**.

Verified simulation (`verify_array_math.py`, **`N = 1,000` appends from empty**):

| Growth Strategy | Total Copies | Copies per Append | Resizes | Final Capacity | Total Cost Trend |
| --- | ---: | ---: | ---: | ---: | --- |
| **Geometric `2×`** (doubling) | `1,023` | `1.023` | `11` | `1,024` | `O(N)` → **`O(1)` amortized** |
| **Geometric `1.5×`** | `2,137` | `2.14` | `18` | `1,066` | `O(N)` → **`O(1)` amortized** |
| **Linear `+10`** | `49,500` | `49.50` | `100` | `1,000` | **`Θ(N^2)`** → **`O(N)` amortized** |

Worst-case `2×` copy spikes occur right after powers of two (`N = 2^k + 1`), yet still stay `< 2N`:
- `N = 16`: `15` copies (`0.938×`, `cap = 16`)
- `N = 17`: `1 + 2 + 4 + 8 + 16 = 31` copies (`1.824×`, `cap = 32`)
- `N = 1,024`: `1,023` copies (`0.999×`, `cap = 1,024`)
- `N = 1,025`: `2,047` copies (`1.997×`, `cap = 2,048`)

**`2×` vs `1.5×` universal trade-off:**
- `2×` copies fewer times and needs fewer reallocations, at the cost of up to **50% unused slack** right after doubling (and a new buffer larger than the sum of *all* prior buffers combined, hindering allocator reuse).
- `1.5×` copies slightly more often, but caps unused slack lower (~33%) and eventually lets allocators recycle earlier freed chunks.

### 3.5 Shrinking & Thrashing Prevention (Intuition + Example)
If a dynamic array shrinks to `cap / 2` the instant `size` drops to `cap / 2`, it sits **on a knife edge**:

```text
Naive shrink-at-1/2 (cap=16, size=16):
  push -> FULL! grow to 32 (copies 16)
  pop  -> size=16 == 32/2! shrink to 16 (copies 16)
  push -> FULL! grow to 32 (copies 16)
  pop  -> shrink to 16 (copies 16)   <-- O(n) copy EVERY operation! (Thrashing)
```

Verified simulation (`cap = 16`, 10 alternating `push`/`pop` pairs):
- **Shrink at `<= cap / 2`:** **`320` copies** (`10 × 32` — thrashes every cycle).
- **Shrink at `<= cap / 4` (classic textbook buffer):** **`16` copies** (grows once, never thrashes).
- **`ODS-2.1` threshold (`cap >= 3 * n`, load `<= 1/3`, shrink to `max(2 * n, 1)`):** Same principle — leaving a **hysteresis gap** between growing (`100%` full) and shrinking (`<= 33%` or `<= 25%` full) guarantees amortized `O(1)` across mixed appends and removals (`Lemma 2.1`, `Theorem 2.1`).
- Some real-world containers skip auto-shrinking entirely and expose an explicit shrink request instead (see §9.2).

---

## 4. Core Operations: Visual Mechanisms & Worked Examples

### 4.1 Indexing & Random Access
- **Mechanism:** Compute `base + i * w` once and read/write that slot directly.
- **0-based vs 1-based indexing:** 0-based matches raw memory offset (`i` = steps from start). 1-based is popular in math notation and certain algorithm formulas (e.g., prefix sums or Fenwick trees) because index `0` can act as a clean sentinel.
- **Valid range:** `0 <= i < size` (or `1 <= i <= size`). Out-of-bounds access is an error; how a language reacts (exception vs undefined behavior) is an implementation choice (§9.4).

### 4.2 Traversal
- **Mechanism:** Visit every valid slot `0 .. size - 1` sequentially (forward, backward, or strided).
- **2D order:** Both row-wise and column-wise visit `R * C` cells, but matching the storage order (row-wise in row-major layouts) avoids jumping across rows.
- **Mutation hazard:** Inserting or deleting at an index while stepping forward can shift unvisited elements out of place (causing skipped or double-visited items).

### 4.3 Insertion & Deletion (Visual Shift Diagrams)
Keeping slots contiguous means opening or closing a gap anywhere *before the end* forces neighbors to shift.

#### Insert `25` at index `2` (shift **right**, iterate **back-to-front** so nothing is overwritten)
```text
Before (n=5):   [ 10 | 20 | 30 | 40 | 50 | __ ]
                           ^target idx=2
Shift right:                 -->  -->  -->       (3 shifts: n - idx = 5 - 2 = 3)
  slot[5] = slot[4] (50)
  slot[4] = slot[3] (40)
  slot[3] = slot[2] (30)
Write 25:       [ 10 | 20 | 25 | 30 | 40 | 50 ]  (n=6)
```

#### Delete at index `2` (shift **left**, iterate **front-to-back**)
```text
Before (n=5):   [ 10 | 20 | 30 | 40 | 50 ]
                           ^remove idx=2
Shift left:                 <--  <--             (2 shifts: n - 1 - idx = 5 - 1 - 2 = 2)
  slot[2] = slot[3] (40)
  slot[3] = slot[4] (50)
Decrease n:     [ 10 | 20 | 40 | 50 ]            (n=4; old slot[4] is now outside size)
```

#### Verified Shift Counts (`[10, 20, 30, 40, 50]`, `n = 5`)

| Operation | Position | Shifts | Resulting Logical Array |
| --- | --- | ---: | --- |
| Insert `5` | Beginning (`idx = 0`) | `5` | `[5, 10, 20, 30, 40, 50]` |
| Insert `25` | Middle (`idx = 2`) | `3` | `[10, 20, 25, 30, 40, 50]` |
| Insert `60` | End (`idx = 5`) | `0` | `[10, 20, 30, 40, 50, 60]` |
| Delete | Beginning (`idx = 0`) | `4` | `[20, 30, 40, 50]` |
| Delete | Middle (`idx = 2`) | `2` | `[10, 20, 40, 50]` |
| Delete | End (`idx = 4`) | `0` | `[10, 20, 30, 40]` |

- **Fixed vs Dynamic append:** A fixed-size array only supports end-append in `O(1)` while `size < capacity`; once full, it cannot grow. A dynamic array appends in `O(1)` amortized (`O(n)` on resize).
- **Order-agnostic deletion trick (`O(1)`):** If element order does **not** matter, replace `a[idx]` with the last element `a[n - 1]` and decrement `n` — **zero shifts**.

```text
Unordered delete at idx=1:   [ 10 | 20 | 30 | 40 | 50 ]
Overwrite with last (50):    [ 10 | 50 | 30 | 40 ]   (n=4, 0 shifts!)
```

- **Reference-array cleanup note:** When logically deleting from a reference-slot array, clearing the vacated reference allows automatic memory reclamation (see §9.3).

### 4.4 Searching
- **Linear Search (works on *any* array):**
  - Scan `0 .. n - 1` until the target is found or the end is reached.
  - Intuition: With no ordering guarantee, the target could hide in the very last slot.
  - Verified (`n = 15`): average successful comparisons = `(n + 1) / 2 =` **`8.0`**.
- **Binary Search (requires *sorted order* + *`O(1)` random access*):**
  - Inspect the midpoint `mid = lo + (hi - lo) // 2` *(overflow-safe form)* and discard half of the remaining range every step.
  - Intuition: Arrays support binary search efficiently *specifically because* jumping to `mid` takes `O(1)`. Node-linked lists cannot jump to `mid` directly, losing that `O(log n)` advantage.
  - Verified worst-case comparisons `floor(log2(n)) + 1`: `n = 15 →` **`4`**, `n = 1,000,000 →` **`20`**.

---

## 5. Time & Space Complexity — With Plain Reasoning

| Operation | Fixed-Size Array | Dynamic Array (geometric growth + hysteresis shrink) | *Why?* (Intuitive Reasoning) |
| --- | --- | --- | --- |
| Read / write by index (`a[i]`) | `O(1)` | `O(1)` | One formula (`base + i * w`), one memory access — size `n` does not matter. |
| Traversal | `O(n)` | `O(n)` | Must touch every one of the `n` valid elements once. |
| Search (unsorted) | `O(n)` | `O(n)` | Without order, worst case inspects all `n` slots (avg `(n + 1) / 2` if present). |
| Search (sorted — binary) | `O(log n)` | `O(log n)` | Each `O(1)` midpoint check halves the remaining interval. |
| Append at end | `O(1)` *(only if `n < cap`)* | `O(1)` **amortized** (`O(n)` worst case) | Usually 1 write; rare resizes copy `< 2N` total items over `N` appends. |
| Insert at front / middle | `O(n)` *(if `n < cap`)* | `O(n)` | Must shift `n - idx` neighbors right (up to `n` elements at index `0`). |
| Delete at end | `O(1)` | `O(1)` **amortized** (`O(n)` if shrinking) | Zero shifts; shrinking only triggers after enough removals (`<= cap/3` or `<= cap/4`). |
| Delete at front / middle | `O(n)` | `O(n)` | Must shift `n - 1 - idx` neighbors left to close the gap. |
| Delete at index (order ignored) | `O(1)` | `O(1)` amortized | Swap/overwrite with last element, decrement `n` — zero shifts. |
| **Space** | `Θ(cap)` | `Θ(n)` *(with `cap = O(n)` slack)* | Contiguous buffer holds `n` elements plus bounded unused slack (at most ~50% under `2×` growth). |

---

## 6. Advantages & Limitations (Universal)

### Advantages
- Constant-time (`O(1)`) positional lookup and update (`ODS-2.1`, `CPPREF-VEC`, `PY-FAQ`).
- Zero per-element pointer overhead in value-slot arrays.
- Contiguous memory simplifies sequential sweeps and implicit indexing (binary heaps, segment trees, matrices).
- Foundational, widely supported mental model behind many higher-level structures.

### Limitations
- Fixed-size arrays cannot adapt when element counts exceed initial capacity.
- Arbitrary insert/delete near the front or middle costs `O(n)` due to shifting (`GFG-OPS`, `USACO-DS`, `ODS-2.1`).
- Unsorted search costs `O(n)`.
- Dynamic resizing produces occasional `O(n)` pause spikes and invalidates stale direct addresses into the old buffer.
- Very large contiguous allocations require one unbroken free memory block, which can fail under memory fragmentation.

---

## 7. Common Universal Misconceptions

1. **"An array always stores raw values side-by-side."** → No: arrays always keep **slots** contiguous, but reference-slot arrays store contiguous *pointers* to objects that may live anywhere (`GFG-OPS`, `PY-FAQ`).
2. **"Static array always means compile-time size."** → Ambiguous: compile-time fixed and runtime fixed-size arrays are distinct models (§3.1).
3. **"Dynamic array append is always `O(1)` in the worst case."** → No: it is `O(1)` **amortized**; an individual append triggering resize takes `O(n)` (`ODS-2.1`, `CPPREF-VEC`).
4. **"Adding a fixed constant (like `+10`) when resizing is almost as good as doubling."** → No: total copy work over `N` appends becomes `Θ(N^2)` (`49,500` copies vs `1,023` for `N = 1,000`).
5. **"Shrinking right at 50% full (`size == cap / 2`) saves memory safely."** → No: alternating push/pop at the boundary causes `O(n)` thrashing on every operation (`320` vs `16` copies in verified test).
6. **"Deleting from an array always requires shifting."** → No: end-deletion needs zero shifts, and unordered deletion can overwrite with the last element in `O(1)`.
7. **"Deleting logically always frees memory immediately."** → No: decrementing `size` leaves unused capacity reserved until an explicit or threshold-triggered shrink occurs.

*(Language-specific misconceptions are placed in §9.5 so they do not distract from universal concepts.)*

---

## 8. Related Concepts & Pattern Connections (Read-Only Verified IDs)

Verified directly against frozen `docs/taxonomy/master-dsa-taxonomy.json` (`v1.1.0`) and `docs/taxonomy/pattern-hierarchy/pattern-hierarchy.json` (`v1.2.3`):

- **Core Topics:** `ds-static-array`, `ds-dynamic-array`, `ds-matrix`, `alg-linear-search`, `alg-binary-search`, `tech-amortized-analysis`, `tech-cache-conscious-layout`
- **Key Contrast Topics:**
  - `ds-singly-linked-list` — trades away `O(1)` random access and compact value layout to avoid contiguous shifting/resizing.
  - `ds-hash-table` — uses an array of buckets internally for expected `O(1)` lookup by *key* rather than integer index.
- **Problem-Solving Patterns Built Directly on Arrays:**
  - `pat-two-pointers` / `ph-two-pointers` — coordinates two indices in `O(1)` space using direct access.
  - `pat-sliding-window` / `ph-sliding-window` — updates contiguous subarray state incrementally in `O(n)`.
  - `pat-prefix-sum` / `ph-prefix-diff` — precomputes cumulative array sums/differences for `O(1)` range queries or updates.
  - `pat-hash-lookup` / `ph-hash-lookup` — frequency counting & associative indexing.
  - `pat-cyclic-sort` / `ph-ipl-cyclic-placement` — treats array indices `0 .. n - 1` themselves as hash slots.
  - `pat-fast-slow-pointers` / `ph-fast-slow` — conceptual cousin applied primarily on linked/functional structures.
  - `ph-bs-answer` — generalizes array binary search from indices to monotonic answer spaces.

---

## 9. Appendix: Optional Supplementary Implementation Notes

> **Read This First:** Everything below is **optional implementation context**, **not** required core DSA theory. Each note is kept *only* because it illustrates a real distinction from §§1–7 across major languages.

### 9.1 Growth Factors & Standard Container Policies (`std::vector`, `ArrayList`, CPython)
- **Universal rule:** Geometric growth guarantees amortized `O(1)` append; exact multiplier is implementation-defined.
- **C++ `std::vector` (`CPPREF-VEC`):** Standard mandates amortized `O(1)` `push_back` without mandating a multiplier. Secondary consensus reports `2×` (GCC `libstdc++`, Clang `libc++`) and `1.5×` (MSVC STL) — *see `GAP-05` in [knowledge-gaps.md](./knowledge-gaps.md)*.
- **CPython `list` (`PY-FAQ`):** Implemented as a contiguous dynamic array of object references (`PyObject*`), **not** a linked list; uses over-allocation on append (*exact formula pending `GAP-07`*).
- **Java `ArrayList`:** Official Javadoc not yet fetched in this batch (*logged as `GAP-06`*).

### 9.2 Container Swap & Shrink Policies (Illustrates Header-Owned vs Inline Storage)
- **C++ `std::array::swap` (`CPPREF-ARR`, `CPPREF-ARR-SWAP`):** **`O(N)`** — elements live directly inside the container object, so swapping must exchange every element.
- **C++ `std::vector::swap` (`CPPREF-VEC-SWAP`):** **`O(1)`** — elements live in a separate heap buffer, so swapping exchanges internal buffer pointers/metadata (subject to allocator rules).
- **C++ `std::array<T, 0>` (`CPPREF-ARR`):** Valid zero-size edge case in the C++ standard library.
- **Shrinking behavior:** `ODS-2.1` auto-shrinks at `a.length >= 3 * n`, whereas C++ `std::vector` never shrinks automatically on removal (offering a non-binding `shrink_to_fit()` instead) so pops remain predictable `O(1)` without unexpected reallocation pauses.

### 9.3 Nested Arrays & Reference-Slot Memory Nuances
- **2D array-of-arrays (e.g., C++ `std::vector<std::vector<int>>`, Java `int[][]`):** Outer array holds references/headers to separate row allocations. Each row is contiguous internally, **not** guaranteed contiguous across rows.
- **Garbage-collected reference arrays (e.g., Java `Object[]`, Python `list`):** After logically deleting an element, clearing/nulling the vacated slot avoids *loitering* (accidentally keeping an unused heap object alive). By contrast, `GFG-DYN`'s toy `int` deletion ("store zero at last index") is unnecessary for plain integers (`source-comparison.md` §3.3).

### 9.4 Bounds Checking, Negative Indexing & Stale-Address Invalidation
- **Bounds checking:** Unchecked access (C/C++ raw arrays & `operator[]`) avoids runtime checks but causes undefined behavior when out of bounds; checked access (C++ `.at()`, Java arrays, Python `list`) raises an exception.
- **Negative indexing:** Python `a[-k]` translates to `a[n - k]` (`O(1)`). In C/C++, negative indices on array names are out-of-bounds undefined behavior.
- **Direct-address invalidation (`CPPREF-VEC-PUSH`, `CPPREF-VEC-INS`):** Because resizing moves data to a new buffer, holding raw pointers, references, or iterators into a dynamic array across a resize causes dangling references. In C++ `std::vector`:
  - Reallocating `push_back`/`insert` invalidates **all** iterators (including `end()`) and references.
  - Non-reallocating `push_back` invalidates only `end()`.
  - Non-reallocating `insert(pos, ...)` invalidates iterators/references at and after `pos`.

### 9.5 Language-Specific Misconceptions (Supplementary)
- *"C++ `std::array::swap` is `O(1)` like `std::vector::swap`."* → **False:** `O(n)` vs `O(1)` (§9.2).
- *"C++ `vector<vector<int>>` is one contiguous 2D grid."* → **False:** separate heap row allocations (§9.3).
- *"Python `list` is a linked list."* → **False:** dynamic array of object references (`PY-FAQ`, §9.1).
- *"Holding pointers/iterators across `std::vector::push_back` is always safe."* → **False:** reallocation invalidates all of them (§9.4).
