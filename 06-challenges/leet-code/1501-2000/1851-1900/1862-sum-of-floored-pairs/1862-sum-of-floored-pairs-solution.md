# 1862. Sum of Floored Pairs — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/sum-of-floored-pairs/

---

## Solution: Frequency Count + Prefix Sums + Harmonic Enumeration — O(max·log(max)) time, O(max) space

**Idea:** A brute-force O(n²) approach is too slow for n = 10^5. Instead, group values by frequency and use a prefix sum array to count how many elements fall in a given range. For each divisor value `v`, enumerate the multiplier `k = 1, 2, 3, ...` and accumulate: for every `x` in `[k*v, (k+1)*v − 1]`, `floor(x / v) = k`. The total work across all `v` and `k` is O(max · H(max)) = O(max · log(max)) by the harmonic series, where max ≤ 10^5.

**Algorithm:**
1. Find `max` = maximum element in `nums`.
2. Build a frequency array `freq[0..max]` where `freq[x]` = how many times `x` appears.
3. Build a prefix sum array `prefix[0..max]` where `prefix[i] = freq[1] + freq[2] + ... + freq[i]`.
4. For each divisor value `v` from `1` to `max` (skip if `freq[v] == 0`):
   - For each multiplier `k = 1, 2, ...` while `k * v <= max`:
     - The range of numerators giving quotient exactly `k` is `[k*v, min((k+1)*v − 1, max)]`.
     - Count of such numerators = `prefix[hi] − prefix[lo − 1]`.
     - Add `freq[v] * k * countInRange` to the answer (modulo 10^9 + 7).
5. Return the accumulated answer.

**Complexity:**

| | |
|---|---|
| Time | O(max · log(max)) — harmonic series: sum over v of max/v ≈ max · ln(max) |
| Space | O(max) — frequency and prefix sum arrays of size max + 2 |
