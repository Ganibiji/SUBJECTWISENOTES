# Algorithms – Senior / Architect Level Interview Questions

**Questions only | 505 questions | 25 topic sections | 15+ years experience**

## Algorithm Foundations & Complexity

1. What is an algorithm, and what properties define a correct and useful algorithm?
2. How do time complexity and space complexity differ?
3. How do you analyze an algorithm independently of hardware and programming language?
4. What is asymptotic analysis, and how do Big O, Big Omega, and Big Theta differ?
5. How do you determine the complexity of nested loops with dependent bounds?
6. How do you analyze recursive algorithms using recurrence relations?
7. How do the Master Theorem and recursion-tree method help analyze recurrences?
8. What is amortized analysis, and how does it differ from worst-case analysis?
9. How do average-case and expected complexity differ?
10. How do you analyze an algorithm whose input distribution is unknown?
11. How do constant factors affect practical performance despite asymptotic complexity?
12. How do you measure algorithm performance experimentally?
13. How do you compare algorithms with different time and space tradeoffs?
14. What is the difference between polynomial, exponential, and factorial complexity?
15. How do you identify algorithmic bottlenecks in production code?
16. How do algorithmic complexity and system-level performance interact?
17. How do you assess an algorithm for large-scale input sizes?
18. How do you reason about algorithm correctness using invariants?
19. How do preconditions, postconditions, and loop invariants support correctness?
20. How do you evaluate algorithmic tradeoffs for an architect-level design?

## Arrays, Strings & Matrix Algorithms

1. How do you find the maximum and minimum values in an array efficiently?
2. How do you find the second-largest distinct value in an array?
3. How do you rotate an array in place?
4. How do you reverse an array using constant extra space?
5. How do you remove duplicates from a sorted array?
6. How do you merge two sorted arrays?
7. How do you find missing numbers in a range?
8. How do you find duplicate elements efficiently?
9. How do you find the intersection and union of two arrays?
10. How do you solve the two-sum and three-sum problems?
11. How do you find a subarray with a given sum?
12. How do you find the maximum-sum contiguous subarray?
13. How do you find the longest subarray meeting a given condition?
14. How do you partition an array around a pivot?
15. How do you rearrange an array containing only a few distinct values?
16. How do you find the median of two sorted arrays?
17. How do you merge overlapping intervals?
18. How do you find the next permutation of an array?
19. How do you perform matrix rotation in place?
20. How do you traverse a matrix in spiral order?

## Searching Algorithms

1. How does linear search work, and when is it appropriate?
2. How does binary search work, and what preconditions does it require?
3. How do you implement binary search without overflow risks?
4. How do you find the first and last occurrence of a value in a sorted array?
5. How do you find the insertion position of a value?
6. How do you search in a rotated sorted array?
7. How do you find the minimum value in a rotated sorted array?
8. How do you search in a matrix with sorted rows and columns?
9. How do you find a peak element?
10. How do you search for an element in an unbounded or infinite sorted sequence?
11. How do you search for a value in a nearly sorted array?
12. How do you use exponential search?
13. How do interpolation search and binary search differ?
14. How do you find the k-th smallest or largest element without fully sorting?
15. How do you design search for large datasets that cannot fit in memory?
16. How do you optimize search operations for repeated queries?
17. How do you choose between indexed search and scanning?
18. How do you handle search over heterogeneous or composite keys?
19. How do you design search for distributed data?
20. How do you reason about search correctness and edge cases?

## Sorting Algorithms

1. How does bubble sort work, and why is it rarely used in production?
2. How does selection sort work, and what are its tradeoffs?
3. How does insertion sort work, and when can it be effective?
4. How does merge sort work, and what are its time and space characteristics?
5. How does quicksort work, and how do pivot selection strategies affect it?
6. How does heap sort work?
7. How does counting sort work, and when is it appropriate?
8. How does radix sort work?
9. How does bucket sort work?
10. How do stable and unstable sorting algorithms differ?
11. How do in-place and out-of-place sorting algorithms differ?
12. How do you choose a sorting algorithm for a production workload?
13. How do you sort large datasets that exceed available memory?
14. How does external merge sort work?
15. How do hybrid sorting algorithms improve practical performance?
16. How do you avoid worst-case behavior in quicksort?
17. How do you sort records using multiple keys?
18. How do you handle nulls, locale, and custom comparator behavior?
19. How do parallel sorting algorithms work?
20. How do you evaluate sorting performance for partially ordered data?

