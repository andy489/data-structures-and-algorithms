# 1895. Largest Magic Square — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/largest-magic-square/

---

## Solution: Prefix Sums — O(m·n·min(m,n)) time, O(m·n) space

**Idea:** Precompute row and column prefix sums so that the sum of any contiguous subarray in a row or column can be queried in O(1). Then try every possible `k x k` subgrid from largest to smallest. For each candidate, check that all k row sums, all k column sums, and both diagonal sums equal the same target value.

**Algorithm:**
1. Build `rowPre[i][j+1] = rowPre[i][j] + grid[i][j]` for each row i.
2. Build `colPre[i+1][j] = colPre[i][j] + grid[i][j]` for each column j.
3. Iterate k from `min(m, n)` down to 2; break early when `k <= best`.
4. For each top-left corner `(r, c)` of a `k x k` square:
   - Set target = sum of first row using rowPre.
   - Verify every row sum == target using rowPre.
   - Verify every column sum == target using colPre.
   - Verify main diagonal sum == target by iterating d in [0, k).
   - Verify anti-diagonal sum == target by iterating d in [0, k).
5. Return the best k found (minimum 1).

**Complexity:**

| | |
|---|---|
| Time | O(m·n·min(m,n)) — for each of O(m·n) top-left corners and O(min(m,n)) sizes, checking takes O(k) for the diagonals and O(k) for rows/cols via prefix sums |
| Space | O(m·n) — for the two prefix sum arrays |
