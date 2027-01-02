# https://leetcode.com/problems/remove-digit-from-number-to-maximize-result/

# Solution: Greedy (First Occurrence Before a Larger Digit, Else Last Occurrence) — O(n) time, O(n) space
class Solution:
    def removeDigit(self, number: str, digit: str) -> str:
        n = len(number)
        last = -1
        for i in range(n):
            if number[i] == digit:
                if i + 1 < n and number[i + 1] > digit:
                    return number[:i] + number[i + 1:]
                last = i
        return number[:last] + number[last + 1:]