## Two Pointers, Sliding Window & Prefix Techniques

1. What is the two-pointer technique, and which problems commonly use it?
2. How do you determine when two pointers can replace nested loops?
3. How do you solve a pair-sum problem in a sorted array using two pointers?
4. How do you remove duplicates using a two-pointer approach?
5. How do you partition arrays using two pointers?
6. How do you find a container that holds the maximum water?
7. How does the sliding-window technique work?
8. How do you find the longest substring without repeating characters?
9. How do you find the smallest window containing a required set of characters?
10. How do fixed-size and variable-size sliding windows differ?
11. How do you handle sliding windows with negative values?
12. How do prefix sums simplify range queries?
13. How do you use prefix sums to find subarrays with a target sum?
14. How do difference arrays support efficient range updates?
15. How do prefix and suffix arrays solve product or boundary problems?
16. How do you combine prefix sums with hash maps?
17. How do you identify a problem suitable for sliding windows?
18. How do you maintain window invariants correctly?
19. How do sliding-window algorithms behave when input is streaming?
20. How do you optimize range-query calculations?

## Hashing & Hash-Based Algorithms

1. How does hashing support expected constant-time lookup?
2. How do hash collisions affect algorithm performance?
3. How do chaining and open addressing differ?
4. How do you detect duplicate values using hashing?
5. How do you group strings by anagrams?
6. How do you find the first non-repeating character?
7. How do you solve subarray-sum problems using hash maps?
8. How do you build a frequency map efficiently?
9. How do hash sets improve membership checks?
10. How do you design a hash-based algorithm for large datasets?
11. How do you handle collisions and adversarial inputs?
12. How do you choose a hash function for a domain?
13. How do rolling hashes work?
14. How do you detect repeated substrings using hashing?
15. How do you use hashing to compare sequences?
16. How do Bloom filters differ from exact hash sets?
17. How do you use a Bloom filter to reduce expensive lookups?
18. How do consistent hashing algorithms work?
19. How do rendezvous hashing and consistent hashing differ?
20. How do you evaluate hash-based solutions for memory and correctness?

## Linked List Algorithms

1. How do you reverse a singly linked list iteratively?
2. How do you reverse a linked list recursively?
3. How do you detect a cycle in a linked list?
4. How do you find the start of a linked-list cycle?
5. How do you find the middle node of a linked list?
6. How do you merge two sorted linked lists?
7. How do you remove the N-th node from the end?
8. How do you determine whether a linked list is a palindrome?
9. How do you reverse nodes in groups of K?
10. How do you sort a linked list efficiently?
11. How do you remove duplicates from a linked list?
12. How do you find the intersection point of two linked lists?
13. How do you flatten a multilevel linked list?
14. How do you rotate a linked list?
15. How do you implement a doubly linked-list operation efficiently?
16. How do you clone a linked list with random pointers?
17. How do you implement an LRU cache using a linked list and hash map?
18. How do you handle linked-list memory management in different languages?
19. How do you optimize linked-list traversal patterns?
20. How do you reason about linked-list algorithm correctness?

## Stack & Queue Algorithms

1. How do you implement a stack using arrays or linked lists?
2. How do you implement a queue using two stacks?
3. How do you implement a stack using two queues?
4. How do you evaluate a postfix expression?
5. How do you convert infix expressions to postfix notation?
6. How do you validate balanced parentheses?
7. How do you find the next greater element?
8. How do you find the next smaller element?
9. How do you solve the largest rectangle in a histogram?
10. How do you implement a monotonic stack?
11. How do you implement a monotonic queue?
12. How do you find the sliding-window maximum?
13. How do you design a queue with constant-time minimum retrieval?
14. How do you implement a circular queue?
15. How do you implement a deque?
16. How do you use stacks for iterative tree traversal?
17. How do you use queues for level-order traversal?
18. How do you design a bounded queue for producer-consumer workloads?
19. How do stack and queue algorithms support parsing?
20. How do you evaluate stack and queue performance under load?

## Recursion & Backtracking

