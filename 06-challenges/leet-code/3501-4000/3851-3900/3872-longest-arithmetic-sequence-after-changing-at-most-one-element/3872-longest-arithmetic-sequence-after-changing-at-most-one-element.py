# https://leetcode.com/problems/longest-arithmetic-sequence-after-changing-at-most-one-element/

class Solution:
    def longestArithmetic(self, nums: List[int]) -> int:
        n = len(nums)

        # left[i]  = length of the longest arithmetic subarray ending at i
        # right[i] = length of the longest arithmetic subarray starting at i
        left = [1] * n
        right = [1] * n
        left[1] = 2
        for i in range(2, n):
            if nums[i] - nums[i - 1] == nums[i - 1] - nums[i - 2]:
                left[i] = left[i - 1] + 1
            else:
                left[i] = 2
        right[n - 2] = 2
        for i in range(n - 3, -1, -1):
            if nums[i + 1] - nums[i] == nums[i + 2] - nums[i + 1]:
                right[i] = right[i + 1] + 1
            else:
                right[i] = 2

        ans = max(max(left), max(right))

        for i in range(n):
            # replace nums[i] to extend the run ending at i - 1
            if i > 0:
                ans = max(ans, left[i - 1] + 1)
            # replace nums[i] to extend the run starting at i + 1
            if i < n - 1:
                ans = max(ans, right[i + 1] + 1)
            # replace nums[i] to join the run ending at i - 1 with the run starting at i + 1
            if 0 < i < n - 1:
                span = nums[i + 1] - nums[i - 1]
                if span % 2 == 0:
                    d = span // 2
                    l = 1
                    if left[i - 1] >= 2 and nums[i - 1] - nums[i - 2] == d:
                        l = left[i - 1]
                    r = 1
                    if right[i + 1] >= 2 and nums[i + 2] - nums[i + 1] == d:
                        r = right[i + 1]
                    ans = max(ans, l + r + 1)
        return ans
