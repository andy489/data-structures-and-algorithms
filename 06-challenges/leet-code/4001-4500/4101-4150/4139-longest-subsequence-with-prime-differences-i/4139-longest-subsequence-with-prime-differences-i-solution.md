# 4139. Longest Subsequence With Prime Differences I — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/longest-subsequence-with-prime-differences-i/

---

## Solution: DP over Prime Index Gaps — O(n²) time, O(n) space

**Idea:** The values in `nums` are irrelevant; only the positions matter. Let `dp[j]` be the length of the longest good subsequence that ends at index `j`. The previous chosen index `i` must satisfy `j - i` prime, so `dp[j] = 1 + max(dp[i])` over all `i < j` with `j - i` prime (or `1` if no such `i` exists). The answer is the maximum `dp[j]`.

**Algorithm:**
1. Sieve primality for all numbers up to `n`.
2. Set `dp[j] = 1` for every `j`.
3. For each `j` from `0` to `n - 1`, for each `i` from `0` to `j - 1`: if `j - i` is prime, update `dp[j] = max(dp[j], dp[i] + 1)`.
4. Return the maximum value in `dp`.

For `[12,5,10,13,15,6]`: `dp[0] = 1`, `dp[3] = dp[0] + 1 = 2` (gap 3), `dp[5] = dp[3] + 1 = 3` (gap 2) → answer 3.

**Complexity:**

| | |
|---|---|
| Time | O(n²) — every pair `(i, j)` is checked once; the sieve is O(n log log n) |
| Space | O(n) — `dp` array and the sieve |
