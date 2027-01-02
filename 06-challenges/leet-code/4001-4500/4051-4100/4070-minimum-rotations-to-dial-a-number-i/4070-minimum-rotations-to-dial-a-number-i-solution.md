# 4070. Minimum Rotations to Dial a Number I — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/minimum-rotations-to-dial-a-number-i/

---

## Solution: Greedy Circular Distance — O(n) time, O(1) space

**Idea:** The digits must be dialed in order, so after dialing a digit the pointer sits exactly on it. Hence each step is independent: moving from digit `a` to digit `b` on a circular dial of 10 digits costs `min(|a - b|, 10 - |a - b|)` (go directly, or the other way around). The answer is the sum of these costs over consecutive digits, starting from the pointer at `0`.

**Algorithm:**
1. Set `pos = 0` and `total = 0`.
2. For each character `c` of `s`, let `d = |c - pos|`; add `min(d, 10 - d)` to `total` and set `pos = c`.
3. Return `total`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — one pass over the string (`n = 10`) |
| Space | O(1) — a couple of integer variables |
