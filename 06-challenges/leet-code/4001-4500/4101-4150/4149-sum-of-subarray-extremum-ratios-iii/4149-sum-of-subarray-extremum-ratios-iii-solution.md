# 4149. Sum of Subarray Extremum Ratios III — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/sum-of-subarray-extremum-ratios-iii/

---

## Solution: Count Subarrays of Equal Elements (Runs) — O(n) time, O(1) space

**Idea:** For every subarray `mn <= mx`, so `floor(mn / mx)` is `1` when `mn == mx` and `0` when `mn < mx` (then `0 < mn / mx < 1`). Hence the ratio is `1` exactly for subarrays whose elements are all equal, and the answer is the number of such subarrays. Unlike [I](../4144-sum-of-subarray-extremum-ratios-i/4144-sum-of-subarray-extremum-ratios-i-solution.md) and [II](../4147-sum-of-subarray-extremum-ratios-ii/4147-sum-of-subarray-extremum-ratios-ii-solution.md), no max/min structure is needed.

A maximal run of `L` equal values contains `L(L + 1) / 2` such subarrays, and these runs are disjoint, so the answer is the sum of `L(L + 1) / 2` over all runs. Equivalently, count per end index: the number of all-equal subarrays ending at `i` equals the length of the run ending at `i`.

**Algorithm:**
1. Keep `run = 0` and `ans = 0`.
2. For each index `i`: if `i > 0` and `nums[i] == nums[i-1]`, increment `run`, else set `run = 1`.
3. Add `run` to `ans`.
4. Return `ans` (64-bit: up to `n(n + 1) / 2 ≈ 5·10^9`).

For `[2,2,5]`: `run` is `1, 2, 1`, so `ans = 4`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — one pass |
| Space | O(1) — two counters |
