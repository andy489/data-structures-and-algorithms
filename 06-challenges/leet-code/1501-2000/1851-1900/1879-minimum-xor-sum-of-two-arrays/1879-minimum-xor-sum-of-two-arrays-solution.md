# 1879. Minimum XOR Sum of Two Arrays — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/minimum-xor-sum-of-two-arrays/

---

## Solution: Bitmask DP — O(n · 2^n) time, O(2^n) space

**Idea:** With `n ≤ 14`, the set of elements of `nums2` that have already been paired can be encoded as a bitmask of `n` bits. `dp[mask]` stores the minimum XOR sum achievable when we have paired the first `popcount(mask)` elements of `nums1` with the subset of `nums2` indicated by `mask`. We iterate over all masks in increasing order and try assigning each unpaired element of `nums2` to the current `nums1` index.

**Algorithm:**
1. Initialise `dp[0] = 0` and all other `dp[mask] = INF`.
2. For each mask from `0` to `2^n - 1`:
   a. Let `i = popcount(mask)` — this is the index into `nums1` we are about to pair.
   b. For every bit `j` not set in `mask`, compute the transition:
      `dp[mask | (1 << j)] = min(dp[mask | (1 << j)], dp[mask] + (nums1[i] ^ nums2[j]))`.
3. Return `dp[(1 << n) - 1]`.

**Complexity:**

| | |
|---|---|
| Time | O(n · 2^n) — for each of the 2^n masks we scan at most n bits |
| Space | O(2^n) — the DP table |
