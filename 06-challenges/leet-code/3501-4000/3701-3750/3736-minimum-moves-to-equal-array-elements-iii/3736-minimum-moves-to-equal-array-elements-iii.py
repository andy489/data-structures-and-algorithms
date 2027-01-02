# https://leetcode.com/problems/minimum-moves-to-equal-array-elements-iii/

class Solution:
    def minMoves(self, nums: list[int]) -> int:
        max_value = max(nums)
        return sum(max_value - x for x in nums)
