# 4035. Maximum Valid Split Positions I — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/maximum-valid-split-positions-i/

---

## Solution: Try Every Removal, Prefix/Suffix GCD — O(n² log V) time, O(n) space

**Idea:** There are only `n + 1` ways to remove "at most one" element (remove nothing, or remove index `k`), and `n <= 1000`. For each resulting array `arr`, the number of valid split positions is found by comparing a running prefix gcd with a precomputed suffix gcd. The answer is the maximum score over all `n + 1` candidates.

**Algorithm:**
1. For each `removed` in `-1 .. n - 1` (`-1` means "remove nothing"), build `arr` of length `m`. If `m < 2`, there is no split position, so skip it.
2. Build `suffix[i] = gcd(arr[i..m-1])` with `suffix[m] = 0` (since `gcd(0, x) = x`).
3. Sweep `i` from `0` to `m - 2`, keeping `prefix = gcd(arr[0..i])`; the split position `i` is valid when `prefix == suffix[i + 1]`.
4. Track the maximum count over all candidates.

For `nums = [10,30,15,10]` and `removed = 2`, `arr = [10,30,10]`, `suffix = [10,10,10,0]`, and both `i = 0` and `i = 1` give `prefix = 10 == suffix[i+1]`, so the score is `2`.

**Complexity:**

| | |
|---|---|
| Time | O(n² log V) — `n + 1` candidates, each needing O(n) gcd computations of cost O(log V), where `V` is the maximum value |
| Space | O(n) — the candidate array and its suffix gcd array |
