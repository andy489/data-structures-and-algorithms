# 2278. Percentage of Letter in String — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/percentage-of-letter-in-string/

---

## Solution: Count and Integer Division — O(n) time, O(1) space

**Idea:** Count how many characters equal `letter`, then compute `count * 100 / n` with integer division. Multiplying by 100 *before* dividing keeps the arithmetic exact and the integer division rounds down, as required.

**Algorithm:**
1. Count the characters of `s` equal to `letter`.
2. Return `count * 100 / s.length` using integer (floor) division.

**Complexity:**

| | |
|---|---|
| Time | O(n) — one pass over the string |
| Space | O(1) — a single counter |
