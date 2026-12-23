# Source Register — Array Fundamentals (Pilot Research Batch)

> **Topic:** Array Fundamentals (`ds-static-array`, `ds-dynamic-array`, `ds-matrix` context)
> **Status:** Research Draft (Aligned to Language-Independent Teaching Philosophy) — **Awaiting Human Review**
> **Date:** `2026-12-23`
> **Companion Files:** [concept-extraction.md](./concept-extraction.md) · [source-comparison.md](./source-comparison.md) · [knowledge-gaps.md](./knowledge-gaps.md) · [verification-report.md](./verification-report.md)

---

## 1. Verification Status & Source Role Legend

### Verification Status
| Status | Meaning |
| --- | --- |
| `VERIFIED` | Live HTTP `200`, content body fetched and inspected directly for specific claims cited below (not just HTTP status or search snippet). |
| `PARTIALLY VERIFIED` | Live HTTP `200` on an index/landing page, or only part of the referenced material could be parsed statically (e.g., JS-rendered lesson bodies). |
| `ACCESSIBLE — PDF UNPARSED` | Live HTTP `200` returning `application/pdf`, byte size confirmed, **but PDF body text was not parsed** in this environment (no claim inside the PDF body is marked verified). |
| `NOT FOUND (404)` | Candidate URL returned HTTP `404`; retained transparently for traceability. |
| `NOT APPLICABLE` | Reputable source checked directly, confirmed **not** to contain a standalone tutorial for this topic. |
| `COMMERCIAL — UNREAD` | Standard textbook metadata recorded as a recommended future check, **not** directly read here. |

### Source Role (DsAlgo Alignment)
| Role | Meaning |
| --- | --- |
| `Core DS` | Directly supports universal, language-independent array concepts (definition, memory model, operations, resizing, complexity). |
| `Supplementary Impl.` | Cited only to clarify an implementation distinction (e.g., value vs reference slots, buffer-swap vs inline-swap, direct-address invalidation) in [concept-extraction.md](./concept-extraction.md) §9. |
| `Boundary / Reference` | Checked for curriculum coverage, completeness, or future verification; not a primary claim source here. |

---

## 2. Primary Source Register

