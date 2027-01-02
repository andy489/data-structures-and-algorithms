# https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array-ii/

class Solution:
    def findDisappearedNumbers(self, nums: list[int], lower: int, upper: int) -> list[list[int]]:
        present = [False] * (upper + 1)
        for x in nums:
            if x <= upper:
                present[x] = True
        ranges = []
        v = lower
        while v <= upper:
            if present[v]:
                v += 1
                continue
            start = v
            while v + 1 <= upper and not present[v + 1]:
                v += 1
            ranges.append([start, v])
            v += 1
        return ranges
