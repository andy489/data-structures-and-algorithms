# 1883. Minimum Skips to Arrive at Meeting On Time — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/minimum-skips-to-arrive-at-meeting-on-time/

---

## Solution: DP on (roads, skips) with integer arithmetic — O(n^2) time, O(n) space

**Idea:** Define `dp[j]` as the minimum travel time (scaled by `speed` to avoid floating-point) after processing the current road using exactly `j` skips. For each road we have two choices: take the rest (round up time to next multiple of `speed`) or skip the rest (accumulate time exactly). After all `n` roads, find the minimum `j` such that `dp[j] <= hoursBefore * speed`.

Scaling by `speed` lets us use pure integer ceiling: `ceil(t, speed) = ((t + speed - 1) / speed) * speed`.

**Algorithm:**
1. Initialize `dp[0] = 0`, `dp[1..n] = INF`.
2. For each road `i` from `1` to `n`:
   - Compute `next[j]` for `j` in `0..i`:
     - **No skip** (take rest): `next[j] = min(next[j], ceil(dp[j] + dist[i-1], speed))`. For the last road `i == n`, no ceiling is needed.
     - **Skip** (j > 0): `next[j] = min(next[j], dp[j-1] + dist[i-1])`.
   - Replace `dp = next`.
3. Return the smallest `j` with `dp[j] <= hoursBefore * speed`, or `-1` if none exists.

**Complexity:**

| | |
|---|---|
| Time | O(n^2) — two nested loops over roads and skip counts |
| Space | O(n) — single DP array of size n+1 |
