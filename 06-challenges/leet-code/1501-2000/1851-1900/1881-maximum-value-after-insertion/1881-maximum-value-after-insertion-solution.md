# 1881. Maximum Value after Insertion — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/maximum-value-after-insertion/

---

## Solution: Greedy Linear Scan — O(n) time, O(n) space

**Idea:** To maximize a positive number, insert `x` at the leftmost position where the existing digit is smaller than `x` (replacing a smaller leading digit with a larger one increases the value). For a negative number, to maximize (minimize the absolute value), insert `x` at the leftmost position where the existing digit is larger than `x`. If no such position is found, append `x` at the end.

**Algorithm:**
1. Check if `n` is negative by testing the first character.
2. For positive `n`, scan left to right from index `0`; for negative `n`, scan from index `1` (skipping the `-` sign).
3. At each index `i`, compare the current digit to `x`:
   - Positive case: if `digit < x`, insert `x` before index `i` and return.
   - Negative case: if `digit > x`, insert `x` before index `i` and return.
4. If the loop completes without inserting, append `x` at the end and return.

**Complexity:**

| | |
|---|---|
| Time | O(n) — single left-to-right scan of the string |
| Space | O(n) — building the result string via concatenation |