| Key | Title | Author / Organization | Role | URL / Identifier | HTTP | Verification Status | Exact Claims / Scope Verified | Independence Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `GFG-INTRO` | Array Introduction (updated 8 Aug 2026) | GeeksforGeeks | `Core DS` | https://www.geeksforgeeks.org/dsa/introduction-to-arrays-data-structure-and-algorithm-tutorials/ | `200` | `VERIFIED` | Contiguous memory definition (`elements or their references`); basic terminologies (element, 0-based index); taxonomy of operations (traversal, insertion, deletion, searching). | Independent commercial tutorial site. |
| `GFG-OPS` | Array Data Structure Guide (updated 3 Mar 2026) | GeeksforGeeks | `Core DS` | https://www.geeksforgeeks.org/dsa/array-data-structure-guide/ (redirected from `/array-data-structure/`) | `200` | `VERIFIED` | Distinguishes value-slot arrays (e.g., primitives) from reference-slot arrays (objects); outlines drawbacks for middle insert/delete and unsorted search; links related array patterns (Two Pointers, Prefix Sum, Sliding Window, Hashing). | Same publisher as `GFG-INTRO` (**not** independent of `GFG-INTRO`). |
| `GFG-DYN` | How do Dynamic arrays work? | GeeksforGeeks | `Core DS` | https://www.geeksforgeeks.org/dsa/how-do-dynamic-arrays-work/ | `200` | `VERIFIED` | Doubling reallocation when capacity is exhausted; `O(n)` copying cost on resize; `size` vs `capacity` structure. Note: toy deletion ("simply store zero at last index") is oversimplified — flagged in [source-comparison.md](./source-comparison.md). | Same publisher as `GFG-INTRO` (**not** independent of `GFG-INTRO`). |
| `ODS-CH2` | *Open Data Structures (in C++)*, Ch. 2: Array-Based Lists | Pat Morin (Carleton University) | `Core DS` | https://opendatastructures.org/ods-cpp/2_Array_Based_Lists.html | `200` | `VERIFIED` | Chapter structure for array-backed lists (`ArrayStack`, dynamic resizing, amortized analysis). | Independent open-access university textbook. |
| `ODS-2.1` | *Open Data Structures (in C++)*, §2.1: `ArrayStack` — Fast Stack Operations Using an Array | Pat Morin (Carleton University) | `Core DS` | https://opendatastructures.org/ods-cpp/2_1_Fast_Stack_Operations_U.html | `200` | `VERIFIED` | `resize()` allocates `array<T> b(max(2 * n, 1))`, copies `n` elements; shrink triggered when `a.length >= 3 * n`; states `Lemma 2.1` (total resize time over sequence of `add`/`remove`) and `Theorem 2.1` (`get`/`set` in `O(1)`, `add`/`remove` amortized bound plus shift cost). | Same textbook as `ODS-CH2` (**1** independent textbook source). |
| `USACO-DS` | Introduction to Data Structures (Bronze) | USACO Guide | `Core DS` | https://usaco.guide/bronze/intro-ds | `200` | `VERIFIED` | Introductory coverage of fixed vs dynamic arrays, iterating, inserting/erasing (incl. warning that middle removal is `O(n)`), and memory allocation overview. | Independent CP educational platform. |
| `CPPREF-VEC` | `std::vector` Reference | cppreference community | `Core DS` / `Supplementary Impl.` | https://en.cppreference.com/w/cpp/container/vector | `200` | `VERIFIED` | Contiguous storage guarantee; random access `O(1)`; end insert/remove amortized `O(1)`; middle insert/remove linear in distance to end; manual capacity APIs (`reserve`, `capacity`, `shrink_to_fit`). | Independent C++ specification-aligned reference. |
| `CPPREF-VEC-PUSH` | `std::vector::push_back` | cppreference community | `Supplementary Impl.` | https://en.cppreference.com/w/cpp/container/vector/push_back | `200` | `VERIFIED` | Reallocation occurs when new `size() > old capacity()`, invalidating **all** iterators (including `end()`) and references; without reallocation only `end()` is invalidated. | Same reference site as `CPPREF-VEC`. |
| `CPPREF-VEC-INS` | `std::vector::insert` | cppreference community | `Supplementary Impl.` | https://en.cppreference.com/w/cpp/container/vector/insert | `200` | `VERIFIED` | Reallocation invalidates all iterators and references; without reallocation, iterators/references before insertion point remain valid (at/after are invalidated). | Same reference site as `CPPREF-VEC`. |
| `CPPREF-VEC-SWAP` | `std::vector::swap` | cppreference community | `Supplementary Impl.` | https://en.cppreference.com/w/cpp/container/vector/swap | `200` | `VERIFIED` | Complexity is **Constant** `O(1)` (buffer/pointer exchange, allocator caveat noted). | Same reference site as `CPPREF-VEC`. |
| `CPPREF-ARR` | `std::array` Reference | cppreference community | `Supplementary Impl.` | https://en.cppreference.com/w/cpp/container/array | `200` | `VERIFIED` | Fixed-size contiguous container; **swapping complexity is linear**; zero-size (`N == 0`) edge case mentioned. | Same reference site as `CPPREF-VEC`. |
| `CPPREF-ARR-SWAP` | `std::array::swap` | cppreference community | `Supplementary Impl.` | https://en.cppreference.com/w/cpp/container/array/swap | `200` | `VERIFIED` | Complexity is **Linear in size** `O(N)` (element-wise swap). | Same reference site as `CPPREF-VEC`. |
| `PY-FAQ` | Python 3 Design and History FAQ — *How are lists implemented in CPython?* | Python Software Foundation | `Supplementary Impl.` | https://docs.python.org/3/faq/design.html#how-are-lists-implemented-in-cpython | `200` | `VERIFIED` | Confirms variable-length contiguous array of **references** to objects (**not** linked list), pointer + length header, `O(1)` indexing, and overallocation on append. | Independent official runtime documentation. |
| `MIT-L2` | 6.006 Introduction to Algorithms (Spring 2020), Lecture 2: Data Structures | Erik Demaine, Jason Ku, Justin Solomon (MIT OCW) | `Core DS` | https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/resources/mit6_006s20_lec2/ | `200` | `PARTIALLY VERIFIED` | Confirms Spring 2020 MIT 6.006 Lecture 2 covers Data Structures (sequence interface context) and links directly to the official lecture notes PDF. | Independent university courseware. |
| `MIT-L2-PDF` | MIT 6.006 Spring 2020 Lecture 2 Notes (PDF) | Erik Demaine, Jason Ku, Justin Solomon (MIT OCW) | `Boundary / Reference` | https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/79a07dc1cb47d76dae2ffedc701e3d2b_MIT6_006S20_lec2.pdf | `200` | `ACCESSIBLE — PDF UNPARSED` | HTTP `200`, `application/pdf`, `221,904` bytes confirmed. **No PDF text parser installed** in this environment; PDF body not inspected line-by-line. | Same course as `MIT-L2`. |
| `TUF-A2Z` | Striver's A2Z DSA Sheet & Course | takeUforward (Striver) | `Boundary / Reference` | https://takeuforward.org/prep-hub/strivers-a2z-dsa-sheet (redirected from `/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/` and `/dsa/strivers-a2z-sheet-learn-dsa-a-to-z`) | `200` | `PARTIALLY VERIFIED` | Landing page confirms `"Arrays 0 / 32"` section alongside Sorting (`7`), Hashing (`6`), Binary Search (`32`), Sliding Window / 2 Pointer (`13`). Individual lesson URLs are JS-rendered (not statically auditable). | Independent interview-prep platform; lesson text **unverified**. |
| `TUF-ARR-OLD` | Legacy TUF Array Data Structure URL (probed) | takeUforward | `Boundary / Reference` | https://takeuforward.org/data-structure/array-data-structure/ (also probed `/arrays/introduction-to-arrays/` & `/data-structure/introduction-to-arrays/`) | `404` | `NOT FOUND (404)` | All three legacy/guessed tutorial URLs returned HTTP `404` after TUF migrated routes to `/prep-hub/`. | Historical link check only. |
| `CP-ALG` | Algorithms for Competitive Programming (Index) | cp-algorithms.com contributors | `Boundary / Reference` | https://cp-algorithms.com/ | `200` | `NOT APPLICABLE` | Full index inspected: only `./string/suffix-array.html` matches `array`, zero links match `vector`, and `Data Structures → Fundamentals` starts at *Minimum Stack / Minimum Queue* and *Sparse Table*. **No standalone Array Fundamentals tutorial exists.** | Checked per prompt scope; not counted as evidence for basic definitions. |
| `CPH-PDF` | *Competitive Programmer's Handbook* | Antti Laaksonen | `Boundary / Reference` | https://cses.fi/book/book.pdf | `200` | `ACCESSIBLE — PDF UNPARSED` | HTTP `200`, `1,099,959` bytes confirmed previously. PDF body not text-parsed here. | Independent open textbook (unparsed). |
| `CLRS-4` | *Introduction to Algorithms* (4th ed.) | Cormen, Leiserson, Rivest, Stein (MIT Press) | `Boundary / Reference` | ISBN `9780262046305` (Ch. 10 Elementary Data Structures; Ch. 17 Amortized Analysis) | N/A | `COMMERCIAL — UNREAD` | Bibliographic record only; chapter text and page citations **not** directly inspected in this session. | Canonical textbook — recommended human check. |
| `SW-4` | *Algorithms* (4th ed.) | Robert Sedgewick & Kevin Wayne (Addison-Wesley) | `Boundary / Reference` | ISBN `9780321573513` (§1.3 Resizing Array) | N/A | `COMMERCIAL — UNREAD` | Bibliographic record only; resizing-array discussion **not** directly inspected in this session. | Canonical textbook — recommended human check. |

