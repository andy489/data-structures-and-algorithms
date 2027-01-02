// https://leetcode.com/problems/minimum-obstacle-removal-to-reach-corner/

// Solution: 0-1 BFS — O(m * n) time, O(m * n) space
public class Solution {
    public int MinimumObstacles(int[][] grid) {
        int m = grid.Length;
        int n = grid[0].Length;
        int[] dist = new int[m * n];
        Array.Fill(dist, int.MaxValue);
        dist[0] = 0;
        LinkedList<int> deque = new LinkedList<int>();
        deque.AddFirst(0);
        int[] dr = {1, -1, 0, 0};
        int[] dc = {0, 0, 1, -1};
        while (deque.Count > 0) {
            int cell = deque.First.Value;
            deque.RemoveFirst();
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
                        deque.AddFirst(next);
                    } else {
                        deque.AddLast(next);
                    }
                }
            }
        }
        return dist[m * n - 1];
    }
}
