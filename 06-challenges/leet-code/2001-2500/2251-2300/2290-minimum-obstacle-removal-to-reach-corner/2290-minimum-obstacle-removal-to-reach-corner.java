// https://leetcode.com/problems/minimum-obstacle-removal-to-reach-corner/

// Solution: 0-1 BFS — O(m * n) time, O(m * n) space
class Solution {
    public int minimumObstacles(int[][] grid) {
        int m = grid.length;
        int n = grid[0].length;
        int[] dist = new int[m * n];
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[0] = 0;
        ArrayDeque<Integer> deque = new ArrayDeque<>();
        deque.addFirst(0);
        int[] dr = {1, -1, 0, 0};
        int[] dc = {0, 0, 1, -1};
        while (!deque.isEmpty()) {
            int cell = deque.pollFirst();
            int r = cell / n;
            int c = cell % n;
            for (int d = 0; d < 4; d++) {
                int nr = r + dr[d];
                int nc = c + dc[d];
                if (nr < 0 || nr >= m || nc < 0 || nc >= n) {
                    continue;
                }
                int next = nr * n + nc;
                int nd = dist[cell] + grid[nr][nc];
                if (nd < dist[next]) {
                    dist[next] = nd;
                    if (grid[nr][nc] == 0) {
                        deque.addFirst(next);
                    } else {
                        deque.addLast(next);
                    }
                }
            }
        }
        return dist[m * n - 1];
    }
}
