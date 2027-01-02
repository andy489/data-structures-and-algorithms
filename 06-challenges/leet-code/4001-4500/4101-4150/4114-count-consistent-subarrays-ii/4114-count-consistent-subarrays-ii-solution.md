# 4114. Count Consistent Subarrays II — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/count-consistent-subarrays-ii/

---

## Solution: Count by the Leftmost Minimum with Per-Bit Blockers — O(n · log V) time, O(n + V) space

**Idea:** The AND of a subarray is always `<=` its minimum, and it equals the minimum exactly when every element is a supermask of the minimum `v` (i.e. `x & v == v`). So a subarray is consistent iff it contains an element `v` such that all its elements are supermasks of `v`. Count each consistent subarray once, by the position `p` of its **leftmost** minimum `v = nums[p]`:

- Every element of the subarray must satisfy `x & v == v`. An element violates this iff it lacks some bit of `v`.
- Elements on the left of `p` must be strictly greater than `v`. A supermask of `v` is `>= v`, so the only supermask that is not strictly greater is an element **equal** to `v`.
- Elements on the right of `p` just need to be supermasks of `v` (equal values are fine, since `p` is the leftmost).

So the subarray start lies in `(L, p]` and the end in `[p, R)`, where
- `L` is the nearest index `< p` whose value equals `v` or lacks some bit of `v` (or `-1`),
- `R` is the nearest index `> p` whose value lacks some bit of `v` (or `n`),

and `p` contributes `(p - L) * (R - p)` subarrays. Finding `L` for all `p` takes one left-to-right scan keeping, for every bit `b`, the last index whose value has bit `b` cleared, plus the last index of each value. `R` is found symmetrically by a right-to-left scan. Since `nums[i] <= 10^6 < 2^20`, only 20 bits matter.

**Algorithm:**
1. Left pass: keep `lastUnset[b]` (initially `-1`) and `lastIndexByVal`. For each `i` with `v = nums[i]`, set `left[i] = max(lastIndexByVal[v], lastUnset[b] for every bit b set in v)`, then record `i` in `lastUnset[b]` for every bit `b` cleared in `v` and in `lastIndexByVal[v]`.
2. Right pass: keep `nextUnset[b]` (initially `n`). For each `i` from `n - 1` down to `0` with `v = nums[i]`, set `R = min(nextUnset[b] for every bit b set in v)` (or `n` if `v == 0`), add `(i - left[i]) * (R - i)` to the answer, then record `i` in `nextUnset[b]` for every bit `b` cleared in `v`.
3. Return the answer (a 64-bit value: it can reach about `n(n + 1) / 2 ≈ 2·10^10`).

**Complexity:**

| | |
|---|---|
| Time | O(n · log V) — 20 bit checks per element in each pass, `V = 10^6` |
| Space | O(n) — the `left` array and the value-to-last-index table |
