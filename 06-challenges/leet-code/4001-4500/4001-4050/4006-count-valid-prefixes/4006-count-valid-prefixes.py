# https://leetcode.com/problems/count-valid-prefixes/

class Solution:
    def countValidPrefixes(self, s: str) -> int:
        zeros = 0
        ones = 0
        answer = 0
        for ch in s:
            if ch == '0':
                zeros += 1
            else:
                ones += 1
            if abs(zeros - ones) <= 1:
                answer += 1
        return answer
