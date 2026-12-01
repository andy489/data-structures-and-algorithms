# 1891. Cutting Ribbons — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/cutting-ribbons/

---

## Solution: Binary Search on Length — O(n log(max)) time, O(1) space

**Idea:** The number of pieces obtainable from all ribbons combined is monotonically non-increasing as the target length grows. If we can get at least `k` pieces of length `L`, we can also get at least `k` pieces of any length `L' < L`. This monotone property allows binary searching for the largest feasible length directly.

**Algorithm:**
1. Set `lo = 1`, `hi = max(ribbons)`, `ans = 0`.
2. At each step compute `mid = (lo + hi) / 2`.
3. Count total pieces: for each ribbon of length `r`, we get `floor(r / mid)` pieces of length `mid`.
4. If the total piece count is `>= k`, this length is feasible — record `ans = mid` and search higher (`lo = mid + 1`).
5. Otherwise, search lower (`hi = mid - 1`).
6. Return `ans` (defaults to `0` if no feasible length exists).

**Complexity:**

| | |
|---|---|
| Time | O(n log(max)) — binary search over up to max(ribbons) ≤ 10^5 lengths, each feasibility check is O(n) |
| Space | O(1) — only a constant number of variables used |