---

## 3. Secondary Web-Discovery Notes (Supplementary Growth Factors)

The C++ standard (`cppreference`) mandates **amortized `O(1)`** `push_back` (requiring geometric growth) without fixing a multiplier. Search results consistently report:
- **GCC (`libstdc++`) & Clang (`libc++`):** `2×` doubling growth factor.
- **MSVC STL:** `1.5×` growth factor.

> **Verification caveat:** Direct standard-library headers (`stl_vector.h`, `<vector>`) were **not** individually fetched in this batch; recorded as **secondary-source consensus** (`GAP-05` in [knowledge-gaps.md](./knowledge-gaps.md)) and treated strictly as optional supplementary context.

---

## 4. Independence Summary

For `Array Fundamentals` claims, we have **6 genuinely independent, directly verified web sources**:
1. **GeeksforGeeks** (`GFG-INTRO` / `GFG-OPS` / `GFG-DYN` — **1** publisher)
2. **Open Data Structures** (`ODS-CH2` / `ODS-2.1` — Pat Morin, Carleton University)
3. **cppreference** (`CPPREF-VEC*` / `CPPREF-ARR*` — C++ reference; primarily supplementary implementation checks)
4. **USACO Guide** (`USACO-DS`)
5. **Python Software Foundation** (`PY-FAQ` — supplementary reference-slot confirmation)
6. **MIT OCW 6.006** (`MIT-L2` — partially verified metadata + unparsed PDF)

Plus **1 partially verified JS-SPA index** (`TUF-A2Z`), **1 confirmed N/A** (`CP-ALG`), **2 unparsed open PDFs** (`MIT-L2-PDF`, `CPH-PDF`), and **2 unread commercial textbooks** (`CLRS-4`, `SW-4`).
