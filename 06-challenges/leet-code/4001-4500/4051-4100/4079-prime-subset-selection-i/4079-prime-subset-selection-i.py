# https://leetcode.com/problems/prime-subset-selection-i/

class Solution:
    def maxPrimes(self, n: int, s: int) -> list[int]:
        is_prime = bytearray([1]) * (n + 1)
        is_prime[0] = 0
        if n >= 1:
            is_prime[1] = 0
        for i in range(2, int(n ** 0.5) + 1):
            if is_prime[i]:
                is_prime[i * i::i] = bytearray(len(range(i * i, n + 1, i)))

        chosen = []
        total = 0
        for i in range(2, n + 1):
            if is_prime[i]:
                if total + i > s:
                    break
                total += i
                chosen.append(i)
        return chosen
