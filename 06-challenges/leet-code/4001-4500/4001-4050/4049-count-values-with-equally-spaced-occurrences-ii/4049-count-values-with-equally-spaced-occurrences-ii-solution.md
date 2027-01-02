# 4049. Count Values With Equally Spaced Occurrences II — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/count-values-with-equally-spaced-occurrences-ii/

---

## Solution: Group Indices by Value, Check Constant Gap — O(n) time, O(n) space

**Idea:** Same grouping as in [4048](../4048-count-values-with-equally-spaced-occurrences-i/4048-count-values-with-equally-spaced-occurrences-i-solution.md): store the increasing list of indices for every value. Now a value with `m >= 3` occurrences is special when all consecutive gaps are equal, i.e. the indices form an arithmetic progression. Each list is checked with one linear pass, so the total work over all lists is linear in `n`. Values are up to `10^9`, so a hash map (not an array) is used.

**Algorithm:**
1. Build `indicesByValue`, mapping each value to the list of its indices in increasing order.
2. For each list with at least three indices, take `gap = indices[1] - indices[0]` and verify that `indices[j] - indices[j - 1] == gap` for every `j >= 2`, stopping early on the first mismatch.
3. Count the lists that pass and return that count.

For `nums = [8,8,8,8]`: `8 -> [0,1,2,3]`, all gaps are `1`, so the answer is `1`. For `[8,6,6,8,8]`: `8 -> [0,3,4]` has gaps `3, 1`, and `6` occurs twice, so the answer is `0`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — grouping is one pass and every index is examined at most once in the gap check |
| Space | O(n) — the index lists hold every index once |
