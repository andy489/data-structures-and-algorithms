# 4039. Sum of Decoded Numbers — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/sum-of-decoded-numbers/

---

## Solution: Decode via Digits + Fast Modular Exponentiation — O(n log Y) time, O(1) space

**Idea:** Decoding is just string slicing: the last digit of `nums[i]` is the width, the digits before it form `d`, and splitting `d` after `width` digits gives `x` (the left part) and `y` (the right part). Then `x^y mod (10^9 + 7)` is computed with binary exponentiation, and the results are summed modulo `10^9 + 7`. Since `x, y < 10^9`, products of two residues are below `~10^18`, which fits in a 64-bit integer (JavaScript needs `BigInt` for that product).

**Algorithm:**
1. For each `nums[i]`, write it in decimal: `s`. Let `width` be the last digit and `d = s[0 .. len-2]`.
2. `x = int(d[0 .. width-1])`, `y = int(d[width ..])`.
3. Compute `x^y mod 1_000_000_007` by repeated squaring (square the base, halve the exponent, multiply into the result on each set bit).
4. Add it to the running sum modulo `1_000_000_007`.

For `nums = [2101]`: `width = 1`, `d = "210"`, so `x = 2`, `y = 10` and the value is `2^10 = 1024`.

**Complexity:**

| | |
|---|---|
| Time | O(n log Y) — one modular exponentiation per element with exponent `Y < 10^9`, about 30 squarings (the string parsing is O(1) as values have at most 15 digits) |
| Space | O(1) — only a few scalars are kept besides the input |
