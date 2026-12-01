# https://leetcode.com/problems/reduction-operations-to-make-the-array-elements-equal/

class Solution:
    def reductionOperations(self, nums: list[int]) -> int:
        nums.sort()
        ops = 0
        levels = 0
        for i in range(1, len(nums)):
            if nums[i] != nums[i - 1]:
                levels += 1
            ops += levels
        return ops
