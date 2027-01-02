# https://leetcode.com/problems/longest-balanced-substring-i/

class Solution:
    def longestBalanced(self, s: str) -> int:
        n = len(s)
        best = 0
        for i in range(n):
            countByChar = [0] * 26
            distinct = 0
            maxFreq = 0
            for j in range(i, n):
                idx = ord(s[j]) - ord('a')
                if countByChar[idx] == 0:
                    distinct += 1
                countByChar[idx] += 1
                if countByChar[idx] > maxFreq:
                    maxFreq = countByChar[idx]
                # sum of counts == length <= maxFreq * distinct, equality iff all counts are equal
                if maxFreq * distinct == j - i + 1:
                    best = max(best, j - i + 1)
        return best
