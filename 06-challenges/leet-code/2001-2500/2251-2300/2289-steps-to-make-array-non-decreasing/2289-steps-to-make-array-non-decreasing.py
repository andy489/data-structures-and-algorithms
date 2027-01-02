# https://leetcode.com/problems/steps-to-make-array-non-decreasing/

class Solution:
    def totalSteps(self, nums: list[int]) -> int:
        stack = []  # pairs (value, steps), values strictly decreasing from bottom to top
        answer = 0
        for x in nums:
            cur = 0
            while stack and stack[-1][0] <= x:
                cur = max(cur, stack.pop()[1])
            steps = cur + 1 if stack else 0
            stack.append((x, steps))
            answer = max(answer, steps)
        return answer
