// https://leetcode.com/problems/last-visited-cell-in-a-directional-grid/

// Solution: Direct Simulation with a Visited Matrix — O(m * n) time, O(m * n) space
class Solution {
    public int[] lastVisitedCell(char[][] grid) {
        int m = grid.length;
        int n = grid[0].length;
        boolean[][] seen = new boolean[m][n];

        int r = 0;
        int c = 0;
        seen[r][c] = true;

        while (true) {
            int nr = r;
            int nc = c;
            char dir = grid[r][c];
            if (dir == 'L') {
                nc--;
            } else if (dir == 'R') {
                nc++;
            } else if (dir == 'U') {
                nr--;
            } else {
                nr++;
            }

            if (nr < 0 || nr >= m || nc < 0 || nc >= n || seen[nr][nc]) {
                return new int[]{r, c};
            }

            r = nr;
            c = nc;
            seen[r][c] = true;
        }
    }
}
