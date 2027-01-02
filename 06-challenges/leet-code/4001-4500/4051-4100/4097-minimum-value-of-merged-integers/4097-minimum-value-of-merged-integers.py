# https://leetcode.com/problems/minimum-value-of-merged-integers/


class Solution:
    def minMergedInteger(self, nums: list[int]) -> int:
        best = float("inf")
        for i in range(0, len(nums), 2):
            shift = 1
            while shift <= nums[i + 1]:
                shift *= 10
            best = min(best, nums[i] * shift + nums[i + 1])
        return best
