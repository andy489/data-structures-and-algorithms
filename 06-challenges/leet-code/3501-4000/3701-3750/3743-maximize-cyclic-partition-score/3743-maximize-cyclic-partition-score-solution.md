# 3743. Maximize Cyclic Partition Score — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/maximize-cyclic-partition-score/

---

## Solution: Cut Next to the Maximum + Linear DP — O(n * k) time, O(n + k) space

**Idea:** Two observations turn the cyclic problem into two ordinary linear ones.

1. **Linear version.** The range of a subarray equals the maximum of `a[p] - a[q]` over the positions `p, q` inside it, so the score of a partition is the maximum over all ways of choosing one "plus" element and one "minus" element in every piece. A DP over the elements with the piece index `j` and four states for the current piece (nothing picked, only `+` picked, only `-` picked, both picked) computes the best score for at most `k` pieces in O(n * k).
2. **Where to cut.** Rotate the array so that a global maximum `M` is at index 0. If the piece containing index 0 does not wrap, we have a plain linear partition of the rotated array. If it wraps, it is `[z..n-1] + [0..y]` with range `M - min`. When the minimum lies in the `[0..y]` part, the wrapped tail can be absorbed into the last piece of a linear partition without lowering the score, so the linear partition of the rotated array is at least as good. When the minimum lies in the tail, the piece behaves like `[z..n-1] + [M]`, which is exactly a linear piece of the array rotated by one more position (the maximum moved to the end). Therefore there is always an optimal partition with a cut immediately before or immediately after a maximum, and the answer is the larger of the linear answers for those two rotations.

**Algorithm:**
1. Find the index `maxPos` of a maximum element.
2. Build `startAtMax = nums[maxPos..] + nums[..maxPos-1]` and `startAfterMax`, the same array rotated one position further.
3. For each rotated array run the linear DP. For every element `x` and every piece index `j` (downwards, so `both[j - 1]` still refers to the previous element): piece `j` may start here from `both[j - 1]` (or from `0` when `j == 1` and this is the first element); then `both[j]` improves from `plus[j] - x`, `minus[j] + x`, or the started state itself; `plus[j]` from `started[j] + x`; `minus[j]` from `started[j] - x`.
4. The score of a rotation is the maximum `both[j]` over `1 <= j <= min(k, n)`; return the larger of the two rotations (as a 64-bit value).

**Complexity:**

| | |
|---|---|
| Time | O(n * k) — two DP runs, each with n * k cheap transitions (at most about 2 million) |
| Space | O(n + k) — the rotated copies and four arrays of size k + 1 |
