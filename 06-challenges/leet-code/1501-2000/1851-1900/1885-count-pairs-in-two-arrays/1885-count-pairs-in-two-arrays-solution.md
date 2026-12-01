# 1885. Count Pairs in Two Arrays — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/count-pairs-in-two-arrays/

---

## Solution: Sort + Two Pointers — O(n log n) time, O(n) space

**Idea:**

The condition `nums1[i] + nums1[j] > nums2[i] + nums2[j]` can be rewritten as:

```
(nums1[i] - nums2[i]) + (nums1[j] - nums2[j]) > 0
```

Let `diff[k] = nums1[k] - nums2[k]`. We need to count pairs `(i, j)` with `i < j` where `diff[i] + diff[j] > 0`.

After sorting `diff`, use two pointers `lo = 0` and `hi = n - 1`:
- If `diff[lo] + diff[hi] > 0`: all elements from `lo` to `hi - 1` paired with `hi` satisfy the condition (since `diff` is sorted). Add `hi - lo` pairs and move `hi` left.
- Otherwise: `diff[lo]` is too small to pair with anything at or before `hi`, so advance `lo` right.

**Algorithm:**
1. Build `diff[k] = nums1[k] - nums2[k]` for all `k`.
2. Sort `diff`.
3. Initialize `lo = 0`, `hi = n - 1`, `count = 0`.
4. While `lo < hi`:
   - If `diff[lo] + diff[hi] > 0`: `count += hi - lo`; `hi--`.
   - Else: `lo++`.
5. Return `count`.

**Complexity:**

| | |
|---|---|
| Time | O(n log n) — dominated by sorting |
| Space | O(n) — for the `diff` array |
