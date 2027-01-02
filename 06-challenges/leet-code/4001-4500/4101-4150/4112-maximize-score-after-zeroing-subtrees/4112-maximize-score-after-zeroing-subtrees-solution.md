# 4112. Maximize Score After Zeroing Subtrees — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/maximize-score-after-zeroing-subtrees/

---

## Solution: Bottom-Up Tree DP (Leaves Inward) — O(n) time, O(n) space

**Idea:** Zeroing is idempotent, so the final result only depends on the set of child subtrees chosen by the non-leaf nodes: the answer is the sum of scores of nodes that lie in none of the chosen subtrees. Let `dp[u]` be the best score sum inside the subtree of `u` assuming `u` itself is **not** zeroed by an ancestor. Whatever happens inside a subtree that gets zeroed no longer matters, so for a non-leaf `u` the only decision is which child `c` (if any) to zero:

- keep everything: `score[u] + sum(dp[c])`;
- zero child `c`: that child contributes `0` instead of `dp[c]`.

Therefore
- leaf: `dp[u] = score[u]`;
- `op[u] = 1` (must zero one child): `dp[u] = score[u] + sum(dp[c]) - min(dp[c])`;
- `op[u] = 0` (may zero one child or none): `dp[u] = score[u] + sum(dp[c]) - min(0, min(dp[c]))`.

The answer is `dp[0]`. Note that `dp[c]` can be negative, so zeroing a child is sometimes profitable, and with `op[u] = 1` it can also be forced to be harmful.

**Algorithm:**
1. Count the children of every node; keep for each node `sumDp` and `minDp` (initially `0` and `+inf`).
2. Put all leaves (child count `0`) in a queue.
3. Pop `u`: compute `dp[u]` with the formulas above (`sumDp`/`minDp` already contain all its children), then add `dp[u]` to `sumDp[parent[u]]`, update `minDp[parent[u]]`, and decrement its child count; when it reaches `0` push the parent.
4. Return `dp[0]`. The value is at most `n * 10^4 = 10^9` in absolute value, so it fits in a 32-bit integer.

For `parent = [-1,0,0]`, `op = [0,0,0]`, `score = [1,2,3]`: leaves give `dp = 2, 3`; node `0` has `sum = 5`, `min = 2`, `op = 0` so we subtract `min(0, 2) = 0` and get `1 + 5 = 6`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — every node is pushed and popped once |
| Space | O(n) — child counters, DP arrays and the queue |
