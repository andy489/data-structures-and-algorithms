# 4075. Longest Resilient Subarray I — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/longest-resilient-subarray-i/

---

## Solution: Extend From Every Start While Residues Match — O(n^2) time, O(1) space

**Idea:** Let `total` be the sum of a subarray. Deleting the element `x` leaves `total - x`, which must be divisible by `k`, so `x ≡ total (mod k)` for **every** element `x` of the subarray. Hence a subarray is resilient exactly when all its elements have the same residue `r` modulo `k` and additionally `total ≡ r (mod k)`. With `n <= 2500`, we can try every start and extend to the right as long as the residue stays equal to `r = nums[i] % k`, checking the second condition for each length.

**Algorithm:**
1. Set `best = 0`.
2. For every start `i`, let `r = nums[i] % k` and `total = 0`.
3. For `j = i, i + 1, ...` while `nums[j] % k == r`:
   1. Add `nums[j]` to `total`.
   2. If `total % k == r`, the subarray `nums[i..j]` is resilient, so update `best = max(best, j - i + 1)`.
4. Return `best`.

A length-1 subarray always qualifies since `total = nums[i]` and `total % k == r`.

**Complexity:**

| | |
|---|---|
| Time | O(n^2) — every start extends at most to the end of its equal-residue run |
| Space | O(1) — only a few counters (sums fit in 64-bit: at most 2500 * 10^5) |
