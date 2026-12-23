# DsAlgo — Master DSA Taxonomy (v1.1 Draft for Review)

> **Status:** v1.1 Draft — Generated from approved decisions D1–D8. Awaiting final human review before chapter development.
> 
> **Note:** Strictly synchronized with `master-dsa-taxonomy.json` (`schemaVersion: 1.1.0`). Deprecated v1.0 IDs are preserved under `deprecatedIds` below.

## Summary Statistics

- **Total canonical topics:** **275** (upgraded from 250 in v1.0; **2** deprecated IDs redirected)
- **Redundant transitive prerequisites removed:** **24**
- **By Main Category:**
  - Data Structures: **40**
  - Algorithms: **99**
  - Problem-Solving Patterns: **22**
  - Algorithmic Techniques: **35**
  - Algorithmic Paradigms: **16**
  - Advanced Data Structures: **38**
  - Competitive Programming Concepts: **25**
- **By Primary Classification (`entityType` — D1):**
  - `data_structure`: **79**
  - `adt`: **5**
  - `algorithm`: **100**
  - `pattern`: **23**
  - `technique`: **49**
  - `paradigm`: **14**
  - `theorem`: **3**
  - `complexity_class`: **2**
- **By Difficulty (D2):**
  - Beginner: **56**
  - Intermediate: **111**
  - Advanced: **108**
- **By Track Tag (D2 & D7 — multi-label):**
  - `core`: **239**
  - `competitive`: **62**
  - `theory`: **21**
  - `systems`: **15**
- **By Verification Status (D8 rule):**
  - `verified`: **219**
  - `needs_review`: **56**

## Classification Definitions (D1)

| Entity Type | Definition |
| --- | --- |
| `data_structure` | Concrete structure organizing, storing, and exposing data with defined invariants. |
| `adt` | Abstract data type specifying operations and behavioral contract independent of implementation. |
| `algorithm` | Finite, step-by-step computational procedure solving a concrete problem. |
| `pattern` | Reusable cross-problem template recognizing recurring problem shapes across multiple data structures. |
| `technique` | Focused analytical, maintenance, optimization, or representation method applied inside algorithms or data structures. |
| `paradigm` | Broad overarching philosophy or design model for constructing algorithms or structures. |
| `theorem` | Mathematical theorem providing correctness, equivalence, or structural guarantees. |
| `complexity_class` | Computational complexity framework or class categorizing problem tractability. |

## Deprecated v1.0 IDs (Backward Compatibility)

| Old ID | Replaced By | Reason |
| --- | --- | --- |
| `pat-sweep-line` | `tech-sweep-line` | Merged into canonical Sweep Line Technique entry (D5). Accessible across both Technique and Pattern contexts via tags. |
| `ds-min-stack-queue` | `ds-min-stack`, `ds-min-queue` | Split into distinct Minimum Stack and Minimum Queue entries so Min Stack does not inherit a false Deque prerequisite (D6). |

---

## 1. Data Structures

### Abstract Data Types (ADTs)

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `adt-map` | **Map / Dictionary ADT** | `adt` | Beginner | `core` | — | — | `verified` |
| `adt-ordered-map` | **Ordered Map ADT** | `adt` | Beginner | `core` | Map / Dictionary ADT | — | `verified` |
| `ds-ordered-set` | **Ordered Set ADT** | `adt` | Beginner | `core` | Set ADT | — | `verified` |
| `adt-priority-queue` | **Priority Queue ADT** | `adt` | Beginner | `core` | — | — | `verified` |
| `adt-set` | **Set ADT** | `adt` | Beginner | `core` | — | — | `verified` |

### Balanced Search Trees

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `ds-2-3-tree` | **2-3 Tree** | `data_structure` | Intermediate | `core` | Binary Search Tree (BST) | — | `verified` |
| `ds-2-3-4-tree` | **2-3-4 Tree** | `data_structure` | Intermediate | `core` | 2-3 Tree | — | `verified` |
| `ds-avl-tree` | **AVL Tree** | `data_structure` | Intermediate | `core` | Binary Search Tree (BST) | — | `verified` |
| `ds-red-black-tree` | **Red-Black Tree** | `data_structure` | Intermediate | `core` | Binary Search Tree (BST) | — | `verified` |

### Bit-Packed Structures

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `ds-bit-array` | **Bit Array / Bitset** | `data_structure` | Beginner | `core` | Static Array, Bit Manipulation | — | `verified` |

### Graph Representations

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `ds-adjacency-list` | **Adjacency List** | `data_structure` | Beginner | `core` | Dynamic Array, Singly Linked List | — | `verified` |
| `ds-adjacency-matrix` | **Adjacency Matrix** | `data_structure` | Beginner | `core` | Matrix (2D Array) | — | `verified` |
| `ds-edge-list` | **Edge List** | `data_structure` | Beginner | `core` | Dynamic Array | — | `verified` |

### Hashing & Associative Structures

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `ds-hash-set` | **Hash Set** | `data_structure` | Beginner | `core` | Hash Table | — | `verified` |
| `ds-hash-table` | **Hash Table** | `data_structure` | Beginner | `core` | Static Array | — | `verified` |
| `ds-lru-cache` | **LRU Cache** | `data_structure` | Intermediate | `core`, `systems` | Doubly Linked List, Hash Table | — | `verified` |
| `ds-open-addressing` | **Open Addressing Hash Table** | `data_structure` | Intermediate | `core` | Hash Table | — | `verified` |
| `ds-separate-chaining` | **Separate Chaining Hash Table** | `data_structure` | Intermediate | `core` | Hash Table, Singly Linked List | — | `verified` |

### Heaps & Priority Queues

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `ds-binary-heap` | **Binary Heap** | `data_structure` | Beginner | `core` | Binary Tree, Dynamic Array | — | `verified` |
| `ds-d-ary-heap` | **d-ary Heap** | `data_structure` | Intermediate | `core` | Binary Heap | — | `verified` |

### Linear Structures

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `ds-circular-linked-list` | **Circular Linked List** | `data_structure` | Beginner | `core` | Singly Linked List | — | `verified` |
| `ds-doubly-linked-list` | **Doubly Linked List** | `data_structure` | Beginner | `core` | Singly Linked List | — | `verified` |
| `ds-dynamic-array` | **Dynamic Array** | `data_structure` | Beginner | `core` | Static Array | — | `verified` |
| `ds-matrix` | **Matrix (2D Array)** | `data_structure` | Beginner | `core` | Static Array | — | `verified` |
| `ds-singly-linked-list` | **Singly Linked List** | `data_structure` | Beginner | `core` | — | — | `verified` |
| `ds-static-array` | **Static Array** | `data_structure` | Beginner | `core` | — | — | `verified` |
| `ds-string` | **String** | `data_structure` | Beginner | `core` | Static Array | — | `verified` |

### Restricted Linear ADTs

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `ds-circular-queue` | **Circular Queue** | `data_structure` | Beginner | `core`, `systems` | Queue, Static Array | — | `verified` |
| `ds-deque` | **Deque** | `data_structure` | Beginner | `core` | Circular Queue, Doubly Linked List | — | `verified` |
| `ds-min-queue` | **Minimum Queue** | `data_structure` | Intermediate | `competitive`, `core` | Queue | ANY(Deque OR Minimum Stack) | `verified` |
| `ds-min-stack` | **Minimum Stack** | `data_structure` | Intermediate | `competitive`, `core` | Stack | — | `verified` |
| `ds-queue` | **Queue** | `data_structure` | Beginner | `core` | — | Rec: Dynamic Array, Singly Linked List | `verified` |
| `ds-stack` | **Stack** | `data_structure` | Beginner | `core` | — | Rec: Dynamic Array, Singly Linked List | `verified` |

### Set & Connectivity Structures

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `ds-dsu` | **Disjoint Set Union (DSU)** | `data_structure` | Intermediate | `core` | Static Array | — | `verified` |

