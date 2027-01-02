# 4145. Count Subarrays With Exactly Two Equal Endpoints

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/count-subarrays-with-exactly-two-equal-endpoints/

---

## Problem Statement

You are given an integer array `nums`.

A **subarray** is called **valid** if its first and last elements are **equal**, and that value occurs **exactly twice** in the subarray.

Return the number of **valid subarrays** in `nums`.

---

## Examples

**Example 1:**
```
Input:  nums = [1,2,1,2,1]
Output: 3
Explanation:
The subarrays nums[0..2] = [1, 2, 1], nums[1..3] = [2, 1, 2], and nums[2..4] = [1, 2, 1] are the valid subarrays.
```

**Example 2:**
```
Input:  nums = [2,2,2]
Output: 2
Explanation:
The subarrays nums[0..1] = [2, 2] and nums[1..2] = [2, 2] are the valid subarrays.
```

**Example 3:**
```
Input:  nums = [1,2,3]
Output: 0
Explanation:
There are no valid subarrays.
```

---

## Constraints

- `1 <= nums.length <= 10^5`
- `1 <= nums[i] <= 10^9`
