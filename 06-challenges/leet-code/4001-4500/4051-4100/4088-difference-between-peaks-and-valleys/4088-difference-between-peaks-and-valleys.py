# https://leetcode.com/problems/difference-between-peaks-and-valleys/


class Solution:
    def peakValleyDifference(self, nums: list[int]) -> int:
        diff = 0
        for i in range(1, len(nums) - 1):
            if nums[i] > nums[i - 1] and nums[i] > nums[i + 1]:
                diff += nums[i]
            elif nums[i] < nums[i - 1] and nums[i] < nums[i + 1]:
                diff -= nums[i]
        return diff
