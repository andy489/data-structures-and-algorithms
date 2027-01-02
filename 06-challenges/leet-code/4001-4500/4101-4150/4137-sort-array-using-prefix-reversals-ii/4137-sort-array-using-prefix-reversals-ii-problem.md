# 4137. Sort Array Using Prefix Reversals II

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/sort-array-using-prefix-reversals-ii/

---

## Problem Statement

You are given an integer array `nums` of length `n`, where `nums` is a **permutation** of the integers in the range `[0, n - 1]`.

You are also given two integer arrays `pre` and `cost` of the same length.

In one operation, choose an index `i`, reverse the prefix of `nums` of length `pre[i]`, and pay `cost[i]`. You may perform any number of operations.

For example, reversing the first 3 elements of `[3, 0, 2, 1]` results in `[2, 0, 3, 1]`.

Return the **minimum total cost** required to sort the array in **ascending** order. If it is **impossible** to sort the array, return -1.

---

## Examples

**Example 1:**
```
Input:  nums = [3,2,0,1], pre = [2,3,4], cost = [2,3,7]
Output: 9
Explanation:
- Reverse pre[2] = 4 elements with cost[2] = 7 to get nums = [1, 0, 2, 3].
- Reverse pre[0] = 2 elements with cost[0] = 2 to get nums = [0, 1, 2, 3].
- The total cost is 7 + 2 = 9.
```

**Example 2:**
```
Input:  nums = [2,1,0], pre = [2,1], cost = [5,8]
Output: -1
Explanation:
It is impossible to sort the array using the given prefix lengths, so the answer is -1.
```

**Example 3:**
```
Input:  nums = [0,1,3,2], pre = [2,3,4], cost = [1,1,9]
Output: 12
Explanation:
- Reverse pre[1] = 3 elements with cost[1] = 1 to get nums = [3, 1, 0, 2].
- Reverse pre[2] = 4 elements with cost[2] = 9 to get nums = [2, 0, 1, 3].
- Reverse pre[1] = 3 elements with cost[1] = 1 to get nums = [1, 0, 2, 3].
- Reverse pre[0] = 2 elements with cost[0] = 1 to get nums = [0, 1, 2, 3].
- The total cost is 1 + 9 + 1 + 1 = 12.
```

---

## Constraints

- `1 <= n == nums.length <= 8`
- `0 <= nums[i] <= n - 1`
- `1 <= pre.length == cost.length <= n`
- `1 <= pre[i] <= n`
- `1 <= cost[i] <= 10^5`
- `nums` is a permutation of integers from 0 to `n - 1`.
- `pre` consists of **unique** integers.
