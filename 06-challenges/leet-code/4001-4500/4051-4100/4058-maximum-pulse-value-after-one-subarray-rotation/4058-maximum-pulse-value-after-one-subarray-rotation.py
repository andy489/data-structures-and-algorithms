# https://leetcode.com/problems/maximum-pulse-value-after-one-subarray-rotation/


class Solution:
    def maxValue(self, nums: list[int]) -> int:
        n = len(nums)

        total = 0
        prefix = [0] * (n + 1)
        for j in range(1, n + 1):
            signed = nums[j - 1] if j % 2 == 1 else -nums[j - 1]
            total += signed
            prefix[j] = prefix[j - 1] + signed

        # best_prefix[p] = max prefix sum P[i] seen so far with i % 2 == p
        best_prefix = [float("-inf"), float("-inf")]
        min_even = 0
        for j in range(2, n + 1):
            older = j - 2
            best_prefix[older % 2] = max(best_prefix[older % 2], prefix[older])
            min_even = min(min_even, prefix[j] - best_prefix[j % 2])

        return total - 2 * min_even
