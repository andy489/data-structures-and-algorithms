# https://leetcode.com/problems/find-resultant-array-after-removing-anagrams/

class Solution:
    def removeAnagrams(self, words: list[str]) -> list[str]:
        kept = []
        prev_key = None
        for word in words:
            key = ''.join(sorted(word))
            if key != prev_key:
                kept.append(word)
                prev_key = key
        return kept
