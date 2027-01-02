# 3741. Minimum Distance Between Three Equal Elements II — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/minimum-distance-between-three-equal-elements-ii/

---

## Solution: Track Last Two Occurrences — O(n) time, O(n) space

**Idea:** The distance of a tuple does not depend on the order of its indices: for sorted indices `a < b < c` it equals `(b - a) + (c - b) + (c - a) = 2 * (c - a)`. So only the outermost two indices matter, and a third equal element just has to lie strictly between them. For a fixed value, the best triple is always three consecutive occurrences (widening the window only increases `c - a`). Hence, when we reach index `i` as the right end `c`, the best left end is the occurrence of the same value **two occurrences back**. The O(n^3) brute force of the easy version is not needed; this is the same idea as "Consecutive Occurrences" there, but keeping only the last two indices per value.

**Algorithm:**
1. Keep `last[v]` and `secondLast[v]` (initially `-1`) for every value `v` in `1..n`.
2. For each index `i` with `v = nums[i]`: if `secondLast[v] != -1`, update `best = min(best, 2 * (i - secondLast[v]))`.
3. Shift the window: `secondLast[v] = last[v]`, `last[v] = i`.
4. Return `-1` if `best` was never updated, otherwise `best`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — one pass with O(1) work per element |
| Space | O(n) — the two index arrays of size n + 1 |
