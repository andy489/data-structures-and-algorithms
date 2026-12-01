# 1877. Minimize Maximum Pair Sum in Array — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/minimize-maximum-pair-sum-in-array/

---

## Solution: Sort + Two Pointers — O(n log n) time, O(1) space

**Idea:** To minimize the maximum pair sum, pair the smallest element with the largest, the second smallest with the second largest, and so on. After sorting, every pair `(nums[i], nums[n-1-i])` for `i` in `[0, n/2)` is optimal by a greedy exchange argument: swapping any two pairing assignments can only increase or maintain the maximum pair sum, never decrease it.

**Algorithm:**
1. Sort `nums` in ascending order.
2. For each `i` from `0` to `n/2 - 1`, compute the pair sum `nums[i] + nums[n - 1 - i]`.
3. Return the maximum of all such pair sums.

**Complexity:**

| | |
|---|---|
| Time | O(n log n) — dominated by sorting |
| Space | O(1) — sort in-place, only a counter variable |
