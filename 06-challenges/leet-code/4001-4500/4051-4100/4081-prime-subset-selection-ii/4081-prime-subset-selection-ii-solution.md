# 4081. Prime Subset Selection II — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/prime-subset-selection-ii/

---

## Solution: Suffix Subset-Sum DP with Greedy Reconstruction — O(π(n) · s) time, O(π(n) · s) space

**Idea:** Let `p[0..m-1]` be the primes `<= n` in increasing order and `f[i][t]` the minimum number of primes from the suffix `p[i..m-1]` that sum to exactly `t` (infinity if impossible). Then `f[m][0] = 0` and

`f[i][t] = min(f[i+1][t], f[i+1][t - p[i]] + 1)`.

The maximum achievable sum is the largest `t` in `1..s` with `f[0][t]` finite, and the minimum subset size for it is `f[0][t]`.

To get the lexicographically smallest subset among those with that size, rebuild from the smallest prime. All candidates have the same length, so the one with the smaller first element wins. At prime `p[i]` with remaining sum `t`, take `p[i]` whenever `f[i+1][t - p[i]] + 1 == f[i][t]` (taking it is still optimal and gives a smaller element than anything skipped to later); otherwise skip it. Because the DP is over suffixes, every decision made this way can still be completed optimally.

**Algorithm:**
1. Sieve the primes up to `n`; let there be `m` of them.
2. Fill the table `f` of size `(m + 1) x (s + 1)` with infinity, set `f[m][0] = 0`, and for `i = m-1` down to `0` apply the recurrence.
3. Find the largest `t` in `1..s` with a finite `f[0][t]`. If none exists, return an empty array.
4. For `i = 0..m-1`: if `t >= p[i]` and `f[i+1][t - p[i]] + 1 == f[i][t]`, append `p[i]` and subtract it from `t`.
5. Return the collected primes (already in increasing order).

**Complexity:**

| | |
|---|---|
| Time | O(π(n) · s) — at most 168 primes times 1000 sums; plus the O(n log log n) sieve |
| Space | O(π(n) · s) — the DP table, needed for the reconstruction |
