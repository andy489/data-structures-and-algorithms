# https://leetcode.com/problems/count-consistent-subarrays-i/

class Solution:
    def countConsistent(self, nums: list[int]) -> int:
        n = len(nums)
        count = 0
        for i in range(n):
            cur_and = nums[i]
            mn = nums[i]
            for j in range(i, n):
                cur_and &= nums[j]
                mn = min(mn, nums[j])
                if cur_and == mn:
                    count += 1
        return count
