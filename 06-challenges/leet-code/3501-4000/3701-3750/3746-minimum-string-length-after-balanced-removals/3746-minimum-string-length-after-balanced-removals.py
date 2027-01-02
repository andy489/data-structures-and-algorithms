# https://leetcode.com/problems/minimum-string-length-after-balanced-removals/

class Solution:
    def minLengthAfterRemovals(self, s: str) -> int:
        count_a = s.count('a')
        return abs(2 * count_a - len(s))  # |count_a - count_b|
