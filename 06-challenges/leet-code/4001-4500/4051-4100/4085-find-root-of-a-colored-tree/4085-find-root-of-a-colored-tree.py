# https://leetcode.com/problems/find-root-of-a-colored-tree/


class Solution:
    def findColoredRoot(self, edges: list[list[int]], colors: str) -> int:
        n = len(colors)
        rank = {'R': 0, 'B': 1, 'W': 2}
        degree = [0] * n
        in_degree = [0] * n

        for u, v in edges:
            degree[u] += 1
            degree[v] += 1
            cu, cv = rank[colors[u]], rank[colors[v]]
            if (cu + 1) % 3 == cv:
                in_degree[v] += 1
            elif (cv + 1) % 3 == cu:
                in_degree[u] += 1
            else:
                return -1

        root = -1
        for i in range(n):
            if in_degree[i] == 0:
                if root != -1:
                    return -1
                root = i
            elif in_degree[i] > 1:
                return -1

        if root == -1 or degree[root] > 2:
            return -1
        return root
