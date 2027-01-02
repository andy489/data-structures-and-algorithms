// https://leetcode.com/problems/minimum-steps-to-target-cell/

// Solution: Multi-Source BFS from All Entrances — O(m · n) time, O(m · n) space
class Solution {
    public int minStepsToTarget(int[][] grid, int[] target) {
        int m = grid.length;
        int n = grid[0].length;
        // bit 0 = Up, bit 1 = Right, bit 2 = Down, bit 3 = Left
        int[] dr = {-1, 0, 1, 0};
        int[] dc = {0, 1, 0, -1};
        int[] dist = new int[m * n];
        Arrays.fill(dist, -1);
        ArrayDeque<Integer> queue = new ArrayDeque<>();
        for (int r = 0; r < m; r++) {
            for (int c = 0; c < n; c++) {
                int mask = grid[r][c];
                boolean entrance = (r == 0 && (mask & 1) != 0)
                        || (c == n - 1 && (mask & 2) != 0)
                        || (r == m - 1 && (mask & 4) != 0)
                        || (c == 0 && (mask & 8) != 0);
                if (entrance) {
                    dist[r * n + c] = 1;
                    queue.add(r * n + c);
                }
            }
        }
        while (!queue.isEmpty()) {
            int cur = queue.poll();
            int r = cur / n;
            int c = cur % n;
            for (int d = 0; d < 4; d++) {
                if ((grid[r][c] >> d & 1) == 0) {
                    continue;
                }
                int nr = r + dr[d];
                int nc = c + dc[d];
                if (nr < 0 || nr >= m || nc < 0 || nc >= n || dist[nr * n + nc] != -1) {
                    continue;
                }
                dist[nr * n + nc] = dist[cur] + 1;
                queue.add(nr * n + nc);
            }
        }
        return dist[target[0] * n + target[1]];
    }
}
