# 1874. Minimize Product Sum of Two Arrays — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/minimize-product-sum-of-two-arrays/

---

## Solution: Greedy Sort — O(n log n) time, O(1) space

**Idea:** To minimize the product sum, each large value in one array should be paired with a small value in the other. Sorting `nums1` ascending and `nums2` descending (or equivalently sorting both ascending and pairing opposite ends) guarantees that the largest elements are always multiplied by the smallest. A formal exchange argument shows that any other pairing can only increase the total: swapping two assignments `(a_i, b_j)` and `(a_j, b_i)` where `a_i < a_j` and `b_i < b_j` yields `a_i*b_j + a_j*b_i >= a_i*b_i + a_j*b_j` by the rearrangement inequality.

**Algorithm:**
1. Sort `nums1` in ascending order.
2. Sort `nums2` in ascending order (or `nums1` descending — either way pairs smallest with largest).
3. For each index `i`, multiply `nums1[i]` by `nums2[n - 1 - i]` and accumulate the sum.
4. Return the accumulated sum.

**Complexity:**

| | |
|---|---|
| Time | O(n log n) — dominated by the two sorts |
| Space | O(1) — sorts in-place; only a running sum variable is needed |
