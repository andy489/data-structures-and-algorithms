# https://leetcode.com/problems/longest-resilient-subarray-i/


class Solution:
    def resilientSubarray(self, nums: list[int], k: int) -> int:
        n = len(nums)
        best = 0

        for i in range(n):
            r = nums[i] % k
            total = 0
            j = i
            while j < n and nums[j] % k == r:
                total += nums[j]
                if total % k == r:
                    best = max(best, j - i + 1)
                j += 1

        return best