1. How do you identify when recursion is suitable for a problem?
2. How do you design and validate a recursive base case?
3. How do you avoid stack overflow in deep recursion?
4. How do recursion and iteration compare in terms of readability and memory?
5. How do you generate all permutations of a sequence?
6. How do you generate all subsets of a set?
7. How do you solve combinations and combination-sum problems?
8. How do you solve the N-Queens problem?
9. How do you solve Sudoku using backtracking?
10. How do you enumerate paths through a maze?
11. How do you generate balanced parentheses?
12. How do you use backtracking to solve constraint-satisfaction problems?
13. How do pruning strategies reduce search space?
14. How do you reason about backtracking complexity?
15. How do you avoid duplicate branches in combinatorial search?
16. How do you use recursion to traverse nested structures?
17. How do you implement recursive algorithms with explicit stacks?
18. How do you memoize recursive solutions?
19. How do you evaluate recursive algorithm memory usage?
20. How do you select recursion versus iterative search?

## Tree Algorithms & Traversals

1. How do you implement preorder, inorder, and postorder traversal?
2. How do you implement tree traversal iteratively?
3. How do you perform breadth-first traversal?
4. How do you calculate the height and depth of a tree?
5. How do you determine whether a binary tree is balanced?
6. How do you calculate the diameter of a binary tree?
7. How do you find the lowest common ancestor?
8. How do you validate a binary search tree?
9. How do you serialize and deserialize a binary tree?
10. How do you reconstruct a tree from traversal sequences?
11. How do you find the maximum path sum in a binary tree?
12. How do you determine whether two trees are identical?
13. How do you determine whether a tree is symmetric?
14. How do you find the k-th smallest value in a BST?
15. How do you implement range queries over a BST?
16. How do you flatten a binary tree into a linked list?
17. How do you handle tree traversal for very large structures?
18. How do you optimize recursive tree algorithms?
19. How do you compare tree traversal approaches?
20. How do you test tree algorithms with edge cases?

## Heap & Priority Queue Algorithms

1. How does a binary heap maintain its invariants?
2. How do you build a heap from an array in linear time?
3. How do you implement heap insertion and deletion?
4. How do min-heaps and max-heaps differ?
5. How do you find the K-th largest element using a heap?
6. How do you merge K sorted lists using a heap?
7. How do you find the top K frequent elements?
8. How do you maintain a running median?
9. How do heaps support scheduling algorithms?
10. How do you implement priority queues with custom priorities?
11. How do you handle ties in priority-queue ordering?
12. How do you compare heaps with balanced trees?
13. How do you use a heap for shortest-path algorithms?
14. How do you optimize heap operations for large datasets?
15. How do you implement lazy deletion in heap-based algorithms?
16. How do you use heaps in streaming data?
17. How do you find the closest K points?
18. How do you use heaps for event-driven simulation?
19. How do you evaluate heap-based sorting?
20. How do you design priority queues for concurrent applications?

## Graph Fundamentals & Traversal

1. How do adjacency lists and adjacency matrices differ?
2. How do you choose a graph representation for a workload?
3. How does breadth-first search work?
4. How does depth-first search work?
5. How do you detect cycles in an undirected graph?
6. How do you detect cycles in a directed graph?
7. How do you determine whether a graph is connected?
8. How do you find connected components?
9. How do you find strongly connected components?
10. How do you topologically sort a directed acyclic graph?
11. How do you determine whether a graph is bipartite?
12. How do you find bridges and articulation points?
13. How do you traverse a graph iteratively?
14. How do you handle graph traversal over large datasets?
15. How do you avoid repeated traversal and visited-state errors?
16. How do you model real-world dependencies as graphs?
17. How do you handle weighted and unweighted graphs?
18. How do you analyze graph algorithm complexity?
19. How do you optimize graph storage for sparse versus dense graphs?
20. How do you test graph algorithms with disconnected and cyclic cases?

## Shortest Path & Minimum Spanning Tree

1. How does Dijkstra's algorithm work, and what constraints apply?
2. Why does Dijkstra's algorithm not support negative edge weights?
3. How does Bellman-Ford detect negative-weight cycles?
4. How does Floyd-Warshall compute all-pairs shortest paths?
5. How do you choose a shortest-path algorithm?
6. How do you optimize Dijkstra using a priority queue?
7. How does A* search work?
8. How do heuristics affect A* correctness and performance?
9. How do you design shortest-path algorithms for grid problems?
10. How do you handle multiple shortest paths?
11. How does Kruskal's algorithm construct a minimum spanning tree?
12. How does Prim's algorithm construct a minimum spanning tree?
13. How do Prim's and Kruskal's algorithms compare?
14. How does Union-Find support minimum spanning tree algorithms?
15. How do you find a minimum spanning forest in a disconnected graph?
16. How do you model transportation or network routing problems?
17. How do you handle changing edge weights in routing problems?
18. How do shortest-path algorithms scale to large graphs?
19. How do you validate shortest-path results?
20. How do you apply graph algorithms to infrastructure and dependency planning?

