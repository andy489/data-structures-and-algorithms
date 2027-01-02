# https://leetcode.com/problems/sum-of-subarray-extremum-ratios-i/

class Solution:
    def extremumRatioSum(self, nums: list[int]) -> float:
        n = len(nums)
        ans = 0.0
        for i in range(n):
            mx = nums[i]
            mn = nums[i]
            for j in range(i, n):
                mx = max(mx, nums[j])
                mn = min(mn, nums[j])
                ans += mx / mn
        return ans
