# 1855. Maximum Distance Between a Pair of Values — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/maximum-distance-between-a-pair-of-values/

---

## Solution: Two Pointers — O(n + m) time, O(1) space

**Idea:** Since both arrays are non-increasing, we can walk two pointers simultaneously. For each position, if the current pair `(i, j)` is valid (`nums1[i] <= nums2[j]`), we try to extend the distance by advancing `j`. If it is not valid, we must advance `i` (a larger `i` gives a smaller `nums1[i]`, which may satisfy the constraint). Because both arrays are sorted descending, moving `j` to the right only keeps `nums2[j]` the same or smaller, and moving `i` to the right only keeps `nums1[i]` the same or smaller — we can never go back, so O(n + m) is sufficient.

**Algorithm:**
1. Initialise `i = j = 0`, `ans = 0`.
2. While `i < n` and `j < m`:
   - If `nums1[i] <= nums2[j]`, update `ans = max(ans, j - i)` and advance `j`.
   - Otherwise advance `i` (current `i` can never produce a valid pair with any `j >= current_j` because `nums1[i] > nums2[j] >= nums2[j+1] >= ...`).
3. Return `ans`.

**Complexity:**

| | |
|---|---|
| Time | O(n + m) — each pointer advances at most once per step |
| Space | O(1) — no auxiliary data structures |

---

## Solution 2: Binary Search — O(n log m) time, O(1) space

**Idea:** For each index `i` in `nums1`, we want the rightmost index `j >= i` in `nums2` such that `nums2[j] >= nums1[i]`. Since `nums2` is non-increasing, `nums2[i..m-1]` is also non-increasing, and we binary-search for the last position where the value is at least `nums1[i]`.

**Algorithm:**
1. For each `i` from `0` to `n - 1`, binary-search `nums2[i..m-1]` for the rightmost `j` with `nums2[j] >= nums1[i]`.
2. Update `ans` with `j - i`.
3. Return `ans`.

**Complexity:**

| | |
|---|---|
| Time | O(n log m) — one binary search per element of nums1 |
| Space | O(1) — no auxiliary data structures |
