# https://leetcode.com/problems/sum-of-total-strength-of-wizards/

# Solution: Monotonic Stack + Prefix Sums of Prefix Sums — O(n) time, O(n) space
class Solution:
    def totalStrength(self, strength: list[int]) -> int:
        MOD = 10**9 + 7
        n = len(strength)
        prefix = [0] * (n + 1)
        for i in range(n):
            prefix[i + 1] = (prefix[i] + strength[i]) % MOD
        prefix_of_prefix = [0] * (n + 2)
        for k in range(n + 1):
            prefix_of_prefix[k + 1] = (prefix_of_prefix[k] + prefix[k]) % MOD
        left = [-1] * n
        right = [n] * n
        stack = []
        for i in range(n):
            while stack and strength[stack[-1]] >= strength[i]:
                right[stack.pop()] = i  # next smaller or equal
            left[i] = stack[-1] if stack else -1  # previous strictly smaller
            stack.append(i)
        answer = 0
        for i in range(n):
            right_sum = prefix_of_prefix[right[i] + 1] - prefix_of_prefix[i + 1]
            left_sum = prefix_of_prefix[i + 1] - prefix_of_prefix[left[i] + 1]
            total = (i - left[i]) * right_sum - (right[i] - i) * left_sum
            answer = (answer + strength[i] * total) % MOD
        return answer
