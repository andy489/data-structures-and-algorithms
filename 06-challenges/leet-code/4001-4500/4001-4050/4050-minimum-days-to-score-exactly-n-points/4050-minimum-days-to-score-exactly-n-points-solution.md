# 4050. Minimum Days to Score Exactly N Points — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/minimum-days-to-score-exactly-n-points/

---

## Solution: Unbounded Knapsack over Triangular Numbers — O(n·√n) time, O(n) space

**Idea:** The whole schedule is a sequence of streaks separated by single skip days (skipping more than one day in a row, or skipping at the end, is never useful). A streak of `k` earning days scores `1 + 2 + ... + k = k(k+1)/2` points (the `k`-th triangular number) and takes `k` days. So we must write `n` as a sum of triangular numbers, and the number of days is the sum of the streak lengths plus one skip between each pair of consecutive streaks, i.e. `(number of streaks) - 1`.

Charge every streak `k + 1` days (its `k` earning days plus one skip after it) and subtract the one skip that is not needed after the last streak. Then this is an unbounded knapsack: `dp[s]` is the minimum charged days to score exactly `s`, with `dp[0] = 0` and

`dp[s] = min over k with k(k+1)/2 <= s of dp[s - k(k+1)/2] + k + 1`.

The answer is `dp[n] - 1`.

**Algorithm:**
1. Set `dp[0] = 0` and every other entry to infinity.
2. For `s` from `1` to `n`, for every `k >= 1` with `k(k+1)/2 <= s`, relax `dp[s]` with `dp[s - k(k+1)/2] + k + 1`.
3. Return `dp[n] - 1`.

For `n = 9`: `dp[9] = 7`, using streaks of length 3 (6 points, cost 4) and length 2 (3 points, cost 3) gives `7`, so the answer is `7 - 1 = 6`. For `n = 2`: two streaks of length 1 cost `2 + 2 = 4`, so the answer is `3`.

**Complexity:**

| | |
|---|---|
| Time | O(n·√n) — for each `s` there are about `√(2s)` streak lengths to try (about 3·10^7 steps for `n = 10^5`) |
| Space | O(n) — the `dp` array |
