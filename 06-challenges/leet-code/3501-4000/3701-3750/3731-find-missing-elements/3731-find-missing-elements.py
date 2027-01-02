# https://leetcode.com/problems/find-missing-elements/

class Solution:
    def findMissingElements(self, nums: list[int]) -> list[int]:
        lo = min(nums)
        hi = max(nums)
        present = set(nums)
        return [v for v in range(lo + 1, hi) if v not in present]
