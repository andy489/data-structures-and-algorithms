# 4016. Maximum Area of Two Non-Overlapping Square Submatrices — Solution

**Difficulty:** Medium
**Link:** https://leetcode.com/problems/maximum-area-of-two-non-overlapping-square-submatrices/

---

## Solution: Largest-Square DP + Binary Search on Side — O(m * n * log(min(m, n))) time, O(m * n) space

**Idea:** The answer is `k * k` for the largest side `k` such that two disjoint all-ones `k x k` squares exist. The feasibility is monotone in `k`: if two disjoint squares of side `k` exist, cutting a `(k-1) x (k-1)` corner out of each gives two disjoint squares of side `k-1`, so we can binary search on `k`. A square of side `k` with top-left corner `(r, c)` is valid exactly when the largest all-ones square starting at `(r, c)` has side at least `k`, which one DP table gives us for all `k` at once. Two `k x k` squares with top-left corners `(r1, c1)` and `(r2, c2)` are disjoint exactly when `|r1 - r2| >= k` or `|c1 - c2| >= k`. So among all valid corners it is enough to look at the extreme rows and columns: disjoint squares exist iff `maxRow - minRow >= k` or `maxCol - minCol >= k` (otherwise every pair of valid corners is within `k - 1` in both coordinates, and all squares pairwise overlap).

**Algorithm:**
1. Compute `side[r][c]` bottom-up: `0` if `mat[r][c] == 0`, otherwise `1 + min(side[r+1][c], side[r][c+1], side[r+1][c+1])`.
2. Binary search `k` in `[0, min(m, n)]`. For a candidate `k`, scan the matrix and track `minRow`, `maxRow`, `minCol`, `maxCol` over the cells with `side[r][c] >= k`.
3. `k` is feasible if `maxRow - minRow >= k` or `maxCol - minCol >= k` (with no valid corner the differences are negative, so it is infeasible).
4. Return `k * k` for the largest feasible `k` (0 if none).

**Complexity:**

| | |
|---|---|
| Time | O(m * n * log(min(m, n))) — one O(m * n) feasibility scan per binary search step |
| Space | O(m * n) — the `side` table |
