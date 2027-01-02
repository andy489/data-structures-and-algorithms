# https://leetcode.com/problems/maximum-area-of-two-non-overlapping-square-submatrices/

class Solution:
    def maxArea(self, mat: list[list[int]]) -> int:
        m, n = len(mat), len(mat[0])
        side = [[0] * (n + 1) for _ in range(m + 1)]  # side[r][c] = largest all-ones square with top-left (r, c)
        for r in range(m - 1, -1, -1):
            for c in range(n - 1, -1, -1):
                if mat[r][c] == 1:
                    side[r][c] = 1 + min(side[r + 1][c], side[r][c + 1], side[r + 1][c + 1])

        def canPlaceTwo(k: int) -> bool:
            # Two k x k squares are disjoint iff their top-left corners differ by >= k in a row or a column,
            # so it is enough to compare the extreme valid corners.
            minR, maxR, minC, maxC = m, -1, n, -1
            for r in range(m):
                for c in range(n):
                    if side[r][c] >= k:
                        minR = min(minR, r)
                        maxR = max(maxR, r)
                        minC = min(minC, c)
                        maxC = max(maxC, c)
            return maxR - minR >= k or maxC - minC >= k

        lo, hi = 0, min(m, n)
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if canPlaceTwo(mid):
                lo = mid
            else:
                hi = mid - 1
        return lo * lo
