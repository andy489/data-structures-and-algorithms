# https://leetcode.com/problems/minimum-cost-path-with-alternating-directions-iii/

import heapq


class Solution:
    def minCost(self, m: int, n: int, penalty: list[list[int]]) -> int:
        # state = (i * n + j) * 2 + p, p = 0: next action is odd, p = 1: next action is even
        INF = float('inf')
        dist = [INF] * (m * n * 2)
        dist[0] = 1
        heap = [(1, 0)]
        # the first two directions (down, right) follow the odd rule, the last two (up, left) follow the even rule
        dirs = [(1, 0), (0, 1), (-1, 0), (0, -1)]
        while heap:
            d, state = heapq.heappop(heap)
            if d > dist[state]:
                continue
            p = state & 1
            cell = state >> 1
            i, j = divmod(cell, n)
            if i == m - 1 and j == n - 1:
                return d
            nextP = p ^ 1

            # wait in place
            waitState = cell * 2 + nextP
            waitCost = d + penalty[i][j]
            if waitCost < dist[waitState]:
                dist[waitState] = waitCost
                heapq.heappush(heap, (waitCost, waitState))

            for dirIdx, (di, dj) in enumerate(dirs):
                ni, nj = i + di, j + dj
                if ni < 0 or ni >= m or nj < 0 or nj >= n:
                    continue
                follows = (dirIdx < 2) == (p == 0)
                cost = d + (ni + 1) * (nj + 1)
                if not follows:
                    cost += penalty[i][j]
                nextState = (ni * n + nj) * 2 + nextP
                if cost < dist[nextState]:
                    dist[nextState] = cost
                    heapq.heappush(heap, (cost, nextState))
        return -1
