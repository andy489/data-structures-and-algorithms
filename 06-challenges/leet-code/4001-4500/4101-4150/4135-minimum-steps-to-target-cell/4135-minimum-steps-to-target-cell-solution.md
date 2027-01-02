# 4135. Minimum Steps to Target Cell — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/minimum-steps-to-target-cell/

---

## Solution: Multi-Source BFS from All Entrances — O(m · n) time, O(m · n) space

**Idea:** Every step costs exactly 1, so this is an unweighted shortest-path problem. Every entrance cell can be reached from outside in 1 step, so all entrance cells are BFS sources with distance 1. Since a shared side is open in both cells or in neither, it is enough to look at the mask of the current cell to decide which neighbours are reachable.

**Algorithm:**
1. Create `dist` of size `m · n` filled with `-1`.
2. For each boundary cell, check whether it has an open direction pointing outside the grid: Up at row `0` (bit `1`), Right at column `n - 1` (bit `2`), Down at row `m - 1` (bit `4`), Left at column `0` (bit `8`). If so, set `dist = 1` and push it into the queue.
3. Run BFS: pop a cell, and for each of its open directions whose neighbour lies inside the grid and is unvisited, set `dist = dist + 1` and push it.
4. Return `dist` of the target cell (`-1` if it was never reached).

**Complexity:**

| | |
|---|---|
| Time | O(m · n) — each cell is enqueued once and examines 4 directions |
| Space | O(m · n) — distance array and the queue |
