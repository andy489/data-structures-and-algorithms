# 4117. Minimum Range After Sum Operations — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/minimum-range-after-sum-operations/

---

## Solution: Closed Form on the Sorted Triple — O(1) time, O(1) space

**Idea:** Sort the triple as `x <= y <= z`. Replacing a number with the sum of the other two always produces a value at least as large as both of them, so the replaced number becomes the new maximum:

- Replace `z` by `x + y`: the triple is `{x, y, x + y}`, with range `(x + y) - x = y`.
- Replace `y` by `x + z`: the triple is `{x, z, x + z}`, with range `(x + z) - x = z`.
- Replace `x` by `y + z`: the triple is `{y, z, y + z}`, with range `(y + z) - y = z`.
- Do nothing: the range is `z - x`.

Since `z >= y`, the best of these is `min(z - x, y)`. More operations never help: after the first operation the triple has the form `{p, q, p + q}` with range `max(p, q)`, and any further operation either keeps that triple (re-replacing the sum) or replaces `p` or `q` by a value larger than `p + q`, which makes the range at least `p + q`, so the range never decreases again.

**Algorithm:**
1. Compute the minimum, maximum and middle value `x`, `z`, `y` of `a, b, c` (the middle one is `a + b + c - x - z`).
2. Return `min(z - x, y)`.

**Complexity:**

| | |
|---|---|
| Time | O(1) — a constant number of arithmetic operations |
| Space | O(1) — no extra storage |
