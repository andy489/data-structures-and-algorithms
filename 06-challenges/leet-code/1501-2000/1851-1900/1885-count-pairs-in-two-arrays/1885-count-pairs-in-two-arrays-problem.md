# 1885. Count Pairs in Two Arrays

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/count-pairs-in-two-arrays/

---

## Problem Statement

Given two integer arrays `nums1` and `nums2` of length `n`, return the number of pairs `(i, j)` where `0 <= i < j < n` and `nums1[i] + nums1[j] > nums2[i] + nums2[j]`.

---

## Examples

**Example 1:**

```
Input: nums1 = [2,1,2,1], nums2 = [1,2,1,2]
Output: 1
Explanation: The pairs satisfying the condition are:
- (0, 2): nums1[0] + nums1[2] = 2 + 2 = 4 > nums2[0] + nums2[2] = 1 + 1 = 2.
```

**Example 2:**

```
Input: nums1 = [1,10,6,2], nums2 = [1,4,1,5]
Output: 5
Explanation: The pairs satisfying the condition are:
- (0, 1): 1+10 = 11 > 1+4 = 5
- (0, 2): 1+6  =  7 > 1+1 = 2
- (0, 3): 1+2  =  3 > 1+5 = 6? No.
  Actually (0,3): 1+2=3 vs 1+5=6 → false.
- (1, 2): 10+6 = 16 > 4+1 = 5
- (1, 3): 10+2 = 12 > 4+5 = 9
- (2, 3): 6+2  =  8 > 1+5 = 6
So pairs (0,1),(0,2),(1,2),(1,3),(2,3) → 5 pairs.
```

---

## Constraints

- `n == nums1.length == nums2.length`
- `1 <= n <= 10^5`
- `1 <= nums1[i], nums2[i] <= 10^4`
