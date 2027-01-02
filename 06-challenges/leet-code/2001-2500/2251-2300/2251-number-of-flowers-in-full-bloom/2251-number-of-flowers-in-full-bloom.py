# https://leetcode.com/problems/number-of-flowers-in-full-bloom/

from bisect import bisect_left, bisect_right


class Solution:
    def fullBloomFlowers(self, flowers: list[list[int]], people: list[int]) -> list[int]:
        starts = sorted(start for start, _ in flowers)
        ends = sorted(end for _, end in flowers)
        # flowers started by time t (start <= t) minus flowers already ended (end < t)
        return [bisect_right(starts, t) - bisect_left(ends, t) for t in people]
