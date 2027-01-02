# 4003. Minimum Cost Path with Alternating Directions III — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/minimum-cost-path-with-alternating-directions-iii/

---

## Solution: Dijkstra over (cell, parity) States — O((m·n) log(m·n)) time, O(m·n) space

**Idea:** The only thing besides the position that affects the future is the parity of the next action number, and that flips after every action (move or wait). So the state is `(i, j, p)`, where `p = 0` means the next action is odd (right/down follows the rule) and `p = 1` means it is even (left/up follows the rule). All action costs are non-negative, hence Dijkstra's algorithm on these `2 * m * n` states gives the minimum cost. Every state has at most 5 outgoing edges:

- Move in one of the 4 directions to an in-grid neighbour `(ni, nj)`: cost `(ni + 1) * (nj + 1)`, plus `penalty[i][j]` if the direction violates the current parity.
- Wait: cost `penalty[i][j]`, staying in the same cell.

Each edge leads to the state with flipped parity. The start state is `(0, 0, 0)` with initial cost `1` (the entrance cost of `(0, 0)`), and the answer is the distance of the first state popped whose cell is `(m - 1, n - 1)`, with either parity.

**Algorithm:**
1. Set `dist[(0,0,0)] = 1`, all other distances to infinity, and push the start onto a min-heap.
2. Pop the state with the smallest distance; skip it if it is stale (larger than the recorded distance).
3. If its cell is `(m - 1, n - 1)`, return the distance.
4. Otherwise relax the wait edge and the four move edges as described above, moving to parity `p ^ 1`.

Distances can reach roughly `10^10`, so they must be stored in 64-bit integers.

**Complexity:**

| | |
|---|---|
| Time | O((m·n) log(m·n)) — `2·m·n` states, at most 5 edges each, heap operations cost logarithmic time |
| Space | O(m·n) — distance array and heap |
