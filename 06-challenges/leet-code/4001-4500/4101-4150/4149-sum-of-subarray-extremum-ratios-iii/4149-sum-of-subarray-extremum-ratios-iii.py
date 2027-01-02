# https://leetcode.com/problems/sum-of-subarray-extremum-ratios-iii/

class Solution:
    def extremumRatioSum(self, nums: list[int]) -> int:
        ans = 0
        run = 0  # length of the run of equal values ending at the current index
        for i in range(len(nums)):
            if i > 0 and nums[i] == nums[i - 1]:
                run += 1
            else:
                run = 1
            ans += run  # subarrays of equal values ending at i
        return ans
