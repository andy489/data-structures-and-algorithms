# https://leetcode.com/problems/minimum-cost-to-make-red-nodes-connected/

class Solution:
    def minCost(self, n: int, colors: str, edges: list[list[int]]) -> int:
        adj = [[] for _ in range(n)]
        for a, b in edges:
            adj[a].append(b)
            adj[b].append(a)

        order = [0]
        parent = [-1] * n
        for u in order:
            for v in adj[u]:
                if v != parent[u]:
                    parent[v] = u
                    order.append(v)

        size = [1] * n
        sum_min = [0] * n
        sum_g = [0] * n
        f = [0] * n
        g = [0] * n
        for u in reversed(order):
            red = colors[u] == 'R'
            f[u] = (0 if red else size[u]) + sum_min[u]
            g[u] = (size[u] if red else 0) + sum_g[u]
            p = parent[u]
            if p >= 0:
                size[p] += size[u]
                sum_min[p] += min(f[u], g[u])
                sum_g[p] += g[u]

        ans = g[0]
        for u in range(n):
            ans = min(ans, f[u] + g[0] - g[u])
        return ans
