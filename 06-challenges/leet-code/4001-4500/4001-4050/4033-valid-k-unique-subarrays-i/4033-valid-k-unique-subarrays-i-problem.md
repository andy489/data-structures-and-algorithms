# 4033. Valid K-Unique Subarrays I

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/valid-k-unique-subarrays-i/

---

## Problem Statement

You are given an integer array `nums` and an integer `k`.

You are also given a 2D integer array `queries`, where `queries[i] = [l_i, r_i]` represents the **subarray** `nums[l_i..r_i]`.

For each query, the **subarray** `nums[l_i..r_i]` is considered **valid** if:

- It contains **exactly** `k` **distinct** numbers, and
- The **frequency** of every number in the **subarray** is **even**.

Return a boolean array `ans`, where `ans[i]` is `true` if `nums[l_i..r_i]` is **valid**, and `false` otherwise.

---

## Examples

**Example 1:**
```
Input:  nums = [1,2,2,1], k = 2, queries = [[0,1],[0,3],[1,2]]
Output: [false,true,false]
Explanation:
- Query [0, 1]: subarray [1, 2], unique numbers {1, 2} -> 2, frequency {1: 1, 2: 1}. false: element counts are not even.
- Query [0, 3]: subarray [1, 2, 2, 1], unique numbers {1, 2} -> 2, frequency {1: 2, 2: 2}. true: exactly k = 2 distinct elements, all appear an even number of times.
- Query [1, 2]: subarray [2, 2], unique numbers {2} -> 1, frequency {2: 2}. false: number of distinct elements is less than k = 2.
Thus, ans = [false, true, false].
```

**Example 2:**
```
Input:  nums = [3,3,3], k = 1, queries = [[1,2],[0,2]]
Output: [true,false]
Explanation:
- Query [1, 2]: subarray [3, 3], unique numbers {3} -> 1, frequency {3: 2}. true: exactly k = 1 distinct element, appears an even number of times.
- Query [0, 2]: subarray [3, 3, 3], unique numbers {3} -> 1, frequency {3: 3}. false: 3 does not appear an even number of times.
Thus, ans = [true, false].
```

---

## Constraints

- `2 <= n == nums.length <= 10^5`
- `1 <= nums[i] <= 10^5`
- `1 <= k <= n`
- `1 <= queries.length <= 10^5`
- `queries[i] == [l_i, r_i]`
- `0 <= l_i < r_i <= n - 1`
