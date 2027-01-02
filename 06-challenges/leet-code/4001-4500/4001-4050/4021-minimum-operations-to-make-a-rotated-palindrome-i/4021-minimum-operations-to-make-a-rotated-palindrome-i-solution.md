# 4021. Minimum Operations to Make a Rotated Palindrome I — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/minimum-operations-to-make-a-rotated-palindrome-i/

---

## Solution: Try Every Rotation — O(n^2) time, O(1) space

**Idea:** Incrementing a character never depends on its position, and rotating only moves characters around, so the final string is always some rotation of `s` with increments applied. Rotating `r` times yields `t[i] = s[(r + i) mod n]`, and rotating `n` or more times is never useful (it repeats a rotation already reachable with fewer left rotates), so only `r` in `[0, n-1]` matters. For a fixed rotation, the palindrome condition is independent per mirrored pair `(t[i], t[n-1-i])`. Making the two letters equal by incrementing one of them cyclically costs `min(d, 26 - d)` where `d = |a - b|`. The middle character of an odd-length string costs nothing.

**Algorithm:**
1. For each `r` in `0 .. n-1`, start with `cost = r` (the left rotations).
2. For each `i` in `0 .. n/2 - 1`, take `a = s[(r + i) mod n]` and `b = s[(r + n - 1 - i) mod n]`, and add `min(|a - b|, 26 - |a - b|)` to `cost`.
3. Return the minimum `cost` over all `r`.

For `s = "abc"`: `r = 0` gives `"abc"`, whose pair `(a, c)` costs `2`, so the total is `0 + 2 = 2`; `r = 1` gives `"bca"`, whose pair `(b, a)` costs `1`, so the total is `1 + 1 = 2`; `r = 2` gives `"cab"`, pair `(c, b)` costs `1`, total `3`. The minimum is `2`.

**Complexity:**

| | |
|---|---|
| Time | O(n^2) — n rotations, O(n) to evaluate each |
| Space | O(1) — only counters (O(n) for the letter-value array in Python and JS) |
