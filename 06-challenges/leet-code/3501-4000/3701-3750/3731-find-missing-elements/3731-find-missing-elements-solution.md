# 3731. Find Missing Elements — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/find-missing-elements/

---

## Solution: Presence Array over the Value Range — O(n + V) time, O(V) space

**Idea:** Values are small (`1..100`), so mark which values occur in a boolean array, then walk the range between the minimum and the maximum and collect every value that was not marked. The walk is in increasing order, so the result is already sorted.

**Algorithm:**
1. Find `lo = min(nums)` and `hi = max(nums)`, and mark every `x` in `nums` as present.
2. For each `v` from `lo + 1` to `hi - 1`, if `v` is not present, append it to the answer.
3. Return the answer (empty when nothing is missing).

**Complexity:**

| | |
|---|---|
| Time | O(n + V) — one pass over `nums` plus one pass over the range, `V = max - min` |
| Space | O(V) — the presence array (at most 101 entries here) |
