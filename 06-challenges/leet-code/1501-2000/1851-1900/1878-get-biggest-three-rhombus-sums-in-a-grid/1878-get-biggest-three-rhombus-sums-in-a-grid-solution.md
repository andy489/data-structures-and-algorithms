# 1878. Get Biggest Three Rhombus Sums in a Grid — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/get-biggest-three-rhombus-sums-in-a-grid/

---

## Solution: Diagonal Prefix Sums — O(m·n·min(m,n)) time, O(m·n) space

**Idea:** A rhombus of radius `r` centered at `(i, j)` has four arms, each running along a diagonal. By precomputing prefix sums along the two diagonal directions (down-right `dr` and down-left `dl`), the sum of any contiguous diagonal segment can be evaluated in O(1). The full border sum is the sum of four such segments minus the four corner cells (each corner falls on two arms and would be double-counted).

**Algorithm:**
1. Build two (m+2)×(n+2) prefix arrays using 1-based indexing:
   - `dr[i][j] = dr[i-1][j-1] + grid[i-1][j-1]` (down-right diagonal)
   - `dl[i][j] = dl[i-1][j+1] + grid[i-1][j-1]` (down-left diagonal)
2. Iterate every cell `(i, j)` as a candidate center:
   - Radius 0 contributes `grid[i-1][j-1]` as a trivial rhombus sum.
   - For each radius `r = 1, 2, …` (while all four vertices stay in bounds):
     - Compute the four arm sums using prefix differences:
       - top-right: `dr[i][j+r] - dr[i-r-1][j-1]`
       - bottom-right: `dl[i+r][j] - dl[i-1][j+r+1]`
       - bottom-left: `dr[i+r][j] - dr[i-1][j-r-1]`
       - top-left: `dl[i][j-r] - dl[i-r-1][j+1]`
     - Subtract the four corner values (each counted twice) to get the border sum.
     - Collect all border sums in a set to track distinct values.
3. Return the top 3 values from the set in descending order.

**Complexity:**

| | |
|---|---|
| Time | O(m·n·min(m,n)) — for each of the m·n cells we try up to min(m,n) radii, each in O(1) |
| Space | O(m·n) — two diagonal prefix arrays of size (m+2)×(n+2) |
