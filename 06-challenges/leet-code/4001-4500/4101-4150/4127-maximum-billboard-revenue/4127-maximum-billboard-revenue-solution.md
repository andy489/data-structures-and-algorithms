# 4127. Maximum Billboard Revenue — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/maximum-billboard-revenue/

---

## Solution: Prefix/Suffix Interval DP + Choose the Digital City — O(n log n) time, O(n) space

**Idea:** Without a digital billboard this is weighted interval scheduling on a line: pick cities with pairwise distance `>= gap` to maximise revenue. If city `i` is digital, every other billboard must be at distance `>= 2·gap` from it, so the rest splits into a left part (positions `<= p_i - 2·gap`) and a right part (positions `>= p_i + 2·gap`). The two parts are automatically `>= 4·gap >= gap` apart, so they are independent and each is just the normal problem on a prefix / suffix.

**Algorithm:**
1. `pre[i]` = best normal revenue using only the first `i` cities. `pre[i+1] = max(pre[i], revenue[i] + pre[j])`, where `j` is the number of cities with position `<= positions[i] - gap` (binary search).
2. `suf[i]` = best normal revenue using only cities `i..n-1`. `suf[i] = max(suf[i+1], revenue[i] + suf[k])`, where `k` is the first index with position `>= positions[i] + gap`.
3. Start with `ans = pre[n]` (no digital billboard).
4. For every city `i`, let `L` be the number of cities with position `<= positions[i] - 2·gap` and `R` the first index with position `>= positions[i] + 2·gap`. Candidate: `boost · revenue[i] + pre[L] + suf[R]`. Take the maximum.
5. Use 64-bit arithmetic: `boost · revenue[i]` reaches `10^10`.

**Complexity:**

| | |
|---|---|
| Time | O(n log n) — a constant number of binary searches per city |
| Space | O(n) — the `pre` and `suf` arrays |
