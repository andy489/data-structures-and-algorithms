# 4141. Longest Subsequence With Prime Differences II

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/longest-subsequence-with-prime-differences-ii/

---

## Problem Statement

You are given an integer array `nums`.

A **subsequence** of `nums` is called **good** if the **absolute** difference between every pair of **adjacent** elements in the subsequence is a **prime number**.

In other words, if a subsequence is `[nums[i1], nums[i2], ..., nums[ik]]`, where `i1 < i2 < ... < ik`, then `abs(nums[ij] - nums[ij-1])` must be prime for every `2 <= j <= k`.

A subsequence consisting of a single element is always considered good.

Return the length of the **longest good subsequence** of `nums`.

**Note:** Here, `abs(x - y)` represents the absolute difference between `x` and `y`.

---

## Examples

**Example 1:**
```
Input:  nums = [1,4,6,10]
Output: 3
Explanation:
- One of the longest good subsequences of nums is [1, 4, 6].
- The absolute differences between adjacent elements are abs(4 - 1) = 3 and abs(6 - 4) = 2. Both 3 and 2 are prime numbers.
- Thus, the answer is 3.
```

**Example 2:**
```
Input:  nums = [1,4,10,9,6]
Output: 4
Explanation:
- One of the longest good subsequences of nums is [1, 4, 9, 6].
- The absolute differences between adjacent elements are abs(4 - 1) = 3, abs(9 - 4) = 5 and abs(6 - 9) = 3. All of them are prime numbers.
- Thus, the answer is 4.
```

---

## Constraints

- `2 <= nums.length <= 1000`
- `1 <= nums[i] <= 10^7`
