# 3742. Maximum Path Score in a Grid — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/maximum-path-score-in-a-grid/

---

## Solution: DP over Cells and Cost — O(m * n * min(k, m + n)) time, O(n * min(k, m + n)) space

**Idea:** Every non-zero cell costs exactly 1, so the total cost of a path is at most `m + n - 2` (it has `m + n - 1` cells and the first one is free). Any `k` larger than that is equivalent to `m + n - 2`, so we can cap `k` and keep the cost dimension small (at most 399). Let `dp[i][j][c]` be the maximum score of a path from `(0, 0)` to `(i, j)` with total cost exactly `c`, or `-1` if no such path exists. A cell can be entered from above or from the left, and its own score and cost are added:

`dp[i][j][c] = max(dp[i-1][j][c - cost], dp[i][j-1][c - cost]) + score`, where `score = grid[i][j]` and `cost = 0` for a 0 cell, `1` otherwise.

Only the previous row is needed, so one row `dp[j][c]` is updated in place. Iterating `c` from high to low keeps `dp[j][c - cost]` (the value from the row above) intact while `dp[j - 1][...]` already holds the current row.

**Algorithm:**
1. Set `maxCost = min(k, m + n - 2)`, initialise `dp[j][c] = -1` everywhere and `dp[0][0][0] = 0`.
2. For each cell `(i, j)` except the start, for `c` from `maxCost` down to `0`: if `c < cost` the state is impossible (`-1`); otherwise take the best reachable predecessor value (above and, if `j > 0`, left) and add `score` (staying at `-1` if both are unreachable).
3. The answer is the maximum of `dp[n - 1][c]` over all `c`, or `-1` if every entry is `-1`.

**Complexity:**

| | |
|---|---|
| Time | O(m * n * min(k, m + n)) — at most 200 * 200 * 399 ≈ 16 million transitions |
| Space | O(n * min(k, m + n)) — one row of the DP table |