## Greedy Algorithms

1. What defines a greedy algorithm?
2. How do you prove that a greedy strategy is optimal?
3. How do greedy algorithms differ from dynamic programming?
4. How do you solve interval scheduling with a greedy strategy?
5. How do you solve activity selection?
6. How do you solve fractional knapsack?
7. How does Huffman coding work?
8. How do you design a greedy algorithm for coin change?
9. Why can greedy coin change fail for some denominations?
10. How do you solve job sequencing with deadlines?
11. How do you select tasks to maximize weighted or unweighted objectives?
12. How do you identify greedy-choice properties?
13. How do exchange arguments support greedy proofs?
14. How do you evaluate greedy algorithms when optimality is uncertain?
15. How do greedy strategies support scheduling?
16. How do you handle tie-breaking in greedy algorithms?
17. How do you combine greedy algorithms with sorting?
18. How do you analyze greedy algorithm complexity?
19. How do you test greedy solutions against brute-force small cases?
20. How do you select greedy algorithms for real-world optimization?

## Dynamic Programming

1. What is dynamic programming, and how does it differ from recursion and greedy methods?
2. How do overlapping subproblems and optimal substructure identify DP opportunities?
3. How do you derive a recurrence relation?
4. How do you choose a DP state?
5. How do top-down memoization and bottom-up tabulation differ?
6. How do you optimize DP memory usage?
7. How do you solve the Fibonacci problem using DP?
8. How do you solve the climbing-stairs problem?
9. How do you solve the 0/1 knapsack problem?
10. How do you solve the unbounded knapsack problem?
11. How do you solve coin change for minimum coins or number of ways?
12. How do you solve longest common subsequence?
13. How do you solve longest increasing subsequence?
14. How do you solve edit distance?
15. How do you solve matrix-chain multiplication?
16. How do you solve palindrome partitioning?
17. How do you solve the maximum subarray problem with DP?
18. How do you solve grid path-counting problems?
19. How do you solve interval DP problems?
20. How do you solve DP problems involving multiple state dimensions?
21. How do you reconstruct the solution path from DP tables?
22. How do you reduce a DP solution from two dimensions to one?
23. How do you analyze DP time and space complexity?
24. How do you detect and avoid unnecessary DP states?
25. How do you apply DP to resource allocation and scheduling?

## Bit Manipulation Algorithms

1. How do bitwise AND, OR, XOR, NOT, and shifts work?
2. How do you test whether a bit is set?
3. How do you set, clear, and toggle a bit?
4. How do you count set bits efficiently?
5. How do you determine whether a number is a power of two?
6. How do you isolate the lowest set bit?
7. How do you use XOR to find a unique element?
8. How do you swap values using bit operations, and why might that be undesirable?
9. How do bit masks represent subsets?
10. How do you enumerate submasks of a bit mask?
11. How do you implement bitset-based operations?
12. How do bit manipulation techniques optimize membership checks?
13. How do you handle signed integers and bit shifts safely?
14. How do you use bit operations in permissions and flags?
15. How do you solve parity and parity-check problems?
16. How do you use bit masks in dynamic programming?
17. How do you compare bit manipulation with conventional logic?
18. How do you implement bitwise algorithms portably?
19. How do you use bit operations for compact data representation?
20. How do you test bit manipulation algorithms?

## String Algorithms

1. How do you compare strings efficiently?
2. How do you implement substring search naively?
3. How does the Knuth-Morris-Pratt algorithm work?
4. How does the Rabin-Karp algorithm work?
5. How does the Boyer-Moore algorithm work?
6. How do you build a prefix function or failure table?
7. How do you find the longest common prefix?
8. How do you find the longest palindromic substring?
9. How do you find all palindromic substrings efficiently?
10. How does Manacher's algorithm work?
11. How do you find repeated substrings?
12. How do suffix arrays and suffix trees differ?
13. How do you build and use a suffix array?
14. How do you use a trie for prefix search?
15. How do you implement wildcard matching?
16. How do you implement regular-expression matching with DP?
17. How do you perform string matching over streaming input?
18. How do Unicode normalization and encoding affect string algorithms?
19. How do you compare string algorithms for large text?
20. How do you optimize text search and indexing?

## Number Theory & Mathematical Algorithms

