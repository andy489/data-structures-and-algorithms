# 2262. Total Appeal of A String — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/total-appeal-of-a-string/

---

## Solution: Count Each Character's Contribution — O(n) time, O(1) space

**Idea:** The total appeal equals the number of pairs (substring, distinct character in it). Count, for each position `i`, the substrings in which `s[i]` is the **first** occurrence of its character. Such a substring starts after the previous occurrence `last` of the same character (so `i - last` choices for the start, with `last = -1` if none) and ends anywhere at or after `i` (`n - i` choices for the end). Each (substring, distinct character) pair is counted exactly once, at the first occurrence of that character inside the substring.

**Algorithm:**
1. Keep `last[c]` for each of the 26 letters, initialised to `-1`.
2. For each index `i` with character `c`, add `(i - last[c]) * (n - i)` to the answer.
3. Set `last[c] = i`.
4. Return the answer (64-bit, it can exceed `2^31`).

For `s = "code"` every character is new, so `i - last = i + 1` and the sum is `1*4 + 2*3 + 3*2 + 4*1 = 20`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — one pass over the string |
| Space | O(1) — a fixed array of 26 last positions |
