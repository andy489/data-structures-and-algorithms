# 2264. Largest 3-Same-Digit Number in String — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/largest-3-same-digit-number-in-string/

---

## Solution: Single Scan — O(n) time, O(1) space

**Idea:** A good integer is three equal adjacent characters, so it is fully described by its digit `d` (`"ddd"`). Comparing good integers as numbers is the same as comparing their digit, which is the same as comparing the characters. Scan every window of length 3 and remember the largest digit character that forms a triple; the answer is that character repeated three times, or the empty string if none was found.

**Algorithm:**
1. Keep `best` as the largest triple digit seen so far (initially none).
2. For each index `i` from `0` to `n - 3`, if `num[i] == num[i+1] == num[i+2]`, update `best = max(best, num[i])`.
3. Return `best` repeated three times, or `""` if no triple was found.

**Complexity:**

| | |
|---|---|
| Time | O(n) — one pass over the string |
| Space | O(1) — only a single character is stored |
