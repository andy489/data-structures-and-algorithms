# https://leetcode.com/problems/remove-zeros-in-decimal-representation/

class Solution:
    def removeZeros(self, n: int) -> int:
        result = 0
        place = 1
        while n > 0:
            digit = n % 10
            if digit != 0:
                result += digit * place
                place *= 10
            n //= 10
        return result
