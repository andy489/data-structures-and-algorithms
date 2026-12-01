// https://leetcode.com/problems/determine-whether-matrix-can-be-obtained-by-rotation/

// Solution: Simulate Rotations — O(n²) time, O(1) space
class Solution {
    public boolean findRotation(int[][] mat, int[][] target) {
        int n = mat.length;
        for (int rotation = 0; rotation < 4; rotation++) {
            if (matches(mat, target, n)) {
                return true;
            }
            rotate90(mat, n);
        }
        return false;
    }

    private boolean matches(int[][] mat, int[][] target, int n) {
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                if (mat[i][j] != target[i][j]) {
                    return false;
                }
            }
        }
        return true;
    }

    private void rotate90(int[][] mat, int n) {
        // Transpose
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                int tmp = mat[i][j];
                mat[i][j] = mat[j][i];
                mat[j][i] = tmp;
            }
        }
        // Reverse each row
        for (int i = 0; i < n; i++) {
            int lo = 0, hi = n - 1;
            while (lo < hi) {
                int tmp = mat[i][lo];
                mat[i][lo] = mat[i][hi];
                mat[i][hi] = tmp;
                lo++;
                hi--;
            }
        }
    }
}
