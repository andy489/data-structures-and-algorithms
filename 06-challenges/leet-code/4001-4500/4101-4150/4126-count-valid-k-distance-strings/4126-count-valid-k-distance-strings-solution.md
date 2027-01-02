# 4126. Count Valid K-Distance Strings — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/count-valid-k-distance-strings/

---

## Solution: Independent Residue Chains + Fast Exponentiation — O(log n) time, O(1) space

**Idea:** The constraint only links indices that are congruent modulo `k`: `s[i] != s[i + k]`. So the indices split into `k` independent chains (by `i mod k`), and along a chain each letter must differ from the previous one. A chain of length `L >= 1` has `26 · 25^(L-1)` valid fillings, and the answer is the product over all chains.

Write `n = q·k + r` with `0 <= r < k`. Then `r` chains have length `q + 1` and `k - r` chains have length `q`. Since `k < n`, `q >= 1`, so every chain is non-empty.

**Algorithm:**
1. Compute `q = n / k`, `r = n % k`.
2. Chains of length `q + 1` contribute `(26 · 25^q)` each, chains of length `q` contribute `(26 · 25^(q-1))` each.
3. Answer `= (26 · 25^q)^r · (26 · 25^(q-1))^(k-r)  (mod 10^9 + 7)`, using modular fast exponentiation and 64-bit intermediates.

Check `n = 3, k = 2`: `q = 1`, `r = 1` → `(26·25)^1 · (26·1)^1 = 650 · 26 = 16900`.

**Complexity:**

| | |
|---|---|
| Time | O(log n) — a few modular exponentiations |
| Space | O(1) |
