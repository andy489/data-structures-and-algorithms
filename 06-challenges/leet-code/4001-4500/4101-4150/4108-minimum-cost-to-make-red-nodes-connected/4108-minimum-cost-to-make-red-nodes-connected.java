// https://leetcode.com/problems/minimum-cost-to-make-red-nodes-connected/

// Solution: Tree DP over the Topmost Red Node — O(n) time, O(n) space
class Solution {
    public long minCost(int n, String colors, int[][] edges) {
        int[] head = new int[n];
        Arrays.fill(head, -1);
        int[] nxt = new int[2 * (n - 1)];
        int[] to = new int[2 * (n - 1)];
        int cnt = 0;
        for (int[] e : edges) {
            to[cnt] = e[1];
            nxt[cnt] = head[e[0]];
            head[e[0]] = cnt++;
            to[cnt] = e[0];
            nxt[cnt] = head[e[1]];
            head[e[1]] = cnt++;
        }

        int[] order = new int[n];
        int[] parent = new int[n];
        parent[0] = -1;
        int qs = 0, qe = 0;
        order[qe++] = 0;
        while (qs < qe) {
            int u = order[qs++];
            for (int id = head[u]; id != -1; id = nxt[id]) {
                int v = to[id];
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
            boolean red = colors.charAt(u) == 'R';
            f[u] = (red ? 0 : size[u]) + sumMin[u];
            g[u] = (red ? size[u] : 0) + sumG[u];
            int p = parent[u];
            if (p >= 0) {
                size[p] += size[u];
                sumMin[p] += Math.min(f[u], g[u]);
                sumG[p] += g[u];
            }
        }

        long ans = g[0];
        for (int u = 0; u < n; u++) {
            ans = Math.min(ans, f[u] + g[0] - g[u]);
        }
        return ans;
    }
}
