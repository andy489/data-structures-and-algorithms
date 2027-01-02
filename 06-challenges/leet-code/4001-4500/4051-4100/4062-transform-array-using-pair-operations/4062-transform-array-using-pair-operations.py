# https://leetcode.com/problems/transform-array-using-pair-operations/


class Solution:
    def canTransform(self, source: list[int], target: list[int]) -> bool:
        return sum(source) == sum(target)
