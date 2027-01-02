# https://leetcode.com/problems/count-integers-appearing-in-a-single-block/

class Solution:
    def countSpecialIntegers(self, nums: list[int]) -> int:
        blockCountByValue = {}
        for i, v in enumerate(nums):
            if i == 0 or v != nums[i - 1]:
                blockCountByValue[v] = blockCountByValue.get(v, 0) + 1
        return sum(1 for cnt in blockCountByValue.values() if cnt == 1)
