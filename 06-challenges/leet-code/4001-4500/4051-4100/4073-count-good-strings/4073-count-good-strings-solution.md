# 4073. Count Good Strings — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/count-good-strings/

---

## Solution: Odd Runs Characterisation and Fibonacci Fast Doubling — O(log n) time, O(1) space

**Idea:** A string over `{a, b}` is good exactly when **every maximal run of equal characters has odd length**.

- If all runs are odd, split after the first run: `s1` is that run (good, single distinct character, odd length) and `s2` is the rest (good by induction), and their boundary characters differ because the run was maximal.
- Conversely, by induction a good string is a concatenation of odd-length single-character blocks with different characters at every boundary. Adjacent blocks therefore alternate characters, so the blocks are exactly the maximal runs.

So a good string of length `n` is determined by a composition of `n` into odd parts (the run lengths) and the character of the first run (2 choices); the rest alternate. The number of compositions of `n` into odd parts is the Fibonacci number `F(n)` (`F(1) = F(2) = 1`): the last part is either `1` (leaving `F(n-1)` ways) or a longer odd part, and the recurrence `C(n) = C(n-1) + C(n-2)` follows by removing 2 from the last part or appending a `1`. Hence the answer is `2 * F(n) mod (10^9 + 7)`.

Check: `n = 2` gives `2 * 1 = 2`, `n = 3` gives `2 * 2 = 4`, `n = 4` gives `2 * 3 = 6`.

Since `n` is up to `10^15`, `F(n)` is computed with the fast doubling identities:
`F(2k) = F(k) * (2 * F(k+1) - F(k))` and `F(2k+1) = F(k)^2 + F(k+1)^2`.

**Algorithm:**
1. Keep the pair `(F(k), F(k+1))`, starting with `k = 0`: `(0, 1)`.
2. Process the bits of `n` from the most significant one: double `k` using the identities above, and if the bit is `1`, advance `k` by one (`(a, b) -> (b, a + b)`).
3. After all bits, `a = F(n)`; return `2 * a mod (10^9 + 7)`.

All products are taken modulo `10^9 + 7`, so they fit in 64 bits.

**Complexity:**

| | |
|---|---|
| Time | O(log n) — one doubling step per bit of `n` |
| Space | O(1) — a pair of Fibonacci values |
