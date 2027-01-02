# https://leetcode.com/problems/percentage-of-letter-in-string/

# Solution: Count and Integer Division — O(n) time, O(1) space
class Solution:
    def percentageLetter(self, s: str, letter: str) -> int:
        return s.count(letter) * 100 // len(s)
