# https://leetcode.com/problems/count-rotations-with-exactly-k-equal-adjacent-pairs/

class Solution:
    def countRotations(self, s: str, k: int) -> int:
        n = len(s)
        # equal adjacent pairs of the circular string, including the wrap-around pair (s[n-1], s[0])
        cyclicPairs = sum(1 for i in range(n) if s[i] == s[(i + 1) % n])
        result = 0
        for r in range(n):
            # the rotation starting at r cuts the circle between s[r-1] and s[r]
            cutPair = 1 if s[r - 1] == s[r] else 0
            if cyclicPairs - cutPair == k:
                result += 1
        return result
