// https://leetcode.com/problems/minimum-lines-to-represent-a-line-chart/

// Solution: Sort + Cross Product of Consecutive Segments — O(n log n) time, O(1) extra space
class Solution {
    public int minimumLines(int[][] stockPrices) {
        int n = stockPrices.length;
        if (n == 1) {
            return 0;
        }
        Arrays.sort(stockPrices, (a, b) -> Integer.compare(a[0], b[0]));
        int lines = 1;
        for (int i = 2; i < n; i++) {
            long dx1 = stockPrices[i - 1][0] - stockPrices[i - 2][0];
            long dy1 = stockPrices[i - 1][1] - stockPrices[i - 2][1];
            long dx2 = stockPrices[i][0] - stockPrices[i - 1][0];
            long dy2 = stockPrices[i][1] - stockPrices[i - 1][1];
            if (dx1 * dy2 != dx2 * dy1) {
                lines++;
            }
        }
        return lines;
    }
}
