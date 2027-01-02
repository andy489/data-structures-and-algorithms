# 4150. Count Good Arrays

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/count-good-arrays/

---

## Problem Statement

You are given an integer array `nums` of length `n`.

Replace **every** `nums[i]` with any integer in the range `[1, nums[i]]` (inclusive).

An array is **good** if the **absolute difference** between every pair of **adjacent** elements is **at most** 1. An array of length 1 is always good.

Return the number of **distinct** good arrays that can be obtained.

Since the answer may be very large, return it **modulo** `10^9 + 7`.

---

## Examples

**Example 1:**
```
Input:  nums = [1,100,3]
Output: 5
Explanation:
The good arrays are [1, 1, 1], [1, 1, 2], [1, 2, 1], [1, 2, 2] and [1, 2, 3]. Thus, the answer is 5.
```

**Example 2:**
```
Input:  nums = [100,1,2]
Output: 4
Explanation:
The good arrays are [1, 1, 1], [1, 1, 2], [2, 1, 1] and [2, 1, 2]. Thus, the answer is 4.
```

**Example 3:**
```
Input:  nums = [2,100,2]
Output: 9
Explanation:
The good arrays are [1, 1, 1], [1, 1, 2], [1, 2, 1], [1, 2, 2], [2, 1, 1], [2, 1, 2], [2, 2, 1], [2, 2, 2] and [2, 3, 2]. Thus, the answer is 9.
```

---

## Constraints

- `1 <= n == nums.length <= 10^5`
- `1 <= nums[i] <= 100`
