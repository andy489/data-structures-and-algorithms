# 4111. Count Consistent Subarrays I — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/count-consistent-subarrays-i/

---

## Solution: Brute Force with Running AND and Minimum — O(n²) time, O(1) space

**Idea:** With `n <= 100` we can afford to look at every subarray. Fix the left end `i` and extend the right end `j`, maintaining the bitwise AND and the minimum of `nums[i..j]` incrementally. A subarray is consistent exactly when the two values are equal.

**Algorithm:**
1. Set `count = 0`.
2. For every start index `i`, initialise `and = nums[i]` and `mn = nums[i]`.
3. For every end index `j` from `i` to `n - 1`:
   1. Update `and &= nums[j]` and `mn = min(mn, nums[j])`.
   2. If `and == mn`, increment `count`.
4. Return `count`.

**Complexity:**

| | |
|---|---|
| Time | O(n²) — each of the `n(n + 1) / 2` subarrays is processed in O(1) |
| Space | O(1) — a few scalar variables |
