# 2258. Escape the Spreading Fire — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/escape-the-spreading-fire/

---

## Solution: Fire BFS + Binary Search on the Waiting Time — O(m * n * log(m * n)) time, O(m * n) space

**Idea:** First run a multi-source BFS from all fire cells to get `fireTime[cell]`, the minute at which fire reaches each cell (infinity if it never does). Then, for a fixed waiting time `wait`, a second BFS from `(0, 0)` decides whether the safehouse can be reached: stepping into a cell at minute `t = wait + dist` is allowed only if the fire has not arrived yet, `t < fireTime[cell]`, except for the safehouse where `t <= fireTime[cell]` is enough (the fire may reach it right after you). Waiting longer can never help, so feasibility is monotone in `wait` and the largest feasible `wait` can be found by binary search.

**Algorithm:**
1. Multi-source BFS from all fire cells over non-wall cells to fill `fireTime` (unreached cells stay at infinity).
2. `canReach(wait)`: return `false` if `fireTime[start] <= wait`; otherwise BFS from the start, moving into a non-wall cell only if the arrival minute `wait + dist + 1` is strictly less than its fire time (or `<=` for the safehouse).
3. If `canReach(m * n)` holds, the fire can never interfere, so return `10^9`. If `canReach(0)` fails, return `-1`.
4. Otherwise binary search for the largest `wait` in `[0, m * n)` with `canReach(wait)` true.

**Complexity:**

| | |
|---|---|
| Time | O(m * n * log(m * n)) — one fire BFS plus O(log(m * n)) feasibility BFS runs, each O(m * n) |
| Space | O(m * n) — fire times, distances and the BFS queue |

---

## Solution 2: Two BFS + Slack Analysis at the Safehouse — O(m * n) time, O(m * n) space

**Idea:** Let `fire[v]` be the fire arrival time and `person[v]` the shortest walking time from the start (ignoring fire, only walls block). For a cell `v` on a shortest person path, the fire can reach the safehouse no later than `fire[v] + (person[dest] - person[v])`, so the slack `fire[v] - person[v]` of every such cell is at least `d = fire[dest] - person[dest]`. Consequently waiting `d - 1` minutes is always safe, and waiting `d` minutes is safe only if some neighbour of the safehouse that lies on a shortest path (`person[nb] == person[dest] - 1`) has slack strictly greater than `d` (if an earlier cell had slack exactly `d`, every later cell on the path would too).

**Algorithm:**
1. Compute `fire` (multi-source BFS from the fire cells) and `person` (BFS from `(0, 0)`), both blocked only by walls.
2. If the safehouse is unreachable for the person, return `-1`. If fire never reaches it, return `10^9`.
3. Let `d = fire[dest] - person[dest]`. If `d < 0`, return `-1`.
4. If the safehouse has a neighbour `nb` with `person[nb] == person[dest] - 1` and `fire[nb] - person[nb] > d`, return `d`; otherwise return `d - 1`.

**Complexity:**

| | |
|---|---|
| Time | O(m * n) — two BFS runs |
| Space | O(m * n) — the two distance arrays and the queue |
