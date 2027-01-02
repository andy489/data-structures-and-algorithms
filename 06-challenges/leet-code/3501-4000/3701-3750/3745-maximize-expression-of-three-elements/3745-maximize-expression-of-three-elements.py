# https://leetcode.com/problems/maximize-expression-of-three-elements/

class Solution:
    def maximizeExpressionOfThree(self, nums: list[int]) -> int:
        max1 = max2 = float('-inf')  # two largest values (with multiplicity)
        min1 = float('inf')  # smallest value
        for x in nums:
            if x > max1:
                max2 = max1
                max1 = x
            elif x > max2:
                max2 = x
            if x < min1:
                min1 = x
        return max1 + max2 - min1
