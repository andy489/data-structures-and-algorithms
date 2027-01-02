# https://leetcode.com/problems/number-of-intersecting-interval-pairs-ii/

from bisect import bisect_left


class Solution:
    def countIntersectingIntervals(self, intervals: list[list[int]]) -> int:
        n = len(intervals)
        ends = sorted(end for _, end in intervals)

        # pairs (i, j) with end_i < start_j; each non-intersecting pair is counted exactly once
        disjoint = 0
        for start, _ in intervals:
            disjoint += bisect_left(ends, start)

        return n * (n - 1) // 2 - disjoint
