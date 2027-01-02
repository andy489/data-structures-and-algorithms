# 4095. Count Frequency Staircase Subarrays II — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/count-frequency-staircase-subarrays-ii/

---

## Solution: Candidate Lengths from Next Occurrences — O(n * sqrt(n)) candidate windows, O(n + max(nums)) space

**Idea:** A staircase with `k` distinct values has length `k(k+1)/2`, so starting at `i` only the ends `e = i + k(k+1)/2 - 1` can work, and `k <= sqrt(2n)` (about 316 for `n = 5 * 10^4`). That is at most `O(n * sqrt(n))` candidate windows, but most of them can be discarded in `O(1)` using next-occurrence arrays:

- `nums[i]` is the first distinct value, so it must occur exactly once: `e < nxt[i]`.
- `nums[i + 1]` is the second distinct value (for `k >= 2`), so it must occur exactly twice: `nxt[i + 1] <= e < nxt[nxt[i + 1]]`.

(`nxt[p]` is the next position holding the same value as `nums[p]`, or `n` if none.) Together these give an interval `[lo, hi]` of allowed ends, and only the triangular lengths that land in it are checked. For an array of distinct values, or with a value repeated in the wrong places, the interval is empty and the start costs `O(1)`.

A surviving window `[i, e]` is verified by walking its positions. Every time a value is met for the first time, it is the `d`-th distinct value, so it must occur exactly `d` times in the window. This is checked in `O(1)` with the positions of each value stored in sorted order (counting-sort layout `order[]`, and `rank[p]` = index of position `p` in that layout): the `d`-th occurrence `order[rank[p] + d - 1]` must be `<= e` and the next one must be `> e`. The walk stops at the first mismatch. If it finishes, every position belongs to a value whose count equals its first-appearance rank, so the window has exactly `1 + 2 + ... + d = k(k+1)/2` elements, and it is a staircase.

**Algorithm:**
1. Build `order`, `start`, `rank` (positions grouped by value) and `nxt`.
2. Start with `res = n` (every single element is a staircase).
3. For each `i` in `0..n-2`: let `lo = nxt[i + 1]`, `hi = min(nxt[i], nxt[lo]) - 1`. If `lo > hi`, skip.
4. Find the smallest `k >= 2` with `i + k(k+1)/2 - 1 >= lo`, and iterate the ends `e = i + k(k+1)/2 - 1 <= hi`.
5. For each such `e`, walk `i..e` as described above (using a timestamp array to detect first occurrences); if it passes, do `res++`.
6. Return `res`.

**Complexity:**

| | |
|---|---|
| Time | O(n * sqrt(n)) candidate windows, each pruned by the interval above and checked with an early-exit walk (worst case O(length) for a true staircase); it runs in well under a second on `n = 5 * 10^4` inputs such as random, all-equal, paired values and nested staircases |
| Space | O(n + max(nums)) — `order`, `rank`, `nxt` and the value-indexed arrays |
