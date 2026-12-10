# https://leetcode.com/problems/replace-elements-in-an-array/

class Solution:
    def arrayChange(self, nums: list[int], operations: list[list[int]]) -> list[int]:
        position = {x: i for i, x in enumerate(nums)}
        for old, new in operations:
            idx = position.pop(old)
            nums[idx] = new
            position[new] = idx
        return nums
