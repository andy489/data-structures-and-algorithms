# 4120. Count Dominant Elements — Solution

**Difficulty:** Easy
**Link:** https://leetcode.com/problems/count-dominant-elements/

---

## Solution: Direct Simulation with Integer Comparison — O(n) time, O(1) space

**Idea:** Check every element against the average of its existing neighbors. To avoid floating point, compare `nums[i] * cnt >= sum`, where `cnt` is the number of neighbors (0, 1 or 2) and `sum` is their total. An element with no neighbors (`cnt = 0`) is dominant by definition.

**Algorithm:**
1. Set `ans = 0`.
2. For each index `i`, accumulate `sum` and `cnt` from `nums[i - 1]` (if `i > 0`) and `nums[i + 1]` (if `i < n - 1`).
3. If `cnt == 0` or `nums[i] * cnt >= sum`, increment `ans`.
4. Return `ans`.

For `[6,4,2]`: index 0 has `6 * 1 >= 4`, index 1 has `4 * 2 >= 8`, index 2 has `2 * 1 < 4` → answer 2.

**Complexity:**

| | |
|---|---|
| Time | O(n) — each element looks at at most two neighbors |
| Space | O(1) — a few counters |
