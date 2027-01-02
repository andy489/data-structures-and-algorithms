# 2290. Minimum Obstacle Removal to Reach Corner — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/minimum-obstacle-removal-to-reach-corner/

---

## Solution: 0-1 BFS — O(m * n) time, O(m * n) space

**Idea:** Model the grid as a graph where moving into a cell costs `grid[r][c]`: `0` for an empty cell and `1` for an obstacle that we must remove. The answer is the cheapest path from `(0, 0)` to `(m - 1, n - 1)`. All edge weights are `0` or `1`, so Dijkstra's heap is unnecessary: a deque-based 0-1 BFS is enough. A zero-cost move pushes the neighbour to the **front** of the deque and a one-cost move pushes it to the **back**, which keeps the deque ordered by distance.

**Algorithm:**
1. Flatten cells to indices `r * n + c`. Set `dist` to infinity everywhere except `dist[0] = 0` and push `0` into the deque.
2. Pop a cell from the front. For each of the 4 neighbours `nb`, let `nd = dist[cell] + grid[nb]`.
3. If `nd < dist[nb]`, update `dist[nb] = nd`; push `nb` to the front if `grid[nb] == 0`, otherwise to the back.
4. The answer is `dist[m * n - 1]`.

**Complexity:**

| | |
|---|---|
| Time | O(m * n) — each cell is relaxed a constant number of times (its distance can only improve a bounded number of times in 0-1 BFS) and has 4 neighbours |
| Space | O(m * n) — the `dist` array and the deque |
