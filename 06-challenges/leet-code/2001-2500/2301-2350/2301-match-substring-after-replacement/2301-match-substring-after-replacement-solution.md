# 2301. Match Substring After Replacement — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/match-substring-after-replacement/

---

## Solution: Brute Force with Lookup Table — O(n·m) time, O(1) space

**Idea:** Each character of `sub` is replaced at most once, so replacements never chain: `sub[j]` can become `c` only if `c == sub[j]` or `[sub[j], c]` is a direct mapping. Precompute a boolean table `ok[old][new]` over the ASCII range. Then try every start position in `s` and compare character by character with an O(1) lookup, stopping at the first mismatch.

**Algorithm:**
1. Build `ok[128][128]` from `mappings`.
2. For each start `i` in `[0, n - m]`, check every `j` in `[0, m)`: the window matches if `s[i + j] == sub[j]` or `ok[sub[j]][s[i + j]]`.
3. Return `true` on the first fully matching window; otherwise `false`.

**Complexity:**

| | |
|---|---|
| Time | O(n·m) — up to (n − m + 1)·m comparisons, at most ~6.25·10^6 for n = 5000 |
| Space | O(1) — fixed 128×128 table (the `mappings` size does not matter) |
