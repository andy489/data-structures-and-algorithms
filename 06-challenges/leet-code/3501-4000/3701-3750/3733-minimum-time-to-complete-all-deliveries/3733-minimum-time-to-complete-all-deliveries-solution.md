# 3733. Minimum Time to Complete All Deliveries — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/minimum-time-to-complete-all-deliveries/

---

## Solution: Binary Search on Time + Counting Available Hours — O(log T) time, O(1) space

**Idea:** If all deliveries can be finished within `T` hours, they can also be finished within `T + 1` hours, so the answer can be binary searched. For a fixed `T`, drone `i` may work in the `T - floor(T / ri)` hours that are not multiples of `ri`, and every hour serves at most one drone. This is a tiny assignment problem whose feasibility (Hall's condition) reduces to three inequalities: drone 1 needs `d1 <= T - floor(T / r1)`, drone 2 needs `d2 <= T - floor(T / r2)`, and together they need `d1 + d2 <= T - floor(T / lcm(r1, r2))`, because an hour is usable by at least one drone unless it is a multiple of both `r1` and `r2`, i.e. of their least common multiple.

**Algorithm:**
1. Compute `l = lcm(r1, r2)` (at most `9 * 10^8`).
2. Binary search the smallest `T` in `[1, 10^11]` for which all three inequalities above hold (`10^11` is a safe upper bound, the true answer stays below about `4 * 10^9`).
3. Use 64-bit integers for `T` and the counts.

**Complexity:**

| | |
|---|---|
| Time | O(log T) — about 37 iterations, each O(1) |
| Space | O(1) — a few variables |