### Static Range Structures

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `ds-sparse-table` | **Sparse Table** | `data_structure` | Intermediate | `core` | Matrix (2D Array), Bit Manipulation | — | `verified` |

### String & Prefix Structures

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `ds-binary-trie` | **Binary Trie (Bitwise Trie)** | `data_structure` | Intermediate | `core` | Trie, Bit Manipulation | — | `verified` |
| `ds-trie` | **Trie** | `data_structure` | Intermediate | `core` | General (N-ary) Tree, String | — | `verified` |

### Trees

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `ds-bst` | **Binary Search Tree (BST)** | `data_structure` | Beginner | `core` | Binary Tree | — | `verified` |
| `ds-binary-tree` | **Binary Tree** | `data_structure` | Beginner | `core` | — | — | `verified` |
| `ds-n-ary-tree` | **General (N-ary) Tree** | `data_structure` | Beginner | `core` | — | — | `verified` |

## 2. Algorithms

### Compression & Encoding

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `alg-bwt` | **Burrows-Wheeler Transform (BWT)** | `algorithm` | Advanced | `systems`, `theory` | Suffix Array & LCP Array | — | `verified` |
| `alg-huffman` | **Huffman Coding** | `algorithm` | Intermediate | `core` | Binary Heap, Greedy Algorithms | — | `verified` |
| `alg-lzw` | **LZW Compression** | `algorithm` | Intermediate | `core` | Hash Table, Trie | — | `needs_review` |

