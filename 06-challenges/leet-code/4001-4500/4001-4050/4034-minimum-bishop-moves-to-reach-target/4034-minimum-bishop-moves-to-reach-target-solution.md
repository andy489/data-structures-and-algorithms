# 4034. Minimum Bishop Moves to Reach Target — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/minimum-bishop-moves-to-reach-target/

---

## Solution: Color Parity + Diagonal Check — O(1) time, O(1) space

**Idea:** A diagonal move changes the row and the column by the same amount, so the parity of `row + col` (the square color) never changes. If the source and target squares have different colors the bishop can never reach the target. If they have the same color and lie on one diagonal, a single move suffices. Otherwise two moves always suffice on the `8 x 8` board: the diagonal through the source and the anti-diagonal through the target are perpendicular lines of the same color class, and they cross at a square inside the board (this was also confirmed by a BFS over every pair of distinct squares).

**Algorithm:**
1. Let `dr = sr - tr` and `dc = sc - tc`.
2. If `dr + dc` is odd, the squares have different colors: return `-1`.
3. If `|dr| == |dc|`, the squares share a diagonal: return `1`.
4. Otherwise return `2`.

**Complexity:**

| | |
|---|---|
| Time | O(1) — a few arithmetic operations |
| Space | O(1) — no extra storage |
