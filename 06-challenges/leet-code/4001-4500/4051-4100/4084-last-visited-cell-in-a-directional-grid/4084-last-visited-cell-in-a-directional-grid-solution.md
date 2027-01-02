# 4084. Last Visited Cell in a Directional Grid — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/last-visited-cell-in-a-directional-grid/

---

## Solution: Direct Simulation with a Visited Matrix — O(m * n) time, O(m * n) space

**Idea:** The path is fully determined by the characters, so simply simulate it. Each cell is entered at most once (entering a visited cell ends the process), so the walk has at most `m * n` steps.

**Algorithm:**
1. Create an `m x n` boolean matrix `seen` and mark `(0, 0)` as visited; set the current position `(r, c) = (0, 0)`.
2. Read the direction in `grid[r][c]` and compute the target cell `(nr, nc)`.
3. If `(nr, nc)` is outside the grid or `seen[nr][nc]` is already set, stop and return `[r, c]`.
4. Otherwise move to `(nr, nc)`, mark it as visited and repeat from step 2.

**Complexity:**

| | |
|---|---|
| Time | O(m * n) — every cell is entered at most once, each step is O(1) |
| Space | O(m * n) — the visited matrix |
