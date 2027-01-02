# 4056. Number of Intersecting Interval Pairs I — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/number-of-intersecting-interval-pairs-i/

---

## Solution: Check Every Pair — O(n^2) time, O(1) space

**Idea:** Two closed intervals `[a, b]` and `[c, d]` share at least one point exactly when the later of the two starts is not after the earlier of the two ends: `max(a, c) <= min(b, d)`. Touching at an endpoint (`max(a, c) == min(b, d)`) counts as an intersection. With `n <= 100` we can simply test every pair.

**Algorithm:**
1. Set `count = 0`.
2. For every pair `i < j`, check `max(start_i, start_j) <= min(end_i, end_j)`.
3. If it holds, increment `count`.
4. Return `count`.

**Complexity:**

| | |
|---|---|
| Time | O(n^2) — every pair is examined once, with an O(1) check |
| Space | O(1) — only a counter is used |
