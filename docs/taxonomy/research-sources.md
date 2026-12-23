# DsAlgo — Master DSA Taxonomy Research Sources (v1.1)

> **Verification Policy (D8):** A topic receives `verified` status only when supported by **at least two independent reliable sources**, or **one relevant seminal peer-reviewed paper / canonical primary specification** with technical verification. Commercial textbooks and papers are cited bibliographically without unauthorized PDF links.

## 1. Core Textbooks, Courses & Open Technical References

| Key | Title | Author / Organization | Type | URL / Bibliographic Reference | Live Check (2026-12-23) | Taxonomy Areas Informed |
| --- | --- | --- | --- | --- | --- | --- |
| `CLRS-4` | *Introduction to Algorithms* (4th ed., 2022) | Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, Clifford Stein (The MIT Press) | Commercial Textbook | ISBN-13: `9780262046305` (1,312 pp.) | Bibliographic | Core DS, sorting, order statistics, hash tables, RB/B-trees, DSU, graphs, flows, bipartite matching, online algorithms, FFT, number theory, strings, NP-completeness, approximation |
| `KT` | *Algorithm Design* (1st ed., 2005) | Jon Kleinberg & Éva Tardos (Pearson / Addison-Wesley) | Commercial Textbook | ISBN-13: `9780321295354` | Bibliographic | Stable matching, greedy, D&C, DP, flows, NP/PSPACE, parameterized complexity, approximation, local search, randomized algorithms, probability foundations |
| `JE` | *Algorithms* (1st ed.) | Jeff Erickson (UIUC) | Open Textbook | https://jeffe.cs.illinois.edu/teaching/algorithms/ | `HTTP 200` | Recursion, reductions, backtracking, DP, greedy, DFS/BFS, MSTs, shortest paths, flows & cuts, NP-hardness |
| `SW-4` | *Algorithms* (4th ed.) | Robert Sedgewick & Kevin Wayne (Princeton University) | Textbook + Open Booksite | https://algs4.cs.princeton.edu/home/ *(redirects from `/`)* | `HTTP 200` | ADTs (PQ, Symbol Tables), sorting, 2-3 / 2-3-4 / RB-trees, hashing, graphs, strings, compression, B-trees, suffix arrays |
| `ODS` | *Open Data Structures* | Pat Morin (Carleton University / AU Press) | Open Textbook | https://opendatastructures.org/ | `HTTP 200` | Arrays, linked lists, skip lists, hash tables, binary trees, treaps, scapegoat, RB-trees, heaps, sorting, graphs, integer DS, external memory |
| `MIT-6006` | *6.006 Introduction to Algorithms* (Spring 2020) | MIT OpenCourseWare | University Course | https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/ | `HTTP 200` | Undergraduate modeling, asymptotic analysis, hashing, sorting, dynamic arrays, trees, graphs, DP |
| `MIT-6851` | *6.851 Advanced Data Structures* (Spring 2012) | Prof. Erik Demaine, MIT OpenCourseWare | Graduate Course | https://ocw.mit.edu/courses/6-851-advanced-data-structures-spring-2012/ | `HTTP 200` | Persistence, retroactivity, dynamic optimality, cache-oblivious models, Word-RAM/integer DS, dynamic trees |
| `CS166` | *CS166: Advanced Data Structures* | Keith Schwarz, Stanford University | University Course | https://web.stanford.edu/class/cs166/ | `HTTP 200` | RMQ, Cartesian trees, Four Russians, suffix trees/arrays, SA-IS, amortized analysis, heaps, splay, sketches, cuckoo, fusion, dynamic connectivity |
| `NIST-DADS` | *Dictionary of Algorithms and Data Structures (DADS)* | Paul E. Black & contributors (NIST) | Reference Dictionary | https://xlinux.nist.gov/dads/ *(serves directly — no redirect)* | `HTTP 200` | General definitions, aliases, HyperLogLog, SSTable (note: lacks standalone Timsort, Cyclic Sort, and LSM-Tree entries) |
| `CPH` | *Competitive Programmer's Handbook* | Antti Laaksonen (CSES) | Open Handbook | https://cses.fi/book/index.php *(redirects from `/book/`)* | `HTTP 200` | Complete search, greedy, DP, amortized analysis, two pointers, range queries, bit manipulation, graphs, trees, SCC, flows, number theory, combinatorics, game theory, strings, sqrt, geometry, sweep line |
| `CP-ALG` | *CP-Algorithms* | CP-Algorithms Contributors | Open Technical Reference | https://cp-algorithms.com/ | `HTTP 200` | Algebra, modular arithmetic, linear sieve, FFT/NTT, DSU, sparse tables, Disjoint Sparse Table, Sqrt Tree, Fenwick/Segment trees, Tarjan LCA, CHT/Li Chao Tree, DP opts, strings, flows, geometry |
| `USACO` | *USACO Guide* | Competitive Programming Initiative | Open Curriculum | https://usaco.guide/ | `HTTP 200` | Bronze–Platinum & Advanced roadmaps, prefix sums, two pointers, binary search on answer, DSU, Euler tour, small-to-large, HLD, centroid, DP optimizations (CHT, D&C, Knuth, SOS, Slope Trick, Lagrangian Relaxation) |
| `IOI` | *IOI Syllabus* | International Scientific Committee, IOI | Official Syllabus | https://ioinformatics.org/page/syllabus/11 | `HTTP 200` | Olympiad inclusions & explicit exclusions (general matching, push-relabel/MCMF, KMP/suffix strings, complex heaps) |
| `ALGO-HW` | *Algorithms for Modern Hardware* | Sergey Slotin & Algorithmica | Open Web Book | https://en.algorithmica.org/ | `HTTP 200` | Cache-conscious memory layouts (Eytzinger), word-level parallelism, hybrid sorting, hardware-aware performance |
| `GFG` | *GeeksforGeeks — DSA Library* | GeeksforGeeks | Technical Reference | https://www.geeksforgeeks.org/dsa/tarjans-off-line-lowest-common-ancestors-algorithm/ · `/dsa/introduction-to-li-chao-tree/` · `/dsa/types-of-complexity-classes-p-np-conp-np-hard-and-np-complete/` · `/dsa/introduction-to-np-completeness/` · `/dsa/dijkstras-shortest-path-algorithm-greedy-algo-7/` · `/dsa/a-search-algorithm/` · `/dsa/timsort/` · `/dsa/cycle-sort/` | `HTTP 200` (all listed articles) | Secondary verification for Tarjan offline LCA, Li Chao Tree, complexity classes, NP-completeness, Dijkstra greedy, A*, Timsort, Cycle Sort distinction |

