# 3745. Maximize Expression of Three Elements — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/maximize-expression-of-three-elements/

---

## Solution: Two Largest and the Smallest — O(n) time, O(1) space

**Idea:** The expression `a + b - c` grows when `a` and `b` are as large as possible and `c` is as small as possible. Consider the array sorted in non-decreasing order: the positions `0`, `n - 2` and `n - 1` are distinct because `n >= 3`, so taking the two largest values as `a`, `b` and the smallest value as `c` is always a valid choice of distinct indices, and no other choice can beat it. Sorting is unnecessary: one pass is enough to track the two largest values and the smallest value (duplicates are handled by the strict comparisons, so a repeated maximum is counted twice).

**Algorithm:**
1. Keep `max1 >= max2` (the two largest values seen) and `min1` (the smallest value seen).
2. For each value `x`: if `x > max1`, shift `max1` into `max2` and set `max1 = x`; otherwise if `x > max2`, set `max2 = x`. Also update `min1 = min(min1, x)`.
3. Return `max1 + max2 - min1`.

For `nums = [-2,0,5,-2,4]`: `max1 = 5`, `max2 = 4`, `min1 = -2`, so the answer is `5 + 4 - (-2) = 11`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — a single pass over the array |
| Space | O(1) — three variables |