### Computational Geometry

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `alg-closest-pair` | **Closest Pair of Points** | `algorithm` | Intermediate | `core` | Divide and Conquer | — | `verified` |
| `alg-convex-hull` | **Convex Hull (Graham Scan / Andrew's Monotone Chain)** | `algorithm` | Intermediate | `core` | Mergesort, Orientation Predicates (Cross Product / CCW), Stack | — | `verified` |
| `alg-halfplane-intersection` | **Half-Plane Intersection** | `algorithm` | Advanced | `competitive`, `core` | Convex Hull (Graham Scan / Andrew's Monotone Chain), Deque | — | `needs_review` |
| `alg-segment-intersection` | **Line Segment Intersection (Bentley-Ottmann)** | `algorithm` | Advanced | `core` | Sweep Line Technique | — | `verified` |
| `alg-orientation-predicate` | **Orientation Predicates (Cross Product / CCW)** | `algorithm` | Beginner | `competitive`, `core` | — | — | `verified` |
| `alg-point-in-polygon` | **Point-in-Polygon (Ray Casting / Winding Number)** | `algorithm` | Intermediate | `competitive`, `core` | Orientation Predicates (Cross Product / CCW) | — | `verified` |
| `alg-polygon-area` | **Polygon Area (Shoelace Formula)** | `algorithm` | Intermediate | `competitive`, `core` | Orientation Predicates (Cross Product / CCW) | — | `verified` |
| `alg-rotating-calipers` | **Rotating Calipers** | `algorithm` | Advanced | `competitive`, `core` | Convex Hull (Graham Scan / Andrew's Monotone Chain) | — | `needs_review` |

### Directed Graph Algorithms

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `alg-2sat` | **2-SAT Solver** | `algorithm` | Advanced | `competitive`, `core` | Tarjan's SCC Algorithm | — | `verified` |
| `alg-kosaraju-scc` | **Kosaraju's SCC Algorithm** | `algorithm` | Intermediate | `competitive`, `core` | Depth-First Search (DFS) | — | `verified` |
| `alg-tarjan-scc` | **Tarjan's SCC Algorithm** | `algorithm` | Intermediate | `core` | Depth-First Search (DFS) | — | `verified` |
| `alg-topological-sort` | **Topological Sort** | `algorithm` | Intermediate | `core` | Depth-First Search (DFS), Queue | — | `verified` |
| `alg-transitive-closure` | **Transitive Closure (Warshall)** | `algorithm` | Intermediate | `core` | Floyd-Warshall Algorithm, Bit Array / Bitset | — | `verified` |

### Graph Connectivity

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `alg-biconnected-components` | **Biconnected Components** | `algorithm` | Advanced | `core` | Bridges & Articulation Points | — | `verified` |
| `alg-bridges-art-points` | **Bridges & Articulation Points** | `algorithm` | Intermediate | `core` | Depth-First Search (DFS) | — | `verified` |

### Graph Paths & Cycles

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `alg-floyd-cycle` | **Cycle Detection (Floyd / Brent)** | `algorithm` | Intermediate | `core` | Singly Linked List | — | `verified` |
| `alg-eulerian-path` | **Eulerian Path & Circuit (Hierholzer)** | `algorithm` | Intermediate | `core` | Depth-First Search (DFS) | — | `verified` |

### Linear Algebra

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `alg-gaussian-elimination` | **Gaussian Elimination** | `algorithm` | Intermediate | `core` | Matrix (2D Array) | — | `verified` |

### Minimum Spanning Trees

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `alg-boruvka` | **Borůvka's Algorithm** | `algorithm` | Advanced | `core` | Disjoint Set Union (DSU), Greedy Algorithms | — | `verified` |
| `alg-edmonds-chu-liu` | **Chu-Liu / Edmonds' Algorithm** | `algorithm` | Advanced | `competitive`, `core` | Kruskal's Algorithm | — | `verified` |
| `alg-kruskal` | **Kruskal's Algorithm** | `algorithm` | Intermediate | `core` | Disjoint Set Union (DSU), Edge List, Greedy Algorithms | — | `verified` |
| `alg-prim` | **Prim's Algorithm** | `algorithm` | Intermediate | `core` | Adjacency List, Binary Heap, Greedy Algorithms | — | `verified` |

### NP-Hard & Exact Algorithms

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `alg-hamiltonian-path` | **Hamiltonian Path (Held-Karp DP)** | `algorithm` | Advanced | `core`, `theory` | Bitmask Dynamic Programming | — | `verified` |

### Network Flow & Matching

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `alg-dinic` | **Dinic's Algorithm** | `algorithm` | Advanced | `competitive`, `core` | Breadth-First Search (BFS), Ford-Fulkerson Method | — | `verified` |
| `alg-edmonds-blossom` | **Edmonds' Blossom Algorithm** | `algorithm` | Advanced | `competitive`, `core` | Kuhn's Algorithm (Bipartite Matching) | — | `verified` |
| `alg-edmonds-karp` | **Edmonds-Karp Algorithm** | `algorithm` | Advanced | `core` | Breadth-First Search (BFS), Ford-Fulkerson Method | — | `verified` |
| `alg-ford-fulkerson` | **Ford-Fulkerson Method** | `algorithm` | Advanced | `core` | Depth-First Search (DFS) | — | `verified` |
| `alg-stable-matching` | **Gale-Shapley Stable Matching** | `algorithm` | Intermediate | `core` | Queue, Static Array | — | `needs_review` |
| `alg-hopcroft-karp` | **Hopcroft-Karp Algorithm** | `algorithm` | Advanced | `core` | Breadth-First Search (BFS), Kuhn's Algorithm (Bipartite Matching) | — | `verified` |
| `alg-hungarian` | **Hungarian Algorithm** | `algorithm` | Advanced | `competitive`, `core` | Kuhn's Algorithm (Bipartite Matching) | — | `needs_review` |
| `alg-kuhn` | **Kuhn's Algorithm (Bipartite Matching)** | `algorithm` | Intermediate | `core` | Depth-First Search (DFS) | — | `verified` |
| `alg-mcmf` | **Minimum-Cost Maximum Flow (MCMF)** | `algorithm` | Advanced | `competitive`, `core` | Bellman-Ford Algorithm, Dijkstra's Algorithm, Ford-Fulkerson Method | — | `verified` |
| `alg-push-relabel` | **Push-Relabel Algorithm** | `algorithm` | Advanced | `core` | Ford-Fulkerson Method | — | `verified` |
| `alg-stoer-wagner` | **Stoer-Wagner Global Min-Cut** | `algorithm` | Advanced | `competitive`, `core` | Binary Heap | — | `needs_review` |

### Non-Comparison Sorting

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `alg-bucket-sort` | **Bucket Sort** | `algorithm` | Intermediate | `core` | Insertion Sort, Dynamic Array | — | `needs_review` |
| `alg-counting-sort` | **Counting Sort** | `algorithm` | Beginner | `core` | Static Array | — | `needs_review` |
| `alg-radix-sort` | **Radix Sort** | `algorithm` | Intermediate | `core` | Counting Sort | — | `verified` |

### Number Theory

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `alg-binary-exponentiation` | **Binary Exponentiation** | `algorithm` | Beginner | `core` | Bit Manipulation | — | `verified` |
| `alg-crt` | **Chinese Remainder Theorem (CRT)** | `theorem` | Intermediate | `core` | Modular Arithmetic & Modular Inverse | — | `verified` |
| `alg-euclidean-gcd` | **Euclidean & Extended Euclidean Algorithm** | `algorithm` | Beginner | `core` | — | — | `verified` |
| `alg-garner` | **Garner's Algorithm** | `algorithm` | Advanced | `competitive`, `core` | Chinese Remainder Theorem (CRT) | — | `needs_review` |
| `alg-linear-sieve` | **Linear Sieve (Euler Sieve)** | `algorithm` | Intermediate | `core` | Sieve of Eratosthenes | — | `needs_review` |
| `alg-miller-rabin` | **Miller-Rabin Primality Test** | `algorithm` | Advanced | `core` | Binary Exponentiation, Randomized Algorithms, Modular Arithmetic & Modular Inverse | — | `verified` |
| `alg-pollard-rho` | **Pollard's Rho Factorization** | `algorithm` | Advanced | `competitive`, `core` | Cycle Detection (Floyd / Brent), Miller-Rabin Primality Test | — | `verified` |
| `alg-sieve-eratosthenes` | **Sieve of Eratosthenes** | `algorithm` | Beginner | `core` | Bit Array / Bitset | — | `verified` |

### Optimization & Theory

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `alg-linear-programming` | **Simplex Algorithm (Linear Programming)** | `algorithm` | Advanced | `core`, `theory` | Gaussian Elimination | — | `needs_review` |

### Polynomial & Algebraic Algorithms

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `alg-fft` | **Fast Fourier Transform (FFT)** | `algorithm` | Advanced | `competitive`, `core` | Divide and Conquer | — | `verified` |
| `alg-karatsuba` | **Karatsuba Multiplication** | `algorithm` | Intermediate | `core` | Divide and Conquer | — | `verified` |
| `alg-ntt` | **Number Theoretic Transform (NTT)** | `algorithm` | Advanced | `competitive`, `core` | Fast Fourier Transform (FFT), Modular Arithmetic & Modular Inverse | — | `needs_review` |
| `alg-strassen` | **Strassen's Matrix Multiplication** | `algorithm` | Advanced | `core` | Matrix (2D Array), Divide and Conquer | — | `needs_review` |

### Randomized Graph Algorithms

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `alg-karger-min-cut` | **Karger's Min-Cut Algorithm** | `algorithm` | Advanced | `core`, `theory` | Disjoint Set Union (DSU), Randomized Algorithms | — | `needs_review` |
| `alg-reservoir-sampling` | **Reservoir Sampling** | `algorithm` | Intermediate | `core`, `systems` | Randomized Algorithms | — | `verified` |

### Searching & Selection

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `alg-binary-search` | **Binary Search** | `algorithm` | Beginner | `core` | Static Array | — | `verified` |
| `alg-exponential-search` | **Exponential Search** | `algorithm` | Intermediate | `core` | Binary Search | — | `needs_review` |
| `alg-linear-search` | **Linear Search** | `algorithm` | Beginner | `core` | Static Array | — | `verified` |
| `alg-bfprt` | **Median of Medians (BFPRT)** | `algorithm` | Advanced | `core`, `theory` | Quickselect | — | `verified` |
| `alg-quickselect` | **Quickselect** | `algorithm` | Intermediate | `core` | Quicksort | — | `verified` |
| `alg-ternary-search` | **Ternary Search** | `algorithm` | Intermediate | `core` | Binary Search | — | `needs_review` |

### Shortest Paths

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `alg-a-star` | **A* Search** | `algorithm` | Intermediate | `core` | Dijkstra's Algorithm | — | `needs_review` |
| `alg-bellman-ford` | **Bellman-Ford Algorithm** | `algorithm` | Intermediate | `core` | Edge List | — | `verified` |
| `alg-dials` | **Dial's Algorithm (Bucketed Dijkstra)** | `algorithm` | Intermediate | `competitive` | Breadth-First Search (BFS), Circular Queue | — | `needs_review` |
| `alg-dijkstra` | **Dijkstra's Algorithm** | `algorithm` | Intermediate | `core` | Adjacency List, Binary Heap, Greedy Algorithms | Rec: Breadth-First Search (BFS) | `verified` |
| `alg-floyd-warshall` | **Floyd-Warshall Algorithm** | `algorithm` | Intermediate | `core` | Adjacency Matrix, Dynamic Programming | — | `verified` |
| `alg-johnson` | **Johnson's Algorithm** | `algorithm` | Advanced | `core` | Bellman-Ford Algorithm, Dijkstra's Algorithm | — | `verified` |
| `alg-spfa` | **Shortest Path Faster Algorithm (SPFA)** | `algorithm` | Advanced | `competitive`, `core` | Bellman-Ford Algorithm, Queue | — | `needs_review` |
| `alg-dp-on-dag` | **Shortest/Longest Path on DAG** | `algorithm` | Intermediate | `core` | Topological Sort, Dynamic Programming | — | `verified` |

### Sorting

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `alg-3way-quicksort` | **3-Way Quicksort** | `algorithm` | Intermediate | `core` | Quicksort | — | `needs_review` |
| `alg-bubble-sort` | **Bubble Sort** | `algorithm` | Beginner | `core` | Static Array | — | `needs_review` |
| `alg-heapsort` | **Heapsort** | `algorithm` | Intermediate | `core` | Binary Heap | — | `verified` |
| `alg-insertion-sort` | **Insertion Sort** | `algorithm` | Beginner | `core` | Static Array | — | `verified` |
| `alg-introsort` | **Introsort** | `algorithm` | Advanced | `core`, `systems` | Heapsort, Insertion Sort, Quicksort | — | `needs_review` |
| `alg-mergesort` | **Mergesort** | `algorithm` | Beginner | `core` | Divide and Conquer | — | `verified` |
| `alg-quicksort` | **Quicksort** | `algorithm` | Intermediate | `core` | Divide and Conquer | — | `verified` |
| `alg-selection-sort` | **Selection Sort** | `algorithm` | Beginner | `core` | Static Array | — | `verified` |
| `alg-shellsort` | **Shellsort** | `algorithm` | Intermediate | `core` | Insertion Sort | — | `verified` |
| `alg-timsort` | **Timsort** | `algorithm` | Advanced | `core`, `systems` | Insertion Sort, Mergesort | — | `verified` |

### String Algorithms

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `alg-aho-corasick` | **Aho-Corasick Algorithm** | `algorithm` | Advanced | `core` | Breadth-First Search (BFS), Knuth-Morris-Pratt (KMP), Trie | — | `verified` |
| `alg-booth` | **Booth's Lexicographically Minimal Rotation** | `algorithm` | Advanced | `competitive`, `core` | Knuth-Morris-Pratt (KMP) | — | `needs_review` |
| `alg-boyer-moore` | **Boyer-Moore String Search** | `algorithm` | Intermediate | `core` | String | — | `verified` |
| `alg-duval` | **Duval's Algorithm (Lyndon Factorization)** | `algorithm` | Advanced | `competitive`, `core` | String | — | `needs_review` |
| `alg-kasai-lcp` | **Kasai's LCP Algorithm** | `algorithm` | Advanced | `competitive`, `theory` | Suffix Array & LCP Array | — | `verified` |
| `alg-kmp` | **Knuth-Morris-Pratt (KMP)** | `algorithm` | Intermediate | `core` | String | — | `verified` |
| `alg-manacher` | **Manacher's Algorithm** | `algorithm` | Advanced | `core` | String | — | `needs_review` |
| `alg-rabin-karp` | **Rabin-Karp Algorithm** | `algorithm` | Intermediate | `core` | Polynomial Rolling Hashing | — | `verified` |
| `alg-sais` | **SA-IS (Induced Sorting Suffix Array)** | `algorithm` | Advanced | `systems`, `theory` | Suffix Array & LCP Array | — | `needs_review` |
| `alg-ukkonen` | **Ukkonen's Suffix Tree Algorithm** | `algorithm` | Advanced | `competitive`, `theory` | Suffix Tree | — | `verified` |
| `alg-z-function` | **Z-Algorithm** | `algorithm` | Intermediate | `core` | String | — | `verified` |

### Tree & Graph Traversals

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `alg-01-bfs` | **0-1 BFS** | `algorithm` | Intermediate | `core` | Breadth-First Search (BFS), Deque | — | `verified` |
| `alg-bidirectional-bfs` | **Bidirectional BFS** | `algorithm` | Intermediate | `core` | Breadth-First Search (BFS) | — | `verified` |
| `alg-bfs` | **Breadth-First Search (BFS)** | `algorithm` | Beginner | `core` | Adjacency List, Queue | — | `verified` |
| `alg-dfs` | **Depth-First Search (DFS)** | `algorithm` | Beginner | `core` | Adjacency List, Stack | — | `verified` |
| `alg-multi-source-bfs` | **Multi-Source BFS** | `algorithm` | Intermediate | `core` | Breadth-First Search (BFS) | — | `verified` |
| `alg-tree-traversals` | **Tree Traversals** | `algorithm` | Beginner | `core` | Binary Tree, Queue, Stack | — | `verified` |

### Tree Algorithms

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `alg-binary-lifting` | **Binary Lifting (LCA)** | `algorithm` | Intermediate | `core` | Depth-First Search (DFS), General (N-ary) Tree, Bit Manipulation | — | `verified` |
| `alg-lca-euler-rmq` | **LCA via Euler Tour & RMQ** | `algorithm` | Advanced | `core` | Sparse Table, Euler Tour Technique (Subtree Flattening) | — | `verified` |
| `alg-tarjan-offline-lca` | **Tarjan's Offline LCA** | `algorithm` | Advanced | `competitive` | Depth-First Search (DFS), Disjoint Set Union (DSU), Offline Query Processing | — | `verified` |

## 3. Problem-Solving Patterns

### Associative Patterns

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `pat-hash-lookup` | **Frequency Counting & Hash Lookup** | `pattern` | Beginner | `core` | Hash Set | — | `verified` |
| `pat-cyclic-sort` | **Index-as-Hash (Cyclic Placement)** | `pattern` | Beginner | `core` | Static Array | — | `needs_review` |

### Divide & Conquer Patterns

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `pat-merge-sort-inversions` | **Divide-and-Conquer Aggregation** | `pattern` | Intermediate | `core` | Mergesort | — | `verified` |

### Dynamic Programming Patterns

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `pat-state-compression-dp` | **Multi-Dimensional State Transition DP** | `pattern` | Intermediate | `core` | Dynamic Programming | — | `verified` |

### Greedy Patterns

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `pat-exchange-argument` | **Sorting + Greedy Exchange** | `pattern` | Intermediate | `core` | Mergesort, Greedy Algorithms | — | `verified` |

### Interval Patterns

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `pat-merge-intervals` | **Interval Merging & Scheduling** | `pattern` | Beginner | `core` | Mergesort | — | `verified` |

### Monotonicity Patterns

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `pat-monotonic-queue` | **Monotonic Queue Pattern** | `pattern` | Intermediate | `core` | Deque, Sliding Window | — | `verified` |
| `pat-monotonic-stack` | **Monotonic Stack Pattern** | `pattern` | Intermediate | `core` | Stack | — | `verified` |

### Precomputation Patterns

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `pat-prefix-sum` | **Prefix Sum & Difference Array** | `pattern` | Beginner | `core` | Matrix (2D Array) | — | `verified` |

### Priority & Selection Patterns

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `pat-k-way-merge` | **K-Way Merge** | `pattern` | Intermediate | `core` | Mergesort, Binary Heap | — | `verified` |
| `pat-top-k` | **Top-K Selection** | `pattern` | Intermediate | `core` | Binary Heap | — | `verified` |
| `pat-two-heaps` | **Two Heaps (Streaming Median)** | `pattern` | Intermediate | `core` | Binary Heap | — | `needs_review` |

### Search Space Patterns

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `pat-binary-search-answer` | **Binary Search on Answer** | `pattern` | Intermediate | `core` | Binary Search | — | `verified` |
| `pat-subset-backtracking` | **Choice Tree (Include / Exclude / Permute)** | `pattern` | Intermediate | `core` | Backtracking | — | `verified` |

### Sequential Traversal Patterns

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `pat-fast-slow-pointers` | **Fast & Slow Pointers** | `pattern` | Beginner | `core` | Singly Linked List | — | `needs_review` |
| `pat-in-place-reversal` | **In-Place Pointer Rewiring** | `pattern` | Beginner | `core` | Singly Linked List | — | `needs_review` |
| `pat-sliding-window` | **Sliding Window** | `pattern` | Beginner | `core` | Hash Table, Two Pointers | — | `verified` |
| `pat-dutch-national-flag` | **Three-Way Partitioning** | `pattern` | Intermediate | `core` | Two Pointers | — | `needs_review` |
| `pat-two-pointers` | **Two Pointers** | `pattern` | Beginner | `core` | Static Array | — | `verified` |

### Tree & Graph Patterns

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `pat-grid-flood-fill` | **Grid Traversal & Flood Fill** | `pattern` | Beginner | `core` | Breadth-First Search (BFS), Depth-First Search (DFS), Matrix (2D Array) | — | `verified` |
| `pat-graph-modeling` | **State-Space Graph Modeling** | `pattern` | Intermediate | `core` | Breadth-First Search (BFS), Dijkstra's Algorithm | — | `verified` |
| `pat-tree-dfs` | **Tree Recursion & Subtree Aggregation** | `pattern` | Beginner | `core` | Depth-First Search (DFS), Tree Traversals | — | `verified` |

## 4. Algorithmic Techniques

### Analysis Techniques

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `tech-amortized-analysis` | **Amortized Analysis** | `technique` | Intermediate | `core`, `theory` | Asymptotic Analysis (Big-O / Ω / Θ) | — | `verified` |
| `tech-asymptotic-analysis` | **Asymptotic Analysis (Big-O / Ω / Θ)** | `technique` | Beginner | `core` | — | — | `verified` |
| `tech-probability-foundations` | **Linearity of Expectation & Tail Bounds** | `technique` | Advanced | `core`, `theory` | Randomized Algorithms | — | `verified` |
| `tech-master-theorem` | **Recurrence Solving (Master Theorem / Akra-Bazzi)** | `technique` | Intermediate | `core`, `theory` | Divide and Conquer, Asymptotic Analysis (Big-O / Ω / Θ) | — | `verified` |

### Combinatorial Techniques

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `tech-combinatorics-basics` | **Combinatorics Basics (Binomial, Lucas & Catalan)** | `technique` | Intermediate | `competitive`, `core` | Modular Arithmetic & Modular Inverse | — | `verified` |
| `tech-inclusion-exclusion` | **Inclusion-Exclusion Principle** | `technique` | Intermediate | `core` | — | — | `verified` |
| `tech-mobius-inversion` | **Möbius Inversion** | `technique` | Advanced | `competitive`, `core` | Linear Sieve (Euler Sieve), Inclusion-Exclusion Principle | — | `needs_review` |

### Data Structure Maintenance

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `tech-data-structure-augmentation` | **Augmenting Data Structures** | `technique` | Intermediate | `core` | Red-Black Tree | — | `verified` |
| `tech-lazy-propagation` | **Lazy Propagation** | `technique` | Intermediate | `core` | Segment Tree | — | `verified` |
| `tech-path-compression` | **Path Compression** | `technique` | Intermediate | `core` | Disjoint Set Union (DSU) | — | `verified` |
| `tech-union-by-rank` | **Union by Rank / Size** | `technique` | Intermediate | `core` | Disjoint Set Union (DSU) | — | `verified` |

### Dynamic Programming Techniques

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `tech-bitmask-dp` | **Bitmask Dynamic Programming** | `technique` | Intermediate | `core` | Dynamic Programming, Bit Manipulation | — | `verified` |
| `tech-digit-dp` | **Digit Dynamic Programming** | `technique` | Intermediate | `core` | Dynamic Programming | — | `verified` |
| `tech-memoization` | **Memoization (Top-Down Caching)** | `technique` | Intermediate | `core` | Dynamic Programming | Rec: Hash Table | `verified` |
| `tech-rolling-array` | **Space Optimization (Rolling Array)** | `technique` | Intermediate | `core` | Tabulation (Bottom-Up Iteration) | — | `needs_review` |
| `tech-tabulation` | **Tabulation (Bottom-Up Iteration)** | `technique` | Intermediate | `core` | Static Array, Dynamic Programming | — | `verified` |

### Geometric & Offline Techniques

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `tech-sweep-line` | **Sweep Line Technique** | `technique` | Intermediate | `core` | Mergesort, Ordered Set ADT | — | `verified` |

### Hashing Techniques

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `tech-string-hashing` | **Polynomial Rolling Hashing** | `technique` | Intermediate | `core` | String, Modular Arithmetic & Modular Inverse | — | `verified` |
| `tech-universal-hashing` | **Universal & Pairwise-Independent Hashing** | `technique` | Advanced | `core` | Hash Table | — | `verified` |

### Low-Level & Representation Techniques

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `tech-bit-manipulation` | **Bit Manipulation** | `technique` | Beginner | `core` | — | — | `verified` |
| `tech-word-level-parallelism` | **Word-Level Parallelism (SWAR)** | `technique` | Advanced | `core`, `systems` | Bit Manipulation | — | `verified` |

### Mathematical Techniques

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `tech-euler-totient` | **Euler's Totient Function (φ)** | `technique` | Intermediate | `competitive`, `core` | Euclidean & Extended Euclidean Algorithm, Sieve of Eratosthenes | — | `verified` |
| `tech-matrix-exponentiation` | **Matrix Exponentiation** | `technique` | Intermediate | `core` | Binary Exponentiation, Matrix (2D Array) | — | `verified` |
| `tech-modular-arithmetic` | **Modular Arithmetic & Modular Inverse** | `technique` | Beginner | `core` | Euclidean & Extended Euclidean Algorithm | — | `verified` |

### Parsing Techniques

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `tech-expression-parsing` | **Expression Parsing (Shunting-Yard)** | `technique` | Intermediate | `core` | Stack | — | `needs_review` |

### Preprocessing Techniques

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `tech-coordinate-compression` | **Coordinate Compression** | `technique` | Intermediate | `core` | Binary Search, Mergesort | — | `verified` |
| `tech-four-russians` | **Method of Four Russians** | `technique` | Advanced | `competitive`, `core` | Sparse Table | — | `needs_review` |

### Query Optimization Techniques

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `tech-offline-processing` | **Offline Query Processing** | `technique` | Intermediate | `core` | Coordinate Compression | — | `verified` |
| `tech-parallel-binary-search` | **Parallel Binary Search** | `technique` | Advanced | `competitive`, `core` | Binary Search on Answer, Offline Query Processing | — | `verified` |
| `tech-sqrt-decomposition` | **Square Root Decomposition** | `technique` | Intermediate | `core` | Static Array | — | `verified` |

### Search Optimization Techniques

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `tech-pruning` | **Pruning & Constraint Propagation** | `technique` | Intermediate | `core` | Backtracking | — | `verified` |

### Systems & Hardware Techniques

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `tech-cache-conscious-layout` | **Cache-Conscious Memory Layout** | `technique` | Advanced | `core`, `systems` | Static Array | — | `verified` |

### Tree Techniques

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `tech-euler-tour` | **Euler Tour Technique (Subtree Flattening)** | `technique` | Intermediate | `core` | Depth-First Search (DFS), General (N-ary) Tree | — | `verified` |
| `tech-rerooting-dp` | **Rerooting Tree DP** | `technique` | Advanced | `core` | Dynamic Programming, Tree Recursion & Subtree Aggregation | — | `verified` |
| `tech-small-to-large` | **Small-to-Large Merging (DSU on Tree)** | `technique` | Advanced | `core` | Depth-First Search (DFS), Union by Rank / Size | — | `verified` |

## 5. Algorithmic Paradigms

### Advanced Design Paradigms

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `par-online` | **Online Algorithms** | `paradigm` | Advanced | `core`, `theory` | Asymptotic Analysis (Big-O / Ω / Θ) | — | `needs_review` |
| `par-randomized` | **Randomized Algorithms** | `paradigm` | Intermediate | `core` | Asymptotic Analysis (Big-O / Ω / Θ) | — | `verified` |

### Complexity Theory

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `cc-p-np-complexity` | **Complexity Classes (P, NP, co-NP, NP-Complete, NP-Hard, PSPACE)** | `complexity_class` | Advanced | `core`, `theory` | Problem Reduction | — | `verified` |
| `thm-cook-levin` | **Cook-Levin Theorem & Classic NP-Complete Reductions** | `theorem` | Advanced | `core`, `theory` | Complexity Classes (P, NP, co-NP, NP-Complete, NP-Hard, PSPACE) | — | `verified` |

### Core Design Paradigms

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `par-divide-and-conquer` | **Divide and Conquer** | `paradigm` | Beginner | `core` | Recursion | — | `verified` |
| `par-dynamic-programming` | **Dynamic Programming** | `paradigm` | Intermediate | `core` | Recursion | — | `verified` |
| `par-greedy` | **Greedy Algorithms** | `paradigm` | Intermediate | `core` | — | — | `verified` |

### Foundational Paradigms

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `par-brute-force` | **Brute Force (Complete Search)** | `paradigm` | Beginner | `core` | — | — | `verified` |
| `par-recursion` | **Recursion** | `paradigm` | Beginner | `core` | — | Rec: Stack | `verified` |

### Hardness-Mitigation Paradigms

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `par-approximation` | **Approximation Algorithms** | `paradigm` | Advanced | `core`, `theory` | Asymptotic Analysis (Big-O / Ω / Θ) | — | `verified` |
| `par-local-search` | **Local Search & Metaheuristics** | `paradigm` | Advanced | `core` | Randomized Algorithms | — | `needs_review` |
| `par-parameterized` | **Parameterized Complexity (FPT)** | `complexity_class` | Advanced | `theory` | Backtracking, Asymptotic Analysis (Big-O / Ω / Θ) | — | `needs_review` |

### Search Paradigms

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `par-backtracking` | **Backtracking** | `paradigm` | Intermediate | `core` | Brute Force (Complete Search), Recursion | — | `verified` |
| `par-branch-and-bound` | **Branch and Bound** | `paradigm` | Advanced | `core` | Pruning & Constraint Propagation | — | `verified` |
| `par-meet-in-the-middle` | **Meet in the Middle** | `paradigm` | Intermediate | `core` | Brute Force (Complete Search) | ANY(Hash Table OR Binary Search) | `verified` |

### Theoretical Paradigms

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `par-reduction` | **Problem Reduction** | `paradigm` | Intermediate | `core`, `theory` | Asymptotic Analysis (Big-O / Ω / Θ) | — | `verified` |

## 6. Advanced Data Structures

### Augmented & Spatial Structures

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `ads-interval-tree` | **Interval Tree** | `data_structure` | Intermediate | `core` | Augmenting Data Structures | — | `verified` |

### Augmented Search Trees

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `ads-order-statistic-tree` | **Order Statistic Tree** | `data_structure` | Intermediate | `core` | Augmenting Data Structures | — | `verified` |

### Balanced & Probabilistic Search Trees

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `ads-scapegoat-tree` | **Scapegoat Tree** | `data_structure` | Advanced | `core` | Binary Search Tree (BST), Amortized Analysis | — | `needs_review` |
| `ads-skip-list` | **Skip List** | `data_structure` | Intermediate | `core` | Singly Linked List, Randomized Algorithms | — | `verified` |
| `ads-splay-tree` | **Splay Tree** | `data_structure` | Advanced | `core` | Binary Search Tree (BST), Amortized Analysis | — | `verified` |
| `ads-treap` | **Treap (Cartesian Randomized BST)** | `data_structure` | Advanced | `core` | Binary Heap, Binary Search Tree (BST), Randomized Algorithms | — | `verified` |

### External-Memory Structures

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `ads-b-tree` | **B-Tree & B+ Tree** | `data_structure` | Intermediate | `core`, `systems` | Binary Search Tree (BST) | — | `verified` |
| `ads-cache-oblivious` | **Cache-Oblivious Data Structures** | `paradigm` | Advanced | `theory`, `systems` | Cache-Conscious Memory Layout | — | `needs_review` |
| `ads-lsm-tree` | **LSM-Tree (Log-Structured Merge-Tree)** | `data_structure` | Advanced | `systems` | B-Tree & B+ Tree, K-Way Merge | — | `verified` |

### Hashing & Associative Structures

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `ads-cuckoo-hashing` | **Cuckoo Hashing** | `data_structure` | Advanced | `core` | Open Addressing Hash Table, Universal & Pairwise-Independent Hashing | — | `needs_review` |

### Integer & Word-RAM Structures

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `ads-fusion-tree` | **Fusion Tree** | `data_structure` | Advanced | `core`, `theory` | B-Tree & B+ Tree, Word-Level Parallelism (SWAR) | — | `verified` |
| `ads-y-fast-trie` | **X-Fast & Y-Fast Trie** | `data_structure` | Advanced | `core` | Binary Trie (Bitwise Trie), Hash Table | — | `verified` |
| `ads-van-emde-boas` | **van Emde Boas Tree (vEB)** | `data_structure` | Advanced | `core`, `theory` | Binary Search Tree (BST), Bit Manipulation | — | `verified` |

### Mergeable Heaps

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `ads-binomial-heap` | **Binomial Heap** | `data_structure` | Advanced | `core` | Binary Heap | — | `verified` |
| `ads-fibonacci-heap` | **Fibonacci Heap** | `data_structure` | Advanced | `core` | Binary Heap, Amortized Analysis | — | `verified` |
| `ads-leftist-heap` | **Leftist & Skew Heap** | `data_structure` | Advanced | `core` | Binary Heap | — | `verified` |
| `ads-pairing-heap` | **Pairing Heap** | `data_structure` | Advanced | `core` | Binary Heap | — | `verified` |

### Persistent & Retroactive Structures

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `ads-persistent-ds` | **Persistent Data Structures (Path Copying / Fat Nodes)** | `data_structure` | Advanced | `core` | Binary Search Tree (BST) | — | `verified` |
| `ads-persistent-segtree` | **Persistent Segment Tree** | `data_structure` | Advanced | `core` | Persistent Data Structures (Path Copying / Fat Nodes), Segment Tree | — | `verified` |

### Probabilistic & Sketch Structures

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `ads-bloom-filter` | **Bloom Filter** | `data_structure` | Intermediate | `core`, `systems` | Bit Array / Bitset, Hash Table | Rec: Universal & Pairwise-Independent Hashing | `needs_review` |
| `ads-count-min-sketch` | **Count-Min Sketch** | `data_structure` | Advanced | `core`, `systems` | Matrix (2D Array), Universal & Pairwise-Independent Hashing | — | `needs_review` |
| `ads-hyperloglog` | **HyperLogLog** | `data_structure` | Advanced | `systems`, `core` | Bit Manipulation, Universal & Pairwise-Independent Hashing | — | `verified` |

### Range Query Structures

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `ads-cartesian-tree` | **Cartesian Tree** | `data_structure` | Advanced | `core` | Binary Tree, Monotonic Stack Pattern | — | `verified` |
| `ads-disjoint-sparse-table` | **Disjoint Sparse Table** | `data_structure` | Advanced | `competitive` | Sparse Table | — | `needs_review` |
| `ads-fenwick-tree` | **Fenwick Tree (Binary Indexed Tree)** | `data_structure` | Intermediate | `core` | Prefix Sum & Difference Array, Bit Manipulation | — | `verified` |
| `ds-merge-sort-tree` | **Merge Sort Tree** | `data_structure` | Advanced | `competitive` | Segment Tree, Mergesort | — | `needs_review` |
| `ads-segment-tree` | **Segment Tree** | `data_structure` | Intermediate | `core` | Binary Tree, Divide and Conquer | — | `verified` |
| `ads-sqrt-tree` | **Sqrt Tree** | `data_structure` | Advanced | `competitive` | Square Root Decomposition | — | `needs_review` |

### Set & Connectivity Structures

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `ads-rollback-dsu` | **DSU with Rollback** | `data_structure` | Advanced | `core` | Stack, Union by Rank / Size | — | `verified` |

### Spatial & Multi-Dimensional Structures

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `ads-quadtree` | **Quadtree / Octree** | `data_structure` | Intermediate | `core` | General (N-ary) Tree | — | `needs_review` |
| `ads-kd-tree` | **k-d Tree** | `data_structure` | Advanced | `core` | Binary Tree | — | `needs_review` |

### String & Prefix Structures

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `ads-radix-tree` | **Radix Tree (Patricia Trie)** | `data_structure` | Advanced | `core` | Trie | — | `verified` |
| `ads-ternary-search-tree` | **Ternary Search Tree (TST)** | `data_structure` | Intermediate | `core` | Binary Search Tree (BST), Trie | — | `needs_review` |

### String Indexing Structures

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `ads-palindromic-tree` | **Palindromic Tree (Eertree)** | `data_structure` | Advanced | `competitive`, `core` | Manacher's Algorithm, Trie | — | `needs_review` |
| `ads-suffix-array` | **Suffix Array & LCP Array** | `data_structure` | Advanced | `core` | Radix Sort, String | — | `verified` |
| `ads-suffix-automaton` | **Suffix Automaton (SAM)** | `data_structure` | Advanced | `competitive`, `core` | String | — | `verified` |
| `ads-suffix-tree` | **Suffix Tree** | `data_structure` | Advanced | `core` | Radix Tree (Patricia Trie), Suffix Array & LCP Array | — | `verified` |

### Succinct & Rank/Select Structures

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `ads-wavelet-tree` | **Wavelet Tree** | `data_structure` | Advanced | `competitive`, `core` | Binary Tree, Bit Array / Bitset | — | `verified` |

## 7. Competitive Programming Concepts

### Advanced Combinatorics

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `cp-burnside` | **Burnside's Lemma / Pólya Enumeration** | `technique` | Advanced | `competitive` | Euclidean & Extended Euclidean Algorithm | — | `needs_review` |

### Advanced Range Query Structures

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `cp-li-chao-tree` | **Li Chao Tree** | `data_structure` | Advanced | `competitive` | Segment Tree | — | `verified` |
| `cp-kth-order-range` | **Range K-th Smallest (Persistent SegTree / Wavelet)** | `pattern` | Advanced | `competitive` | Persistent Segment Tree, Coordinate Compression | — | `verified` |
| `cp-segment-tree-beats` | **Segment Tree Beats** | `data_structure` | Advanced | `competitive` | Lazy Propagation | — | `verified` |

### Algebraic Contest Concepts

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `cp-xor-basis` | **XOR Basis (Linear Basis over GF(2))** | `data_structure` | Advanced | `competitive` | Gaussian Elimination, Bit Manipulation | — | `verified` |

### Combinatorial Game Theory

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `cp-minimax` | **Minimax & Alpha-Beta Pruning** | `algorithm` | Intermediate | `competitive` | Pruning & Constraint Propagation | — | `verified` |
| `cp-sprague-grundy` | **Sprague-Grundy Theorem & Nimbers** | `theorem` | Advanced | `competitive`, `theory` | Dynamic Programming, Bit Manipulation | — | `verified` |

### DP Optimizations

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `cp-alien-trick` | **Aliens Trick (WQS Binary Search)** | `technique` | Advanced | `competitive` | Dynamic Programming, Binary Search on Answer | — | `needs_review` |
| `cp-broken-profile-dp` | **Broken Profile DP (Tiling DP)** | `technique` | Advanced | `competitive` | Bitmask Dynamic Programming | — | `needs_review` |
| `cp-cht` | **Convex Hull Trick (CHT)** | `technique` | Advanced | `competitive` | Deque, Dynamic Programming | — | `verified` |
| `cp-dnc-dp` | **Divide and Conquer DP Optimization** | `technique` | Advanced | `competitive` | Divide and Conquer, Dynamic Programming | — | `verified` |
| `cp-knuth-dp` | **Knuth's DP Optimization** | `technique` | Advanced | `competitive` | Dynamic Programming | — | `verified` |
| `cp-sos-dp` | **SOS DP (Sum Over Subsets)** | `technique` | Advanced | `competitive` | Bitmask Dynamic Programming | — | `verified` |
| `cp-slope-trick` | **Slope Trick** | `technique` | Advanced | `competitive` | Binary Heap, Dynamic Programming | — | `needs_review` |

### Dynamic Graph & Tree Structures

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `cp-euler-tour-tree` | **Euler Tour Tree (ETT)** | `data_structure` | Advanced | `competitive` | Treap (Cartesian Randomized BST), Euler Tour Technique (Subtree Flattening) | — | `verified` |
| `cp-link-cut-tree` | **Link-Cut Tree** | `data_structure` | Advanced | `competitive` | Splay Tree, Heavy-Light Decomposition (HLD) | — | `verified` |
| `cp-dynamic-connectivity` | **Offline Dynamic Connectivity (Segment Tree over Time)** | `technique` | Advanced | `competitive` | DSU with Rollback, Segment Tree, Offline Query Processing | — | `verified` |

### Graph Decompositions

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `cp-block-cut-tree` | **Block-Cut Tree** | `data_structure` | Advanced | `competitive` | Biconnected Components | — | `needs_review` |

### Hardware & Constant-Factor Tricks

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `cp-bitset-dp-opt` | **Bitset Optimization** | `technique` | Advanced | `competitive` | Bit Array / Bitset, Word-Level Parallelism (SWAR) | — | `verified` |

### Offline Query Algorithms

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `cp-cdq-dnc` | **CDQ Divide and Conquer** | `technique` | Advanced | `competitive` | Fenwick Tree (Binary Indexed Tree), Offline Query Processing | — | `needs_review` |
| `cp-mos-algorithm` | **Mo's Algorithm** | `algorithm` | Advanced | `competitive` | Two Pointers, Offline Query Processing, Square Root Decomposition | — | `verified` |

### Specialized Graph Types

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `cp-functional-graph` | **Functional Graphs (Successor Graphs)** | `data_structure` | Intermediate | `core`, `competitive` | Binary Lifting (LCA), Cycle Detection (Floyd / Brent) | — | `verified` |

### Tree Decompositions

| ID | Topic | Type | Difficulty | Tracks | Prerequisites (Direct) | Any-Of / Recommended | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `cp-centroid-decomposition` | **Centroid Decomposition** | `technique` | Advanced | `competitive` | Depth-First Search (DFS) | — | `verified` |
| `cp-hld` | **Heavy-Light Decomposition (HLD)** | `technique` | Advanced | `competitive` | Segment Tree, Depth-First Search (DFS) | — | `verified` |
| `cp-virtual-tree` | **Virtual Tree (Auxiliary Tree)** | `technique` | Advanced | `competitive` | Binary Lifting (LCA), Euler Tour Technique (Subtree Flattening) | — | `verified` |

---

## Cross-Domain Relationship Maps

### Patterns Spanning Data Structures (100% Coverage)

| Pattern | Supporting Data Structures |
| --- | --- |
| **Range K-th Smallest (Persistent SegTree / Wavelet)** | Persistent Segment Tree, Wavelet Tree, Merge Sort Tree |
| **Binary Search on Answer** | Disjoint Set Union (DSU), Dynamic Array, Static Array |
| **Index-as-Hash (Cyclic Placement)** | Static Array, Dynamic Array |
| **Three-Way Partitioning** | Static Array, Dynamic Array |
| **Sorting + Greedy Exchange** | Static Array, Dynamic Array |
| **Fast & Slow Pointers** | Circular Linked List, Singly Linked List, Static Array |
| **State-Space Graph Modeling** | Adjacency List, Binary Heap, Bit Array / Bitset, Queue |
| **Grid Traversal & Flood Fill** | Disjoint Set Union (DSU), Matrix (2D Array), Queue, Stack |
| **Frequency Counting & Hash Lookup** | Hash Set, Hash Table, Static Array, String |
| **In-Place Pointer Rewiring** | Singly Linked List, Doubly Linked List |
| **K-Way Merge** | Binary Heap, Dynamic Array, Singly Linked List |
| **Interval Merging & Scheduling** | Interval Tree, Dynamic Array, Ordered Set ADT, Static Array |
| **Divide-and-Conquer Aggregation** | Static Array, Dynamic Array, Fenwick Tree (Binary Indexed Tree) |
| **Monotonic Queue Pattern** | Deque, Minimum Queue, Minimum Stack, Static Array |
| **Monotonic Stack Pattern** | Cartesian Tree, Dynamic Array, Stack, Static Array |
| **Prefix Sum & Difference Array** | Fenwick Tree (Binary Indexed Tree), Segment Tree, Matrix (2D Array), Static Array |
| **Sliding Window** | Deque, Dynamic Array, Hash Table, Static Array, String |
| **Multi-Dimensional State Transition DP** | Static Array, Matrix (2D Array), Bit Array / Bitset |
| **Choice Tree (Include / Exclude / Permute)** | Dynamic Array, Stack |
| **Top-K Selection** | Binary Heap, Dynamic Array, Hash Table |
| **Tree Recursion & Subtree Aggregation** | Adjacency List, Binary Tree, General (N-ary) Tree |
| **Two Heaps (Streaming Median)** | Order Statistic Tree, Binary Heap |
| **Two Pointers** | Doubly Linked List, Dynamic Array, Singly Linked List, Static Array, String |

### Data Structures Supporting Multiple Patterns

| Data Structure | Supported Patterns |
| --- | --- |
| **Static Array** (14) | Binary Search on Answer, Index-as-Hash (Cyclic Placement), Three-Way Partitioning, Sorting + Greedy Exchange, Fast & Slow Pointers, Frequency Counting & Hash Lookup, Interval Merging & Scheduling, Divide-and-Conquer Aggregation, Monotonic Queue Pattern, Monotonic Stack Pattern, Prefix Sum & Difference Array, Sliding Window, Multi-Dimensional State Transition DP, Two Pointers |
| **Dynamic Array** (12) | Binary Search on Answer, Index-as-Hash (Cyclic Placement), Three-Way Partitioning, Sorting + Greedy Exchange, K-Way Merge, Interval Merging & Scheduling, Divide-and-Conquer Aggregation, Monotonic Stack Pattern, Sliding Window, Choice Tree (Include / Exclude / Permute), Top-K Selection, Two Pointers |
| **Binary Heap** (4) | State-Space Graph Modeling, K-Way Merge, Top-K Selection, Two Heaps (Streaming Median) |
| **Singly Linked List** (4) | Fast & Slow Pointers, In-Place Pointer Rewiring, K-Way Merge, Two Pointers |
| **Hash Table** (3) | Frequency Counting & Hash Lookup, Sliding Window, Top-K Selection |
| **Matrix (2D Array)** (3) | Grid Traversal & Flood Fill, Prefix Sum & Difference Array, Multi-Dimensional State Transition DP |
| **Stack** (3) | Grid Traversal & Flood Fill, Monotonic Stack Pattern, Choice Tree (Include / Exclude / Permute) |
| **String** (3) | Frequency Counting & Hash Lookup, Sliding Window, Two Pointers |
| **Adjacency List** (2) | State-Space Graph Modeling, Tree Recursion & Subtree Aggregation |
| **Bit Array / Bitset** (2) | State-Space Graph Modeling, Multi-Dimensional State Transition DP |
| **Deque** (2) | Monotonic Queue Pattern, Sliding Window |
| **Disjoint Set Union (DSU)** (2) | Binary Search on Answer, Grid Traversal & Flood Fill |
| **Doubly Linked List** (2) | In-Place Pointer Rewiring, Two Pointers |
| **Fenwick Tree (Binary Indexed Tree)** (2) | Divide-and-Conquer Aggregation, Prefix Sum & Difference Array |
| **Queue** (2) | State-Space Graph Modeling, Grid Traversal & Flood Fill |

### Directed Typed Relations Sample (`typedRelations` — D4)

| Source Topic | Relation | Target Topic |
| --- | --- | --- |
| Binary Heap (`ds-binary-heap`) | `implements` | Priority Queue ADT (`adt-priority-queue`) |
| d-ary Heap (`ds-d-ary-heap`) | `implements` | Priority Queue ADT (`adt-priority-queue`) |
| Fibonacci Heap (`ads-fibonacci-heap`) | `implements` | Priority Queue ADT (`adt-priority-queue`) |
| Binomial Heap (`ads-binomial-heap`) | `implements` | Priority Queue ADT (`adt-priority-queue`) |
| Pairing Heap (`ads-pairing-heap`) | `implements` | Priority Queue ADT (`adt-priority-queue`) |
| Leftist & Skew Heap (`ads-leftist-heap`) | `implements` | Priority Queue ADT (`adt-priority-queue`) |
| Hash Table (`ds-hash-table`) | `implements` | Map / Dictionary ADT (`adt-map`) |
| Hash Set (`ds-hash-set`) | `implements` | Set ADT (`adt-set`) |
| Red-Black Tree (`ds-red-black-tree`) | `implements` | Ordered Map ADT (`adt-ordered-map`) |
| Red-Black Tree (`ds-red-black-tree`) | `implements` | Ordered Set ADT (`ds-ordered-set`) |
| AVL Tree (`ds-avl-tree`) | `implements` | Ordered Map ADT (`adt-ordered-map`) |
| AVL Tree (`ds-avl-tree`) | `implements` | Ordered Set ADT (`ds-ordered-set`) |
| Skip List (`ads-skip-list`) | `implements` | Ordered Map ADT (`adt-ordered-map`) |
| Order Statistic Tree (`ads-order-statistic-tree`) | `generalizes` | Ordered Set ADT (`ds-ordered-set`) |
| 2-3-4 Tree (`ds-2-3-4-tree`) | `alternativeTo` | Red-Black Tree (`ds-red-black-tree`) |
| Dinic's Algorithm (`alg-dinic`) | `optimizes` | Edmonds-Karp Algorithm (`alg-edmonds-karp`) |
| Edmonds-Karp Algorithm (`alg-edmonds-karp`) | `implements` | Ford-Fulkerson Method (`alg-ford-fulkerson`) |
| Dinic's Algorithm (`alg-dinic`) | `implements` | Ford-Fulkerson Method (`alg-ford-fulkerson`) |
| Push-Relabel Algorithm (`alg-push-relabel`) | `alternativeTo` | Ford-Fulkerson Method (`alg-ford-fulkerson`) |
| Hopcroft-Karp Algorithm (`alg-hopcroft-karp`) | `optimizes` | Kuhn's Algorithm (Bipartite Matching) (`alg-kuhn`) |
| A* Search (`alg-a-star`) | `optimizes` | Dijkstra's Algorithm (`alg-dijkstra`) |
| Dial's Algorithm (Bucketed Dijkstra) (`alg-dials`) | `optimizes` | Dijkstra's Algorithm (`alg-dijkstra`) |
| 0-1 BFS (`alg-01-bfs`) | `generalizes` | Dial's Algorithm (Bucketed Dijkstra) (`alg-dials`) |
| Kruskal's Algorithm (`alg-kruskal`) | `uses` | Disjoint Set Union (DSU) (`ds-dsu`) |
| Tarjan's Offline LCA (`alg-tarjan-offline-lca`) | `uses` | Disjoint Set Union (DSU) (`ds-dsu`) |
| LCA via Euler Tour & RMQ (`alg-lca-euler-rmq`) | `optimizes` | Binary Lifting (LCA) (`alg-binary-lifting`) |
| Kosaraju's SCC Algorithm (`alg-kosaraju-scc`) | `alternativeTo` | Tarjan's SCC Algorithm (`alg-tarjan-scc`) |
| Linear Sieve (Euler Sieve) (`alg-linear-sieve`) | `optimizes` | Sieve of Eratosthenes (`alg-sieve-eratosthenes`) |
| Disjoint Sparse Table (`ads-disjoint-sparse-table`) | `generalizes` | Sparse Table (`ds-sparse-table`) |
| Sqrt Tree (`ads-sqrt-tree`) | `alternativeTo` | Disjoint Sparse Table (`ads-disjoint-sparse-table`) |
| Li Chao Tree (`cp-li-chao-tree`) | `implements` | Convex Hull Trick (CHT) (`cp-cht`) |
| Dijkstra's Algorithm (`alg-dijkstra`) | `uses` | Greedy Algorithms (`par-greedy`) |
| Floyd-Warshall Algorithm (`alg-floyd-warshall`) | `uses` | Dynamic Programming (`par-dynamic-programming`) |
| Depth-First Search (DFS) (`alg-dfs`) | `contrasts` | Breadth-First Search (BFS) (`alg-bfs`) |
| Memoization (Top-Down Caching) (`tech-memoization`) | `contrasts` | Tabulation (Bottom-Up Iteration) (`tech-tabulation`) |
| Segment Tree (`ads-segment-tree`) | `generalizes` | Fenwick Tree (Binary Indexed Tree) (`ads-fenwick-tree`) |
| Persistent Segment Tree (`ads-persistent-segtree`) | `generalizes` | Segment Tree (`ads-segment-tree`) |
| Segment Tree Beats (`cp-segment-tree-beats`) | `generalizes` | Segment Tree (`ads-segment-tree`) |
| Number Theoretic Transform (NTT) (`alg-ntt`) | `alternativeTo` | Fast Fourier Transform (FFT) (`alg-fft`) |
| B-Tree & B+ Tree (`ads-b-tree`) | `generalizes` | 2-3-4 Tree (`ds-2-3-4-tree`) |
| LSM-Tree (Log-Structured Merge-Tree) (`ads-lsm-tree`) | `alternativeTo` | B-Tree & B+ Tree (`ads-b-tree`) |
| Binary Heap (`ds-binary-heap`) | `supports` | Top-K Selection (`pat-top-k`) |
| Binary Heap (`ds-binary-heap`) | `supports` | K-Way Merge (`pat-k-way-merge`) |
| Deque (`ds-deque`) | `supports` | Monotonic Queue Pattern (`pat-monotonic-queue`) |
| Stack (`ds-stack`) | `supports` | Monotonic Stack Pattern (`pat-monotonic-stack`) |
| Sweep Line Technique (`tech-sweep-line`) | `supports` | Line Segment Intersection (Bentley-Ottmann) (`alg-segment-intersection`) |
| Sweep Line Technique (`tech-sweep-line`) | `supports` | Interval Merging & Scheduling (`pat-merge-intervals`) |

---

_Generated strictly from `master-dsa-taxonomy.json` v1.1.0._
