# 4002. Count Valid Sequences — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/count-valid-sequences/

---

## Solution: Complement Counting with Binomials — O(n) time, O(n) space

**Idea:** Count all sequences of `k` positive integers with sum `n`, then subtract those whose product is odd. The product is odd exactly when every element is odd, so the "bad" sequences are the all-odd ones.

- All compositions of `n` into `k` positive parts (stars and bars): `C(n - 1, k - 1)`.
- All-odd sequences: write every element as `a_i = 2 * b_i + 1` with `b_i >= 0`. Then `sum(b_i) = (n - k) / 2`, which requires `n - k` to be non-negative and even. The number of non-negative solutions is `C((n - k) / 2 + k - 1, k - 1)`. If `n - k` is odd there are none.

The answer is `C(n - 1, k - 1) - C((n - k) / 2 + k - 1, k - 1)` modulo `10^9 + 7`.

**Algorithm:**
1. Precompute factorials `fact[0..n]` and inverse factorials `invFact[0..n]` modulo `10^9 + 7` (one modular exponentiation for `invFact[n]`, then walk down).
2. `total = C(n - 1, k - 1)`.
3. If `(n - k)` is even, `allOdd = C((n - k) / 2 + k - 1, k - 1)`, otherwise `allOdd = 0`.
4. Return `(total - allOdd + MOD) % MOD`.

For `n = 5, k = 3`: `total = C(4, 2) = 6`, `allOdd = C(1 + 2, 2) = 3`, so the answer is `6 - 3 = 3`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — building the factorial tables (plus O(log MOD) for the one modular inverse) |
| Space | O(n) — the factorial and inverse-factorial tables |
