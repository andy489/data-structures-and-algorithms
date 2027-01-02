# 4105. Repeated String Match II — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/repeated-string-match-ii/

---

## Solution: Fine–Wilf Bounded Check — O(|a| · (|a| + |b|)) time, O(1) space

**Idea:** The strings `a * x` and `b * y` can have length up to `10^11`, so they cannot be built. Instead, `b * y` occurs in `a * x` exactly when it occurs at some start offset `o` with `0 <= o < |a|` (a match at a later offset can be shifted left by whole copies of `a`) and `o + |b|·y <= |a|·x`. For a fixed offset, we compare the infinite periodic sequence `a^∞` (shifted by `o`, period `|a|`) with `b^∞` (period `|b|`). By the Fine–Wilf theorem, two sequences with periods `p` and `q` that agree on `p + q - gcd(p, q)` consecutive positions agree everywhere. Hence it is enough to compare the first `min(|b|·y, |a| + |b|)` characters: if `|b|·y` is shorter than that, we compare the whole `b * y` directly; otherwise agreement on `|a| + |b|` characters already implies agreement on all `|b|·y`.

**Algorithm:**
1. Let `la = |a|`, `lb = |b|`, `total = la·x`, `len = lb·y` (use 64-bit integers, up to `10^11`).
2. If `len > total`, return `false`.
3. Let `k = min(len, la + lb)`.
4. For every offset `o` in `[0, la)` with `o + len <= total`: check that `a[(o + i) mod la] == b[i mod lb]` for all `i < k`. If it holds, return `true`.
5. Return `false`.

For `a = "abcd"`, `b = "cdab"`, `x = 2`, `y = 1`: `len = 4 <= total = 8`, `k = 4`; offset `2` matches `c, d, a, b`, so the answer is `true`.

**Complexity:**

| | |
|---|---|
| Time | O(\|a\| · (\|a\| + \|b\|)) — at most `la` offsets, each comparing at most `la + lb` characters (about 20,000 operations) |
| Space | O(1) — only counters; the repeated strings are never built |
