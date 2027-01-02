# https://leetcode.com/problems/minimum-cost-path-with-even-xor-parity/


class Solution:
    def minActivationCost(self, edges: list[list[int]], values: list[int]) -> int:
        n = len(values)
        inf = float("inf")

        adj = [[] for _ in range(n)]
        for u, v, c in edges:
            adj[u].append((v, c))
            adj[v].append((u, c))

        # BFS order from the root 0
        order = [0]
        parent = [-1] * n
        parent_cost = [0] * n
        for x in order:
            for y, c in adj[x]:
                if y != parent[x]:
                    parent[y] = x
                    parent_cost[y] = c
                    order.append(y)

        bit = [bin(v).count("1") & 1 for v in values]
        # down[x][p]: min cost from x to a descendant (or x itself) whose path x..descendant has parity p
        down = [[inf, inf] for _ in range(n)]
        for x in range(n):
            down[x][bit[x]] = 0

        answer = inf
        for c in reversed(order[1:]):
            x = parent[c]
            cand = [down[c][0] + parent_cost[c], down[c][1] + parent_cost[c]]
            # joining two branches at x is balanced iff both branch parities are equal
            for q in range(2):
                answer = min(answer, cand[q] + down[x][q])
            for q in range(2):
                p = bit[x] ^ q
                down[x][p] = min(down[x][p], cand[q])

        return -1 if answer == inf else answer
