# 4146. Maximum Score With Switching and Decay Penalties I — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/maximum-score-with-switching-and-decay-penalties-i/

---

## Solution: DP over (state, current run length) — O(n^2) time, O(n) space

**Idea:** The penalty for staying depends on how long the current run in the same state already is, so the DP state must contain that run length. Let `dp[s][k]` be the best score after the current step when we are in state `s` and have been in `s` for exactly `k` consecutive steps (including the current one). Staying extends the run from `k` to `k + 1` and costs `decay[s] * k`; switching from any other state `p` starts a new run of length `1` and costs `transitionCost[p][s]`. For switching, only the best value over all run lengths of `p` matters, so it is computed once per step.

**Algorithm:**
1. Initialise `dp[s][1] = events[0][s]` for each state `s`; everything else is `-inf`.
2. For each step `i` from `1` to `n - 1`:
   - `bestEndingIn[p] = max over k of dp[p][k]`.
   - Stay: `next[s][k+1] = dp[s][k] - decay[s] * k + events[i][s]`.
   - Switch: `next[s][1] = max over p != s of (bestEndingIn[p] - transitionCost[p][s]) + events[i][s]`.
   - Set `dp = next`.
3. Return the maximum entry of `dp`. Use 64-bit integers: magnitudes reach about `10^12` (switch costs) and `5·10^10` (decay).

**Complexity:**

| | |
|---|---|
| Time | O(n^2) — `3n` states per step, each with O(1) transitions, over `n` steps (about `3·10^6` for `n = 1000`) |
| Space | O(n) — two layers of `3 × (n + 2)` values |
