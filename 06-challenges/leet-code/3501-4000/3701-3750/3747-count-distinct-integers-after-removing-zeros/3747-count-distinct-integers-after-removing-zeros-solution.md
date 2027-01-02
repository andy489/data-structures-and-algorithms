# 3747. Count Distinct Integers After Removing Zeros — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/count-distinct-integers-after-removing-zeros/

---

## Solution: Count Zero-Free Numbers (Digit Counting) — O(log n) time, O(log n) space

**Idea:** Removing zeros from `x` gives a zero-free number `y <= x`, and every zero-free number `y <= n` is produced by `x = y` itself. So the set of written integers is exactly the set of zero-free integers in `[1, n]`, and the task reduces to counting positive integers up to `n` whose decimal digits are all in `1..9`.

**Algorithm:**
1. Let `s` be the decimal string of `n` with length `L`, and precompute powers of 9.
2. Every zero-free number with fewer than `L` digits is smaller than `n`: add `9^k` for `k = 1 .. L-1`.
3. For `L`-digit numbers, walk the digits of `n` from the most significant one. At position `i` with digit `d` and `rem = L - 1 - i` digits remaining:
   - If `d == 0`, no zero-free number can share this prefix with `n`, so stop.
   - Otherwise count the numbers that keep the prefix and place a digit from `1 .. d-1` here, with the `rem` remaining digits free: add `(d - 1) * 9^rem`.
4. If the walk finished without meeting a zero digit, `n` itself is zero-free: add 1.

For `n = 10`: `L = 2`, step 2 adds `9`; at the first digit `d = 1` adds `0`, then the digit `0` stops the walk, so the answer is `9`.

**Complexity:**

| | |
|---|---|
| Time | O(log n) — one step per decimal digit |
| Space | O(log n) — the string of digits and the powers of 9 |
