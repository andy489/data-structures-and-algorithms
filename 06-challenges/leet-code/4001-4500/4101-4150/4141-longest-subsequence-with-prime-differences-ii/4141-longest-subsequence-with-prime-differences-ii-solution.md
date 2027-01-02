# 4141. Longest Subsequence With Prime Differences II — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/longest-subsequence-with-prime-differences-ii/

---

## Solution: DP with Sieve of Differences — O(n² + V log log V) time, O(n + V) space

**Idea:** Let `dp[j]` be the length of the longest good subsequence ending at index `j`. The previous element at index `i < j` is allowed exactly when `abs(nums[j] - nums[i])` is prime, so `dp[j] = 1 + max(dp[i])` over such `i` (or `1` if none). Every pair difference is at most `max(nums) - min(nums) <= 10^7`, so a single sieve of Eratosthenes up to that bound answers each primality test in O(1). With `n <= 1000` there are at most about `5·10^5` pairs.

**Algorithm:**
1. Compute `maxDiff = max(nums) - min(nums)` and sieve primality for `0..maxDiff` (`0` and `1` are not prime).
2. Set `dp[j] = 1` for every `j`.
3. For each `j`, for each `i < j`: if `isPrime[abs(nums[j] - nums[i])]`, update `dp[j] = max(dp[j], dp[i] + 1)`.
4. Return the maximum value in `dp`.

Equal values have difference `0`, which is not prime, so they are never chained directly.

For `[1,4,10,9,6]`: `dp = [1, 2, 1, 3, 4]` — `4` extends `1` (diff 3), `9` extends `4` (diff 5), `6` extends `9` (diff 3) → answer 4.

**Complexity:**

| | |
|---|---|
| Time | O(n² + V log log V) — all pairs once, plus the sieve over `V = max - min` |
| Space | O(n + V) — `dp` array and the sieve |
