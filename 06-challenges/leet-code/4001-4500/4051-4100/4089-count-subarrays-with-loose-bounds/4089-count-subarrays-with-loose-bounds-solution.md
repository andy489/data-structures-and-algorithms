# 4089. Count Subarrays With Loose Bounds — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/count-subarrays-with-loose-bounds/

---

## Solution: Counting Subarrays Ending at Each Index — O(n) time, O(1) space

**Idea:** A subarray is loose-bound exactly when every one of its elements lies in `[minK, maxK]`. Call an element *good* if it does, and *bad* otherwise. Then a loose-bound subarray never contains a bad element, so it lies inside a maximal run of consecutive good elements. If the run ending at index `i` has length `run`, there are exactly `run` loose-bound subarrays ending at `i` (starting at each of the `run` positions of the run). Summing these over all `i` gives the answer; it equals the sum of `L(L + 1) / 2` over the maximal runs of length `L`.

**Algorithm:**
1. Set `result = 0` and `run = 0`.
2. For each `x` in `nums`:
   1. If `minK <= x <= maxK`, increment `run` and add `run` to `result`.
   2. Otherwise reset `run = 0`.
3. Return `result`.

The answer can reach about `n(n + 1) / 2 ≈ 5 * 10^9`, so a 64-bit integer is needed in Java.

**Complexity:**

| | |
|---|---|
| Time | O(n) — one pass over the array |
| Space | O(1) — two counters |
