# 4100. Minimum Cost Path With Even XOR Parity — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/minimum-cost-path-with-even-xor-parity/

---

## Solution: Tree DP over Node Parities (merge children at the LCA) — O(n) time, O(n) space

**Idea:** The number of set bits of an XOR has the same parity as the sum of the set-bit counts of the operands. So a path is Balanced-XOR exactly when the number of nodes `x` on it with `popcount(values[x])` odd is even. Let `bit[x] = popcount(values[x]) & 1`; the problem becomes: find a path between two distinct nodes with an even number of `bit = 1` nodes and minimum edge-cost sum.

Root the tree at `0`. Let `down[x][p]` be the minimum cost of a downward path from `x` to some descendant (possibly `x` itself, cost `0`) such that the nodes of that path (both ends included) have parity `p`. Every path has a unique topmost node `x`; it is either a downward path from `x` or the union of two downward paths from `x` into two different child subtrees. Process the children of `x` one by one, keeping `down[x]` as the best over `x` and the children merged so far. For a child `c` with edge cost `w`, a branch through `c` costs `cand[q] = down[c][q] + w`, where `q` is the parity of the nodes from `c` downward. Joining it with a previously merged branch of parity `p` (counted from `x`, so `x` is included in `p`) gives a total parity `q xor p`, because `x` is counted once in `p` only; the path is balanced iff `q == p`, at cost `cand[q] + down[x][q]`. The branch through `c` then updates `down[x][bit[x] xor q]`. The previously merged set always contains `x` alone (cost `0`), so a path from `x` straight down is covered. Since a child is always merged with something else before being combined, the two endpoints are distinct.

**Algorithm:**
1. Build the adjacency lists and compute a BFS order, parents and parent-edge costs from root `0`.
2. Initialise `down[x][bit[x]] = 0` and the other entry to infinity.
3. Walk the nodes in reverse BFS order; for each non-root `c` with parent `x`:
   1. `cand[q] = down[c][q] + cost(x, c)`.
   2. For `q = 0, 1`: update the answer with `cand[q] + down[x][q]`.
   3. For `q = 0, 1`: `down[x][bit[x] xor q] = min(down[x][bit[x] xor q], cand[q])`.
4. Return the answer, or `-1` if it is still infinite.

Costs reach about `10^14`, so 64-bit integers are needed in Java (doubles are still exact in JavaScript).

**Complexity:**

| | |
|---|---|
| Time | O(n) — one BFS plus a constant amount of work per edge |
| Space | O(n) — adjacency lists, BFS order and the `down` table |
