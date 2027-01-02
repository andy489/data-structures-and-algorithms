# 4027. Elevator Requests III — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/elevator-requests-iii/

---

## Solution: Bitmask DP over Fulfilment Order (TSP with Release Times) — O(2^m * m^2) time, O(2^m * m) space

**Idea:** With at most 16 requests, enumerate the order in which requests are fulfilled with a bitmask DP, like the travelling salesman problem. Let `dp[mask][last]` be the earliest time at which exactly the requests in `mask` are fulfilled and the elevator stands on the floor of `last` (the request fulfilled last). Moving to the next request `j` takes `|floor[last] - floor[j]|` seconds, and if the elevator arrives before `arrival[j]` it simply waits, so the new time is `max(dp + distance, arrival[j])`. Arriving earlier is never worse (the elevator can always wait), so keeping only the minimum time per state is safe. Requests that the elevator happens to pass on the way are handled automatically: visiting them in between costs nothing extra on a line, since `|a - b| + |b - c| = |a - c|` for `b` between `a` and `c`. (`m` is `requests.length`.)

**Algorithm:**
1. Initialise `dp[1 << j][j] = max(|start - floor[j]|, arrival[j])` for every request `j`.
2. For every `mask` in increasing order and every `last` in `mask` with a finite `dp` value, try every `j` not in `mask` and relax `dp[mask | (1 << j)][j]` with `max(dp[mask][last] + |floor[last] - floor[j]|, arrival[j])`.
3. The answer is the minimum of `dp[full][last]` over all `last`.

For `n = 9, start = 0, requests = [[0,8],[6,5]]`: order (8, 5) gives `8`, then `max(8 + 3, 6) = 11`; order (5, 8) gives `max(5, 6) = 6`, then `max(6 + 3, 0) = 9`, so the answer is `9`.

**Complexity:**

| | |
|---|---|
| Time | O(2^m * m^2) — each of the `2^m * m` states tries up to `m` successors (about 16.8 million steps for `m = 16`) |
| Space | O(2^m * m) — the DP table (times reach about 2 * 10^9, so `long` is used) |
