# 4032. Longest Subarray With at Most K Distinct Prime Factors — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/longest-subarray-with-at-most-k-distinct-prime-factors/

---

## Solution: Sieve + Sliding Window — O(M log log M + n log M) time, O(M) space

**Idea:** Shrinking a subarray can only remove primes from its prime factor set, so the property "at most `k` distinct primes" is monotone and a sliding window applies. Precompute the smallest prime factor `spf` of every number up to `M = max(nums)` with a sieve, so each element can be factorised in O(log M). Keep `countByPrime[p]`, the number of window elements divisible by `p`; a prime belongs to the window's prime factor set exactly when its count is positive, and `distinct` tracks how many primes that is.

**Algorithm:**
1. Build `spf` with a sieve of Eratosthenes up to `M`.
2. For each `right`, factorise `nums[right]` using `spf`; for each distinct prime `p`, increment `countByPrime[p]` and increase `distinct` when the count goes from 0 to 1.
3. While `distinct > k`, factorise `nums[left]`, decrement the counts of its primes (decreasing `distinct` when a count reaches 0) and advance `left`.
4. The window `[left, right]` is now valid; update the answer with `right - left + 1` (it is 0 when even a single element has more than `k` primes).

**Complexity:**

| | |
|---|---|
| Time | O(M log log M + n log M) — sieve, then each element is added and removed once, each in O(log M) (an element has at most 6 distinct primes) |
| Space | O(M) — the `spf` and `countByPrime` arrays |
