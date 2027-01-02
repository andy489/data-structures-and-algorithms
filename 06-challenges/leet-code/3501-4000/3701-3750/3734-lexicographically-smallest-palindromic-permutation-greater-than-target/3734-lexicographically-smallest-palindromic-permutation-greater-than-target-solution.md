# 3734. Lexicographically Smallest Palindromic Permutation Greater Than Target — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/lexicographically-smallest-palindromic-permutation-greater-than-target/

---

## Solution: Longest Matching Prefix of the First Half — O(n^2) time, O(n) space

**Idea:** A palindromic permutation is completely determined by its first half (`n / 2` characters, holding half of every letter count) plus the single middle character when `n` is odd. So we only choose the first half. Let `L = n / 2`.

A candidate `P` is greater than `target` if it agrees with `target` on some prefix of length `i` and then has a bigger character at position `i`. The longer that common prefix, the smaller `P` is, so we want the **largest** possible `i`:

- `i = L` (the whole first half equals `target[0..L)`): the palindrome is then fixed, so just build it and compare it with `target`.
- `i < L`: the prefix `target[0..i)` must be obtainable from the half counts; then place the smallest available letter strictly greater than `target[i]` at position `i` and fill the remaining half positions with the leftover letters in ascending order (this is the smallest completion).

Positions in the second half (and the middle) are forced by the first half, so no other mismatch positions exist.

**Algorithm:**
1. Count the letters of `s`. If more than one letter has an odd count, return `""`. Otherwise the odd letter (if any) is the middle, and `half[c] = count[c] / 2`.
2. Try `i = L`: if `target[0..L)` fits inside `half`, build `target[0..L) + middle + reverse` and return it if it is strictly greater than `target`.
3. For `i = L - 1` down to `0`: check that `target[0..i)` fits inside `half`. If it does, subtract it from the counts and look for the smallest letter `c > target[i]` with a remaining count. If found, append `c`, then the remaining letters in ascending order, mirror it around the middle, and return it.
4. If nothing worked, return `""`.

**Complexity:**

| | |
|---|---|
| Time | O(n^2) — up to `n / 2` candidate positions, each checked and built in O(n + 26) |
| Space | O(n) — the half string and the output |
