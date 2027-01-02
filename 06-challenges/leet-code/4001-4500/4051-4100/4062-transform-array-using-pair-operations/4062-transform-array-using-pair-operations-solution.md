# 4062. Transform Array Using Pair Operations — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/transform-array-using-pair-operations/

---

## Solution: Sum Invariant — O(n) time, O(1) space

**Idea:** An operation changes `source[i]` by `source[j] - delta` and sets `source[j]` to `delta`, so the change of `source[j]` is `delta - source[j]` and the change of `source[i]` is exactly the opposite. The **sum of the array is invariant**, hence `sum(source) == sum(target)` is necessary.

It is also sufficient (the array has at least 2 elements). Use index `0` as a "sink": for every `j = 1..n-1`, apply the operation with `i = 0`, `j`, and `delta = target[j]`. This fixes `source[j] = target[j]` and moves the difference into `source[0]`. After all `n - 1` operations, positions `1..n-1` match `target`, and since the total sum is preserved and equal, `source[0] == target[0]` automatically.

**Algorithm:**
1. Compute `sum(source)` and `sum(target)` as 64-bit values (they reach about `10^14`).
2. Return `true` iff they are equal.

**Complexity:**

| | |
|---|---|
| Time | O(n) — one pass over each array |
| Space | O(1) — two running sums |
