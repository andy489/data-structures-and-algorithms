# 2276. Count Integers in Intervals — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/count-integers-in-intervals/

---

## Solution: Sorted Disjoint Intervals with Merging — O(log n + k) per `add` (amortized), O(1) per `count`, O(n) space

**Idea:** Keep the covered integers as a sorted list of pairwise disjoint, non-adjacent intervals (stored as parallel arrays `starts` and `ends`) together with the running total `total` of covered integers. Adding `[left, right]` only needs to touch the intervals that overlap or are adjacent to it. Those form one contiguous block in the sorted list, which is located with two binary searches and replaced by the single merged interval. Every interval removed by a merge was created by an earlier `add`, so the removals are amortized O(1) per `add`.

**Algorithm:**
1. `add(left, right)`:
   - `i` = index of the first interval with `end >= left - 1` (binary search on `ends`).
   - `j` = index of the first interval with `start > right + 1` (binary search on `starts`); intervals `i .. j - 1` overlap or touch `[left, right]`.
   - If `i < j`: subtract the lengths of those intervals from `total`, and widen to `left = min(left, starts[i])`, `right = max(right, ends[j - 1])`.
   - Replace intervals `i .. j - 1` by `[left, right]` in both arrays and add `right - left + 1` to `total`.
2. `count()`: return `total`.

Example: after `[2,3]` and `[7,10]`, `total = 6`; adding `[5,8]` merges with `[7,10]` into `[5,10]`, so `total = 2 + 6 = 8`.

**Complexity:**

| | |
|---|---|
| Time | `add`: O(log n) for the binary searches plus O(k) for the `k` merged intervals (amortized O(1) merges) plus the cost of the list shift (a fast memory move); `count`: O(1) |
| Space | O(n) — at most one interval per `add` |
