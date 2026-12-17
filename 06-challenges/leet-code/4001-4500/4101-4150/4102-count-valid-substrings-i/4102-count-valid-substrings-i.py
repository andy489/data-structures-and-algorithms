# https://leetcode.com/problems/count-valid-substrings-i/

class Solution:
    def countValidSubstrings(self, s: str) -> int:
        ans = 0
        last = -1  # start index of the latest "abc" ending at or before j
        for j in range(len(s)):
            if j >= 2 and s[j - 2:j + 1] == "abc":
                last = j - 2
            ans += j - last
        return ans
