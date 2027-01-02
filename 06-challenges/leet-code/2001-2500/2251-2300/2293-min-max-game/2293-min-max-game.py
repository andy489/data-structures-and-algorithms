# https://leetcode.com/problems/min-max-game/

class Solution:
    def minMaxGame(self, nums: list[int]) -> int:
        length = len(nums)
        while length > 1:
            length //= 2
            for i in range(length):
                if i % 2 == 0:
                    nums[i] = min(nums[2 * i], nums[2 * i + 1])
                else:
                    nums[i] = max(nums[2 * i], nums[2 * i + 1])
        return nums[0]
