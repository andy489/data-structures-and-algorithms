// https://leetcode.com/problems/check-if-there-is-a-valid-parentheses-string-path/

// Solution: DP over Cells and Balance (Rolling Row) — O(m * n * (m + n)) time, O(n * (m + n)) space
class Solution {
    public boolean hasValidPath(char[][] grid) {
        int m = grid.length;
        int n = grid[0].length;
        int limit = m + n;
        // reachable[j][b]: some path reaches column j of the current row with balance b
        boolean[][] reachable = new boolean[n][limit + 1];
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                boolean[] incoming = new boolean[limit + 1];
                if (i == 0 && j == 0) {
                    incoming[0] = true;
                } else {
                    for (int b = 0; b <= limit; b++) {
                        boolean fromTop = i > 0 && reachable[j][b];
                        boolean fromLeft = j > 0 && reachable[j - 1][b];
                        incoming[b] = fromTop || fromLeft;
                    }
                }
                int delta = grid[i][j] == '(' ? 1 : -1;
                boolean[] next = new boolean[limit + 1];
                for (int b = 0; b <= limit; b++) {
                    int nb = b + delta;
                    if (incoming[b] && nb >= 0 && nb <= limit) {
                        next[nb] = true;
                    }
                }
                reachable[j] = next;
            }
        }
        return reachable[n - 1][0];
    }
}