## 2. Seminal Peer-Reviewed Papers & Canonical Primary Specifications (D8-Eligible)

| Key | Authors / Year | Title | Venue / Publisher / Identifier | Topics Supported |
| --- | --- | --- | --- | --- |
| `FSST-86` | M. L. Fredman, R. Sedgewick, D. D. Sleator, R. E. Tarjan (1986) | *The pairing heap: A new form of self-adjusting heap* | *Algorithmica*, 1986 | `ads-pairing-heap` |
| `ST-86` | D. D. Sleator & R. E. Tarjan (1986) | *Self-Adjusting Heaps* | *SIAM Journal on Computing*, 1986 | `ads-leftist-heap` (Skew Heap) |
| `KNUTH-TAOCP3` | D. E. Knuth | *The Art of Computer Programming, Vol. 3: Sorting and Searching* | Addison-Wesley (popularizes Crane 1972 Leftist Heap) | `ads-leftist-heap` |
| `GGV-03` | R. Grossi, A. Gupta, J. S. Vitter (2003) | *High-order entropy-compressed text indexes* | *ACM–SIAM SODA 2003* | `ads-wavelet-tree` |
| `ONEIL-96` | P. O'Neil, E. Cheng, D. Gawlick, E. O'Neil (1996) | *The Log-Structured Merge-Tree (LSM-tree)* | *Acta Informatica*, 1996 | `ads-lsm-tree` |
| `FFGM-07` | P. Flajolet, É. Fusy, O. Gandouet, F. Meunier (2007) | *HyperLogLog: the analysis of a near-optimal cardinality estimation algorithm* | *Discrete Mathematics and Theoretical Computer Science* (2007) | `ads-hyperloglog` |
| `CPYTHON-SORT` | Tim Peters (2002) | *CPython List Sort Design (`Objects/listsort.txt`)* | https://github.com/python/cpython/blob/main/Objects/listsort.txt (`HTTP 200`) | `alg-timsort` |
| `VITTER-85` | Jeffrey Scott Vitter (1985) | *Random Sampling with a Reservoir* | *ACM Transactions on Mathematical Software*, Vol. 11, No. 1, pp. 37–57, DOI: `10.1145/3147.3165` | `alg-reservoir-sampling` |
| `BW-94` | M. Burrows & D. J. Wheeler (1994) | *A Block-sorting Lossless Data Compression Algorithm* | DEC Systems Research Center, Research Report 124 (May 10, 1994) | `alg-bwt` |

## 3. Notes on Excluded / Bot-Blocked References
- **LeetCode Tag Pages** returned `HTTP 403` to automated HTTPS requests (bot protection) and are **not** listed as verified `HTTP 200` URLs.
- Earlier v1.0 citation errors (`CP-ALG` for Pairing/Leftist/Wavelet; `NIST-DADS` for Timsort/Cyclic Sort/standalone LSM-Tree) have been corrected in v1.1.
