# 1871. Jump Game VII — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/jump-game-vii/

---

## Solution: Prefix Sum BFS — O(n) time, O(n) space

**Idea:** Instead of iterating over every possible predecessor for each index (which would be O(n * (maxJump - minJump)) in the worst case), maintain a prefix sum of the `reachable[]` boolean array. For each candidate index `j` with `s[j] == '0'`, the number of reachable positions in the window `[j - maxJump, j - minJump]` can be computed in O(1). If that count is positive, `j` is reachable.

**Algorithm:**
1. Initialise `reachable[0] = true` (we start here) and `reachable[i] = false` for all other `i`.
2. Build a prefix-sum array `prefix` of length `n + 1` where `prefix[i+1] = prefix[i] + reachable[i]`.
3. For each index `j` from `1` to `n-1`:
   - Skip if `s[j] == '1'` (cannot land here).
   - Compute window bounds `lo = j - maxJump`, `hi = j - minJump`.
   - If `hi >= 0`, the window sum is `prefix[min(hi, n-1) + 1] - prefix[max(lo, 0)]`. If positive, set `reachable[j] = true`.
   - Update `prefix[j+1]`.
4. Return `reachable[n-1]`.

**Complexity:**

| | |
|---|---|
| Time | O(n) — single left-to-right pass with O(1) window queries via prefix sum |
| Space | O(n) — `reachable` and `prefix` arrays of length n and n+1 respectively |
