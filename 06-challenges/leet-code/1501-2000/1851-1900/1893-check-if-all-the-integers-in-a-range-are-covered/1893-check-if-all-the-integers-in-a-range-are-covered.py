# https://leetcode.com/problems/check-if-all-the-integers-in-a-range-are-covered/

class Solution:
    def isCovered(self, ranges: list[list[int]], left: int, right: int) -> bool:
        diff = [0] * 52  # indices 1..50 used
        for start, end in ranges:
            diff[start] += 1
            diff[end + 1] -= 1

        coverage = 0
        for i in range(1, right + 1):
            coverage += diff[i]
            if i >= left and coverage == 0:
                return False
        return True
