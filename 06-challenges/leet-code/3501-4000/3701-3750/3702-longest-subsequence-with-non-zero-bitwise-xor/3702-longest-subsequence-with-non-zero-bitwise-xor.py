# https://leetcode.com/problems/longest-subsequence-with-non-zero-bitwise-xor/

class Solution:
    def longestSubsequence(self, nums: list[int]) -> int:
        total = 0
        has_non_zero = False
        for x in nums:
            total ^= x
            if x != 0:
                has_non_zero = True
        if total != 0:
            return len(nums)
        return len(nums) - 1 if has_non_zero else 0
