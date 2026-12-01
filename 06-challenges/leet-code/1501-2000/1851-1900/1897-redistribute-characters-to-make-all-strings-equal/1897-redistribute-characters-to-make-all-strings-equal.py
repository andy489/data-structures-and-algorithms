# https://leetcode.com/problems/redistribute-characters-to-make-all-strings-equal/

from typing import List
from collections import Counter


class Solution:
    def makeEqual(self, words: List[str]) -> bool:
        freq = Counter(c for word in words for c in word)
        n = len(words)
        return all(count % n == 0 for count in freq.values())
