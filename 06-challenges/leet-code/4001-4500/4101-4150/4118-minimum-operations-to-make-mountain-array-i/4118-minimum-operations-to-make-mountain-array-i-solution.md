# 4118. Minimum Operations to Make Mountain Array I — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/minimum-operations-to-make-mountain-array-i/

---

## Solution: Prefix/Suffix DP over Values — O(n · V) time, O(n · V) space

**Idea:** Changing `nums[i]` to a target `t[i]` costs `|nums[i] - t[i]|`, and only the final values matter (they must be at least 1). Fix the peak index `p` and the peak value `v`. The cost splits into a strictly increasing prefix ending at `v` and a strictly decreasing suffix starting at `v`, which are independent given `(p, v)`.

**Algorithm:**
1. If `n < 3`, return `-1`.
2. Let `V = max(nums) + n + 1`. An optimal target never needs to exceed this: targets sit at original values shifted by at most `n`.
3. `inc[i][v]` = min cost so that `t[0..i]` is strictly increasing with `t[i] = v`:
   `inc[i][v] = |nums[i] - v| + min(inc[i-1][u] for u < v)`; the inner minimum is a running prefix minimum, so each row costs O(V). `inc[0][v] = |nums[0] - v|`.
4. `dec[i][v]` is the mirror image, computed from the right: the cost for `t[i..n-1]` strictly decreasing with `t[i] = v`.
5. The answer is the minimum over `1 <= p <= n - 2` and `1 <= v <= V` of `inc[p][v] + dec[p][v] - |nums[p] - v|` (the peak is counted in both tables, so subtract it once).
6. Values `u, v >= 1` keep every final element positive.

For `[9,4,9]`: peak at `p = 1`, `v = 10` costs `0 + 6 + 0 = 6`.

**Complexity:**

| | |
|---|---|
| Time | O(n · V) — `V ≈ max(nums) + n`, so about 2·10^6 steps per table |
| Space | O(n · V) — the `inc` and `dec` tables |
