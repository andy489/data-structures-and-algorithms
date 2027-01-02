# https://leetcode.com/problems/minimum-distance-between-three-equal-elements-ii/

class Solution:
    def minimumDistance(self, nums: list[int]) -> int:
        n = len(nums)
        last = [-1] * (n + 1)        # most recent index of each value
        secondLast = [-1] * (n + 1)  # the occurrence before it
        best = float("inf")
        for i, v in enumerate(nums):
            if secondLast[v] != -1:
                # for indices a < b < i the distance is 2 * (i - a)
                best = min(best, 2 * (i - secondLast[v]))
            secondLast[v] = last[v]
            last[v] = i
        return -1 if best == float("inf") else best
