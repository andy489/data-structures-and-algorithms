# 4137. Sort Array Using Prefix Reversals II — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/sort-array-using-prefix-reversals-ii/

---

## Solution: Dijkstra over Permutation States — O(n! · n · P · log(n! · P)) time, O(n!) space

**Idea:** Since `n <= 8`, there are at most `8! = 40320` distinct permutations. Treat every permutation as a node of a graph; each of the `P = pre.length` operations is a directed edge from a permutation to the permutation obtained by reversing its first `pre[i]` elements, with weight `cost[i]`. All weights are positive, so the cheapest way to reach the sorted permutation `[0, 1, ..., n - 1]` from `nums` is found with Dijkstra's algorithm. If the sorted state is never reached, the answer is `-1`.

**Algorithm:**
1. Encode a permutation as an integer using 3 bits per position (`n <= 8`, so at most 24 bits); this is the key of the distance map.
2. Push `(0, encode(nums))` into a min-heap and store `distByState[start] = 0`.
3. Pop the cheapest `(d, state)`. Skip it if `d` is larger than the recorded distance. If `state` is the encoding of the sorted array, return `d`.
4. Decode `state`; for each operation `i`, reverse its first `pre[i]` elements, encode the result, and if `d + cost[i]` improves `distByState` for the new state, record it and push it into the heap.
5. If the heap empties without reaching the sorted state, return `-1`.

**Complexity:**

| | |
|---|---|
| Time | O(n! · P · (n + log(n! · P))) — each of the at most `n!` states is expanded once with `P <= n` operations, each costing O(n) to apply plus a heap operation |
| Space | O(n! · P) — distance map and heap |
