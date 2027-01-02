# 4086. Minimum Interval Selection to Cover Target Intervals — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/minimum-interval-selection-to-cover-target-intervals/

---

## Solution: Merge Targets + Greedy Farthest Reach with Prefix Maximum — O((a + t) log t + C) time, O(C) space

Here `a` and `t` are the numbers of available and target intervals, and `C = 10^5` is the largest coordinate.

**Idea:** Only the union of the targets has to be covered, so first merge the target intervals into disjoint closed components (two targets merge when the next start is `<=` the current end, since they then share a real point; `[1,2]` and `[3,4]` stay separate because the real gap `(2, 3)` needs no cover). Then run the classic greedy interval cover from left to right: keep `covered`, meaning every required point `<= covered` is already covered, and repeatedly pick the available interval that starts at or before the next required point and reaches farthest right. The farthest reach for any position is a prefix maximum `reach[x] = max end among available intervals with start <= x`, precomputed in `O(C)`.

There are two situations for the next uncovered required point:
- It lies inside the current component (`a <= covered < b`): the points just right of `covered` must be covered, so we need an interval with start `<= covered` and end **strictly greater** than `covered`; take `reach[covered]`, fail if it is `<= covered`. (Touching endpoints are fine: `[1,2]` and `[2,3]` cover `[1,3]`.)
- It is the start `a` of a new component (`covered < a`): we need an interval containing the point `a`, so take `reach[a]` and fail if it is `< a`.

Because one chosen interval may extend over several components, `covered` is carried across components and a component with `b <= covered` is skipped.

**Algorithm:**
1. Build `reach[0..C+1]`: set `reach[start] = max(reach[start], end)` for each available interval, then take a running prefix maximum.
2. Sort the targets by start and merge them into components `[a, b]`.
3. Set `covered = 0`, `count = 0`. For each component, skip it if `b <= covered`; otherwise while `covered < b`:
   1. if `covered >= a`, set `next = reach[covered]` and return `-1` when `next <= covered`;
   2. else set `next = reach[a]` and return `-1` when `next < a`;
   3. set `covered = next` and increment `count`.
4. Return `count`.

**Complexity:**

| | |
|---|---|
| Time | O(a + t log t + C) — sorting the targets, prefix maximum over the coordinates, and each greedy step advances `covered` using one selected interval |
| Space | O(C + t) — the `reach` array and the merged components |
