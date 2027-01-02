# 3722. Lexicographically Smallest String After Reverse — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/lexicographically-smallest-string-after-reverse/

---

## Solution: Try Every Reversal — O(n²) time, O(n) space

**Idea:** There are only `2n` possible operations (reverse the first `k` characters or the last `k` characters, for `k = 1..n`). With `n <= 1000` we can build each resulting string and keep the smallest one. Note that the operation is mandatory, so `k = 1` (which leaves the string unchanged) is always among the candidates.

**Algorithm:**
1. Initialise `best = s` (this is the result of `k = 1`).
2. For every `k` from `1` to `n`:
   - `prefixRev = reverse(s[0..k-1]) + s[k..n-1]`
   - `suffixRev = s[0..n-k-1] + reverse(s[n-k..n-1])`
   - Update `best` with the smaller of `best`, `prefixRev`, `suffixRev`.
3. Return `best`.

For `s = "abba"`: reversing the last `3` characters gives `"a" + "abb" = "aabb"`, the smallest of all `2n` candidates.

**Complexity:**

| | |
|---|---|
| Time | O(n²) — 2n candidate strings, each built and compared in O(n) |
| Space | O(n) — the candidate strings |
