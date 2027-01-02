# https://leetcode.com/problems/maximum-equal-adjacent-pairs-after-at-most-one-replacement/

class Solution:
    def maxEqualAdjacentPairs(self, nums: list[int]) -> int:
        equalPairs = 0
        gainByValuePair = {}
        bestGain = 0
        for i in range(len(nums) - 1):
            a = nums[i]
            b = nums[i + 1]
            if a == b:
                equalPairs += 1
            else:
                key = (min(a, b), max(a, b))
                gainByValuePair[key] = gainByValuePair.get(key, 0) + 1
                bestGain = max(bestGain, gainByValuePair[key])

        return equalPairs + bestGain
