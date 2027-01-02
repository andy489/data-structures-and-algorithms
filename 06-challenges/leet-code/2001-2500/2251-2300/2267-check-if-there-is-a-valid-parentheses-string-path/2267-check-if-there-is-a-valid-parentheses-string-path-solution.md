# 2267. Check if There Is a Valid Parentheses String Path — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/check-if-there-is-a-valid-parentheses-string-path/

---

## Solution: DP over Cells and Balance (Rolling Row) — O(m · n · (m + n)) time, O(n · (m + n)) space

**Idea:** A string is a valid parentheses string exactly when its running balance (`+1` for `(`, `-1` for `)`) never drops below `0` and ends at `0`. Every path has the same length `m + n - 1`, so the balance at a cell is the only information needed to continue. Track, for each cell, the set of balances that some path from `(0, 0)` can have after taking that cell. The balance never exceeds `m + n`, so the set fits in a boolean array of that size. Only the previous row is needed to compute the current one.

**Algorithm:**
1. Let `L = m + n`. Keep `dp[j][b]` (boolean, for the current row) meaning some path reaches column `j` of the row with balance `b`.
2. For cell `(i, j)`, the incoming balances are `{0}` at `(0, 0)`, otherwise the union of `dp[j]` (from above, old row value) and `dp[j-1]` (from the left, already updated for this row).
3. Each incoming balance `b` moves to `b + 1` for `'('` or `b - 1` for `')'`; discard results below `0` or above `L`. Store the result as the new `dp[j]`.
4. The answer is `dp[n-1][0]` after the last row, i.e. the bottom-right cell can end with balance `0`. If the path length `m + n - 1` is odd this is automatically unreachable.

**Complexity:**

| | |
|---|---|
| Time | O(m · n · (m + n)) — each of the `m · n` cells processes up to `m + n + 1` balances |
| Space | O(n · (m + n)) — one row of balance sets |
