# 1898. Maximum Number of Removable Characters — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/maximum-number-of-removable-characters/

---

## Solution: Binary Search on k — O((n + m) log r) time, O(r) space

**Idea:** The feasibility of keeping `p` as a subsequence is monotone in `k`: if removing the first `k` indices still leaves `p` as a subsequence, then removing any fewer indices also does. This monotone property lets us binary search directly on the answer `k`.

**Algorithm:**
1. Set `lo = 0`, `hi = removable.length`, `ans = 0`.
2. At each step compute `mid = (lo + hi) / 2`.
3. Mark the first `mid` indices from `removable` as removed in a boolean array.
4. Greedily check if `p` is a subsequence of `s` by scanning `s` left-to-right, skipping removed positions, and trying to match characters of `p` in order.
5. If `p` is still a subsequence, record `ans = mid` and search higher (`lo = mid + 1`).
6. Otherwise search lower (`hi = mid - 1`).
7. Return `ans`.

**Complexity:**

| | |
|---|---|
| Time | O((n + m) log r) — binary search over up to r = removable.length values, each check is O(n + m) where n = \|s\|, m = \|p\| |
| Space | O(r) — boolean removed array of size n (bounded by r < n) |
