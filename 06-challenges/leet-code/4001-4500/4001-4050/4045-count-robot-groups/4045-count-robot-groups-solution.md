# 4045. Count Robot Groups — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/count-robot-groups/

---

## Solution: Right-to-Left Scan with Final Leader Speed — O(n) time, O(1) space

**Idea:** A group always moves like its **rightmost** robot (its leader), so what happens to the robots on the right never depends on the robots on the left. Process the robots from right to left and decide, for each robot `i`, whether it ever merges into the group that lies immediately to its right.

Let `L` be the final leader of that right-hand group and `vL` its speed. Inside one group the leader can only change because a faster robot caught up with a slower one ahead of it (or, at `t = 0`, because the two were already within `distance`), so after `t = 0` the leader speed never increases. Hence `vL` is the smallest leader speed the right-hand group ever has after `t = 0`:

- If `speed[i] > vL`, the gap between `i` and the group eventually shrinks below any bound, so `i` merges with the group.
- Otherwise `i` is not faster than any leader the group ever has, so the gap never decreases (and every merge on the right only pushes the group forward). The only chance to merge is at `t = 0`, i.e. `position[i + 1] - position[i] <= distance`.

If `i` merges, the leader (and `vL`) stays the same. If it does not, `i` is the leader of a new group and `vL = speed[i]`.

**Algorithm:**
1. Start with `groups = 1` and `leaderSpeed = speed[n - 1]` (the last robot leads the rightmost group).
2. For `i` from `n - 2` down to `0`:
   - `closeAtStart = position[i + 1] - position[i] <= distance`, `catchesUp = speed[i] > leaderSpeed`.
   - If neither holds, robot `i` starts a new group: `groups++`, `leaderSpeed = speed[i]`.
3. Return `groups`.

For `position = [1,5,6,20]`, `speed = [4,3,2,3]`, `distance = 1`: robot 3 leads a group (speed 3); robot 2 is 14 away and not faster, so a new group with speed 2; robot 1 is 1 away, merged; robot 0 is faster than 2, merged. The answer is `2`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — a single right-to-left pass |
| Space | O(1) — a counter and the current leader speed |