1. How do you implement Euclid's algorithm for greatest common divisor?
2. How does the extended Euclidean algorithm work?
3. How do you calculate least common multiple safely?
4. How do you implement fast exponentiation?
5. How do you compute modular exponentiation?
6. How do you detect prime numbers efficiently?
7. How does the Sieve of Eratosthenes work?
8. How do you factorize an integer?
9. How do you handle integer overflow in mathematical algorithms?
10. How do you solve modular arithmetic problems?
11. How do you use binary exponentiation for matrix powers?
12. How do you calculate combinations efficiently?
13. How do you compute factorials and avoid overflow?
14. How do you solve divisibility and remainder problems?
15. How do you generate permutations and combinations?
16. How do you analyze number-theory algorithm complexity?
17. How do you implement random number generation correctly?
18. How do cryptographic algorithms differ from ordinary number-theory algorithms?
19. How do you use mathematical algorithms for data validation?
20. How do you test numerical algorithms for precision and boundary cases?

## Concurrency & Parallel Algorithms

1. How do concurrency and parallelism differ?
2. How do you identify algorithms that can be parallelized?
3. How do you divide work using parallel decomposition?
4. How do fork-join algorithms work?
5. How do parallel map and reduce operations work?
6. How do you parallelize sorting?
7. How do you parallelize search?
8. How do you design parallel graph traversal?
9. How do synchronization overhead and contention affect performance?
10. How do race conditions impact algorithm correctness?
11. How do atomic operations support concurrent algorithms?
12. How do lock-free and wait-free algorithms differ?
13. How do you analyze false sharing?
14. How do you handle concurrent updates to shared data?
15. How do you avoid deadlock in parallel algorithms?
16. How do you evaluate scalability and speedup?
17. How do Amdahl's and Gustafson's laws inform parallelization?
18. How do you handle load imbalance in parallel workloads?
19. How do you design algorithms for multicore and distributed execution?
20. How do you test concurrent algorithms for correctness?

## Distributed & Streaming Algorithms

1. How do distributed algorithms differ from single-node algorithms?
2. How do you design an algorithm that processes data across partitions?
3. How do you use MapReduce for large-scale computation?
4. How do you implement distributed aggregation?
5. How do you handle partial failures in distributed algorithms?
6. How do you design algorithms with idempotent processing?
7. How do you manage duplicate messages and event processing?
8. How do distributed consensus algorithms address coordination?
9. How do you distinguish consensus, leader election, and distributed locking?
10. How do you design a distributed counting algorithm?
11. How do you use approximate algorithms for large datasets?
12. How do Count-Min Sketch and Bloom filters work?
13. How do HyperLogLog-style algorithms estimate cardinality?
14. How do reservoir sampling algorithms work?
15. How do streaming algorithms maintain bounded memory?
16. How do you compute moving averages over streams?
17. How do you handle out-of-order events in streaming algorithms?
18. How do you design distributed rate-limiting algorithms?
19. How do you evaluate accuracy, memory, and throughput tradeoffs?
20. How do you apply streaming algorithms to telemetry and monitoring?

## Cache, Scheduling & Optimization Algorithms

1. How do LRU, LFU, FIFO, and random cache eviction policies differ?
2. How do you implement an LRU cache?
3. How do you implement an LFU cache?
4. How do you design cache eviction for variable-sized entries?
5. How do you choose cache admission and eviction policies?
6. How do cache replacement algorithms affect hit ratio and latency?
7. How do you implement a token-bucket rate limiter?
8. How do leaky-bucket and token-bucket algorithms differ?
9. How do fixed-window and sliding-window rate limiting differ?
10. How do you design fair scheduling algorithms?
11. How do round-robin and weighted round-robin scheduling differ?
12. How do priority scheduling and starvation interact?
13. How do you schedule tasks with dependencies?
14. How do you solve resource allocation using optimization algorithms?
15. How do you design load-balancing algorithms?
16. How do least-connections and weighted load balancing differ?
17. How do consistent-hashing-based routing algorithms work?
18. How do you optimize a cache or scheduling algorithm using production data?
19. How do you evaluate algorithmic fairness and starvation?
20. How do you select algorithms for latency-sensitive systems?

## Advanced Algorithms & Computational Complexity

