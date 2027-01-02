# 4090. Count Magical Substring Pairs I — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/count-magical-substring-pairs-i/

---

## Solution: Per-Split Distinct Counts by Expanding Outwards — O(n^2) time, O(1) space

**Idea:** Fix the split point `j`, so that `s1` ends at `j` and `s2` starts at `j + 1`. The choices of `i` and `k` are independent, so it is enough to know, for every `d`, how many starts `i` give `distinct(s[i..j]) = d` and how many ends `k` give `distinct(s[j+1..k]) = d`. Each magical triplet with this `j` then corresponds to one pair `(i, k)` with the same `d`, and the count for this `j` is the sum over `d` of `left[d] * right[d]`.

Both histograms are built by extending the substring one character at a time and tracking the set of letters seen so far with a bitmask. The number of distinct letters only grows, and it is at most `26`.

**Algorithm:**
1. For each `j` from `0` to `n - 2`:
   1. Clear `leftCountByDistinct` and `rightCountByDistinct` (size `27`).
   2. Walk `i` from `j` down to `0`, maintaining the letter mask and the distinct count `d`; increment `leftCountByDistinct[d]` at every step.
   3. Walk `k` from `j + 1` up to `n - 1` in the same way, incrementing `rightCountByDistinct[d]`.
   4. Add `sum over d = 1..26 of leftCountByDistinct[d] * rightCountByDistinct[d]` to the result.
2. Return the result.

The answer is at most about `n^3 / 6`, so it is kept in a 64-bit integer in Java.

**Complexity:**

| | |
|---|---|
| Time | O(n^2) — two linear walks for each of the `n - 1` split points (about `4 * 10^6` steps for `n = 2000`) |
| Space | O(1) — two fixed-size histograms |
