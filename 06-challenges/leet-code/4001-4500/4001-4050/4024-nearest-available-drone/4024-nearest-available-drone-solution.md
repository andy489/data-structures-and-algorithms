# 4024. Nearest Available Drone — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/nearest-available-drone/

---

## Solution: Linear Scan — O(n) time, O(1) space

**Idea:** For every drone compute the Manhattan distance to the target. Among the drones whose distance does not exceed their range, keep the one with the smallest distance. Scanning indices in increasing order and replacing the best only on a strictly smaller distance automatically resolves ties in favour of the smallest index. (`n` is `drones.length`.)

**Algorithm:**
1. Set `best = -1` and `bestDist = infinity`.
2. For each drone `i`, compute `dist = |xi - tx| + |yi - ty|`.
3. If `dist <= rangei` and `dist < bestDist`, set `best = i` and `bestDist = dist`.
4. Return `best`.

For `drones = [[2,1,5],[4,4,5],[6,6,8]]`, `target = [5,5]`: drone 0 is out of range (7 > 5), drone 1 has distance 2 and becomes the best, drone 2 has distance 2 which is not strictly smaller, so the answer stays `1`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — one pass over the drones |
| Space | O(1) — only the best index and distance |
