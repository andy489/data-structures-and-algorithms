# https://leetcode.com/problems/substring-with-largest-variance/

from collections import Counter


# Solution: Kadane for Every Ordered Pair of Letters — O(26² · n) time, O(1) space
class Solution:
    def largestVariance(self, s: str) -> int:
        countByLetter = Counter(s)
        best = 0
        for a in countByLetter:
            for b in countByLetter:
                if a == b:
                    continue
                major = 0
                minor = 0
                remainingB = countByLetter[b]
                for ch in s:
                    if ch == a:
                        major += 1
                    elif ch == b:
                        minor += 1
                        remainingB -= 1
                    if minor > 0:
                        best = max(best, major - minor)
                    if minor > major and remainingB > 0:
                        major = 0
                        minor = 0
        return best
