# 4071. Minimum Rotations to Dial a Number II — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/minimum-rotations-to-dial-a-number-ii/

---

## Solution: Prefix Costs and Suffix Internal Costs — O(n) time, O(n) space

**Idea:** Let `dist(a, b) = min(|a - b|, 10 - |a - b|)` be the circular distance; it is symmetric. Dialing a string costs the sum of `dist` over consecutive digits, starting from digit `0`. Let `s[-1] = 0` denote the initial pointer.

If the suffix `s[k..n-1]` is reversed, the dialed sequence is `s[0..k-1], s[n-1], s[n-2], ..., s[k]`. Its cost splits into three parts:
- the prefix cost `pre[k]` = cost of dialing `s[0..k-1]` (unchanged);
- the jump from the last prefix digit `s[k-1]` to the new first suffix digit `s[n-1]`: `dist(s[k-1], s[n-1])`;
- the cost of the suffix walked backwards, which equals its cost walked forwards because `dist` is symmetric: `suf[k] = sum dist(s[i-1], s[i])` for `i = k+1..n-1`.

So the cost for each `k` is `pre[k] + dist(s[k-1], s[n-1]) + suf[k]`, and the answer is the minimum of this over all `k` and the cost without any reversal (`pre[n]`).

**Algorithm:**
1. Compute `edge[i] = dist(s[i-1], s[i])` for `i = 0..n-1` (with `s[-1] = 0`), and the prefix sums `pre[k] = edge[0] + ... + edge[k-1]`.
2. Let `total = pre[n]`; this is the cost without reversing. The suffix internal cost is `suf[k] = total - pre[k+1]` (all edges after `edge[k]`).
3. For each `k` in `0..n-1`, candidate `= pre[k] + dist(s[k-1], s[n-1]) + suf[k]`.
4. Return the minimum of `total` and all candidates.

**Complexity:**

| | |
|---|---|
| Time | O(n) — one pass to build prefix sums, one pass over all `k` |
| Space | O(n) — the prefix sums array |
