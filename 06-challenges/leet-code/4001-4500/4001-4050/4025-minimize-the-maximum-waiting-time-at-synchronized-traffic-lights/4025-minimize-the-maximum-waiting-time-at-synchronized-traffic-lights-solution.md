# 4025. Minimize the Maximum Waiting Time at Synchronized Traffic Lights — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/minimize-the-maximum-waiting-time-at-synchronized-traffic-lights/

---

## Solution: Assign Everyone to the Longest Green — O(n + m) time, O(1) space

**Idea:** All lights share the same period and start in sync, so the only difference between them is the length of the green phase. For a fixed car with `r = arrivalTime[j] % period`, the waiting time is `0` if `r < lights[i]` and `period - r` otherwise, which never increases as `lights[i]` grows. Hence the light with the longest green phase is at least as good as any other light for **every** car simultaneously. Since cars do not interfere with each other, assigning every car to that light is optimal, and the answer is the largest waiting time under `max(lights)`.

**Algorithm:**
1. Let `best = max(lights)`.
2. For every arrival time compute `r = arrivalTime[j] % period`.
3. If `r >= best`, the waiting time is `period - r`, otherwise `0`.
4. Return the maximum waiting time over all cars.

For `period = 8`, `lights = [2,3]`, `arrivalTime = [2,5,8,11]`: `best = 3`, the remainders are `2,5,0,3`, the waiting times are `0,3,0,5`, so the answer is `5`.

**Complexity:**

| | |
|---|---|
| Time | O(n + m) — one pass over `lights` (length `m`) and one pass over `arrivalTime` (length `n`) |
| Space | O(1) — a few scalar variables |
