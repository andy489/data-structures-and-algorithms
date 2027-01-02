# https://leetcode.com/problems/game-of-divisible-sums/

class Solution:
    def maxDifference(self, nums: list[int]) -> int:
        n = len(nums)
        dp = [0] * (n + 1)
        for i in range(n - 1, -1, -1):
            one = nums[i]
            if one % 3 == 0:
                best = one - dp[i + 1]
            else:
                best = one + dp[i + 1]
            if i + 2 <= n:
                two = nums[i] + nums[i + 1]
                if two % 3 == 0:
                    option = two - dp[i + 2]
                else:
                    option = two + dp[i + 2]
                best = max(best, option)
            dp[i] = best
        return dp[0]
