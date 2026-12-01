# https://leetcode.com/problems/largest-color-value-in-a-directed-graph/

from typing import List
from collections import deque

class Solution:
    def largestPathValue(self, colors: str, edges: List[List[int]]) -> int:
        n = len(colors)
        adj = [[] for _ in range(n)]
        in_deg = [0] * n

        for u, v in edges:
            adj[u].append(v)
            in_deg[v] += 1

        # color_count[node][c] = max count of color c on any path ending at node
        color_count = [[0] * 26 for _ in range(n)]
        queue = deque()

        for i in range(n):
            if in_deg[i] == 0:
                queue.append(i)
                color_count[i][ord(colors[i]) - ord('a')] = 1

        processed = 0
        result = 0

        while queue:
            node = queue.popleft()
            processed += 1
            result = max(result, max(color_count[node]))
            for neighbor in adj[node]:
                for c in range(26):
                    incoming = color_count[node][c] + (1 if ord(colors[neighbor]) - ord('a') == c else 0)
                    if incoming > color_count[neighbor][c]:
                        color_count[neighbor][c] = incoming
                in_deg[neighbor] -= 1
                if in_deg[neighbor] == 0:
                    queue.append(neighbor)

        return result if processed == n else -1
