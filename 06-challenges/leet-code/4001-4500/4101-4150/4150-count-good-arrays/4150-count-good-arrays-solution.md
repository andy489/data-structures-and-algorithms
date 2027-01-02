# 4150. Count Good Arrays — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/count-good-arrays/

---

## Solution: DP over Last Value — O(n · M) time, O(M) space, M = max(nums[i]) = 100

**Idea:** A good array is a sequence where each element differs from the previous one by at most 1, and position `i` may hold any value in `[1, nums[i]]`. Count such sequences with a DP indexed by the value at the last position; different sequences are different arrays, so no extra de-duplication is needed.

**Algorithm:**
1. Let `ways[v]` be the number of good prefixes ending with value `v`. Initially `ways[v] = 1` for `1 <= v <= nums[0]`, else `0`.
2. For each `i` from `1` to `n - 1`, for each `v` in `[1, nums[i]]`:
   `next[v] = ways[v-1] + ways[v] + ways[v+1]` (mod `10^9 + 7`), with `ways[0] = 0` and values above `nums[i]` left at `0`.
3. Replace `ways` by `next`.
4. The answer is the sum of `ways[v]` over all `v`, modulo `10^9 + 7`.

For `[1,100,3]`: after index 0 `ways = {1:1}`; after index 1 `{1:1, 2:1}`; after index 2 `{1:2, 2:2, 3:1}`, total 5.

**Complexity:**

| | |
|---|---|
| Time | O(n · M) — about `10^5 · 100 · 3` operations |
| Space | O(M) — two arrays of size `M + 2` |
