# 3729. Count Distinct Subarrays Divisible by K in Sorted Array — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/count-distinct-subarrays-divisible-by-k-in-sorted-array/

---

## Solution: Prefix-Remainder Counting + Run Correction — O(n) time, O(n) space

**Idea:** Because `nums` is sorted, equal values form contiguous runs. A subarray that touches at least two runs has a distinct value sequence for every position range (the sorted order and the run lengths pin down where it starts and ends), so for those subarrays "distinct" and "by position" coincide. Only subarrays lying inside one run of equal value `v` and length `m` can repeat: the sequence `v` repeated `L` times appears `m - L + 1` times but must be counted once. Therefore

answer = (good subarrays by position) - (good subarrays by position inside a run) + (distinct good subarrays inside a run).

**Algorithm:**
1. Count all subarrays with sum divisible by `k` by position: keep a hash map `countByRemainder` of prefix-sum remainders mod `k` (starting with remainder `0` once) and add the number of earlier equal remainders for every prefix.
2. Split `nums` into runs of equal values. For a run with value `v` and length `m`, a block of `L` copies of `v` is good iff `k` divides `L * v`, i.e. `L` is a multiple of `step = k / gcd(k, v)`. Let `cnt = m / step` be the number of such lengths.
3. By position, these lengths contribute `sum over t = 1..cnt of (m - t * step + 1) = cnt * (m + 1) - step * cnt * (cnt + 1) / 2` subarrays; as distinct sequences they contribute only `cnt`.
4. For every run subtract the positional contribution and add `cnt`, then return the total (a 64-bit integer).

**Complexity:**

| | |
|---|---|
| Time | O(n + r log V) — one pass for the remainders, one gcd per run (`r` runs, values up to `V = 10^9`) |
| Space | O(n) — the remainder hash map |
