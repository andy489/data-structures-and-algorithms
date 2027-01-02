# 2257. Count Unguarded Cells in the Grid — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/count-unguarded-cells-in-the-grid/

---

## Solution: Four Directional Sweeps — O(m * n) time, O(m * n) space

**Idea:** Instead of walking a ray from every guard (which may re-scan the same cells many times), sweep every row left to right and right to left, and every column top to bottom and bottom to top, while remembering whether a guard can currently see along the sweep. A guard cell turns the flag on (a guard also obstructs the view of earlier guards, but it sees everything behind it itself, so the flag simply stays on), a wall turns it off, and every free cell met while the flag is on becomes guarded. Each cell is touched a constant number of times (once per direction).

**Algorithm:**
1. Store the grid in a flat array `state` of size `m * n` with values: free, guard, wall, guarded.
2. Mark the guards and the walls.
3. For each of the four directions and each row/column line, sweep the line with a flag `seen = false`:
   - on a guard cell set `seen = true`;
   - on a wall cell set `seen = false`;
   - on a free cell, if `seen`, mark it guarded.
4. Count the cells still marked free.

**Complexity:**

| | |
|---|---|
| Time | O(m * n) — four sweeps, each visiting every cell once, plus O(guards + walls) to mark them |
| Space | O(m * n) — the flat state array |
