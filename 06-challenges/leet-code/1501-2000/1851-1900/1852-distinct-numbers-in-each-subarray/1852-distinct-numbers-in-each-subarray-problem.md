# 1852. Distinct Numbers in Each Subarray

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/distinct-numbers-in-each-subarray/

---

## Problem Statement

Given an integer array `nums` and an integer `k`, you are asked to find the number of **distinct** values in each contiguous subarray of `nums` with length `k`.

Return an integer array `ans` where `ans[i]` is the number of distinct values in `nums[i..i + k - 1]`.

---

## Examples

**Example 1:**
```
Input: nums = [1,2,3,2,2,1,3], k = 3
Output: [3,2,2,2,3]
Explanation:
- nums[0..2] = [1,2,3] → 3 distinct values
- nums[1..3] = [2,3,2] → 2 distinct values
- nums[2..4] = [3,2,2] → 2 distinct values
- nums[3..5] = [2,2,1] → 2 distinct values
- nums[4..6] = [2,1,3] → 3 distinct values
```

**Example 2:**
```
Input: nums = [1,1,1,1,1], k = 2
Output: [1,1,1,1]
Explanation: Every window of size 2 contains only 1s, so 1 distinct value each.
```

---

## Constraints

- `1 <= k <= nums.length <= 10^5`
- `1 <= nums[i] <= 10^5`
