# 1862. Sum of Floored Pairs

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/sum-of-floored-pairs/

---

## Problem Statement

Given an integer array `nums`, return the sum of `floor(nums[i] / nums[j])` for all pairs of indices `0 <= i, j < nums.length` in the array. Since the answer may be very large, return it **modulo** `10^9 + 7`.

The `floor()` function returns the integer part of the division.

---

## Examples

**Example 1:**
```
Input:  nums = [2,5,9]
Output: 10
Explanation:
  floor(2/2) = 1, floor(2/5) = 0, floor(2/9) = 0
  floor(5/2) = 2, floor(5/5) = 1, floor(5/9) = 0
  floor(9/2) = 4, floor(9/5) = 1, floor(9/9) = 1
  Sum = 1+0+0+2+1+0+4+1+1 = 10
```

**Example 2:**
```
Input:  nums = [7,7,7,7,7,7,7]
Output: 49
Explanation: The sum of floor(7/7) = 1 for all 49 pairs equals 49.
```

---

## Constraints

- `1 <= nums.length <= 10^5`
- `1 <= nums[i] <= 10^5`
