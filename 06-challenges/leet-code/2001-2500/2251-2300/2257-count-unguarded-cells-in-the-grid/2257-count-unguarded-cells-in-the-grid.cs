// https://leetcode.com/problems/count-unguarded-cells-in-the-grid/

// Solution: Four Directional Sweeps — O(m * n) time, O(m * n) space
public class Solution {
    private const int FREE = 0;
    private const int GUARD = 1;
    private const int WALL = 2;
    private const int GUARDED = 3;

    public int CountUnguarded(int m, int n, int[][] guards, int[][] walls) {
        int[] state = new int[m * n];
        foreach (int[] guard in guards) {
            state[guard[0] * n + guard[1]] = GUARD;
        }
        foreach (int[] wall in walls) {
            state[wall[0] * n + wall[1]] = WALL;
        }

        for (int r = 0; r < m; r++) {
            Sweep(state, r * n, 1, n);              // left to right
            Sweep(state, r * n + n - 1, -1, n);     // right to left
        }
        for (int c = 0; c < n; c++) {
            Sweep(state, c, n, m);                  // top to bottom
            Sweep(state, (m - 1) * n + c, -n, m);   // bottom to top
        }

        int unguarded = 0;
        foreach (int cell in state) {
            if (cell == FREE) {
                unguarded++;
            }
        }
        return unguarded;
    }

    // walks 'len' cells from index 'start' with the given 'step', marking cells seen by a guard
    private void Sweep(int[] state, int start, int step, int len) {
        bool seen = false;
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
