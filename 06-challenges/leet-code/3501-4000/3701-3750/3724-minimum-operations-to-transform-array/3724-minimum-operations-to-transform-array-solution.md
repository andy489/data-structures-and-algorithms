# 3724. Minimum Operations to Transform Array — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/minimum-operations-to-transform-array/

---

## Solution: Pointwise Cost + Cheapest Copy — O(n) time, O(1) space

**Idea:** Exactly one element has to be appended (the result is one longer), so the answer contains one append operation. Every original position `i` needs `|nums1[i] - nums2[i]|` increments/decrements to become `nums2[i]`. The appended element must end as `nums2[n]`, and it is a copy of some `nums1[i]` taken at a moment of our choosing. While `nums1[i]` walks from `nums1[i]` to `nums2[i]` it passes through every value in `[lo, hi] = [min, max]` of the two, so copying it when it equals `nums2[n]` is free if `nums2[n]` lies in that range. Otherwise the copy has to travel the distance from `nums2[n]` to the nearest end of the range (copy at the start or at the end, whichever is closer).

**Algorithm:**
1. Start with `total = 1` for the append and `target = nums2[n]`.
2. For each `i` add `|nums1[i] - nums2[i]|` to `total`.
3. Compute the distance from `target` to the interval `[min(nums1[i], nums2[i]), max(nums1[i], nums2[i])]` (0 if inside) and keep the minimum over all `i` as `extra`.
4. Return `total + extra`.

For `nums1 = [2,8]`, `nums2 = [1,7,3]`: the pointwise cost is `1 + 1 = 2`, plus the append gives 3. The target `3` is at distance 1 from `[1,2]` and 4 from `[7,8]`, so `extra = 1` and the answer is `4`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — one pass over the arrays |
| Space | O(1) — a few counters |
