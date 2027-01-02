// https://leetcode.com/problems/minimum-cost-path-with-alternating-directions-iii/

// Solution: Dijkstra over (cell, parity) States — O((m*n) log(m*n)) time, O(m*n) space
public class Solution {
    public long MinCost(int m, int n, int[][] penalty) {
        // state = (i * n + j) * 2 + p, p = 0: next action is odd, p = 1: next action is even
        long[] dist = new long[m * n * 2];
        Array.Fill(dist, long.MaxValue);
        PriorityQueue<int, long> heap = new PriorityQueue<int, long>();
        dist[0] = 1;
        heap.Enqueue(0, 1);
        // the first two directions (down, right) follow the odd rule, the last two (up, left) follow the even rule
        int[] di = {1, 0, -1, 0};
        int[] dj = {0, 1, 0, -1};
        while (heap.TryDequeue(out int state, out long d)) {
            if (d > dist[state]) {
                continue;
            }
            int p = state & 1;
            int cell = state >> 1;
            int i = cell / n;
            int j = cell % n;
            if (i == m - 1 && j == n - 1) {
                return d;
            }
            int nextP = p ^ 1;

            // wait in place
            int waitState = cell * 2 + nextP;
            long waitCost = d + penalty[i][j];
            if (waitCost < dist[waitState]) {
                dist[waitState] = waitCost;
                heap.Enqueue(waitState, waitCost);
            }

            for (int dir = 0; dir < 4; dir++) {
                int ni = i + di[dir];
                int nj = j + dj[dir];
                if (ni < 0 || ni >= m || nj < 0 || nj >= n) {
                    continue;
                }
                bool follows = (dir < 2) == (p == 0);
                long cost = d + (long)(ni + 1) * (nj + 1);
                if (!follows) {
                    cost += penalty[i][j];
                }
                int nextState = (ni * n + nj) * 2 + nextP;
                if (cost < dist[nextState]) {
                    dist[nextState] = cost;
                    heap.Enqueue(nextState, cost);
                }
            }
        }
        return -1;
    }
}
