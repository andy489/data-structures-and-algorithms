# https://leetcode.com/problems/sorting-the-sentence/

class Solution:
    def sortSentence(self, s: str) -> str:
        words = s.split()
        sorted_words = [''] * len(words)
        for word in words:
            sorted_words[int(word[-1]) - 1] = word[:-1]
        return ' '.join(sorted_words)
