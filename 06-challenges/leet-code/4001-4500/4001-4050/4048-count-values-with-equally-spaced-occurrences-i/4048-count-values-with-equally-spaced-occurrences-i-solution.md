# 4048. Count Values With Equally Spaced Occurrences I — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/count-values-with-equally-spaced-occurrences-i/

---

## Solution: Group Indices by Value — O(n) time, O(n) space

**Idea:** Whether a value is special depends only on the sorted list of indices where it occurs. Scanning the array left to right and appending each index to the list of its value keeps every list sorted. A value is special exactly when its list has three entries `i1 < i2 < i3` with `i2 - i1 == i3 - i2`. (Problem II, [4049](../4049-count-values-with-equally-spaced-occurrences-ii/4049-count-values-with-equally-spaced-occurrences-ii-solution.md), generalises this to any number of occurrences of at least three.)

**Algorithm:**
1. Build `indicesByValue`, mapping each value to the list of its indices in increasing order.
2. For each list, count it when `size == 3` and the two gaps `i2 - i1` and `i3 - i2` are equal.
3. Return the count.

For `nums = [1,8,1,5,1,5,8,5]`: `1 -> [0,2,4]` (gaps 2, 2, special), `8 -> [1,6]` (two occurrences), `5 -> [3,5,7]` (gaps 2, 2, special), so the answer is `2`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — one pass to group, then a constant check per distinct value |
| Space | O(n) — the index lists hold every index once |
