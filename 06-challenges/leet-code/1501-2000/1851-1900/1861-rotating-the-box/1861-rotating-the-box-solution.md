# 1861. Rotating the Box — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/rotating-the-box/

---

## Solution: Gravity Simulation + 90° CW Rotation — O(m·n) time, O(m·n) space

**Idea:** Decouple the two operations. First apply gravity within each row (stones slide right until blocked), then perform the 90° clockwise rotation as a pure index transformation.

Gravity in each row is simulated with a single right-to-left pass: maintain `emptySlot` pointing to the rightmost position a stone can occupy. When a stone `'#'` is encountered, swap it to `emptySlot` and advance the pointer left. When an obstacle `'*'` is encountered, reset `emptySlot` to just left of the obstacle.

For a 90° clockwise rotation of an `m × n` grid into an `n × m` grid: `rotated[j][m-1-i] = original[i][j]`.

**Algorithm:**
1. For each row `i` in `box`, scan right to left with pointer `emptySlot = n - 1`:
   - If `box[i][j] == '*'`: set `emptySlot = j - 1`.
   - If `box[i][j] == '#'`: move stone — set `box[i][j] = '.'`, set `box[i][emptySlot] = '#'`, decrement `emptySlot`.
2. Allocate `rotated[n][m]`.
3. For each `(i, j)`: set `rotated[j][m-1-i] = box[i][j]`.
4. Return `rotated`.

**Complexity:**

| | |
|---|---|
| Time | O(m·n) — one pass for gravity, one pass for rotation |
| Space | O(m·n) — the output grid |
