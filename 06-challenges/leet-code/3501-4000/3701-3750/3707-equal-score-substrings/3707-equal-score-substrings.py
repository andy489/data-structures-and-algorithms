# https://leetcode.com/problems/equal-score-substrings/

class Solution:
    def scoreBalance(self, s: str) -> bool:
        total = sum(ord(c) - ord('a') + 1 for c in s)
        if total % 2 != 0:
            return False
        half = total // 2
        prefix = 0
        for c in s[:-1]:  # the right part must stay non-empty
            prefix += ord(c) - ord('a') + 1
            if prefix == half:
                return True
        return False
