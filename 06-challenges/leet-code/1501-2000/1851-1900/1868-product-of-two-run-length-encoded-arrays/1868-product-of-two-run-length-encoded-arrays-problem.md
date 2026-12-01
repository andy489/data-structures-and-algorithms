# 1868. Product of Two Run-Length Encoded Arrays

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/product-of-two-run-length-encoded-arrays/

---

## Problem Statement

**Run-length encoding** is a compression algorithm that allows a list of integers with many consecutive repeated values to be represented by a (usually smaller) 2D array `encoded`, where each `encoded[i] = [val_i, freq_i]` describes a run of `freq_i` consecutive occurrences of value `val_i`.

For example, `nums = [1, 1, 1, 2, 2, 2]` is encoded as `[[1, 3], [2, 3]]`.

You are given two **run-length encoded** arrays `encoded1` and `encoded2`, which represent integer arrays `nums1` and `nums2` of the same length. You are asked to compute the **element-wise product** of `nums1` and `nums2`, then return it as a run-length encoded array.

Formally, compute `prodNums` where `prodNums[i] = nums1[i] * nums2[i]`, and return the run-length encoding of `prodNums`.

---

## Examples

**Example 1:**
```
Input:  encoded1 = [[1,3],[2,3]], encoded2 = [[6,3],[3,3]]
Output: [[6,6]]
Explanation:
  encoded1 expands to [1,1,1,2,2,2]
  encoded2 expands to [6,6,6,3,3,3]
  prodNums = [6,6,6,6,6,6] → encoded as [[6,6]]
```

**Example 2:**
```
Input:  encoded1 = [[1,3],[2,1],[3,2]], encoded2 = [[2,3],[3,3]]
Output: [[2,3],[6,1],[9,2]]
Explanation:
  encoded1 expands to [1,1,1,2,3,3]
  encoded2 expands to [2,2,2,3,3,3]
  prodNums = [2,2,2,6,9,9] → encoded as [[2,3],[6,1],[9,2]]
```

---

## Constraints

- `1 <= encoded1.length, encoded2.length <= 10^5`
- `1 <= val_i, freq_i <= 10^4` for each element of `encoded1` and `encoded2`
- The decoded integer arrays that `encoded1` and `encoded2` represent are of the same length.
