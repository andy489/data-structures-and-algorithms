# 4015. Weighted Sum of a Tree — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/weighted-sum-of-a-tree/

---

## Solution: Iterative BFS by Levels — O(n) time, O(n) space

**Idea:** The weight of a node is `nums[i] * (h - d + 1)`, so it depends on the node's depth `d` and the height `h`. Notice that `h - d + 1` is the number of levels from the node's level to the deepest level, inclusive. Hence if `levelSum[d]` is the sum of `nums` over all nodes at depth `d`, the answer is `sum over d of levelSum[d] * (h - d + 1)`. A breadth-first search from the root visits the nodes level by level, so the depths and the height come out of a single traversal. Because `parent[i]` may be larger than `i`, a parent array cannot be processed in index order; instead the children lists are built first. BFS (not recursion) avoids stack overflow on a chain of `10^5` nodes.

**Algorithm:**
1. Build children adjacency lists (head/next arrays) from `parent`.
2. BFS from node `0`, processing one level at a time; for level `d = 1, 2, ...` record `levelSum[d]` as the sum of `nums` of the nodes in the level.
3. The number of levels is the height `h`.
4. Return the sum of `levelSum[d] * (h - d + 1)` over all levels, using 64-bit arithmetic (the answer can reach about `5 * 10^15`).

For `parent = [-1,0,0,0,2,2]`, `nums = [5,2,3,1,4,6]`: level sums are `5, 6, 10`, `h = 3`, so the answer is `5*3 + 6*2 + 10*1 = 37`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — every node is enqueued and dequeued once |
| Space | O(n) — adjacency lists, the BFS queue and the per-level sums |
