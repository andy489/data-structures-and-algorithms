// https://leetcode.com/problems/cyclically-shift-rows-and-columns/

// Solution: Direct Simulation — O(n^2) time, O(n^2) space
class Solution {
    public int[][] cyclicShift(int n, int[][] grid, int[] rowShift, int[] colShift) {
        int[][] shiftedRows = new int[n][n];
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                shiftedRows[i][(j - rowShift[i] + n) % n] = grid[i][j];
            }
        }

        int[][] result = new int[n][n];
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                result[(i - colShift[j] + n) % n][j] = shiftedRows[i][j];
            }
        }

        return result;
    }
}
