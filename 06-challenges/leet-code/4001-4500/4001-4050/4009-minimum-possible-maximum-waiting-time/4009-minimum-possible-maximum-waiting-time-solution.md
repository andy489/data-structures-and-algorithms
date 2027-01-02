# 4009. Minimum Possible Maximum Waiting Time — Solution

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/minimum-possible-maximum-waiting-time/

---

## Solution: DP over Relative Free Times — O(n · F · D²) time, O(n · F · D²) space

**Idea:** Absolute times are not needed. Car `i` becomes allowed at the moment car `i - 1` starts, so measure every dispenser's free time **relative to that moment**. Let `a` and `b` be the (clamped to `>= 0`) times until dispensers 0 and 1 become free. Choosing dispenser 0 means the car starts after waiting `a`; the new relative times are `demand[i]` for dispenser 0 (it is busy for `demand[i]` seconds after the start) and `max(0, b - a)` for dispenser 1. Both relative times therefore always stay within `[0, 20]` (one of them is a single demand, the other only shrinks).

The state is `(i, used0, a, b)`: the fuel used by dispenser 1 is `prefix[i] - used0`, so it is implied. The value of a state is the lexicographically best pair `(most cars served from here, smallest maximum waiting time)`, packed into one integer as `count * 10000 + (9999 - maxWait)` so that a larger value is better. This combines correctly because `max(w, m)` is monotone in the child's `m`, and serving more cars always dominates.

**Algorithm:**
1. Compute `prefix[i]`, the total demand of the first `i` cars, and let `D = 20` bound the relative times.
2. Fill `dp[n][*][*][*] = 9999` (no more cars, count 0, wait 0).
3. For `i = n - 1` down to `0`, for each valid `used0` (`used0 <= fuel[0]` and `prefix[i] - used0 <= fuel[1]`), and every `a, b` in `[0, 20]`:
   - start with the value `9999` (nobody can be served, process stops);
   - if dispenser 0 has enough fuel: wait `a`, child state `(i + 1, used0 + d, d, max(0, b - a))`;
   - if dispenser 1 has enough fuel: wait `b`, child state `(i + 1, used0, max(0, a - b), d)`;
   - for each option the candidate is `(childCount + 1, max(wait, childMaxWait))`; keep the best.
4. Read `dp[0][0][0][0]`. If its count is `0` return `-1`, otherwise return its maximum waiting time.

**Complexity:**

| | |
|---|---|
| Time | O(n · F · D²) — `n <= 50` cars, `F <= 50` fuel used by dispenser 0, `D = 21` relative times per dispenser, constant work per state |
| Space | O(n · F · D²) — the DP table (about 1.1 million integers) |
