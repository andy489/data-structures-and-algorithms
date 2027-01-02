# https://leetcode.com/problems/count-distinct-integers-after-removing-zeros/

class Solution:
    def countDistinct(self, n: int) -> int:
        s = str(n)
        length = len(s)
        # zero-free numbers with fewer digits than n
        result = sum(9 ** k for k in range(1, length))
        # zero-free numbers with `length` digits that are <= n
        zero_free = True
        for i, ch in enumerate(s):
            d = int(ch)
            if d == 0:
                zero_free = False
                break
            result += (d - 1) * 9 ** (length - 1 - i)
        if zero_free:
            result += 1  # n itself
        return result
