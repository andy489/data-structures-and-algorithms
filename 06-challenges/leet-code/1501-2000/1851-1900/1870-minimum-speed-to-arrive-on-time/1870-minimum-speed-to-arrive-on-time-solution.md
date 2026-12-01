# 1870. Minimum Speed to Arrive on Time — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/minimum-speed-to-arrive-on-time/

---

## Solution: Binary Search on Speed — O(n log(max)) time, O(1) space

**Idea:** The feasibility of a given speed is monotone — if speed `v` is sufficient to arrive on time, then any speed `v' > v` is also sufficient. This monotone property makes binary search on the answer applicable. We binary-search over all candidate speeds in `[1, 10^7]` and for each candidate speed check whether the total travel time fits within `hour`.

**Algorithm:**
1. Early-exit: since each of the first `n-1` legs must be rounded up to a whole hour, we need at least `n-1` whole hours just for them. If `n > 1` and `hour <= n - 1`, return -1 immediately.
2. Binary search on `speed` in range `[1, 10_000_000]`.
3. For a given `speed`, compute elapsed time:
   - For each of the first `n-1` trains: add `ceil(dist[i] / speed)` (must wait for next integer hour).
   - For the last train: add `dist[n-1] / speed` exactly (no rounding needed).
4. If `elapsed <= hour`, the speed is feasible — record it as a candidate and try smaller speeds.
5. Return the smallest feasible speed found, or `-1` if none exists.

**Complexity:**

| | |
|---|---|
| Time | O(n log(max)) — binary search over up to 10^7 speeds, each feasibility check is O(n) |
| Space | O(1) — only a constant number of variables used |
