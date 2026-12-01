# https://leetcode.com/problems/check-if-word-equals-summation-of-two-words/

class Solution:
    def isSumEqual(self, firstWord: str, secondWord: str, targetWord: str) -> bool:
        def word_value(word: str) -> int:
            value = 0
            for ch in word:
                value = value * 10 + (ord(ch) - ord('a'))
            return value

        return word_value(firstWord) + word_value(secondWord) == word_value(targetWord)
