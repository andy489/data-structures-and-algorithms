# https://leetcode.com/problems/count-good-cyclic-rotations/

class Solution:
    def countGoodRotations(self, nums: list[int]) -> int:
        n = len(nums)
        half = n // 2
        total = 0
        for x in nums:
            total += x
        firstHalf = 0  # sum of the first n/2 elements of the current rotation
        for i in range(half):
            firstHalf += nums[i]
        result = 0
        for r in range(n):
            if 2 * firstHalf > total:  # first half > second half
                result += 1
            # rotate by one: drop nums[r] from the front half, take in nums[(r + half) % n]
            firstHalf += nums[(r + half) % n] - nums[r]
        return result
