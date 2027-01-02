// https://leetcode.com/problems/minimum-cost-to-make-red-nodes-connected/

// Solution: Tree DP over the Topmost Red Node — O(n) time, O(n) space
public class Solution {
    public long MinCost(int n, string colors, int[][] edges) {
        List<int>[] adj = new List<int>[n];
        for (int i = 0; i < n; i++) {
            adj[i] = new List<int>();
        }
        foreach (int[] e in edges) {
            adj[e[0]].Add(e[1]);
            adj[e[1]].Add(e[0]);
        }

        int[] order = new int[n];
        int[] parent = new int[n];
        parent[0] = -1;
        int qs = 0, qe = 0;
        order[qe++] = 0;
        while (qs < qe) {
            int u = order[qs++];
            foreach (int v in adj[u]) {
                if (v != parent[u]) {
                    parent[v] = u;
                    order[qe++] = v;
                }
            }
        }

        long[] size = new long[n];
        long[] sumMin = new long[n];
        long[] sumG = new long[n];
        long[] f = new long[n];
        long[] g = new long[n];
        for (int idx = n - 1; idx >= 0; idx--) {
            int u = order[idx];
            size[u] += 1;
            bool red = colors[u] == 'R';
            f[u] = (red ? 0 : size[u]) + sumMin[u];
            g[u] = (red ? size[u] : 0) + sumG[u];
            int p = parent[u];
            if (p >= 0) {
                size[p] += size[u];
                sumMin[p] += Math.Min(f[u], g[u]);
                sumG[p] += g[u];
            }
        }

        long ans = g[0];
        for (int u = 0; u < n; u++) {
            ans = Math.Min(ans, f[u] + g[0] - g[u]);
        }
        return ans;
    }
}
