# 4052. Cyclically Shift Rows and Columns — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/cyclically-shift-rows-and-columns/

---

## Solution: Direct Simulation — O(n²) time, O(n²) space

**Idea:** The statement gives the exact destination of every element, so the shifts can be applied literally. Rows are shifted first into a fresh grid, then columns of that grid are shifted into a second fresh grid. Writing into a new grid avoids overwriting values that have not been moved yet.

**Algorithm:**
1. Create `shiftedRows`. For every cell `(i, j)` put `grid[i][j]` at `shiftedRows[i][(j - rowShift[i] + n) % n]`.
2. Create `result`. For every cell `(i, j)` put `shiftedRows[i][j]` at `result[(i - colShift[j] + n) % n][j]`.
3. Return `result`.

**Complexity:**

| | |
|---|---|
| Time | O(n²) — every cell is moved twice |
| Space | O(n²) — the two intermediate grids |
