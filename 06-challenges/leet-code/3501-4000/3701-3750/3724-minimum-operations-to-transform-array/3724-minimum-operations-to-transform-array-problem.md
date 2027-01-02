# 3724. Minimum Operations to Transform Array

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/minimum-operations-to-transform-array/

---

## Problem Statement

You are given two integer arrays `nums1` of length `n` and `nums2` of length `n + 1`.

You want to transform `nums1` into `nums2` using the **minimum** number of operations.

You may perform the following operations **any** number of times, each time choosing an index `i`:

- **Increase** `nums1[i]` by 1.
- **Decrease** `nums1[i]` by 1.
- **Append** `nums1[i]` to the **end** of the array.

Return the **minimum** number of operations required to transform `nums1` into `nums2`.

---

## Examples

**Example 1:**
```
Input:  nums1 = [2,8], nums2 = [1,7,3]
Output: 4
Explanation:
- Step 1: i = 0, Append. nums1 becomes [2, 8, 2].
- Step 2: i = 0, Decrement (nums1[0] decreases to 1). nums1 becomes [1, 8, 2].
- Step 3: i = 1, Decrement (nums1[1] decreases to 7). nums1 becomes [1, 7, 2].
- Step 4: i = 2, Increment (nums1[2] increases to 3). nums1 becomes [1, 7, 3].
Thus, after 4 operations nums1 is transformed into nums2.
```

**Example 2:**
```
Input:  nums1 = [1,3,6], nums2 = [2,4,5,3]
Output: 4
Explanation:
- Step 1: i = 1, Append. nums1 becomes [1, 3, 6, 3].
- Step 2: i = 0, Increment (nums1[0] increases to 2). nums1 becomes [2, 3, 6, 3].
- Step 3: i = 1, Increment (nums1[1] increases to 4). nums1 becomes [2, 4, 6, 3].
- Step 4: i = 2, Decrement (nums1[2] decreases to 5). nums1 becomes [2, 4, 5, 3].
Thus, after 4 operations nums1 is transformed into nums2.
```

**Example 3:**
```
Input:  nums1 = [2], nums2 = [3,4]
Output: 3
Explanation:
- Step 1: i = 0, Increment (nums1[0] increases to 3). nums1 becomes [3].
- Step 2: i = 0, Append. nums1 becomes [3, 3].
- Step 3: i = 1, Increment (nums1[1] increases to 4). nums1 becomes [3, 4].
Thus, after 3 operations nums1 is transformed into nums2.
```

---

## Constraints

- `1 <= n == nums1.length <= 10^5`
- `nums2.length == n + 1`
- `1 <= nums1[i], nums2[i] <= 10^5`
