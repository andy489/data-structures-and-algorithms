# 3720. Lexicographically Smallest Permutation Greater Than Target — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/lexicographically-smallest-permutation-greater-than-target/

---

## Solution: Longest Matching Prefix + Bump One Letter — O(26 · n) time, O(1) space

**Idea:** The answer `r` must share some prefix of length `i` with `target` and then have a strictly larger letter at position `i`; the rest is free. A longer shared prefix gives a smaller result, so we want the largest `i` for which this is possible. For such an `i`, put the smallest available letter that is strictly greater than `target[i]` at position `i`, and then append all remaining letters in ascending order (the smallest possible suffix).

**Algorithm:**
1. Count the letters of `s` in `cnt[26]`.
2. Walk `i` from `0` to `n - 1`. At each `i`, with the letters of `target[0..i-1]` already taken from `cnt`: if some letter greater than `target[i]` is still available, record `best = i`. Then, if `target[i]` itself is not available, stop (the prefix can no longer be matched); otherwise take it from `cnt` and continue.
3. If no `best` was recorded, return `""`.
4. Rebuild the counts for the prefix `target[0..best-1]`, take the smallest available letter greater than `target[best]` for position `best`, then append the remaining letters in ascending order.

For `s = "abc"`, `target = "bba"`: at `i = 0` the letter `c > b` is available (`best = 0`) and `b` is taken; at `i = 1` the letter `c > b` is still available (`best = 1`) but `b` is now exhausted, so the walk stops. The result is `"b" + "c" + "a" = "bca"`.

**Complexity:**

| | |
|---|---|
| Time | O(26 · n) — each position scans the 26 letters, building the answer is O(n + 26) |
| Space | O(1) — a 26-sized count array (plus the O(n) output) |
