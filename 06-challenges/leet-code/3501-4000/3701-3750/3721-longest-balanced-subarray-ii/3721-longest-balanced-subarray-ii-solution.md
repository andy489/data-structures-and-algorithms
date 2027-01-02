# 3721. Longest Balanced Subarray II — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/longest-balanced-subarray-ii/

---

## Solution: Sweep the Right End + Segment Tree (Range Add, Leftmost Zero) — O(n log n) time, O(n + V) space

**Idea:** The O(n²) scan of the easy version is too slow for `n = 10^5`, so instead of recomputing the balance for every start we maintain it for all starts at once. Sweep the right end `r` from left to right and let `val[l]` be `(distinct even) - (distinct odd)` in `nums[l..r]`. When `nums[r]` arrives with previous occurrence `p` (or `-1`), it is a new distinct value exactly for the starts `l` in `[p + 1, r]`, so we add `+1` (even) or `-1` (odd) to that range. The answer for this `r` is `r - l + 1` for the smallest `l` with `val[l] == 0`.

Finding the smallest zero is easy with a segment tree storing the minimum and maximum of each node: moving `l` by one changes `val` by at most 1, so a range contains a zero if and only if `min <= 0 <= max`, and we can descend to the leftmost zero. Positions `l > r` still hold `0` and are ignored (a hit with `l > r` is not counted).

**Algorithm:**
1. Build a segment tree over indices `0..n-1` (padded to a power of two; padding leaves stay `0` and are ignored) with lazy range add, storing `min` and `max` per node; all values start at `0`. Keep `lastIndexByValue` (initially `-1`).
2. For each `r`: let `v = nums[r]`, `delta = +1` if `v` is even else `-1`. Range-add `delta` on `[lastIndexByValue[v] + 1, r]` and set `lastIndexByValue[v] = r`.
3. Descend from the root to the leftmost leaf `l` whose value is `0`: go to a child only if `min <= 0 <= max` there, trying the left child first. If `l` exists and `l <= r`, update the answer with `r - l + 1`.
4. Return the answer.

**Complexity:**

| | |
|---|---|
| Time | O(n log n) — one range update and one descent of O(log n) per element |
| Space | O(n + V) — the segment tree arrays (`min`, `max`, `lazy`) and the `lastIndexByValue` array of size `V = 10^5` |
