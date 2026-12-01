# 1886. Determine Whether Matrix Can Be Obtained By Rotation — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/determine-whether-matrix-can-be-obtained-by-rotation/

---

## Solution: Simulate Rotations — O(n²) time, O(1) space

**Idea:** A matrix can only be equal to `target` after 0, 1, 2, or 3 clockwise 90-degree rotations. Try each rotation in turn and check for equality. If none match, return false.

**Algorithm:**
1. Loop up to 4 times (0°, 90°, 180°, 270°).
2. Before each rotation, check if `mat == target`. If yes, return `true`.
3. Perform an in-place 90-degree clockwise rotation: transpose the matrix (swap `mat[i][j]` with `mat[j][i]`), then reverse each row.
4. If no rotation matched, return `false`.

**Complexity:**

| | |
|---|---|
| Time | O(n²) — each rotation and equality check visits all n² cells; at most 4 iterations |
| Space | O(1) — rotation is performed in-place |
