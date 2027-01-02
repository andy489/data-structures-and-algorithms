# 3715. Sum of Perfect Square Ancestors — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/sum-of-perfect-square-ancestors/

---

## Solution: Square-Free Part + DFS Counter — O(n + M) time, O(n + M) space

**Idea:** Write every number as `a = s * r^2` with `s` square-free (the **square-free part**). The product `a * b` is a perfect square exactly when `a` and `b` have the same square-free part: the product of two square-free numbers `s1 * s2` is a perfect square only if `s1 = s2`, because every prime would otherwise appear to an odd power. So the task becomes: for every node count the ancestors with the same square-free part as the node. Run a DFS from the root while keeping `cnt[s]`, the number of nodes currently on the root-to-node path with square-free part `s`. When entering a node `v`, everything already in `cnt[sf[v]]` are exactly its ancestors with a matching value.

**Algorithm:**
1. Let `M = max(nums)`. Compute `sf[x]` for all `x <= M`: start with `sf[x] = x`, and for every `j >= 2` with `j*j <= M` divide `sf[m]` by `j*j` as long as it is divisible, for all multiples `m` of `j*j`.
2. Build the adjacency lists of the tree.
3. Run an **iterative** DFS from node 0 (the depth can reach `10^5`, so recursion is avoided). On entering node `v`: add `cnt[sf[nums[v]]]` to the answer, then increment `cnt[sf[nums[v]]]`. On leaving `v`, decrement it. The root is entered first and adds `0`.
4. Return the answer as a 64-bit integer (up to about `n^2 / 2` pairs).

For `nums = [2,8,2]` on the path `0-1-2`: `sf = [2,2,2]`, so node 1 sees one matching ancestor and node 2 sees two, giving `3`.

**Complexity:**

| | |
|---|---|
| Time | O(n + M) — the square-free sieve costs about `sum M / j^2 = O(M)` steps, and the DFS visits each node and edge once |
| Space | O(n + M) — adjacency lists, the DFS stack, the `sf` table and the counter array |
