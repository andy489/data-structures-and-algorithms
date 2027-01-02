# 4108. Minimum Cost to Make Red Nodes Connected — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/minimum-cost-to-make-red-nodes-connected/

---

## Solution: Tree DP over the Topmost Red Node — O(n) time, O(n) space

**Idea:** Choose the final set `S` of Red nodes: it is either empty or a connected set of nodes, which has a unique topmost node `r` (closest to the root). The cost of a choice is the sum of `size[u]` over every node whose final color differs from its original color: Blue nodes inside `S` and Red nodes outside `S`.

Define for every node `u` (with `size[u]` = subtree size):
- `G[u]` = cost of making **no** node of the subtree of `u` Red = sum of `size[v]` over the originally Red nodes `v` in the subtree of `u`.
- `f[u]` = minimum cost inside the subtree of `u` given that `u` is Red in the final configuration. It equals `(size[u] if colors[u] == 'B' else 0)` plus, for each child `c`, `min(f[c], G[c])` (the child either stays in the connected Red set, or its whole subtree turns non-Red; a Red child below a non-Red node can never be reconnected).

If `r` is the topmost final Red node, everything outside the subtree of `r` must be non-Red, which costs `G[0] - G[r]`. Hence the answer is

`min( G[0], min over r of f[r] + G[0] - G[r] )`,

where `G[0]` covers the "no Red nodes at all" case.

**Algorithm:**
1. Build the adjacency lists and run a BFS from node `0`, recording the visiting order and the parent of every node.
2. Process the nodes in reverse BFS order so every child is handled before its parent. For node `u` (all its children were already added into `size[u]`, `sumMin[u]`, `sumG[u]`):
   - `f[u] = (colors[u] == 'B' ? size[u] : 0) + sumMin[u]`
   - `G[u] = (colors[u] == 'R' ? size[u] : 0) + sumG[u]`
   - push to the parent `p`: `size[p] += size[u]`, `sumMin[p] += min(f[u], G[u])`, `sumG[p] += G[u]`.
3. Return the minimum of `G[0]` and all `f[u] + G[0] - G[u]`.
4. Use 64-bit integers: costs can reach about `n(n+1)/2 ≈ 5·10^9`.

For `"RBR"` on the path `0-1-2`: sizes are `3, 2, 1`; `G[0] = 4`, `f[2] = 0`, `G[2] = 1`, `f[1] = 2 + min(0, 1) = 2`, `G[1] = 1`, `f[0] = 0 + min(2, 1) = 1`; choosing `r = 0` gives `1 + 4 - 4 = 1`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — one BFS and one reverse pass |
| Space | O(n) — adjacency lists and per-node arrays |
