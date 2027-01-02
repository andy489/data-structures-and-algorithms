# https://leetcode.com/problems/minimum-lines-to-represent-a-line-chart/

# Solution: Sort + Cross Product of Consecutive Segments — O(n log n) time, O(1) extra space
class Solution:
    def minimumLines(self, stockPrices: list[list[int]]) -> int:
        n = len(stockPrices)
        if n == 1:
            return 0
        stockPrices.sort()
        lines = 1
        for i in range(2, n):
            dx1 = stockPrices[i - 1][0] - stockPrices[i - 2][0]
            dy1 = stockPrices[i - 1][1] - stockPrices[i - 2][1]
            dx2 = stockPrices[i][0] - stockPrices[i - 1][0]
            dy2 = stockPrices[i][1] - stockPrices[i - 1][1]
            if dx1 * dy2 != dx2 * dy1:
                lines += 1
        return lines
