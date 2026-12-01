# https://leetcode.com/problems/get-biggest-three-rhombus-sums-in-a-grid/

class Solution:
    def getBiggestThree(self, grid: list[list[int]]) -> list[int]:
        m, n = len(grid), len(grid[0])
        # 1-indexed prefix sums along down-right (dr) and down-left (dl) diagonals
        dr = [[0] * (n + 2) for _ in range(m + 2)]
        dl = [[0] * (n + 2) for _ in range(m + 2)]
        for i in range(1, m + 1):
            for j in range(1, n + 1):
                dr[i][j] = dr[i - 1][j - 1] + grid[i - 1][j - 1]
                dl[i][j] = dl[i - 1][j + 1] + grid[i - 1][j - 1]

        top3: set[int] = set()

        def add(val: int) -> None:
            top3.add(val)

        for i in range(1, m + 1):
            for j in range(1, n + 1):
                add(grid[i - 1][j - 1])
                for r in range(1, min(m, n)):
                    ti, bi, lj, rj = i - r, i + r, j - r, j + r
                    if ti < 1 or bi > m or lj < 1 or rj > n:
                        break
                    top_right = dr[i][rj] - dr[ti - 1][j - 1]
                    bot_right = dl[bi][j] - dl[i - 1][rj + 1]
                    bot_left  = dr[bi][j] - dr[i - 1][lj - 1]
                    top_left  = dl[i][lj] - dl[ti - 1][j + 1]
                    total = (top_right + bot_right + bot_left + top_left
                             - grid[ti - 1][j - 1] - grid[i - 1][rj - 1]
                             - grid[bi - 1][j - 1] - grid[i - 1][lj - 1])
                    add(total)

        return sorted(top3, reverse=True)[:3]
