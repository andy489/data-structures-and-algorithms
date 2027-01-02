# 3710. Maximum Partition Factor — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/maximum-partition-factor/

---

## Solution: Binary Search on the Answer + Bipartite Check — O(n^2 log D) time, O(n) space

**Idea:** The partition factor of a split is at least `d` exactly when every pair of points at distance `< d` is placed in **different** groups. Build the graph `G_d` whose edges join the pairs with distance `< d`; a split with factor `>= d` exists iff `G_d` is **bipartite** (2-colour it, with colour classes as the two groups). Increasing `d` only adds edges, so "`G_d` is bipartite" is monotone, and we can binary search the largest `d` for which it holds. `d = 0` is always feasible (no edges). For `n >= 3` the largest feasible `d` is a real factor: some group has at least two points, and every same-group pair has distance `>= d`, while for `d + 1` no split works, so the best factor is exactly `d`. For `n = 2` the answer is `0` by definition.

**Algorithm:**
1. If `n == 2`, return `0`.
2. Binary search `d` in `[0, 4 * 10^8]` (the largest possible Manhattan distance is `4 * 10^8`). Find the largest `d` such that `G_d` is bipartite.
3. The test for a given `d` colours the graph with BFS without storing it: for a popped point `u`, scan all points `v`; if `dist(u, v) < d`, then `v` must get the opposite colour of `u`. If `v` is uncoloured, colour it and enqueue it; if it has the same colour as `u`, the graph is not bipartite.
4. Return the largest feasible `d`.

For `points = [[0,0],[0,1],[10,0]]`: with `d = 11` the edges are `(0,1)` (distance 1) and `(0,2)` (distance 10), a path, which is bipartite; with `d = 12` the edge `(1,2)` (distance 11) is added, giving a triangle. So the answer is `11`.

**Complexity:**

| | |
|---|---|
| Time | O(n^2 log D) — `log D ≈ 29` binary search steps, each an O(n^2) BFS over implicit edges (`D = 4 * 10^8`) |
| Space | O(n) — colour array and BFS queue |
