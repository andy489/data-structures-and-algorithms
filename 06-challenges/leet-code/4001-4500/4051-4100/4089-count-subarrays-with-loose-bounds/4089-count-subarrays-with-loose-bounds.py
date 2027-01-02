# https://leetcode.com/problems/count-subarrays-with-loose-bounds/


class Solution:
    def countSubarrays(self, nums: list[int], minK: int, maxK: int) -> int:
        result = 0
        run = 0  # length of the current streak of in-range elements
        for x in nums:
            if minK <= x <= maxK:
                run += 1
                result += run
            else:
                run = 0
        return result
