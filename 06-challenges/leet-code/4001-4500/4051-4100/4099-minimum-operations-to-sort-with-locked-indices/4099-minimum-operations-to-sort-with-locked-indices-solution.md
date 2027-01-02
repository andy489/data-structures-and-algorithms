# 4099. Minimum Operations to Sort With Locked Indices — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/minimum-operations-to-sort-with-locked-indices/

---

## Solution: Forced Unlocks plus Inversion Count with a Fenwick Tree — O(n log n) time, O(n) space

**Idea:** A locked index never takes part in a swap, so the value stored there can never move, and nothing can move across it. If index `i` stays locked until the end, then `nums[i]` must already be `i + 1` and the prefix `nums[0..i-1]` must be a permutation of `1..i`, i.e. `max(nums[0..i-1]) == i`. Conversely, every locked index that satisfies this condition is a harmless barrier that splits the array into independent, already-consistent blocks, so it never needs to be unlocked. Every other locked index is **forced** to be unlocked, and unlocking more than that never helps.

Once the forced indices are unlocked, every block is sorted by adjacent swaps, and each adjacent swap removes exactly one inversion, so the number of swaps is the number of inversions of `nums` (cross-block pairs are never inverted, because the blocks are closed). The answer is therefore `forced unlocks + inversions`, or `-1` if the forced unlocks exceed `k`.

**Algorithm:**
1. Scan `i = 0..n-1` keeping `prefixMax`. If `locked[i] == 1` and not (`nums[i] == i + 1` and `prefixMax == i`), count one forced unlock. Update `prefixMax`.
2. If the forced unlocks exceed `k`, return `-1`.
3. Count the inversions of `nums` with a Fenwick tree over values: for each `i`, the number of earlier elements greater than `nums[i]` is `i - (number of earlier elements <= nums[i])`.
4. Return `unlocks + inversions`.

**Complexity:**

| | |
|---|---|
| Time | O(n log n) — one linear scan plus `n` Fenwick queries and updates |
| Space | O(n) — the Fenwick tree |
