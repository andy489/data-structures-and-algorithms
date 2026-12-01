# 1864. Minimum Number of Swaps to Make the Binary String Alternating — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/minimum-number-of-swaps-to-make-the-binary-string-alternating/

---

## Solution: Greedy Mismatch Count — O(n) time, O(1) space

**Idea:** An alternating binary string of length `n` must be either `"010101..."` (starts with `'0'`) or `"101010..."` (starts with `'1'`). For the string to be rearrangeable into either pattern, the counts of `'0'`s and `'1'`s must be compatible:

- If `n` is **even**: both patterns require exactly `n/2` zeros and `n/2` ones, so the counts must be equal.
- If `n` is **odd**: one pattern needs `(n+1)/2` zeros and `(n-1)/2` ones (starts with `'0'`), and the other needs `(n+1)/2` ones and `(n-1)/2` zeros (starts with `'1'`).

If neither pattern is feasible, return `-1`.

For a feasible pattern, count how many positions are mismatches (positions where `s[i]` does not equal the expected character). Each swap fixes exactly two mismatches (one `'0'` in a `'1'`-slot paired with one `'1'` in a `'0'`-slot), so the number of swaps needed is `mismatches / 2`.

**Algorithm:**
1. Count `ones` and `zeros` in `s`.
2. If `n` is even and `ones != zeros`, return `-1`.
3. If `n` is odd and `Math.abs(ones - zeros) != 1`, return `-1`.
4. Define a helper that counts mismatches against a pattern starting with a given character.
5. If `n` is even, try both patterns and return the minimum.
6. If `n` is odd, only the pattern that matches the dominant character is feasible; return its swap count.

**Complexity:**

| | |
|---|---|
| Time | O(n) — single pass to count, single pass per pattern check |
| Space | O(1) — only counters used |
