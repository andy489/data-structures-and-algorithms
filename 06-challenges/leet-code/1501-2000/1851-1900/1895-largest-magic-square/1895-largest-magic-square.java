// https://leetcode.com/problems/largest-magic-square/

// Solution: Prefix Sums — O(m*n*min(m,n)) time, O(m*n) space
class Solution {
    public int largestMagicSquare(int[][] grid) {
        int m = grid.length, n = grid[0].length;

        // rowPre[i][j] = sum of grid[i][0..j]
        int[][] rowPre = new int[m][n + 1];
        // colPre[i][j] = sum of grid[0..i][j]
        int[][] colPre = new int[m + 1][n];

        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                rowPre[i][j + 1] = rowPre[i][j] + grid[i][j];
                colPre[i + 1][j] = colPre[i][j] + grid[i][j];
            }
        }

        int best = 1;

        for (int k = Math.min(m, n); k >= 2; k--) {
            if (k <= best) {
                break;
            }
            for (int r = 0; r + k <= m; r++) {
                for (int c = 0; c + k <= n; c++) {
                    if (isMagic(grid, rowPre, colPre, r, c, k)) {
                        best = k;
                    }
                }
            }
        }

        return best;
    }

    private boolean isMagic(int[][] grid, int[][] rowPre, int[][] colPre,
                             int r, int c, int k) {
        // compute target from first row
        int target = rowPre[r][c + k] - rowPre[r][c];

        // check all rows
        for (int i = r; i < r + k; i++) {
            if (rowPre[i][c + k] - rowPre[i][c] != target) {
                return false;
            }
        }

        // check all columns
        for (int j = c; j < c + k; j++) {
            if (colPre[r + k][j] - colPre[r][j] != target) {
                return false;
            }
        }

        // check main diagonal (top-left to bottom-right)
        int diagMain = 0;
        for (int d = 0; d < k; d++) {
            diagMain += grid[r + d][c + d];
        }
        if (diagMain != target) {
            return false;
        }

        // check anti-diagonal (top-right to bottom-left)
        int diagAnti = 0;
        for (int d = 0; d < k; d++) {
            diagAnti += grid[r + d][c + k - 1 - d];
        }
        return diagAnti == target;
    }
}
