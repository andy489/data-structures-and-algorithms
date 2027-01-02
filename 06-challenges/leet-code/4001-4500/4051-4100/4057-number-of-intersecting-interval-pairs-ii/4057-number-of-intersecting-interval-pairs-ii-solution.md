# 4057. Number of Intersecting Interval Pairs II — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/number-of-intersecting-interval-pairs-ii/

---

## Solution: Complement Counting with Sorted Ends and Binary Search — O(n log n) time, O(n) space

**Idea:** Count the pairs that do **not** intersect and subtract them from the total `n(n - 1) / 2`. Two intervals are disjoint exactly when one of them ends strictly before the other starts, i.e. `end_a < start_b` for some ordering `(a, b)`. For a disjoint pair only one of the two orderings can satisfy this (the other would need `end_b < start_a`, which together with `start_b <= end_b` and `start_a <= end_a` is impossible), so counting ordered pairs `(a, b)` with `end_a < start_b` counts every disjoint unordered pair exactly once. An interval never satisfies `end_a < start_a`, so no self-pairs are counted.

If the `end` values are sorted, the number of intervals `a` with `end_a < start_b` is found with one binary search per interval `b`.

**Algorithm:**
1. Collect all `end_i` values and sort them.
2. For every interval `b`, add the number of ends strictly smaller than `start_b` (lower bound of `start_b` in the sorted ends) to `disjoint`.
3. Return `n(n - 1) / 2 - disjoint`.

The result can reach about `5 * 10^9`, so 64-bit integers are needed in Java.

**Complexity:**

| | |
|---|---|
| Time | O(n log n) — sorting plus `n` binary searches |
| Space | O(n) — the sorted array of end points |
