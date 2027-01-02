# 4030. Check ASCII Palindromic — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/check-ascii-palindromic/

---

## Solution: Build the Binary String + Two Pointers — O(n) time, O(n) space

**Idea:** The statement describes the construction directly, and with `n <= 100` the binary string has at most `800` bits, so we can simply build it and run the standard two-pointer palindrome check. Each character is written as exactly 8 bits (most significant bit first), so leading zeros are included automatically.

**Algorithm:**
1. For each character `c` of `s`, append the bits `(c >> b) & 1` for `b = 7, 6, ..., 0` to a buffer `bits`.
2. Set `lo = 0`, `hi = bits.length - 1`.
3. While `lo < hi`, if `bits[lo] != bits[hi]` return `false`; otherwise move both pointers inwards.
4. If the loop finishes, return `true`.

For `s = "ff"`: `f = 102 = 01100110`, so `bits = 0110011001100110`, which reads the same in both directions, hence `true`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — 8 bits per character are generated, then one pass of the two-pointer check |
| Space | O(n) — the buffer holding `8n` bits |
