# https://leetcode.com/problems/minimum-cost-to-make-all-array-elements-equal/

class Solution:
    def minCost(self, nums: list[int]) -> int:
        n = len(nums)
        best = float('inf')
        l = 0
        while l < n:
            r = l
            while r + 1 < n and nums[r + 1] == nums[l]:
                r += 1
            # run [l..r] needs a pivot index in [1, n - 2]
            if max(l, 1) <= min(r, n - 2):
                v = nums[l]
                left = 0 if l == 0 else l * v
                right = 0 if r == n - 1 else (n - 1 - r) * v
                best = min(best, left + right)
            l = r + 1
        return best
