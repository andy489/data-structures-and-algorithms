# 1874. Minimize Product Sum of Two Arrays

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/minimize-product-sum-of-two-arrays/

---

## Problem Statement

The **product sum** of two equal-length arrays `a` and `b` is equal to the sum of `a[0] * b[0] + a[1] * b[1] + ... + a[a.length - 1] * b[a.length - 1]`.

Given two arrays `nums1` and `nums2` of length `n`, return the **minimum product sum** if you are allowed to **rearrange** the order of the elements in `nums1`.

---

## Examples

**Example 1:**
```
Input:  nums1 = [5,3,4,2], nums2 = [4,2,3,5]
Output: 40
```
**Explanation:** We can rearrange `nums1` to become `[3,2,4,5]`. The product sum of `[3,2,4,5]` and `[4,2,3,5]` is `3*4 + 2*2 + 4*3 + 5*5 = 40`.

**Example 2:**
```
Input:  nums1 = [2,1,4,5,7], nums2 = [3,2,4,8,6]
Output: 65
```
**Explanation:** We can rearrange `nums1` to become `[5,7,4,1,2]`. The product sum of `[5,7,4,1,2]` and `[3,2,4,8,6]` is `5*3 + 7*2 + 4*4 + 1*8 + 2*6 = 65`.

---

## Constraints

- `n == nums1.length == nums2.length`
- `1 <= n <= 10^5`
- `1 <= nums1[i], nums2[i] <= 10^5`
