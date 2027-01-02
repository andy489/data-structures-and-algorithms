# https://leetcode.com/problems/total-character-score/

class Solution:
    def calculateScore(self, word: str, chars: str, limits: list[int]) -> int:
        limit_by_char = {}
        for ch, limit in zip(chars, limits):
            limit_by_char[ch] = limit
        seen_count = {}
        score = 0
        for ch in word:
            seen = seen_count.get(ch, 0)
            if seen < limit_by_char.get(ch, 0):
                score += 1
            seen_count[ch] = seen + 1
        return score
