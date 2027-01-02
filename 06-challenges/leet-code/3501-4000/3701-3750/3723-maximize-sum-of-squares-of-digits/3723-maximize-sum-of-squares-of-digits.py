# https://leetcode.com/problems/maximize-sum-of-squares-of-digits/

class Solution:
    def maxSumOfSquares(self, num: int, sum: int) -> str:
        if sum > 9 * num:
            return ""
        nines, rest = divmod(sum, 9)
        res = "9" * nines
        if rest > 0:
            res += str(rest)
        return res + "0" * (num - len(res))
