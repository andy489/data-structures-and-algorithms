# 4131. Decrypt the Message — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/decrypt-the-message/

---

## Solution: Token-by-Token Caesar Shift — O(n) time, O(n) space

**Idea:** The alphabet has 26 letters, so shifting backward by `key` is the same as shifting backward by `key mod 26`. Each token is decrypted independently: split the message on spaces, split each token at `'#'`, and shift every letter of its word.

**Algorithm:**
1. Split `s` on single spaces to get the tokens.
2. For each token, find the position `h` of `'#'`. The word is `token[0..h-1]` and the key is the integer `token[h+1..]` (at most `10^9`, which fits in a 32-bit integer).
3. Let `shift = key % 26`. Replace every letter `c` of the word with `(c - 'a' - shift + 26) % 26 + 'a'`.
4. Join the decrypted words with single spaces and return the result.

For `"bcd#27"`: `27 % 26 = 1`, so `b, c, d` become `a, b, c`, giving `"abc"`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — every character is visited a constant number of times |
| Space | O(n) — the tokens and the output string |
