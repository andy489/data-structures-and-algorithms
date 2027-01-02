# 4061. Minimum Queen Moves to Reach Target — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/minimum-queen-moves-to-reach-target/

---

## Solution: Case Analysis — O(1) time, O(1) space

**Idea:** The board is empty, so nothing ever blocks the queen. There are only three possible answers:

- `0` if the queen already stands on the target.
- `1` if the target shares a row, a column or a diagonal with the source.
- `2` otherwise. The queen can always move along the source's row to the target's column (staying on the board), and then along that column to the target.

**Algorithm:**
1. If `source == target`, return `0`.
2. If `sr == tr` (same row), `sc == tc` (same column), or `|sr - tr| == |sc - tc|` (same diagonal), return `1`.
3. Otherwise return `2`.

**Complexity:**

| | |
|---|---|
| Time | O(1) — a constant number of comparisons |
| Space | O(1) — no extra memory |
