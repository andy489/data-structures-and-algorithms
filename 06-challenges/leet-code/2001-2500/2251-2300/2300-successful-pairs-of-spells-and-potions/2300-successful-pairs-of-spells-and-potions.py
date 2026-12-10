# https://leetcode.com/problems/successful-pairs-of-spells-and-potions/

from bisect import bisect_left


# Solution: Sort Potions + Binary Search — O((n + m) log m) time, O(1) extra space
class Solution:
    def successfulPairs(self, spells: list[int], potions: list[int], success: int) -> list[int]:
        potions.sort()
        m = len(potions)
        return [m - bisect_left(potions, (success + s - 1) // s) for s in spells]


# Solution 2: Sort Both + Two Pointers — O(n log n + m log m) time, O(n) space
class Solution2:
    def successfulPairs(self, spells: list[int], potions: list[int], success: int) -> list[int]:
        potions.sort()
        m = len(potions)
        pairs = [0] * len(spells)
        p = m
        for i in sorted(range(len(spells)), key=lambda k: spells[k]):
            while p > 0 and spells[i] * potions[p - 1] >= success:
                p -= 1
            pairs[i] = m - p
        return pairs
