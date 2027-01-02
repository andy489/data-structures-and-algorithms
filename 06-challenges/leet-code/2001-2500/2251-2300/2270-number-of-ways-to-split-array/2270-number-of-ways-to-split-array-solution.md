# 2270. Number of Ways to Split Array — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/number-of-ways-to-split-array/

---

## Solution: Running Prefix Sum — O(n) time, O(1) space

**Idea:** Compute the total sum once. While scanning left to right, keep the running prefix sum `left`; the right part's sum is just `total - left`. A split at index `i` is valid when `left >= total - left`. The sums can reach `10^5 * 10^5 = 10^10`, which overflows 32 bits, so use 64-bit integers in Java and C#.

**Algorithm:**
1. Compute `total`, the sum of all of `nums` (64-bit).
2. Set `left = 0` and `count = 0`.
3. For each `i` from `0` to `n - 2` (the split must leave at least one element on the right):
   - `left += nums[i]`.
   - If `left >= total - left`, increment `count`.
4. Return `count`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — one pass to get the total and one pass over the split points |
| Space | O(1) — a few 64-bit counters |
