# 1862. Sum of Floored Pairs — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/sum-of-floored-pairs/

---

## Solution: Frequency Array + Harmonic Sieve — O(M log M) time, O(M) space

**Idea:** Instead of iterating over all n² pairs, build a frequency array and a prefix-sum array over values 1..M (M = max element). For each divisor value `d` that appears in the array, every multiple bucket `k = 1, 2, ...` contributes `k` for every element in the range `[k*d, (k+1)*d - 1]`. The count of elements in that range is a prefix-sum query. Summing over all k for each d gives the harmonic series total O(M/1 + M/2 + ... + M/M) = O(M log M).

**Algorithm:**
1. Compute `M = max(nums)`.
2. Build `freq[v]` = count of occurrences of value `v`.
3. Build `prefix[v]` = `prefix[v-1] + freq[v]` (prefix count of elements ≤ v).
4. For each divisor value `d` from `1` to `M` with `freq[d] > 0`:
   - For each multiplier `k = 1, 2, ...` while `k * d <= M`:
     - Elements with floor value exactly `k` are in range `[k*d, min((k+1)*d - 1, M)]`.
     - Count = `prefix[min((k+1)*d - 1, M)] - prefix[k*d - 1]`.
     - Add `(k % MOD) * (count % MOD) * (freq[d] % MOD)` to the answer.
5. Return `ans % MOD`.

**Complexity:**

| | |
|---|---|
| Time | O(M log M) — harmonic series over all divisors up to M = 10^5 |
| Space | O(M) — frequency and prefix arrays of size M+1 |
