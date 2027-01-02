# https://leetcode.com/problems/count-dominant-elements/

class Solution:
    def countDominantElements(self, nums: list[int]) -> int:
        n = len(nums)
        ans = 0
        for i in range(n):
            total = 0
            cnt = 0
            if i > 0:
                total += nums[i - 1]
                cnt += 1
            if i < n - 1:
                total += nums[i + 1]
                cnt += 1
            if cnt == 0 or nums[i] * cnt >= total:
                ans += 1
        return ans
