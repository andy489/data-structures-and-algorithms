# 3714. Longest Balanced Substring II — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/longest-balanced-substring-ii/

---

## Solution: Case Split by Distinct Letters + Prefix-Difference Hash Map — O(n) time, O(n) space

**Idea:** The O(n²) scan of the easy version is too slow for `n = 10^5`, but with only three letters a balanced substring has 1, 2 or 3 distinct letters, and each case reduces to a "first occurrence of a prefix state" problem.
- **One distinct letter:** any non-empty run of equal letters is balanced, so take the longest run.
- **Two distinct letters `x`, `y`:** the substring must not contain the third letter `z`, so it lies inside a maximal `z`-free segment. Inside it the substring is balanced iff `cnt(x) == cnt(y)`, i.e. the prefix difference `cnt(x) - cnt(y)` is equal at both ends. Use a hash map from that difference to its earliest prefix index, and clear it whenever `z` is met. Do this for the pairs `(a,b)`, `(b,c)`, `(a,c)`.
- **Three distinct letters:** balanced iff `cnt(a) == cnt(b) == cnt(c)`, i.e. the pair of prefix differences `(a - b, b - c)` is equal at both ends. Use a hash map from this pair to its earliest prefix index.

If a state at prefix `i` was first seen at prefix `p`, then `s[p..i-1]` is balanced with length `i - p`; the earliest `p` gives the longest substring.

**Algorithm:**
1. Compute the longest run of identical characters.
2. For each pair `(x, y)` of letters: keep `diff = 0` and a map `{0: -1}`. For each index `i`: if `s[i]` is the third letter, reset `diff = 0` and the map to `{0: i}`; otherwise update `diff` (`+1` for `x`, `-1` for `y`), and either extend the answer by `i - map[diff]` or store `map[diff] = i`.
3. Keep running counts `a, b, c` and a map from `(a - b, b - c)` to the earliest index, starting with `(0, 0) -> -1`; for each `i` update the answer with `i - map[key]` or store the key.
4. Return the maximum over all three cases.

For `s = "aabcc"`: the three-letter key `(a - b, b - c)` is `(1, 0)` after `"a"` (index 0) and again after `"aabc"` (index 3), giving the balanced substring `"abc"` of length 3, which beats every run and every two-letter segment.

**Complexity:**

| | |
|---|---|
| Time | O(n) — a constant number of linear passes with O(1) hash map operations |
| Space | O(n) — the hash maps hold at most one entry per prefix |
