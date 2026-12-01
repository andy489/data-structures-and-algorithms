# https://leetcode.com/problems/sum-of-all-subset-xor-totals/

from typing import List


class Solution:
    def subsetXORSum(self, nums: List[int]) -> int:
        or_all = 0

        for num in nums:
            or_all |= num

        return or_all << (len(nums) - 1)
