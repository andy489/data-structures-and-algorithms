# 4121. Minimum Cost to Make All Array Elements Equal — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/minimum-cost-to-make-all-array-elements-equal/

---

## Solution: Best Maximal Run of Equal Values — O(n) time, O(1) space

**Idea:** Values are only ever copied, so the final common value `v` is the value of some pivot index `i` with `0 < i < n - 1`. Take a maximal run `[l..r]` of equal values `v` that contains at least one such pivot index. One prefix operation at `l` (cost `l * v`) fills everything to the left of the run, and one suffix operation at `r` (cost `(n - 1 - r) * v`) fills everything to the right. If the run already touches an end of the array (`l = 0` or `r = n - 1`), that side needs no operation and costs `0`. Larger runs only shrink the side costs, so it suffices to consider maximal runs; the answer is the minimum over all of them. This matches an exhaustive Dijkstra search over all reachable arrays on thousands of small random inputs.

**Algorithm:**
1. Scan the array and split it into maximal runs `[l..r]` of equal values `v`.
2. Skip a run if it contains no index in `[1, n - 2]`, i.e. if `max(l, 1) > min(r, n - 2)`.
3. Otherwise its cost is `left + right`, with `left = 0` if `l == 0` else `l * v`, and `right = 0` if `r == n - 1` else `(n - 1 - r) * v`.
4. Return the minimum cost over all valid runs (use 64-bit integers: the cost can reach about `10^5 · 10^9`).

For `[3,4,4,5,4,4,3]`: run `[4,5]` of value `4` costs `4 * 4 + 1 * 4 = 20`, and run `[1,2]` costs `1 * 4 + 4 * 4 = 20`, so the answer is 20.

**Complexity:**

| | |
|---|---|
| Time | O(n) — one pass over the runs |
| Space | O(1) — a few counters |
