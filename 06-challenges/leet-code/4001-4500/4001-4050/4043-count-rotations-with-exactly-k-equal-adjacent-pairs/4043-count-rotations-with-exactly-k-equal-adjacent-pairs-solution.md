# 4043. Count Rotations With Exactly K Equal Adjacent Pairs — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/count-rotations-with-exactly-k-equal-adjacent-pairs/

---

## Solution: Circular Pair Count Minus the Cut Pair — O(n) time, O(1) space

**Idea:** Think of `s` as a circle. Its `n` neighbouring pairs `(s[i], s[(i + 1) % n])` include the wrap-around pair `(s[n-1], s[0])`. A rotation is just the circle cut at one place: the rotation starting at index `r` cuts the pair `(s[r-1], s[r])` and keeps all the other `n - 1` pairs as its adjacent pairs. So the score of that rotation is the number of equal circular pairs minus one if the cut pair was itself an equal pair. Every one of the `n` prefix lengths counts as a separate rotation, even when two rotations give the same string.

**Algorithm:**
1. Compute `cyclicPairs` = the number of indices `i` in `[0, n)` with `s[i] == s[(i + 1) % n]`.
2. For each start `r` in `[0, n)`, let `cutPair = 1` if `s[(r + n - 1) % n] == s[r]`, else `0`.
3. The score of the rotation is `cyclicPairs - cutPair`; count the rotations where it equals `k`.

For `s = "aab"`: `cyclicPairs = 1` (only the `"aa"` pair). Starts `r = 0, 1, 2` cut the pairs `(b,a)`, `(a,a)`, `(a,b)`, giving scores `1, 0, 1`, so the answer for `k = 1` is `2`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — one pass to count the circular pairs and one pass over the rotations |
| Space | O(1) — a few counters |
