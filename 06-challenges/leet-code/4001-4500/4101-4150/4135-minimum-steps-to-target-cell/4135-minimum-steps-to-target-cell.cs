// https://leetcode.com/problems/minimum-steps-to-target-cell/

// Solution: Multi-Source BFS from All Entrances — O(m · n) time, O(m · n) space
public class Solution {
    public int MinStepsToTarget(int[][] grid, int[] target) {
        int m = grid.Length;
        int n = grid[0].Length;
        // bit 0 = Up, bit 1 = Right, bit 2 = Down, bit 3 = Left
        int[] dr = {-1, 0, 1, 0};
        int[] dc = {0, 1, 0, -1};
        int[] dist = new int[m * n];
        Array.Fill(dist, -1);
        Queue<int> queue = new Queue<int>();
        for (int r = 0; r < m; r++) {
            for (int c = 0; c < n; c++) {
                int mask = grid[r][c];
                bool entrance = (r == 0 && (mask & 1) != 0)
                        || (c == n - 1 && (mask & 2) != 0)
                        || (r == m - 1 && (mask & 4) != 0)
                        || (c == 0 && (mask & 8) != 0);
                if (entrance) {
                    dist[r * n + c] = 1;
                    queue.Enqueue(r * n + c);
                }
            }
        }
        while (queue.Count > 0) {
            int cur = queue.Dequeue();
            int r = cur / n;
            int c = cur % n;
            for (int d = 0; d < 4; d++) {
                if (((grid[r][c] >> d) & 1) == 0) {
                    continue;
                }
                int nr = r + dr[d];
                int nc = c + dc[d];
                if (nr < 0 || nr >= m || nc < 0 || nc >= n || dist[nr * n + nc] != -1) {
                    continue;
                }
                dist[nr * n + nc] = dist[cur] + 1;
                queue.Enqueue(nr * n + nc);
            }
        }
        return dist[target[0] * n + target[1]];
    }
}
