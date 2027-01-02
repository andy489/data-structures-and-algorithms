# https://leetcode.com/problems/longest-balanced-subarray-i/

class Solution:
    def longestBalanced(self, nums: list[int]) -> int:
        n = len(nums)
        seenForStart = [-1] * (max(nums) + 1)  # last start index for which the value was already seen
        best = 0
        for i in range(n):
            balance = 0  # distinct evens - distinct odds in nums[i..j]
            for j in range(i, n):
                v = nums[j]
                if seenForStart[v] != i:
                    seenForStart[v] = i
                    if v % 2 == 0:
                        balance += 1
                    else:
                        balance -= 1
                if balance == 0:
                    best = max(best, j - i + 1)
        return best
