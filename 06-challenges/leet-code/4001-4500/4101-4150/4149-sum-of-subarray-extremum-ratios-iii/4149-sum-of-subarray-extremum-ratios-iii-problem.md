# 4149. Sum of Subarray Extremum Ratios III

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/sum-of-subarray-extremum-ratios-iii/

---

## Problem Statement

You are given an integer array `nums`.

For a **subarray**, let:

- `mn` be the **minimum** value of the subarray.
- `mx` be the **maximum** value of the subarray.

The **extremum ratio** of a subarray is defined as `mn / mx`, where the division is **rounded down** to the nearest integer. For example, `2 / 5 = 0` and `4 / 4 = 1`.

Return the sum of the **extremum ratios** of all subarrays of `nums`.

---

## Examples

**Example 1:**
```
Input:  nums = [2,2,5]
Output: 4
Explanation:
nums[0..0] = [2]       mn = 2, mx = 2, ratio = 2 / 2 = 1
nums[0..1] = [2, 2]    mn = 2, mx = 2, ratio = 2 / 2 = 1
nums[0..2] = [2, 2, 5] mn = 2, mx = 5, ratio = 2 / 5 = 0
nums[1..1] = [2]       mn = 2, mx = 2, ratio = 2 / 2 = 1
nums[1..2] = [2, 5]    mn = 2, mx = 5, ratio = 2 / 5 = 0
nums[2..2] = [5]       mn = 5, mx = 5, ratio = 5 / 5 = 1
The sum of the extremum ratios of all 6 subarrays is 1 + 1 + 0 + 1 + 0 + 1 = 4.
```

**Example 2:**
```
Input:  nums = [4,8]
Output: 2
Explanation:
nums[0..0] = [4]    mn = 4, mx = 4, ratio = 4 / 4 = 1
nums[0..1] = [4, 8] mn = 4, mx = 8, ratio = 4 / 8 = 0
nums[1..1] = [8]    mn = 8, mx = 8, ratio = 8 / 8 = 1
The sum of the extremum ratios of all 3 subarrays is 1 + 0 + 1 = 2.
```

**Example 3:**
```
Input:  nums = [1]
Output: 1
Explanation:
The only subarray is [1], whose extremum ratio is 1 / 1 = 1. Therefore, the answer is 1.
```

---

## Constraints

- `1 <= nums.length <= 10^5`
- `1 <= nums[i] <= 10^9`
