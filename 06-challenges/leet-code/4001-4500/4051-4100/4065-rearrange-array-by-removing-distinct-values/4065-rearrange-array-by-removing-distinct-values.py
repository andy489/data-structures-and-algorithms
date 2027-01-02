# https://leetcode.com/problems/rearrange-array-by-removing-distinct-values/

class Solution:
    def rearrangeArray(self, nums: list[int]) -> list[int]:
        maxVal = max(nums)
        countByValue = [0] * (maxVal + 1)
        for x in nums:
            countByValue[x] += 1

        ans = []
        while len(ans) < len(nums):
            for v in range(1, maxVal + 1):
                if countByValue[v] > 0:
                    ans.append(v)
                    countByValue[v] -= 1

        return ans
