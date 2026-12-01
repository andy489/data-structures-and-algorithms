# 1869. Longer Contiguous Segments of Ones than Zeros — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/longer-contiguous-segments-of-ones-than-zeros/

---

## Solution: Linear Scan — O(n) time, O(1) space

**Idea:** A single pass through the string tracking the current run length and the maximum run lengths for `'1'` and `'0'` separately. Return `true` if the max for `'1'` strictly exceeds the max for `'0'`.

**Algorithm:**
1. Walk through `s` tracking `cur` (current run length) and `max1`, `max0`.
2. When the character matches the previous one, increment `cur`; otherwise reset `cur = 1`.
3. Update `max1` or `max0` based on the current character.
4. Return `max1 > max0`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — single pass through the string |
| Space | O(1) — only a handful of integer counters |
