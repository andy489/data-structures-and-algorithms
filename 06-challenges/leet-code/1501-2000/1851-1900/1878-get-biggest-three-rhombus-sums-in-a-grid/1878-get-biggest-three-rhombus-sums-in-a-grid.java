// https://leetcode.com/problems/get-biggest-three-rhombus-sums-in-a-grid/

// Solution: Diagonal Prefix Sums — O(m*n*min(m,n)) time, O(m*n) space
class Solution {
    public int[] getBiggestThree(int[][] grid) {
        int m = grid.length, n = grid[0].length;
        // 1-indexed prefix sums along down-right and down-left diagonals
        int[][] dr = new int[m + 2][n + 2];
        int[][] dl = new int[m + 2][n + 2];
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                dr[i][j] = dr[i - 1][j - 1] + grid[i - 1][j - 1];
                dl[i][j] = dl[i - 1][j + 1] + grid[i - 1][j - 1];
            }
        }
        // Keep at most 3 distinct values using a sorted set
        TreeSet<Integer> top3 = new TreeSet<>();
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                addToTop3(top3, grid[i - 1][j - 1]);
                for (int r = 1; r < Math.min(m, n); r++) {
                    int ti = i - r, bi = i + r, lj = j - r, rj = j + r;
                    if (ti < 1 || bi > m || lj < 1 || rj > n) {
                        break;
                    }
                    // top-right arm: (ti,j) -> (i,rj) along down-right diagonal
                    int topRight = dr[i][rj] - dr[ti - 1][j - 1];
                    // bottom-right arm: (i,rj) -> (bi,j) along down-left diagonal
                    int botRight = dl[bi][j] - dl[i - 1][rj + 1];
                    // bottom-left arm: (i,lj) -> (bi,j) along down-right diagonal
                    int botLeft = dr[bi][j] - dr[i - 1][lj - 1];
                    // top-left arm: (ti,j) -> (i,lj) along down-left diagonal
                    int topLeft = dl[i][lj] - dl[ti - 1][j + 1];
                    // Each corner is counted twice — subtract once
                    int sum = topRight + botRight + botLeft + topLeft
                            - grid[ti - 1][j - 1] - grid[i - 1][rj - 1]
                            - grid[bi - 1][j - 1] - grid[i - 1][lj - 1];
                    addToTop3(top3, sum);
                }
            }
        }
        int[] result = new int[top3.size()];
        int idx = 0;
        for (int val : top3.descendingSet()) {
            result[idx++] = val;
        }
        return result;
    }

    private void addToTop3(TreeSet<Integer> top3, int val) {
        top3.add(val);
        if (top3.size() > 3) {
            top3.pollFirst();
        }
    }
}
