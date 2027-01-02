# 3723. Maximize Sum of Squares of Digits — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/maximize-sum-of-squares-of-digits/

---

## Solution: Greedy — Pack As Many 9s As Possible — O(num) time, O(num) space

**Idea:** For a fixed total, the sum of squares is maximised by making the digits as uneven as possible (the square function is convex): as many `9`s as possible, then one leftover digit, then zeros. Among the arrangements with this maximum score, the largest number puts the big digits first, i.e. the digits are in non-increasing order. If `sum > 9 * num` no good integer exists. Otherwise the leading digit is `9` or the leftover digit, which is non-zero because `sum >= 1`, so the number really has `num` digits.

**Algorithm:**
1. If `sum > 9 * num`, return `""`.
2. Let `nines = sum / 9` and `rest = sum % 9`.
3. Output `nines` copies of `'9'`, then the single digit `rest` if `rest > 0`, then fill with `'0'` up to length `num`.

For `num = 2, sum = 17`: `nines = 1`, `rest = 8`, result `"98"`. For `num = 2, sum = 3`: `nines = 0`, `rest = 3`, result `"30"`.

**Complexity:**

| | |
|---|---|
| Time | O(num) — building the output string |
| Space | O(num) — the output string |
