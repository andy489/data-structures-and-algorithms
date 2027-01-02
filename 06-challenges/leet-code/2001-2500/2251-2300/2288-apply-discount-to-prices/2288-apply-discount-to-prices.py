# https://leetcode.com/problems/apply-discount-to-prices/

class Solution:
    def discountPrices(self, sentence: str, discount: int) -> str:
        words = sentence.split(" ")
        for i, word in enumerate(words):
            if len(word) > 1 and word[0] == "$" and word[1:].isdigit():
                cents = int(word[1:]) * (100 - discount)
                words[i] = "$%d.%02d" % (cents // 100, cents % 100)
        return " ".join(words)
