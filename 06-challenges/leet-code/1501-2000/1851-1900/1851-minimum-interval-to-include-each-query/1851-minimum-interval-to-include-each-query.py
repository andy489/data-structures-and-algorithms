# https://leetcode.com/problems/minimum-interval-to-include-each-query/

import heapq

class Solution:
    def minInterval(self, intervals: list[list[int]], queries: list[int]) -> list[int]:
        intervals.sort(key=lambda x: x[0])
        indexed_queries = sorted(enumerate(queries), key=lambda x: x[1])

        result = [-1] * len(queries)
        min_heap: list[tuple[int, int]] = []  # (size, right)
        interval_idx = 0
        n = len(intervals)

        for orig_idx, q_val in indexed_queries:
            # push all intervals whose left <= q_val
            while interval_idx < n and intervals[interval_idx][0] <= q_val:
                left, right = intervals[interval_idx]
                heapq.heappush(min_heap, (right - left + 1, right))
                interval_idx += 1

            # pop expired intervals
            while min_heap and min_heap[0][1] < q_val:
                heapq.heappop(min_heap)

            if min_heap:
                result[orig_idx] = min_heap[0][0]

        return result
