# 4147. Sum of Subarray Extremum Ratios II — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/sum-of-subarray-extremum-ratios-ii/

---

## Solution: Divide and Conquer with Two Pointers and Prefix Sums — O(n log n) time, O(n) space

**Idea:** With `n` up to `5·10^4` the `O(n^2)` enumeration of [problem I](../4144-sum-of-subarray-extremum-ratios-i/4144-sum-of-subarray-extremum-ratios-i-solution.md) is too slow (about `1.25·10^9` subarrays). Split the array at `mid`; every subarray lies in the left half, in the right half, or crosses `mid`. The first two are solved recursively, so only the crossing subarrays `nums[i..j]` with `i <= mid < j` remain.

For a crossing subarray, the max and min are combinations of the left part `nums[i..mid]` and the right part `nums[mid+1..j]`:

- `mx = max(lMax_i, rMax_j)` and `mn = min(lMin_i, rMin_j)`.
- As `j` grows, `rMax_j` is non-decreasing and `rMin_j` is non-increasing. So for a fixed `i`, the right part wins the maximum only for `j >= p1`, where `p1` is the number of `j` with `rMax_j <= lMax_i`, and wins the minimum only for `j >= p2`, where `p2` is the number of `j` with `rMin_j >= lMin_i`.
- As `i` moves left, `lMax_i` grows and `lMin_i` shrinks, so `p1` and `p2` only move right — two pointers.

For a fixed `i`, the right endpoints `j` (indexed `0..m-1`) then split into at most three zones, each summable with prefix sums built once per level:

1. `j < min(p1, p2)`: left wins both, ratio `lMax_i / lMin_i` each — contributes `min(p1, p2) · lMax_i / lMin_i`.
2. `j >= max(p1, p2)`: right wins both, ratio `rMax_j / rMin_j` — a suffix sum `sufRatio[max(p1, p2)]`.
3. Between `p1` and `p2`:
   - if `p1 < p2` (right wins the max, left wins the min): `(preMax[p2] - preMax[p1]) / lMin_i`;
   - if `p2 < p1` (left wins the max, right wins the min): `lMax_i · (preInvMin[p1] - preInvMin[p2])`.

Here `preMax` is the prefix sum of `rMax`, `preInvMin` the prefix sum of `1 / rMin`, and `sufRatio` the suffix sum of `rMax / rMin`. Ties (`rMax_j == lMax_i`, etc.) give the same value either way.

**Algorithm:**
1. `solve(lo, hi)`: if `lo == hi`, return `1.0` (the single subarray has ratio 1).
2. Let `mid = (lo + hi) / 2` and start with `solve(lo, mid) + solve(mid + 1, hi)`.
3. Build `rMax`, `rMin`, `preMax`, `preInvMin`, `sufRatio` for the right half.
4. Sweep `i` from `mid` down to `lo`, maintaining `lMax`, `lMin`, advance `p1`, `p2`, and add the three zone contributions above.
5. Return `solve(0, n - 1)`.

The recursion depth is `O(log n)`. Everything is done in `double`; the values are positive so there is no catastrophic cancellation, and the total is at most about `6·10^13`, well within the `10^-5` relative error.

**Complexity:**

| | |
|---|---|
| Time | O(n log n) — `O(n)` work per level (pointers move monotonically) over `O(log n)` levels |
| Space | O(n) — per-level helper arrays (`O(n)` at the top level) plus `O(log n)` recursion stack |
