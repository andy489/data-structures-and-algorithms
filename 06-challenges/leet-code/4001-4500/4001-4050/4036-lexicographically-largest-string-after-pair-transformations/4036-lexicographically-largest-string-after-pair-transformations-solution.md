# 4036. Lexicographically Largest String After Pair Transformations — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/lexicographically-largest-string-after-pair-transformations/

---

## Solution: Binary Representation (Greedy) — O(n log A) time, O(1) extra space

**Idea:** Letter `'a' + b` is worth `2^b` copies of `'a'`, because each merge of two equal letters doubles the value. To make the string lexicographically largest we want the largest possible first letter, then the largest possible second letter, and so on. Greedily, the first letter is the largest `b` with `2^b <= x`; the remaining `x - 2^b` units are handled the same way, and they can never produce the same letter again without being merged into it. This gives exactly the set bits of `x` written from the most significant to the least significant, e.g. `5 = 101` gives `"ca"` and `7 = 111` gives `"cba"`. The only exception is `'z'`, which cannot be merged further (`'z'` is worth `2^25`), so the leading part is `x >> 25` copies of `'z'` followed by the set bits of the low 25 bits. For `x <= 10^8` that is at most 2 copies of `'z'`. The greedy was checked against an exhaustive search of all reachable strings (with a reduced alphabet as well, to exercise the `'z'` cap).

**Algorithm:**
1. For each `x`, start the answer with `x >> 25` letters `'z'`.
2. For `b` from `24` down to `0`, if bit `b` of `x` is set, append the letter `'a' + b`.
3. Return the strings in the original order.

**Complexity:**

| | |
|---|---|
| Time | O(n log A) — for each of the `n` numbers we scan at most 25 bits and emit a string of at most 27 letters (`A = 10^8`) |
| Space | O(1) extra — apart from the output strings |
