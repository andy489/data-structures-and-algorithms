# 4046. Minimum Cost Path With At Most K Turns — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/minimum-cost-path-with-at-most-k-turns/

---

## Solution: Layered DP by Number of Turns — O(k·m·n) time, O(m·n) space

**Idea:** A path is a sequence of moves, and what matters for the future is the current cell, the direction of the last move and how many turns were used. Define `dp[t][d][r][c]` as the minimum cost of a path that ends at `(r, c)`, whose last move has direction `d`, and that used at most `t` turns. The cell `(pr, pc) = (r, c) - direction d` is where we came from:

- **Go straight:** `dp[t][d][pr][pc]` (same layer, same direction, no new turn).
- **Turn:** `dp[t-1][e][pr][pc]` for any other direction `e != d` (this includes a U-turn, which also changes direction). It costs one turn, so it comes from the previous layer.
- **Start:** the path may begin at `(0, 0)` with cost `0` before paying for that cell, and the first move is free in every direction.

Then `dp[t][d][r][c] = grid[r][c] + min(...)`.

Because a straight move only depends on the cell behind in the same layer and direction, each direction is filled by scanning the grid in the order that visits the cell behind first (for `down` scan rows top to bottom, for `up` bottom to top, and likewise for columns). So no priority queue is needed even though cells may be revisited. Only two layers are kept at a time, and the answer is the minimum over the four directions at `(m - 1, n - 1)` in layer `k` (layers are monotone in `t`); `-1` if it is unreachable.

**Algorithm:**
1. Create two layers (`prev`, `cur`) of size `4 x m x n`, filled with infinity.
2. For `t = 0..k`, for each direction `d`, scan the cells in the order described above and compute `dp[t][d][r][c]` with the transitions above.
3. Swap `prev` and `cur` after each layer.
4. Return the minimum over `d` of the last layer at `(m - 1, n - 1)`, or `-1` if it is infinite.

**Complexity:**

| | |
|---|---|
| Time | O(k·m·n) — `k + 1` layers, each with `4·m·n` states and up to 4 transitions (at most about 75·75·75·16 ≈ 7·10^6 steps) |
| Space | O(m·n) — two layers of `4·m·n` values |
