# 4088. Difference Between Peaks and Valleys — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/difference-between-peaks-and-valleys/

---

## Solution: Single Pass over Interior Indices — O(n) time, O(1) space

**Idea:** Only the interior indices `1..n-2` can be a peak or a valley, and whether an index is one depends only on its two neighbours. So one scan is enough: add `nums[i]` when it is strictly greater than both neighbours, subtract it when it is strictly smaller than both. Equal neighbours (plateaus) make the index neither.

**Algorithm:**
1. Start with `diff = 0`.
2. For every `i` from `1` to `n - 2`:
   1. If `nums[i] > nums[i - 1]` and `nums[i] > nums[i + 1]`, add `nums[i]` to `diff` (peak).
   2. Otherwise, if `nums[i] < nums[i - 1]` and `nums[i] < nums[i + 1]`, subtract `nums[i]` from `diff` (valley).
3. Return `diff`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — one pass over the array |
| Space | O(1) — a single running total |
