# 1856. Maximum Subarray Min-Product

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/maximum-subarray-min-product/

---

## Problem Statement

The **min-product** of an array is equal to the **minimum value** in the array **multiplied by** the array's **sum**.

- For example, the array `[3,2,5]` (minimum value is `2`) has a min-product of `2 * (3+2+5) = 2 * 10 = 20`.

Given an array of integers `nums`, return the **maximum min-product** of any **non-empty subarray** of `nums`. Since the answer may be large, return it **modulo** `10^9 + 7`.

Note that the min-product should be maximized **before** performing the modulo operation. Testcases are generated such that the maximum min-product **without** any modulo operation fits in a **64-bit signed integer**.

A **subarray** is a **contiguous** part of an array.

---

## Examples

**Example 1:**
```
Input:  nums = [1,2,3,2]
Output: 14
Explanation: The subarray [2,3,2] has a minimum value 2 and a sum of 7.
             So the min-product is 2 * 7 = 14.
```

**Example 2:**
```
Input:  nums = [2,3,3,1,2]
Output: 18
Explanation: The subarray [3,3] (or [2,3,3] or [3,3,1,2]) ...
             Actually [3,3] has minimum 3 and sum 6, min-product = 18.
```

**Example 3:**
```
Input:  nums = [3,1,5,6,4,2]
Output: 60
Explanation: The subarray [5,6,4] has a minimum value 4 and a sum of 15.
             So the min-product is 4 * 15 = 60.
```

---

## Constraints

- `1 <= nums.length <= 10^5`
- `1 <= nums[i] <= 10^7`
