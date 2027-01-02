# https://leetcode.com/problems/check-if-number-has-equal-digit-count-and-digit-value/

class Solution:
    def digitCount(self, num: str) -> bool:
        count_by_digit = [0] * 10
        for ch in num:
            count_by_digit[int(ch)] += 1
        for i, ch in enumerate(num):
            if count_by_digit[i] != int(ch):
                return False
        return True
