# https://leetcode.com/problems/sort-array-using-prefix-reversals-ii/

import heapq


class Solution:
    def sortArray(self, nums: list[int], pre: list[int], cost: list[int]) -> int:
        start = tuple(nums)
        goal = tuple(range(len(nums)))
        distByState = {start: 0}
        heap = [(0, start)]
        while heap:
            d, state = heapq.heappop(heap)
            if d > distByState[state]:
                continue
            if state == goal:
                return d
            for p, c in zip(pre, cost):
                nxt = state[:p][::-1] + state[p:]
                nd = d + c
                if nd < distByState.get(nxt, float("inf")):
                    distByState[nxt] = nd
                    heapq.heappush(heap, (nd, nxt))
        return -1
