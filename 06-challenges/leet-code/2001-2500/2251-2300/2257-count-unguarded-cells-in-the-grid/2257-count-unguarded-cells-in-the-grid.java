// https://leetcode.com/problems/count-unguarded-cells-in-the-grid/

// Solution: Four Directional Sweeps — O(m * n) time, O(m * n) space
class Solution {
    private static final int FREE = 0;
    private static final int GUARD = 1;
    private static final int WALL = 2;
    private static final int GUARDED = 3;

    public int countUnguarded(int m, int n, int[][] guards, int[][] walls) {
        int[] state = new int[m * n];
        for (int[] guard : guards) {
            state[guard[0] * n + guard[1]] = GUARD;
        }
        for (int[] wall : walls) {
            state[wall[0] * n + wall[1]] = WALL;
        }

        for (int r = 0; r < m; r++) {
            sweep(state, r * n, 1, n);              // left to right
            sweep(state, r * n + n - 1, -1, n);     // right to left
        }
        for (int c = 0; c < n; c++) {
            sweep(state, c, n, m);                  // top to bottom
            sweep(state, (m - 1) * n + c, -n, m);   // bottom to top
        }

        int unguarded = 0;
        for (int cell : state) {
            if (cell == FREE) {
                unguarded++;
            }
        }
        return unguarded;
    }

    // walks 'len' cells from index 'start' with the given 'step', marking cells seen by a guard
    private void sweep(int[] state, int start, int step, int len) {
        boolean seen = false;
        int idx = start;
        for (int k = 0; k < len; k++) {
            if (state[idx] == GUARD) {
                seen = true;
            } else if (state[idx] == WALL) {
                seen = false;
            } else if (seen) {
                state[idx] = GUARDED;
            }
            idx += step;
        }
    }
}
