# 4076. Longest Resilient Subarray II — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/longest-resilient-subarray-ii/

---

## Solution: Equal-Residue Runs and a Divisibility Step — O(n) time, O(1) space

**Idea:** Deleting `x` from a subarray with sum `total` leaves `total - x`, which must be divisible by `k`, so every element must satisfy `x ≡ total (mod k)`. Thus all elements of a resilient subarray of length `m` share the same residue `r` modulo `k`, and then `total ≡ m * r (mod k)`. The second condition `total ≡ r` becomes `(m - 1) * r ≡ 0 (mod k)`.

Let `g = k / gcd(r, k)` (for `r = 0`, `gcd(0, k) = k` and `g = 1`). Then `(m - 1) * r ≡ 0 (mod k)` holds exactly when `g` divides `m - 1`.

Split the array into maximal runs of consecutive elements with the same residue. Inside a run of length `L`, any subarray keeps that residue, so the longest valid length is the largest `m <= L` with `m - 1` a multiple of `g`:

`m = 1 + ((L - 1) / g) * g` (integer division).

The answer is the maximum of `m` over all runs.

**Algorithm:**
1. Scan `nums` and group consecutive elements with equal `nums[i] % k` into runs; let `r` be the run's residue and `L` its length.
2. For each run compute `g = k / gcd(r, k)` and `m = 1 + ((L - 1) / g) * g`.
3. Return the maximum `m` over all runs.

**Complexity:**

| | |
|---|---|
| Time | O(n log k) — one pass, with one gcd per run |
| Space | O(1) — only a few counters |
