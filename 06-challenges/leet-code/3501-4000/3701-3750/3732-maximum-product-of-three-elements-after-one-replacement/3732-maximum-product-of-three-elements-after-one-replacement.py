# https://leetcode.com/problems/maximum-product-of-three-elements-after-one-replacement/

class Solution:
    def maxProduct(self, nums: List[int]) -> int:
        first = second = 0

        for x in nums:
            a = abs(x)
            if a > first:
                first, second = a, first
            elif a > second:
                second = a

        return 100000 * first * second
