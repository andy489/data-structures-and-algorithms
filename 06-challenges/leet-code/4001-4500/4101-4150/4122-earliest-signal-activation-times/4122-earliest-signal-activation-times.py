# https://leetcode.com/problems/earliest-signal-activation-times/

import heapq


class Solution:
    def earliestActivationTimes(self, n: int, edges: list[list[int]], requiredSignals: list[int]) -> list[int]:
        graph = [[] for _ in range(n)]
        for u, v, delay in edges:
            graph[u].append((v, delay))

        ans = [-1] * n
        received = [0] * n
        heap = [(0, 0)]  # (arrival time, node)
        while heap:
            t, u = heapq.heappop(heap)
            if ans[u] != -1:
                continue
            received[u] += 1
            if u == 0 or received[u] == requiredSignals[u]:
                ans[u] = t
                for v, delay in graph[u]:
                    if ans[v] == -1:
                        heapq.heappush(heap, (t + delay, v))
        return ans
