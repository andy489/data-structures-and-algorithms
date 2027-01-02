# https://leetcode.com/problems/maximize-sum-after-at-most-k-digit-rearrangements/

class Solution:
    def maximizeSum(self, nums: list[int], k: int) -> int:
        gains = []
        for x in nums:
            largest = int("".join(sorted(str(x), reverse=True)))
            gains.append(largest - x)

        gains.sort(reverse=True)
        return sum(nums) + sum(gains[:k])
