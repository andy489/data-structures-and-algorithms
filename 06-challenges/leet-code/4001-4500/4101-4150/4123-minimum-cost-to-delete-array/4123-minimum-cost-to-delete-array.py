# https://leetcode.com/problems/minimum-cost-to-delete-array/

class Solution:
    def minCost(self, nums: list[int]) -> int:
        n = len(nums)
        even = 0  # best sum of an even-sized subset of the interior seen so far
        odd = float('inf')  # best sum of an odd-sized subset (none yet)
        for i in range(1, n - 1):
            x = nums[i]
            even, odd = min(even, odd + x), min(odd, even + x)
        return nums[0] + nums[n - 1] + even
