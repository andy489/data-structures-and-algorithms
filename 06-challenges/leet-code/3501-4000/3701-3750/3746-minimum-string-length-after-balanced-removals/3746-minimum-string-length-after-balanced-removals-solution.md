# 3746. Minimum String Length After Balanced Removals — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/minimum-string-length-after-balanced-removals/

---

## Solution: Count Difference — O(n) time, O(1) space

**Idea:** Every removal deletes the same number of `'a'` and `'b'` characters, so the difference `countA - countB` never changes. Hence the final length is at least `|countA - countB|`. This bound is always reachable: while both letters are still present, the string contains an adjacent pair `"ab"` or `"ba"` (otherwise it would consist of a single repeated letter), and removing that pair decreases both counts by one. Repeat until one letter is exhausted; what remains is exactly `|countA - countB|` copies of the majority letter.

**Algorithm:**
1. Count the number of `'a'` characters, `countA`. Then `countB = n - countA`.
2. Return `|countA - countB| = |2 * countA - n|`.

For `s = "aaabb"`: `countA = 3`, `n = 5`, so the answer is `|6 - 5| = 1`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — one pass to count the `'a'` characters |
| Space | O(1) — a single counter |
