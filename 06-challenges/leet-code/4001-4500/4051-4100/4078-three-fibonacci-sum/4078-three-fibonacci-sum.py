# https://leetcode.com/problems/three-fibonacci-sum/

class Solution:
    def threeFibonacciSum(self, n: int) -> bool:
        a, b = 0, 1
        while 2 * (a + b) <= n:
            if 2 * (a + b) == n:
                return True
            a, b = b, a + b
        return False