1. What is the difference between P, NP, NP-hard, and NP-complete?
2. What is a reduction, and how is it used to establish computational difficulty?
3. How do you recognize NP-complete problems?
4. How do approximation algorithms work?
5. How do approximation ratios measure solution quality?
6. How do randomized algorithms differ from deterministic algorithms?
7. How do Monte Carlo and Las Vegas algorithms differ?
8. How do randomized algorithms improve expected performance?
9. How do branch-and-bound algorithms work?
10. How do you use pruning in optimization search?
11. How do local search and simulated annealing work?
12. How do genetic algorithms differ from exact algorithms?
13. How do you choose an approximation strategy for an intractable problem?
14. How do you design algorithms for constrained optimization?
15. How do you evaluate the quality of heuristic solutions?
16. How do you compare exact, heuristic, and approximation methods?
17. How do you use algorithmic complexity to guide architectural decisions?
18. How do you assess computational feasibility before implementation?
19. How do you handle algorithmic problems with competing objectives?
20. How do you communicate complexity and tradeoffs to stakeholders?

## Algorithms in Java & Implementation

1. How do you implement algorithms using Java collections effectively?
2. How do Java arrays, ArrayList, LinkedList, HashMap, and TreeMap affect algorithm choices?
3. How do comparator contracts affect sorting and ordered structures?
4. How do you implement generic algorithms in Java?
5. How do primitive boxing and unboxing affect algorithm performance?
6. How do you avoid unnecessary object allocation in algorithms?
7. How do Streams compare with loops for algorithm-heavy code?
8. How do recursion depth and JVM stack limits affect Java algorithms?
9. How do you use PriorityQueue for heap-based algorithms?
10. How do you implement custom graph structures in Java?
11. How do you design immutable data structures for algorithmic use?
12. How do Java concurrency primitives affect concurrent algorithms?
13. How do you benchmark algorithms using JMH?
14. How do you avoid misleading benchmark results?
15. How do garbage collection and allocation patterns affect algorithm performance?
16. How do you implement algorithms safely with large integer values?
17. How do you design algorithm APIs for reusable libraries?
18. How do you test Java algorithm implementations?
19. How do you use property-based testing for algorithms?
20. How do you review algorithm implementations for production readiness?

## Algorithm Testing, Debugging & Engineering

1. How do you create test cases for algorithm correctness?
2. How do boundary-value and adversarial inputs reveal defects?
3. How do you use brute-force implementations as correctness oracles?
4. How do you use property-based testing for algorithm validation?
5. How do you use fuzzing to test algorithm implementations?
6. How do you validate algorithm invariants during debugging?
7. How do you detect overflow, precision, and indexing errors?
8. How do you test performance and memory usage?
9. How do you detect regressions in algorithm performance?
10. How do you build reproducible algorithm benchmarks?
11. How do you test algorithms against randomized input?
12. How do you compare alternative implementations?
13. How do you assess worst-case input behavior?
14. How do you prevent algorithmic denial-of-service vulnerabilities?
15. How do you review algorithms for production complexity risks?
16. How do you instrument algorithms without distorting performance?
17. How do you design robust handling for invalid input?
18. How do you document algorithm assumptions and constraints?
19. How do you choose meaningful performance thresholds?
20. How do you maintain algorithm implementations over time?

## Architect-Level Algorithm Scenarios

1. How would you design an algorithm to find the top 100 items in a dataset containing billions of records?
2. How would you calculate unique users from a high-volume event stream with bounded memory?
3. How would you design a real-time rate limiter for distributed services?
4. How would you detect duplicate events across a distributed event-processing system?
5. How would you efficiently merge data from thousands of sorted files?
6. How would you design a search algorithm for a large catalog with latency constraints?
7. How would you find shortest routes in a large, frequently changing graph?
8. How would you process dependency graphs and detect cycles at scale?
9. How would you schedule millions of tasks with priorities and dependencies?
10. How would you design a memory-efficient algorithm for log analysis?
11. How would you find anomalies in a high-volume stream without retaining all data?
12. How would you optimize an algorithm that has become a CPU bottleneck in production?
13. How would you handle an algorithm whose input size grows by an order of magnitude?
14. How would you choose between exact and approximate computation for analytics?
15. How would you design a cache algorithm for a workload with highly skewed access patterns?
16. How would you compute aggregates across partitioned data while minimizing network transfer?
17. How would you design a scalable algorithm for matching entities across datasets?
18. How would you evaluate algorithmic alternatives for a latency-critical API?
19. How would you assess and mitigate algorithmic complexity attacks?
20. How would you explain algorithm selection, complexity, and tradeoffs during an architecture review?

