# 1866. Number of Ways to Rearrange Sticks With K Sticks Visible — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/number-of-ways-to-rearrange-sticks-with-k-sticks-visible/

---

## Solution: Unsigned Stirling Numbers of the First Kind (Bottom-Up DP) — O(n·k) time, O(n·k) space

**Idea:** Define `dp[i][j]` as the number of ways to arrange `i` sticks such that exactly `j` are visible from the left. This is precisely the unsigned Stirling number of the first kind `c(i, j)`. When inserting stick of length `1` into arrangements of sticks `{2, …, i}` (relabeled `1..i-1`):

- If stick 1 goes to position 1 (leftmost), it is visible → `dp[i-1][j-1]` ways.
- If stick 1 goes to any other of the `i-1` positions, it is NOT visible (every other stick is longer) → `(i-1) * dp[i-1][j]` ways.

This yields the recurrence `dp[i][j] = dp[i-1][j-1] + (i-1) * dp[i-1][j]`.

**Algorithm:**
1. Allocate a `(n+1) × (k+1)` table `dp` initialized to 0.
2. Set `dp[0][0] = 1` (empty arrangement has 0 visible sticks — one way).
3. For each `i` from `1` to `n`, for each `j` from `1` to `min(i, k)`, apply the recurrence modulo `10^9 + 7`.
4. Return `dp[n][k]`.

**Complexity:**

| | |
|---|---|
| Time | O(n·k) — filling an n×k DP table |
| Space | O(n·k) — the DP table |
