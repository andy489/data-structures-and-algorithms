# 3750. Minimum Number of Flips to Reverse Binary String — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/minimum-number-of-flips-to-reverse-binary-string/

---

## Solution: Count Mismatched Mirror Pairs — O(log n) time, O(log n) space

**Idea:** Position `i` of the target (the reverse of the original `s`) must equal the original `s[L-1-i]`. Position `i` of the current string already holds `s[i]`, so it is correct exactly when `s[i] == s[L-1-i]`. Each position is fixed independently with at most one flip, so the answer is the number of positions `i` with `s[i] != s[L-1-i]`. These positions come in mirrored pairs `(i, L-1-i)`: if one of them mismatches, so does the other. Therefore the answer is `2 * (number of mismatched pairs)`, where only the first half `i < L/2` needs to be checked (the middle character of an odd-length string always matches itself).

**Algorithm:**
1. Build the binary string `s` of `n` (no leading zeros) with length `L`.
2. For `i` from `0` to `L/2 - 1`, if `s[i] != s[L-1-i]`, add `2` to the answer.
3. Return the answer.

For `n = 10`, `s = "1010"`: pairs `(1,0)` and `(0,1)` both mismatch, so the answer is `2 * 2 = 4`.

**Complexity:**

| | |
|---|---|
| Time | O(log n) — at most half of the binary digits are inspected |
| Space | O(log n) — the binary string |
