# 4104. Count Valid Substrings II — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/count-valid-substrings-ii/

---

## Solution: Next-Occurrence Jumps per Start Index — O(n) time, O(n) space

**Idea:** Fix the start index `l`. A substring `s[l..r]` contains `"abc"` as a subsequence exactly when `r` is at least the end of the *greedy* embedding: take the first `'a'` at or after `l`, then the first `'b'` after it, then the first `'c'` after that. If that `'c'` is at index `c` (or `c = n` when the embedding fails), the valid substrings starting at `l` are `s[l..l]`, ..., `s[l..c-1]`, i.e. `c - l` of them. Precomputing "next occurrence of each letter" arrays makes each greedy embedding O(1).

**Algorithm:**
1. Build `nextA`, `nextB`, `nextC` of size `n + 2`, filled with `n`. Scan `i` from `n - 1` down to `0`: copy the entries from `i + 1`, then set the entry of the letter `s[i]` to `i`. So `nextX[i]` is the first index `>= i` holding letter `X` (or `n`).
2. For each `l` from `0` to `n - 1`:
   - `a = nextA[l]`, `b = nextB[a + 1]`, `c = nextC[b + 1]` (the sentinel `n` propagates: indices `n` and `n + 1` always map to `n`).
   - Add `c - l` to the answer.
3. Return the answer (64-bit: it can reach about `n(n+1)/2 ≈ 5·10^9`).

For `"abac"`: `l=0` gives `a=0, b=1, c=3` so +3; `l=1` gives `a=2`, no `'b'` afterwards, `c=4` so +3; `l=2` gives +2; `l=3` gives +1; total 9.

**Complexity:**

| | |
|---|---|
| Time | O(n) — one backward pass to build the tables, one forward pass with three lookups per index |
| Space | O(n) — the three next-occurrence arrays |
