# 4092. Binary Digit Score — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/binary-digit-score/

---

## Solution: Population Count — O(1) time, O(1) space

**Idea:** The score depends only on the number of set bits of `a` and `b`. Count them with a population count, then apply the two cases of the definition. Since `a >= 1`, `s1 >= 1`, so the integer division `s2 / s1` is always safe.

**Algorithm:**
1. Compute `s1` = number of set bits in `a` and `s2` = number of set bits in `b`.
2. If `s1 >= s2`, return `s1 * s2`.
3. Otherwise, return `s2 / s1` (integer division).

**Complexity:**

| | |
|---|---|
| Time | O(1) — the inputs are at most 100, so counting bits takes a constant number of steps |
| Space | O(1) — only a few integers are stored |
