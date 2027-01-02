# https://leetcode.com/problems/minimize-the-maximum-value-of-gcd-connected-array/


class Solution:
    def minimumMaxValue(self, n: int, index: int, value: int) -> int:
        if value == 1:
            return -1

        p = value
        d = 2
        while d * d <= value:
            if value % d == 0:
                p = d
                break
            d += 1

        # the left side can hold at most (value - p) // 2 elements
        if (value - p) // 2 < index:
            return -1

        steps = n - 1 - index
        if steps == 0:
            return value
        if value % 2 == 0:
            return value + 2 * steps
        return value + p + 2 * (steps - 1)
