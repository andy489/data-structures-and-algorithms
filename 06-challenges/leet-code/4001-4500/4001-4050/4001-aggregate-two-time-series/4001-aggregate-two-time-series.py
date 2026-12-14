# https://leetcode.com/problems/aggregate-two-time-series/

class Solution:
    def aggregateTimeSeries(self, series1: list[list[int]], series2: list[list[int]]) -> list[list[int]]:
        n, m = len(series1), len(series2)
        result = []

        i = j = 0
        while i < n or j < m:
            t1 = series1[i][0] if i < n else float('inf')
            t2 = series2[j][0] if j < m else float('inf')
            t = min(t1, t2)

            # the first entry with timestamp >= t supplies the value at t (0 if exhausted)
            v1 = series1[i][1] if i < n else 0
            v2 = series2[j][1] if j < m else 0
            result.append([t, v1 + v2])

            if t1 == t:
                i += 1
            if t2 == t:
                j += 1

        return result
