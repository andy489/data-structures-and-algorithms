# https://leetcode.com/problems/minimum-operations-to-make-a-rotated-palindrome-i/

class Solution:
    def minOperations(self, s: str) -> int:
        n = len(s)
        vals = [ord(ch) - ord('a') for ch in s]
        best = float('inf')
        for rotations in range(n):
            # the rotated string t has t[i] = s[(rotations + i) % n]
            cost = rotations
            for i in range(n // 2):
                diff = abs(vals[(rotations + i) % n] - vals[(rotations + n - 1 - i) % n])
                cost += min(diff, 26 - diff)  # cheapest way to make the pair equal by incrementing cyclically
            best = min(best, cost)
        return best
