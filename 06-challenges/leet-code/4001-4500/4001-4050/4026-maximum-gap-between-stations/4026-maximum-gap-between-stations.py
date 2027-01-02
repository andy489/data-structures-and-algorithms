# https://leetcode.com/problems/maximum-gap-between-stations/

class Solution:
    def maximumGap(self, skill: str, station: str) -> int:
        n = len(skill)
        m = len(station)
        left = [0] * n
        right = [0] * n
        p = 0
        for j in range(m):
            if p < n and station[j] == skill[p]:
                left[p] = j
                p += 1
        q = n - 1
        for j in range(m - 1, -1, -1):
            if q >= 0 and station[j] == skill[q]:
                right[q] = j
                q -= 1
        gap = 0
        for i in range(1, n):
            gap = max(gap, right[i] - left[i - 1])
        return gap
