# 4140. Count Pairs With Equal Digit Sum and Index Gap

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/count-pairs-with-equal-digit-sum-and-index-gap/

---

## Problem Statement

You are given an integer array `nums` of length `n` and an integer `d`.

A pair of indices `(i, j)` is **valid** if:

- `0 <= i < j < n`
- `j - i >= d`
- The sum of digits of `nums[i]` equals the sum of digits of `nums[j]`.

Return the **number** of valid pairs.

---

## Examples

**Example 1:**
```
Input:  nums = [12,21,30,3], d = 1
Output: 6
Explanation:
The digit sums of the elements in nums are [3, 3, 3, 3].
A pair of indices (i, j) is valid if both elements have the same digit sum and j - i >= 1.
The valid pairs are:
- For i = 0: (0, 1), (0, 2), (0, 3)
- For i = 1: (1, 2), (1, 3)
- For i = 2: (2, 3)
Therefore, the answer is 6.
```

**Example 2:**
```
Input:  nums = [13,23,5,31], d = 2
Output: 1
Explanation:
The digit sums of the elements in nums are [4, 5, 5, 4].
A pair of indices (i, j) is valid if both elements have the same digit sum and j - i >= 2.
The only valid pair is (0, 3). Therefore, the answer is 1.
```

**Example 3:**
```
Input:  nums = [5], d = 1
Output: 0
Explanation:
Since the array contains only one element, no pair of indices (i, j) can satisfy 0 <= i < j < n.
Therefore, the answer is 0.
```

---

## Constraints

- `1 <= n == nums.length <= 10^5`
- `1 <= nums[i] <= 10^9`
- `1 <= d <= n`
