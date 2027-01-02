# https://leetcode.com/problems/maximum-product-pair-with-target-sum/


class Solution:
    def maxProductPair(self, nums: list[int], target: int) -> list[int]:
        index_by_value = {}
        for i, x in enumerate(nums):
            index_by_value[x] = i

        result = [-1, -1]
        best = None

        for i, x in enumerate(nums):
            need = target - x
            if need < x and need in index_by_value:
                product = x * need
                if best is None or product > best:
                    best = product
                    result = [i, index_by_value[need]]

        return result
