# https://leetcode.com/problems/longest-fibonacci-subarray/

class Solution:
    def longestSubarray(self, nums: list[int]) -> int:
        best = 2
        cur = 2
        for i in range(2, len(nums)):
            if nums[i - 1] + nums[i - 2] == nums[i]:
                cur += 1
            else:
                cur = 2
            best = max(best, cur)
        return best
