# 4037. Maximum Valid Split Positions II — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/maximum-valid-split-positions-ii/

---

## Solution: Try Every Removal, Count Splits via GCD Groups — O(n log² V) time, O(n) space

**Idea:** Problem I enumerates every removal and recomputes the prefix/suffix gcds in O(n), which is too slow for `n = 10^5`. Here we still consider every removal `k`, but count its valid splits in about O(log V) instead of O(n), using two facts: prefix gcds form a divisor chain, and for a fixed right end `k - 1` the gcds of `nums[s..k-1]` take only O(log V) distinct values (each change at least halves the value).

Index the gaps of the original array by `s` (the gap between `s - 1` and `s`), with `pre[s] = gcd(nums[0..s-1])`, `suf[s] = gcd(nums[s..n-1])` and `gcd` of nothing being `0`. After removing `k`, the gaps `s = k` and `s = k + 1` describe the same split, so each split is counted once:
- **Gaps `s <= k`** (the removed element is on the right side): valid when `pre[s] == gcd(nums[s..k-1], suf[k+1])`.
- **Gaps `s >= k + 2`** (the removed element is on the left side): this is the mirror image, so run the same routine on the reversed array (gap `s` becomes gap `n - s`, removal `k` becomes `n - 1 - k`) and skip the adjacent gap to avoid double counting.

**Algorithm:**
1. Count the splits without any removal: the gaps `s = 1..n-1` with `pre[s] == suf[s]`.
2. `countLeft(a, skipAdjacent)` returns, for each removal `k`, the number of valid gaps `s` in `[1, k]` (or `[1, k-1]` when `skipAdjacent`, and also capped at `k-1` for `k = n - 1`, where the gap `s = k` would leave the right side empty):
   - Precompute `pre`, `suf`, and for every value `v` the first and last `s >= 1` with `pre[s] == v` (they form one contiguous interval because `pre` is non-increasing).
   - Sweep `k` from left to right maintaining the groups `(g, lo, hi)`: for `s` in `[lo, hi]`, `gcd(a[s..k-1]) = g`. Moving `k` to `k + 1` takes a gcd of every group with `a[k]`, appends the group `(a[k], k, k)` and merges equal neighbours.
   - For each group, the right side gcd is `R = gcd(g, suf[k+1])` (constant on the group), so the valid `s` are the overlap of `[lo, hi]` with the interval of `pre == R`, clipped to the allowed range. Add `1` for the gap `s = k` itself when `pre[k] == suf[k+1]`.
3. The score of removing `k` is `countLeft(nums)[k] + countLeft(reversed nums)[n-1-k]`. The answer is the maximum over all `k` and the no-removal count.

**Complexity:**

| | |
|---|---|
| Time | O(n log² V) — `O(n)` removals, each processing O(log V) groups with one gcd of cost O(log V) |
| Space | O(n) — the prefix/suffix gcd arrays, the value-to-interval maps and the per-removal counts |
