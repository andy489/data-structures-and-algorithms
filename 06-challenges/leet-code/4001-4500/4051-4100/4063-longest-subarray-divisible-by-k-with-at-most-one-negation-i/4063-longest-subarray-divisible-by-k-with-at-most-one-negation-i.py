# https://leetcode.com/problems/longest-subarray-divisible-by-k-with-at-most-one-negation-i/


class Solution:
    def longestSubarray(self, nums: list[int], k: int) -> int:
        n = len(nums)
        best = 0

        for l in range(n):
            sum_mod = 0
            doubled_mods = set()

            for r in range(l, n):
                sum_mod = (sum_mod + nums[r]) % k
                doubled_mods.add((2 * nums[r]) % k)

                if sum_mod == 0 or sum_mod in doubled_mods:
                    best = max(best, r - l + 1)

        return best
