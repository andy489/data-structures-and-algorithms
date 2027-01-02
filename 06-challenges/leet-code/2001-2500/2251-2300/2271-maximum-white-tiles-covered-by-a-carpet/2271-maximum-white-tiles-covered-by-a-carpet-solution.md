# 2271. Maximum White Tiles Covered by a Carpet — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/maximum-white-tiles-covered-by-a-carpet/

---

## Solution: Sort + Sliding Window over Tiles — O(n log n) time, O(1) extra space

**Idea:** There is always an optimal carpet whose left edge sits exactly at the start `l_i` of some tile range (sliding it left until it touches a range start never loses coverage). So try each `l_i` as the left edge; the carpet then covers `[l_i, l_i + carpetLen - 1]`. After sorting the ranges by `l`, the ranges fully inside the carpet form a contiguous block starting at `i`, and the block's right end `j` only moves forward as `i` increases, so a two-pointer window works. The carpet may also cut the next range `j` partially; add that partial overlap. Coordinates are up to `10^9`, so sums are kept in 64-bit to stay safe.

**Algorithm:**
1. Sort `tiles` by left endpoint.
2. Keep `j` (first range not fully covered) and `covered` (tiles in ranges `i .. j-1`), both starting at 0.
3. For each `i`:
   - If `j < i`, set `j = i` and `covered = 0`.
   - Let `end = l_i + carpetLen - 1`. While `j < n` and `r_j <= end`, add `r_j - l_j + 1` to `covered` and increment `j`.
   - The partial overlap is `max(0, end - l_j + 1)` if `j < n`, else `0`. Update the answer with `covered + partial`.
   - If `j > i`, subtract the length of range `i` from `covered` before moving on.
4. Return the best answer.

**Complexity:**

| | |
|---|---|
| Time | O(n log n) — sorting dominates; both pointers then move forward at most `n` times in total |
| Space | O(1) extra — apart from the sort itself |
