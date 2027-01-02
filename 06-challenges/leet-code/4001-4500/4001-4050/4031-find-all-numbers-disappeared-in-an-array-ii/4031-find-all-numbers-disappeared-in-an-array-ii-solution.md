# 4031. Find All Numbers Disappeared in an Array II — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array-ii/

---

## Solution: Presence Array + Range Scan — O(n + U) time, O(U) space

**Idea:** All values are at most `10^5`, so we can mark which numbers of `[lower, upper]` occur in `nums` in a boolean array, and then sweep `lower..upper` once, collecting maximal runs of unmarked numbers as `[start, end]` ranges. Because the sweep goes in increasing order, the ranges come out already sorted and maximal.

**Algorithm:**
1. Create `present` of size `upper + 1`, and mark `present[x] = true` for every `x` in `nums` with `x <= upper` (values below `lower` are harmless).
2. Walk `v` from `lower` to `upper`. If `present[v]` is `true`, skip it.
3. Otherwise `start = v`; advance `v` while `v + 1 <= upper` and `v + 1` is not present; then record `[start, v]`.
4. Return the collected ranges (empty when nothing is missing).

For `nums = [3,9,7]`, `lower = 1`, `upper = 12`: the runs of unmarked numbers are `1..2`, `4..6`, `8..8`, `10..12`.

**Complexity:**

| | |
|---|---|
| Time | O(n + U) — `n = nums.length`, `U = upper - lower + 1`; one pass over `nums` and one sweep of the range |
| Space | O(upper) — the presence array (plus the output) |
