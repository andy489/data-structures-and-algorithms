# 3983. Subsequence After One Replacement — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/subsequence-after-one-replacement/

---

## Solution: Greedy Prefix and Suffix Matching — O(n + m) time, O(n) space

**Idea:** If index `i` of `s` is the replaced one, its new character can be anything, so it can sit at any position of `t` that lies strictly between where the prefix `s[0..i)` finishes matching and where the suffix `s[i+1..)` starts matching. Greedy matching gives the best possible values for both sides:

- `pre[i]` — the smallest length of a prefix of `t` that contains `s[0..i)` as a subsequence (`pre[0] = 0`), or "impossible".
- `suf[i]` — the largest start index in `t` such that `s[i..)` is a subsequence of `t[suf[i]..]` (`suf[n] = m`), or "impossible".

Index `i` can be replaced successfully exactly when `pre[i] < suf[i + 1]`: there is then a free position `j` with `pre[i] <= j < suf[i + 1]` for the replaced character. Replacing a character with itself is allowed, so this single check also covers the case where `s` is already a subsequence of `t`.

**Algorithm:**
1. Scan `t` left to right, greedily matching `s`, to fill `pre[0..n]` (mark the remaining entries impossible once matching fails).
2. Scan `t` right to left, greedily matching `s` from its end, to fill `suf[0..n]` (mark the remaining entries impossible once matching fails).
3. Return `true` if some `i` in `[0, n)` has `pre[i] < suf[i + 1]`; otherwise return `false`.

**Complexity:**

| | |
|---|---|
| Time | O(n + m) — each of the two scans moves through `s` and `t` once |
| Space | O(n) — the `pre` and `suf` arrays of length `n + 1` |
