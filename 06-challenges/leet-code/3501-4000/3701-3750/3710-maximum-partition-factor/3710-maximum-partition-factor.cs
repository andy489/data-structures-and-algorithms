// https://leetcode.com/problems/maximum-partition-factor/

// Solution: Binary Search on the Answer + Bipartite Check — O(n^2 log D) time, O(n) space
public class Solution {
    public int MaxPartitionFactor(int[][] points) {
        int n = points.Length;
        if (n == 2) {
            return 0;
        }
        int lo = 0; // always feasible
        int hi = 400_000_001; // never feasible for n >= 3 (complete graph has a triangle)
        while (hi - lo > 1) {
            int mid = lo + (hi - lo) / 2;
            if (CanSplit(points, mid)) {
                lo = mid;
            } else {
                hi = mid;
            }
        }
        return lo;
    }

    // true if the graph of pairs with distance < d is bipartite
    private bool CanSplit(int[][] points, int d) {
        int n = points.Length;
        int[] color = new int[n]; // 0 = unvisited, 1 / 2 = the two groups
        int[] queue = new int[n];
        for (int s = 0; s < n; s++) {
            if (color[s] != 0) {
                continue;
            }
            int head = 0;
            int tail = 0;
            color[s] = 1;
            queue[tail++] = s;
            while (head < tail) {
                int u = queue[head++];
                for (int v = 0; v < n; v++) {
                    if (v == u) {
                        continue;
                    }
                    int dist = Math.Abs(points[u][0] - points[v][0]) + Math.Abs(points[u][1] - points[v][1]);
                    if (dist < d) {
                        if (color[v] == 0) {
                            color[v] = 3 - color[u];
                            queue[tail++] = v;
                        } else if (color[v] == color[u]) {
                            return false;
                        }
                    }
                }
            }
        }
        return true;
    }
}
