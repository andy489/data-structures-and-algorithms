# 1854. Maximum Population Year — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/maximum-population-year/

---

## Solution: Difference Array — O(n) time, O(1) space

**Idea:** Model population changes as a difference array over the fixed year range 1950–2050 (101 slots). For each person, increment the entry at their birth year and decrement at their death year (since they are not counted in the death year). A single prefix-sum pass then gives the population for each year, and we track the first year achieving the maximum.

**Algorithm:**
1. Allocate `diff[0..100]` mapping index `i` to year `1950 + i`.
2. For each log `[birth, death]`: `diff[birth - 1950]++`, `diff[death - 1950]--`.
3. Scan `i` from 0 to 100, maintaining a running `pop += diff[i]`. Whenever `pop > maxPop`, update `maxPop` and record `bestYear = 1950 + i`.
4. Return `bestYear`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — one pass over logs to fill the difference array, one fixed-length pass (101 iterations) to find the answer |
| Space | O(1) — the difference array has fixed size 101, independent of input |
