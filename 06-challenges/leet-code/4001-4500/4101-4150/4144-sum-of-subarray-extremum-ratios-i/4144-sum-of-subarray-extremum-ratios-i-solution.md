# 4144. Sum of Subarray Extremum Ratios I — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/sum-of-subarray-extremum-ratios-i/

---

## Solution: Enumerate All Subarrays with Running Max and Min — O(n^2) time, O(1) space

**Idea:** With `n <= 100` there are at most about 5,000 subarrays, so we can visit every one. Fix the left end `i` and extend the right end `j`; the maximum and minimum of `nums[i..j]` are updated in `O(1)` from those of `nums[i..j-1]`, so each subarray costs constant time.

**Algorithm:**
1. Start with `ans = 0.0`.
2. For each `i` from `0` to `n - 1`, set `mx = mn = nums[i]`.
3. For each `j` from `i` to `n - 1`:
   - `mx = max(mx, nums[j])`, `mn = min(mn, nums[j])`.
   - Add `mx / mn` (floating-point division) to `ans`.
4. Return `ans`.

For `[3, 7]`: `i=0` adds `3/3` and `7/3`, `i=1` adds `7/7`, giving `1 + 2.33333 + 1 = 4.33333`.

The sibling problems ([II](../4147-sum-of-subarray-extremum-ratios-ii/4147-sum-of-subarray-extremum-ratios-ii-solution.md) with `n` up to `5·10^4` and [III](../4149-sum-of-subarray-extremum-ratios-iii/4149-sum-of-subarray-extremum-ratios-iii-solution.md) with a different, integer-division ratio) need faster ideas.

**Complexity:**

| | |
|---|---|
| Time | O(n^2) — one constant-time update per subarray |
| Space | O(1) — a few scalars |
