# https://leetcode.com/problems/count-shadow-pairs-i/


class Solution:
    def shadowPairs(self, nums: list[int]) -> int:
        n = len(nums)
        # stack of groups [value, count, sum of indices], values non-decreasing
        stack = []
        result = 0

        for j in range(n + 1):
            while stack and (j == n or stack[-1][0] > nums[j]):
                _, c, index_sum = stack.pop()
                result += c * (j - 1) - index_sum - c * (c - 1) // 2
            if j == n:
                break
            if stack and stack[-1][0] == nums[j]:
                stack[-1][1] += 1
                stack[-1][2] += j
            else:
                stack.append([nums[j], 1, j])

        return result
