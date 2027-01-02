# 2280. Minimum Lines to Represent a Line Chart — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/minimum-lines-to-represent-a-line-chart/

---

## Solution: Sort + Cross Product of Consecutive Segments — O(n log n) time, O(1) extra space

**Idea:** The chart connects points that are adjacent in day order, so sort by day first. A new line is needed exactly where the direction changes, i.e. where two consecutive segments are not collinear. Comparing slopes with division risks precision errors (`dy / dx` as a double), so test collinearity with the cross product of the two segment vectors instead: `(dx1, dy1)` and `(dx2, dy2)` are parallel iff `dx1 * dy2 == dx2 * dy1`. Each product can reach `10^18`, so it needs 64-bit arithmetic (`long` in Java/C#, `BigInt` in JavaScript).

**Algorithm:**
1. Sort `stockPrices` by day.
2. If there is a single point, return `0`; otherwise start with `lines = 1`.
3. For every index `i >= 2`, let `(dx1, dy1) = p[i-1] - p[i-2]` and `(dx2, dy2) = p[i] - p[i-1]`.
4. If `dx1 * dy2 != dx2 * dy1`, the direction changed: increment `lines`.
5. Return `lines`.

**Complexity:**

| | |
|---|---|
| Time | O(n log n) — sorting; the scan is O(n) |
| Space | O(1) extra — apart from the sort itself |
