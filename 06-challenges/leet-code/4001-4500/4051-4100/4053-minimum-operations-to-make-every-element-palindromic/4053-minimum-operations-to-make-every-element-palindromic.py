# https://leetcode.com/problems/minimum-operations-to-make-every-element-palindromic/

from bisect import bisect_left


def _build_palindromes() -> tuple[list[int], list[int]]:
    evens, odds = [], []
    for length in range(1, 11):
        half_len = (length + 1) // 2
        for half in range(10 ** (half_len - 1), 10 ** half_len):
            text = str(half)
            tail = text[:-1] if length % 2 == 1 else text
            pal = int(text + tail[::-1])
            if pal % 2 == 0:
                evens.append(pal)
            else:
                odds.append(pal)
    return evens, odds


EVENS, ODDS = _build_palindromes()


class Solution:
    def minOperations(self, nums: list[int]) -> int:
        total = 0
        for x in nums:
            pals = EVENS if x % 2 == 0 else ODDS
            idx = bisect_left(pals, x)
            best = float("inf")
            if idx < len(pals):
                best = pals[idx] - x
            if idx > 0:
                best = min(best, x - pals[idx - 1])
            total += best // 2
        return total
