# https://leetcode.com/problems/maximum-alternating-sum-of-squares/

class Solution:
    def maxAlternatingSum(self, nums: list[int]) -> int:
        squares = sorted(x * x for x in nums)
        minus_count = len(nums) // 2  # positions with a minus sign
        return sum(squares[minus_count:]) - sum(squares[:minus_count])
